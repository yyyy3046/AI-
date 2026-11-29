/* ============================================================
 * 路由、渲染、事件绑定
 * ============================================================ */

const root = document.getElementById('app');
let liveTimer = null;
let practiceTimer = null;
let countdownTimer = null;
let quizWatchdog = null;
let deckReleaseTimer = null;

/** 跨课程查找课堂问答（倒计时显示与看门狗共用） */
function findQuizAssignment(assignmentId) {
  const list = (typeof studentCourses === 'function') ? studentCourses() : [];
  for (const c of list) {
    const data = db.courses[c.courseId];
    const a = data && (data.assignments || []).find(x => x.id === assignmentId);
    if (a) return { a, courseId: c.courseId };
  }
  return null;
}

/**
 * 课堂问答全局看门狗：不依赖学生停留在哪一页，
 * 只要已开始计时且到点未交卷，就自动交卷并判分。
 */
function quizWatchdogTick() {
  if (!db || !db.session || db.session.role !== 'student') return;

  /* 同步列表页/作业页上的剩余时间文本 */
  document.querySelectorAll('[data-quiz-left]').forEach(el => {
    const found = findQuizAssignment(el.getAttribute('data-quiz-left'));
    const r = found ? quizRemaining(found.a) : null;
    if (r !== null) el.textContent = `剩余 ${formatClock(r)}`;
  });
  document.querySelectorAll('[data-exam-left]').forEach(el => {
    const found = findQuizAssignment(el.getAttribute('data-exam-left'));
    if (!found) return;
    const r = wholeDurationRemaining(found.a);
    if (r !== null) el.textContent = `剩余 ${formatClock(r)}`;
    else if (isExamClosed(found.a)) el.textContent = '已结束';
  });

  const list = (typeof studentCourses === 'function') ? studentCourses() : [];
  for (const c of list) {
    const data = db.courses[c.courseId];
    if (!data) continue;
    for (const a of (data.assignments || [])) {
      if (!a) continue;
      if (mySubmission(a.id)) continue;
      let trigger = false;
      if (a.mode === 'quiz') {
        if (!a.duration && !a.qDuration) continue;
        if (!(db.quizStart && db.quizStart[a.id])) continue;
        if (a.qDuration && advanceQuizQuestions(a)) saveDb();
        const r = quizRemaining(a);
        trigger = (r !== null && r <= 0) || quizAllQuestionsLocked(a);
      } else if (a.mode === 'exam') {
        const r = examRemaining(a);
        trigger = isExamClosed(a) || (r !== null && r <= 0);
      } else {
        continue;
      }
      if (!trigger) continue;
      /* 到点：切到对应课程后自动交卷判分 */
      if (c.courseId !== db.courseId) {
        const cls = classOfCourseForStudent(c.courseId);
        if (cls) { useCourse(db, c.courseId); setStudentClass(cls.id); }
      }
      submitAssignment(a.id, { auto: true });
      return;
    }
  }
}

function startQuizWatchdog() {
  if (quizWatchdog) return;
  quizWatchdog = setInterval(quizWatchdogTick, 1000);
}

/** 学生停留在课件 PPT 页时，下一份课件到点自动出现 */
function scheduleDeckReleaseAutoRefresh(page) {
  if (db.session.role !== 'student' || page !== 'learn' || ui.learnTab !== 'ppt') return;
  const now = Date.now();
  const future = currentDeckReleases().map(r => Number(r.scheduledAt)).filter(ts => ts > now);
  if (!future.length) return;
  const next = Math.min(...future);
  deckReleaseTimer = setTimeout(() => {
    deckReleaseTimer = null;
    if (location.hash !== '#/student/learn' || ui.learnTab !== 'ppt') return;
    const top = window.scrollY;
    render();
    window.scrollTo(0, top);
    toast('老师发放的课件已到账，可以查看了');
  }, Math.min(2147483647, Math.max(250, next - now + 200)));
}

function parseHash() {
  const raw = (location.hash || '#/login').replace(/^#\/?/, '');
  return raw.split('/').filter(Boolean);
}

/* 路由切换时关闭所有覆盖层，避免弹窗、抽屉和遮罩残留到新页面并叠加 */
function closeRouteOverlays() {
  ui.previewImage = null;
  ui.editQuestionId = null;
  ui.editingNode = null;
  ui.editingAiNode = null;
  ui.aiDrawerPoint = null;
  ui.aiMapEditId = null;
  ui.drawerPointId = null;
  ui.mmEdit = false;
  ui.courseModalOpen = false;
  ui.accountModalOpen = false;
  ui.llmSettingsOpen = false;
  ui.scanOpen = false;
  ui.studentAction = null;
  ui.resetConfirmOpen = false;
  ui.publishDraft = null;
  ui.deckReleaseDraft = null;
  ui.examBuilder = null;
  ui.pptPreviewPage = null;
  ui.vizActiveId = null;
  ui.tutorQuestionId = null;
  if (ui.slideDeck) {
    if (typeof releaseSlideDeckAssets === 'function') {
      ++slideDeckLoadToken;
      releaseSlideDeckAssets();
    }
    ui.slideDeck = null;
  }
}

let routeOverlayKey = null;

function render() {
  const parts = parseHash();
  /* 仅当角色/页面变化时清理覆盖层；同页内的刷新与参数切换保留弹窗 */
  const routeOverlayNext = `${parts[0] || 'login'}/${parts[1] || ''}`;
  if (routeOverlayKey !== null && routeOverlayNext !== routeOverlayKey) closeRouteOverlays();
  routeOverlayKey = routeOverlayNext;
  if (deckReleaseTimer) {
    clearTimeout(deckReleaseTimer);
    deckReleaseTimer = null;
  }
  if (liveTimer) {
    clearInterval(liveTimer);
    liveTimer = null;
  }

  if (!parts.length || parts[0] === 'login') {
    /* 已登录用户访问登录页时直接回到应用（退出登录后 session 已清空，不会误跳） */
    if (db.session.role) {
      location.hash = db.session.role === 'teacher'
        ? '#/teacher/studio'
        : (studentClassIds().length ? '#/student/learn' : '#/student/join');
      return;
    }
    root.innerHTML = loginView();
    return;
  }

  const role = parts[0];
  const page = parts[1] || (role === 'teacher' ? 'studio' : 'learn');
  const param = parts[2] || '';

  if (!db.session.role || db.session.role !== role) {
    location.hash = db.session.role ? `#/${db.session.role}/${db.session.role === 'teacher' ? 'studio' : 'learn'}` : '#/login';
    return;
  }

  if (role === 'student' && !studentClassIds().length && page !== 'join' && page !== 'practice-self' && page !== 'practice-play') {
    location.hash = '#/student/join';
    return;
  }

  let content = '';
  let pageKey = `${role}/${page}`;

  if (role === 'teacher') {
    if (page === 'studio') content = studioView();
    else if (page === 'live') content = liveView();
    else if (page === 'review') content = reviewView();
    else if (page === 'exam') content = examView();
    else if (page === 'textbook') content = textbookView();
    else if (page === 'classes') content = classesView();
    else if (page === 'qa') content = qaView();
    else if (page === 'analytics') content = analyticsView();
    else { location.hash = '#/teacher/studio'; return; }
  } else {
    if (page === 'learn') content = learnView();
    else if (page === 'practice') {
      if (param) ensureAssignmentDraft(param);
      content = param ? playerView(param) : practiceView();
    }
    else if (page === 'practice-self') content = practiceSelfView();
    else if (page === 'practice-play') content = practicePlayView();
    else if (page === 'exercise') content = param ? exercisePlayerView(param) : practiceView();
    else if (page === 'messages') content = messagesView();
    else if (page === 'ai') content = aiChatView();
    else if (page === 'wrong') content = wrongBookView();
    else if (page === 'redo') content = redoView();
    else if (page === 'join') content = joinView();
    else { location.hash = '#/student/learn'; return; }
  }

  if (page === 'practice' && param) {
    pageKey = 'student/practice';
  }
  if (page === 'exercise') {
    pageKey = 'student/exercise';
  }
  if (page === 'redo') {
    pageKey = 'student/wrong';
  }
  if (page === 'practice-self' || page === 'practice-play') {
    pageKey = 'student/practice-self';
  }

  root.innerHTML = shellView(pageKey, content);
  hydrateAnswerImages(root);
  scheduleDeckReleaseAutoRefresh(page);

  if (ui.gen) {
    const input = document.getElementById('ppt-input');
    if (input) input.value = '';
  }
  if (ui.examGen) {
    const input = document.getElementById('exam-input');
    if (input) input.value = '';
  }

  /* 学生作业页：每分钟刷新一次，保证倒计时与提交状态及时更新 */
  if (db.session.role === 'student' && page === 'practice') {
    if (practiceTimer) clearInterval(practiceTimer);
    practiceTimer = setInterval(() => {
      if (location.hash !== '#/student/practice') return;
      const top = window.scrollY;
      render();
      window.scrollTo(0, top);
    }, 60000);
  }

  /* 课堂问答：每秒刷新倒计时显示；归零由全局看门狗统一交卷判分 */
  if (db.session.role === 'student') startQuizWatchdog();
  if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
  if (db.session.role === 'student' && page === 'practice' && param) {
    const a = A(param);
    if (a && !mySubmission(param) && ((a.mode === 'quiz' && (quizRemaining(a) !== null || a.qDuration)) || (a.mode === 'exam' && wholeDurationRemaining(a) !== null))) {
      let lockedCount = a.questionIds.filter(qid => quizQuestionLocked(a, qid)).length;
      const expectedHash = `#/student/practice/${param}`;
      const paint = () => {
        if (location.hash !== expectedHash) {
          if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
          return;
        }
        const cur = A(param);
        if (!cur) return;
        if (mySubmission(param)) {
          if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
          return;
        }
        const r = wholeDurationRemaining(cur);
        const el = document.getElementById('quiz-countdown');
        const txt = el && el.querySelector('.qt-text');
        if (txt && r !== null) txt.textContent = formatClock(r);
        if (el) el.classList.toggle('urgent', r !== null && r <= 30);

        document.querySelectorAll('[data-qleft]').forEach(node => {
          const qid = node.getAttribute('data-qleft');
          const qr = quizQuestionRemaining(cur, qid);
          const qt = node.querySelector('.qt-text');
          if (qt && qr !== null) qt.textContent = formatClock(qr);
          node.classList.toggle('urgent', qr !== null && qr <= 15);
        });

        const nowLocked = cur.questionIds.filter(qid => quizQuestionLocked(cur, qid)).length;
        if (nowLocked !== lockedCount) {
          lockedCount = nowLocked;
          render();
        }
      };
      paint();
      countdownTimer = setInterval(paint, 1000);
    }
  }

  /* 课上问答页：定时从本地存储刷新，保证正答率及时更新 */
  if (db.session.role === 'teacher' && page === 'live') {
    liveTimer = setInterval(() => {
      if (!location.hash.startsWith('#/teacher/live')) return;
      const top = window.scrollY;
      db = loadDb();
      render();
      window.scrollTo(0, top);
    }, 4000);
  }
}

/* ---------------- 事件委托 ---------------- */

/* 思维导图缩放：直接改 DOM，避免 render 重建丢失滚动位置 */
function applyMindmapZoom(newScale) {
  ui.mmScale = Math.max(0.4, Math.min(3, Number(newScale) || 1));
  const scroll = document.querySelector('.mindmap-scroll');
  if (!scroll) return;
  const stage = scroll.querySelector('.mm-stage');
  const canvas = scroll.querySelector('.mindmap-canvas');
  if (!canvas) return;
  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;
  canvas.style.transform = `scale(${ui.mmScale})`;
  if (stage) {
    stage.style.width = Math.ceil(w * ui.mmScale) + 'px';
    stage.style.height = Math.ceil(h * ui.mmScale) + 'px';
  }
  const label = document.querySelector('.mm-zoom-label');
  if (label) label.textContent = Math.round(ui.mmScale * 100) + '%';
}

/* Ctrl/⌘ + 滚轮以指针为中心缩放导图；普通滚轮仍用于滚动 */
document.addEventListener('wheel', event => {
  if (!event.ctrlKey && !event.metaKey) return;
  const scroll = event.target.closest('.mindmap-scroll');
  if (!scroll) return;
  const canvas = scroll.querySelector('.mindmap-canvas');
  if (!canvas) return;
  event.preventDefault();
  const rect = scroll.getBoundingClientRect();
  const stage = scroll.querySelector('.mm-stage');
  const oldScale = Number(ui.mmScale) || 1;
  const mx = event.clientX - rect.left + scroll.scrollLeft;
  const my = event.clientY - rect.top + scroll.scrollTop;
  const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
  const newScale = Math.max(0.4, Math.min(3, +(oldScale * factor).toFixed(3)));
  if (newScale === oldScale) return;
  ui.mmScale = newScale;
  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;
  canvas.style.transform = `scale(${newScale})`;
  if (stage) {
    stage.style.width = Math.ceil(w * newScale) + 'px';
    stage.style.height = Math.ceil(h * newScale) + 'px';
  }
  const ratio = newScale / oldScale;
  scroll.scrollLeft = mx * ratio - (event.clientX - rect.left);
  scroll.scrollTop = my * ratio - (event.clientY - rect.top);
  const label = document.querySelector('.mm-zoom-label');
  if (label) label.textContent = Math.round(newScale * 100) + '%';
}, { passive: false });

document.addEventListener('click', async event => {
  const target = event.target.closest('[data-act]');
  if (!target) return;
  const act = target.dataset.act;
  const id = target.dataset.id;

  switch (act) {
    case 'logout':
      logout();
      break;
    case 'create-class':
      createClass();
      break;
    case 'switch-class':
      switchClass(id);
      break;
    case 'reset-demo':
      ui.resetConfirmOpen = true;
      render();
      break;
    case 'close-reset-confirm':
      ui.resetConfirmOpen = false;
      render();
      break;
    case 'confirm-reset':
      ui.resetConfirmOpen = false;
      resetDemo();
      break;
    case 'open-scan':
      openScan();
      break;
    case 'close-scan':
      closeScan();
      break;
    case 'scan-manual':
      scanToManual();
      break;
    case 'open-create-course':
      openCreateCourse();
      break;
    case 'close-create-course':
      closeCreateCourse();
      break;
    case 'create-course':
      createCourse();
      break;

    case 'switch-student-course':
      switchStudentCourse(id);
      break;
    case 'open-practice-item':
      openPracticeItem(target.dataset.kind, id, target.dataset.course);
      break;
    case 'start-practice-item':
      startPracticeItem(target.dataset.kind, id, target.dataset.course);
      break;

    case 'wrong-course':
      switchWrongCourse(id);
      break;
    case 'toggle-wrong':
      toggleWrongSelection(id);
      break;
    case 'select-all-wrong':
      selectAllWrongQuestions();
      break;
    case 'clear-wrong':
      clearWrongSelection();
      break;
    case 'export-wrong-pdf':
      exportWrongPdf();
      break;
    case 'start-redo':
      startWrongRedo();
      break;
    case 'start-redo-all':
      startAllWrongRedo();
      break;
    case 'wrong-to-practice':
      openWrongPractice();
      break;
    case 'redo-option':
      setRedoOption(id, Number(target.dataset.index));
      break;
    case 'submit-redo':
      submitRedo();
      break;
    case 'exit-redo':
      exitRedo();
      break;

    case 'select-chapter': {
      const chapter = chapterOf(id);
      ui.chapterId = id;
      ui.sectionId = chapter.sections[0].id;
      render();
      break;
    }
    case 'select-section':
      ui.sectionId = id;
      render();
      break;
    case 'toggle-node': {
      ui.mmCollapsed = ui.mmCollapsed || {};
      const isCollapsed = ui.mmCollapsed[id] !== false;
      ui.mmCollapsed[id] = !isCollapsed;
      render();
      break;
    }
    case 'toggle-mm-edit':
      ui.mmEdit = !ui.mmEdit;
      ui.editingNode = null;
      render();
      break;
    case 'mm-zoom': {
      const dir = target.dataset.dir;
      let s = Number(ui.mmScale) || 1;
      if (dir === 'in') s = Math.min(3, +(s * 1.2).toFixed(3));
      else if (dir === 'out') s = Math.max(0.4, +(s / 1.2).toFixed(3));
      else s = 1;
      applyMindmapZoom(s);
      if (dir === 'reset') {
        const sc = document.querySelector('.mindmap-scroll');
        if (sc) { sc.scrollLeft = 0; sc.scrollTop = 0; }
      }
      break;
    }
    case 'select-ai-map': {
      const card = aiMindmapCard(id);
      if (!card || (db.session.role === 'student' && card.reviewStatus !== 'reviewed')) break;
      ui.activeAiMapId = id;
      ui.aiMapEditId = null;
      ui.editingAiNode = null;
      ui.aiDrawerPoint = null;
      render();
      break;
    }
    case 'export-ai-map-pdf':
      exportAiMindmapPdf(id);
      break;
    case 'toggle-mm-panel': {
      ui.mmPanelOpen = ui.mmPanelOpen !== true;
      render();
      break;
    }
    case 'toggle-ai-chapter': {
      ui.aiChapterOpen = ui.aiChapterOpen || {};
      ui.aiChapterOpen[id] = ui.aiChapterOpen[id] !== true;
      render();
      break;
    }
    case 'toggle-ai-tree-node': {
      ui.aiTreeCollapsed = ui.aiTreeCollapsed || {};
      const isCollapsed = ui.aiTreeCollapsed[id] !== false;
      ui.aiTreeCollapsed[id] = !isCollapsed;
      render();
      break;
    }
    case 'toggle-ai-map-node': {
      ui.aiMapCollapsed = ui.aiMapCollapsed || {};
      const isCollapsed = ui.aiMapCollapsed[id] !== false;
      ui.aiMapCollapsed[id] = !isCollapsed;
      render();
      break;
    }
    case 'open-ai-point': {
      const card = aiMindmapCard(target.dataset.map);
      if (!card || (db.session.role === 'student' && card.reviewStatus !== 'reviewed')) break;
      ui.aiDrawerPoint = { mapId: card.id, pointId: id };
      render();
      break;
    }
    case 'close-ai-point':
      ui.aiDrawerPoint = null;
      render();
      break;
    case 'toggle-ai-map-edit':
      if (db.session.role !== 'teacher' || !aiMindmapCard(id)) break;
      ui.activeAiMapId = id;
      ui.aiMapEditId = ui.aiMapEditId === id ? null : id;
      ui.editingAiNode = null;
      render();
      break;
    case 'edit-ai-mm-node':
      if (db.session.role !== 'teacher') break;
      ui.editingAiNode = { mapId: target.dataset.map, type: target.dataset.type, id };
      render();
      break;
    case 'add-ai-mm-node':
      if (db.session.role !== 'teacher') break;
      ui.editingAiNode = { mapId: target.dataset.map, type: target.dataset.type, parentId: target.dataset.parent };
      render();
      break;
    case 'close-ai-mm-modal':
      ui.editingAiNode = null;
      render();
      break;
    case 'save-ai-mm-node':
      saveAiMindmapNode();
      break;
    case 'review-ai-map':
      reviewAiMindmap(id);
      break;
    case 'edit-mm-node':
      ui.editingNode = { type: target.dataset.type, id: target.dataset.id };
      render();
      break;
    case 'add-mm-node':
      ui.editingNode = { type: target.dataset.type, parentId: target.dataset.parent };
      render();
      break;
    case 'close-mm-modal':
      ui.editingNode = null;
      render();
      break;
    case 'save-mm-node':
      saveMindmapNode();
      break;
    case 'open-point':
      ui.drawerPointId = id;
      render();
      break;
    case 'close-drawer':
      ui.drawerPointId = null;
      render();
      break;

    case 'ask-from-point': {
      const point = P(id);
      ui.drawerPointId = null;
      ui.prefillMessage = point
        ? `老师，我对「${point.title}」这部分还不太理解，能再讲讲吗？（课件第 ${point.page} 页）`
        : '';
      location.hash = '#/student/messages';
      render();
      break;
    }

    case 'open-upload':
      document.getElementById('ppt-input')?.click();
      break;
    case 'open-exam-upload':
      document.getElementById('exam-input')?.click();
      break;
    case 'open-exam':
      openExam(id);
      break;
    case 'confirm-exam':
      confirmExam();
      break;
    case 'batch-objective':
      batchObjective(target.dataset.mode);
      break;
    case 'tb-tab':
      ui.tbTab = target.dataset.tab;
      render();
      break;
    case 'toggle-ex-select':
      toggleExerciseSelect(id);
      break;
    case 'ex-group':
      toggleExerciseGroup(id);
      break;
    case 'ex-difficulty':
      toggleExerciseDifficulty(target.dataset.level);
      break;
    case 'clear-ex':
      clearExerciseSelection();
      break;
    case 'smart-recommend-ex':
      applyRecommendedExercises();
      break;
    case 'select-all-ex':
      selectAllExercises();
      break;
    case 'distribute-exercises':
      distributeExercises();
      break;
    case 'toggle-ex-target':
      toggleExTarget(id);
      break;
    case 'ex-due-shift': {
      const hours = Number(target.dataset.hours) || 72;
      ui.exDueAt = Date.now() + hours * 3600 * 1000;
      render();
      break;
    }
    case 'toggle-review-point':
      toggleReviewPoint(id);
      break;
    case 'remove-review-point':
      removeReviewPoint(id);
      break;
    case 'clear-review-list':
      clearReviewList();
      break;
    case 'open-review-point':
      openReviewPoint(id);
      break;
    case 'close-review-point':
      closeReviewPoint();
      break;
    case 'wrong-point-filter':
      ui.wrongPointFilter = id || '';
      render();
      break;
    case 'submit-exercise':
      submitExercise(id);
      break;
    case 'demo-generate':
      runGeneration('机器学习基础（新）.pptx', ui.genChapterId || db.mindMap[0]?.id);
      break;
    case 'studio-scroll':
      document.getElementById(target.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      break;

    case 'edit-question':
      openQuestionEditor(id);
      break;
    case 'save-question': {
      const form = document.getElementById('question-form');
      if (!form) break;
      const data = {
        qid: form.dataset.qid,
        stem: form.querySelector('[name="stem"]').value.trim(),
        score: form.querySelector('[name="score"]').value,
        answer: form.querySelector('[name="answer"]:checked')?.value
      };
      const q = Q(data.qid);
      if (q.type === 'single') {
        data.options = q.options.map((_, i) => form.querySelector(`[name="option-${i}"]`).value.trim());
        if (data.answer === undefined) {
          toast('请选择正确答案');
          break;
        }
      }
      if (!data.stem) {
        toast('题干不能为空');
        break;
      }
      saveQuestionEditor(data);
      break;
    }
    case 'close-modal':
      closeQuestionEditor();
      break;

    case 'publish':
      openPublishModal(id, target.dataset.mode);
      break;

    case 'edit-schedule':
      openScheduleModal(id);
      break;

    case 'close-publish':
      closePublishModal();
      break;

    case 'publish-set-duration': {
      const input = document.getElementById('publish-duration');
      if (input) input.value = target.dataset.min;
      const on = document.getElementById('publish-whole-on');
      if (on) on.checked = true;
      if (ui.publishDraft) { ui.publishDraft.wholeOn = true; ui.publishDraft.duration = target.dataset.min; }
      break;
    }

    case 'publish-set-qduration': {
      const input = document.getElementById('publish-qduration');
      if (input) input.value = target.dataset.sec;
      const on = document.getElementById('publish-per-on');
      if (on) on.checked = true;
      if (ui.publishDraft) { ui.publishDraft.perOn = true; ui.publishDraft.qDuration = target.dataset.sec; }
      break;
    }

    case 'publish-qtype':
      if (ui.publishDraft) {
        savePublishBuilderInputs();
        ui.publishDraft.builderType = target.dataset.type || 'single';
        render();
      }
      break;

    case 'publish-add-question':
      addPublishCustomQuestion();
      break;

    case 'publish-remove-question':
      removePublishCustomQuestion(target.dataset.index);
      break;

    case 'publish-due-shift': {
      const input = document.getElementById('publish-due');
      if (input) {
        const hours = Number(target.dataset.hours) || 72;
        input.value = toLocalInputValue(Date.now() + hours * 3600 * 1000);
      }
      break;
    }

    case 'publish-toggle-nodue': {
      const input = document.getElementById('publish-due');
      if (input) input.disabled = target.checked;
      break;
    }

    case 'confirm-publish': {
      const draft = ui.publishDraft;
      if (!draft) break;
      const isEdit = !!draft.assignmentId;
      const assignment = isEdit ? A(draft.assignmentId) : null;
      const mode = isEdit ? (assignment && assignment.mode) : draft.mode;

      if (mode === 'quiz') {
        const wholeOn = !!document.getElementById('publish-whole-on')?.checked;
        const perOn = !!document.getElementById('publish-per-on')?.checked;
        const duration = wholeOn ? Number(document.getElementById('publish-duration')?.value) : null;
        const qDuration = perOn ? Number(document.getElementById('publish-qduration')?.value) : null;
        if (wholeOn && (!duration || duration < 1)) { toast('请输入有效的整场时长'); break; }
        if (perOn && (!qDuration || qDuration < 5)) { toast('每题限时至少 5 秒'); break; }
        if (isEdit) {
          if (updateAssignmentSchedule(draft.assignmentId, { duration, qDuration }) !== false) closePublishModal();
        } else {
          publishQuestion(draft.qid, mode, { duration, qDuration, customQuestions: draft.customQuestions });
          closePublishModal();
        }
      } else {
        const noDue = !!document.getElementById('publish-nodue')?.checked;
        let dueAt = null;
        if (!noDue) {
          const val = document.getElementById('publish-due')?.value;
          dueAt = val ? new Date(val).getTime() : 0;
          if (!dueAt || dueAt <= Date.now()) { toast('截止时间需晚于当前时间'); break; }
        }
        if (isEdit) {
          if (updateAssignmentSchedule(draft.assignmentId, { noDue, dueAt }) !== false) closePublishModal();
        } else {
          publishQuestion(draft.qid, mode, { noDue, dueAt, customQuestions: draft.customQuestions });
          closePublishModal();
        }
      }
      break;
    }

    case 'open-exam-builder':
      openExamBuilder(id);
      break;
    case 'close-exam-builder':
      closeExamBuilder();
      break;
    case 'eb-toggle':
      examBuilderToggleQuestion(id);
      break;
    case 'eb-remove':
      examBuilderRemoveQuestion(target.dataset.idx);
      break;
    case 'eb-ocr-confirm':
      examBuilderConfirmOcr(target.dataset.idx);
      break;
    case 'eb-ocr-remove':
      examBuilderRemoveOcr(target.dataset.idx);
      break;
    case 'eb-ai-gen':
      examBuilderAiGenerate();
      break;
    case 'eb-ocr-pick': {
      const fi = document.getElementById('eb-ocr-file');
      if (fi) fi.click();
      break;
    }
    case 'eb-publish':
      examBuilderPublish();
      break;

    case 'preview-question':
      openTutor(id);
      break;

    case 'practice-tab':
      ui.practiceTab = target.dataset.tab;
      ui.practiceItem = null;
      render();
      break;
    case 'learn-tab':
      switchLearnTab(target.dataset.tab);
      break;
    case 'viz-open':
      openPhysicsVisualization(id);
      break;
    case 'viz-close':
      closePhysicsVisualization();
      break;
    case 'viz-reset':
      resetPhysicsVisualization(id);
      break;
    case 'viz-release':
      releasePhysicsVisualization(id);
      break;
    case 'viz-withdraw':
      if (confirm('确定撤回这个公式可视化吗？学生端将立即隐藏。')) withdrawPhysicsVisualization(id);
      break;
    case 'learn-stat':
      openLearnStat(target.dataset.kind);
      break;
    case 'self-check-set':
      setSelfCheck(target.dataset.point, target.dataset.status);
      break;
    case 'self-check-filter':
      setSelfCheckFilter(target.dataset.filter);
      break;
    case 'self-check-toggle':
      toggleSelfCheckNode(target.dataset.key);
      break;
    case 'self-check-reset':
      resetSelfCheck();
      break;
    case 'ppt-page':
      gotoPptPage(target.dataset.page);
      break;
    case 'ai-section':
      setAiSection(target.dataset.id);
      break;
    case 'ai-chapter':
      setAiChapter(target.dataset.id);
      break;
    case 'open-courseware':
      openCoursewareAt(target.dataset.page);
      break;
    case 'teacher-ppt-preview':
      openTeacherPpt();
      break;
    case 'teacher-ppt-page':
      gotoTeacherPptPage(target.dataset.page);
      break;
    case 'close-teacher-ppt':
      closeTeacherPpt();
      break;

    /* 幻灯片原图浏览 */
    case 'slide-deck-content':
      break;
    case 'open-slide-deck': {
      const ds = target.dataset;
      if (ds.releaseId) {
        const release = currentDeckReleases().find(r => r.id === ds.releaseId);
        if (!release) { toast('课件发放记录不存在'); break; }
        if (db.session.role === 'student' && release.scheduledAt > Date.now()) {
          toast('还没到老师设置的发放时间');
          break;
        }
        await openDeckReleaseViewer(release);
        break;
      }
      releaseSlideDeckAssets();
      ++slideDeckLoadToken;
      const pageStart = ds.pageStart ? Number(ds.pageStart) : undefined;
      const pageEnd = ds.pageEnd ? Number(ds.pageEnd) : undefined;
      ui.slideDeck = {
        id: ds.id || db.courseId,
        kind: 'static',
        page: pageStart || Number(ds.page) || 1,
        pageStart, pageEnd,
        title: ds.title || undefined
      };
      render();
      break;
    }
    case 'close-slide-deck':
      closeSlideDeckViewer();
      break;
    case 'slide-deck-page': {
      if (ui.slideDeck) {
        const b = slideDeckBounds() || { lo: 1, hi: 1 };
        ui.slideDeck.page = Math.max(b.lo, Math.min(b.hi, Number(target.dataset.page) || b.lo));
        render();
      }
      break;
    }
    case 'slide-deck-prev': {
      if (ui.slideDeck) {
        const b = slideDeckBounds(); if (b) { ui.slideDeck.page = Math.max(b.lo, (ui.slideDeck.page || b.lo) - 1); render(); }
      }
      break;
    }
    case 'slide-deck-next': {
      if (ui.slideDeck) {
        const b = slideDeckBounds(); if (b) { ui.slideDeck.page = Math.min(b.hi, (ui.slideDeck.page || b.lo) + 1); render(); }
      }
      break;
    }
    case 'slide-deck-fullscreen': {
      const stage = document.getElementById('sd-stage');
      if (stage) {
        if (!document.fullscreenElement) stage.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
      break;
    }

    /* 课件发放 */
    case 'open-deck-release-modal':
      ui.deckReleaseDraft = {};
      render();
      break;
    case 'edit-deck-release':
      ui.deckReleaseDraft = { id: target.dataset.id };
      render();
      break;
    case 'close-deck-release':
      if (ui.deckReleaseDraft && ui.deckReleaseDraft.busy) { toast('课件正在解析，请稍候'); break; }
      ui.deckReleaseDraft = null;
      render();
      break;
    case 'dr-quick': {
      const input = document.getElementById('dr-scheduled');
      if (!input) break;
      const mode = target.dataset.mode;
      const d = new Date();
      if (mode === 'today18') { d.setHours(18, 0, 0, 0); if (d.getTime() < Date.now()) d.setDate(d.getDate() + 1); }
      else if (mode === 'tomorrow08') { d.setDate(d.getDate() + 1); d.setHours(8, 0, 0, 0); }
      else if (mode === 'tomorrow') { d.setDate(d.getDate() + 1); }
      else if (mode === 'plus1d') { const cur = input.value ? new Date(input.value) : new Date(); d.setTime(cur.getTime() + 86400000); }
      input.value = toLocalInputValue(d.getTime());
      break;
    }
    case 'confirm-deck-release': {
      if (ui.deckReleaseDraft && ui.deckReleaseDraft.busy) break;
      const editId = target.dataset.edit || '';
      const title = (document.getElementById('dr-title') || {}).value || '';
      const lessonDate = (document.getElementById('dr-lesson-date') || {}).value || '';
      const scheduledVal = (document.getElementById('dr-scheduled') || {}).value || '';
      const note = (document.getElementById('dr-note') || {}).value || '';
      const fileInput = document.getElementById('dr-file');
      const file = fileInput && fileInput.files ? fileInput.files[0] : null;
      const scheduledAt = scheduledVal ? new Date(scheduledVal).getTime() : Date.now();
      if (!String(title).trim()) { toast('请填写课件标题'); break; }
      if (!normalizeLessonDate(lessonDate)) { toast('请选择正确的上课日期'); break; }
      if (!Number.isFinite(scheduledAt)) { toast('请选择正确的发放时间'); break; }
      if (!editId && !file) { toast('请选择要上传的 .pptx 课件'); break; }
      if (ui.deckReleaseDraft) ui.deckReleaseDraft.busy = true;
      target.disabled = true;
      target.textContent = editId ? '保存中…' : '解析并发放中…';
      try {
        if (editId) {
          updateDeckRelease(editId, { title, lessonDate, scheduledAt, note });
        } else {
          await createDeckRelease({
            file, title, lessonDate, scheduledAt, note,
            onProgress: info => {
              const el = document.getElementById('dr-progress');
              if (!el) return;
              if (info.phase === 'slides') el.textContent = `正在真实解析 PPTX：${info.current}/${info.total} 页`;
              else if (info.phase === 'done') el.textContent = '解析完成，正在保存课件…';
              else el.textContent = '正在读取 PPTX 文件…';
            }
          });
        }
        ui.deckReleaseDraft = null;
        render();
        toast(editId ? '已更新课件发放' : '课件已按设定时间发放');
      } catch (err) {
        if (ui.deckReleaseDraft) ui.deckReleaseDraft.busy = false;
        target.disabled = false;
        target.textContent = editId ? '保存修改' : '解析并确认发放';
        toast(err && err.message ? err.message : '课件处理失败', 4200);
      }
      break;
    }
    case 'delete-deck-release': {
      if (!confirm('确定删除这条课件发放记录吗？上传的独立课件也会一并删除。')) break;
      try {
        await deleteDeckRelease(target.dataset.id);
        render();
        toast('已删除课件发放');
      } catch (err) {
        toast(err && err.message ? err.message : '删除失败');
      }
      break;
    }

    case 'save-point-pages':
      savePointPages();
      break;
    case 'qa-tab':
      ui.qaTab = target.dataset.tab;
      ui.activeMessageId = null;
      ui.activeAiQuestionId = null;
      render();
      break;

    case 'open-ai-question':
      openAiQuestion(id);
      break;
    case 'toggle-ai-reviewed':
      toggleAiReviewed(id);
      break;
    case 'ai-home-send':
      sendAiHome();
      break;
    case 'ai-suggest':
      askAiHome(target.dataset.text);
      break;
    case 'ai-home-mode':
      setAiHomeMode(target.dataset.mode);
      break;
    case 'ai-home-hint':
      askHint(Number(target.dataset.level), ui.aiHomeQuestionId);
      break;
    case 'ai-home-tutor-send':
      sendAiHomeTutor();
      break;

    /* AI 模型设置 */
    case 'open-llm-settings':
      openLlmSettings();
      break;
    case 'close-llm-settings':
      closeLlmSettings();
      break;
    case 'llm-preset':
      applyLlmPreset(target.dataset.key);
      break;
    case 'llm-toggle-key':
      toggleLlmKeyVisibility();
      break;
    case 'llm-save':
      saveLlmSettings();
      break;
    case 'llm-clear':
      clearLlmSettingsAction();
      break;
    case 'llm-test':
      testLlmConnection();
      break;
    case 'llm-vision-test':
      testLlmVisionConnection();
      break;

    /* 账号与数据管理 */
    case 'open-account-settings':
      openAccountSettings();
      break;
    case 'close-account-settings':
      closeAccountSettings();
      break;
    case 'export-backup':
      exportBackup();
      break;
    case 'remove-student':
      askStudentAction('remove', id);
      break;
    case 'reset-student-pass':
      askStudentAction('reset', id);
      break;
    case 'close-student-action':
      closeStudentAction();
      break;
    case 'confirm-student-action':
      confirmStudentAction();
      break;

    case 'start-assignment':
      startAssignment(id);
      break;
    case 'ask-assignment': {
      const assignment = A(id);
      if (assignment && assignment.questionIds.length) openTutor(assignment.questionIds[0]);
      break;
    }

    case 'select-option': {
      const qid = id;
      const index = Number(target.dataset.index);
      selectOption(qid, index);
      break;
    }

    case 'remove-answer-image':
      removeAnswerImage(target.dataset.kind, id, target.dataset.idx);
      break;
    case 'preview-image':
      openPreviewImage(target.dataset.src);
      break;
    case 'close-preview':
      closePreviewImage();
      break;

    case 'jump': {
      const el = document.getElementById(`q-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      break;
    }

    case 'submit-assignment':
      submitAssignment(id);
      break;

    /* 自主练习 */
    case 'practice-course':
      ui.practiceCourse = id; ui.practicePoint = ''; ui.practiceWrongOnly = false; render(); break;
    case 'practice-point':
      ui.practicePoint = id; ui.practiceWrongOnly = false; render(); break;
    case 'practice-wrong-focus':
      ui.practiceWrongOnly = !ui.practiceWrongOnly; ui.practicePoint = ''; render(); break;
    case 'practice-difficulty':
      ui.practiceDifficulty = target.dataset.level || ''; render(); break;
    case 'practice-source':
      ui.practiceSource = id; render(); break;
    case 'practice-start':
      if (ui.practiceSource === 'ai') buildPracticeAi();
      else if (ui.practiceSource === 'mixed') buildPracticeMixed();
      else buildPracticeExam();
      break;
    case 'practice-option':
      setPracticeOption(id, Number(target.dataset.index)); break;
    case 'submit-practice':
      submitPractice(); break;
    case 'open-practice-record':
      openPracticeRecord(id); break;
    case 'exit-practice':
      exitPractice(); break;

    case 'open-tutor':
      openTutor(id);
      break;
    case 'open-point-from-tutor':
      ui.tutorQuestionId = null;
      ui.drawerPointId = id;
      render();
      break;
    case 'close-tutor':
      closeTutor();
      break;
    case 'ai-hint':
      askHint(Number(target.dataset.level));
      break;
    case 'tutor-send': {
      const input = document.getElementById('tutor-input');
      if (!input) break;
      const text = input.value.trim();
      if (!text) break;
      askTutor(text);
      break;
    }

    case 'open-review':
      openReview(id);
      break;
    case 'review-filter':
      ui.reviewFilter = target.dataset.tab;
      render();
      break;
    case 'batch-adopt-reviews':
      batchAdoptReviews();
      break;
    case 'quick-score':
      quickScore(target.dataset.score);
      break;
    case 'quick-comment':
      quickComment(target.dataset.text);
      break;
    case 'save-review': {
      const scoreInput = document.getElementById('review-score');
      const commentInput = document.getElementById('review-comment');
      if (!scoreInput || !commentInput || !ui.reviewDraft) break;
      ui.reviewDraft.score = scoreInput.value;
      ui.reviewDraft.comment = commentInput.value;
      saveReview();
      break;
    }

    case 'open-message':
      openMessage(id);
      break;
    case 'send-reply': {
      const input = document.getElementById(`reply-input-${id}`);
      if (!input) break;
      sendReply(id, input.value);
      break;
    }
    case 'reopen-reply':
      reopenReply(id);
      break;
    case 'send-message': {
      const body = document.getElementById('msg-body');
      const question = document.getElementById('msg-question');
      const anon = document.getElementById('msg-anon');
      const teacher = document.getElementById('msg-teacher');
      if (!body) break;
      sendMessage({
        body: body.value,
        questionId: question ? question.value : '',
        anonymous: !!(anon && anon.checked),
        addressedTo: teacher ? teacher.value : ''
      });
      break;
    }

    default:
      break;
  }
});

/* 主观题输入：保存但不重绘，避免丢失焦点 */
document.addEventListener('input', event => {
  const el = event.target;
  if (ui.examBuilder && el.dataset && el.dataset.ebField === 'title') { ui.examBuilder.title = el.value; return; }
  if (el.dataset && el.dataset.vizParam && el.dataset.vizId) {
    paintPhysicsVisualization(el.dataset.vizId);
    return;
  }
  if (ui.publishDraft && el.id === 'publish-duration') ui.publishDraft.duration = el.value;
  if (ui.publishDraft && el.id === 'publish-qduration') ui.publishDraft.qDuration = el.value;
  if (el.dataset && el.dataset.act === 'redo-short' && el.dataset.id) {
    setRedoShort(el.dataset.id, el.value);
  }
  if (el.dataset && (el.dataset.act === 'short-input' || el.dataset.act === 'fill-input') && el.dataset.id) {
    if (el.dataset.act === 'fill-input') setFillAnswer(el.dataset.id, el.value);
    else setShortAnswer(el.dataset.id, el.value);
    const assignmentId = parseHash()[2];
    const assignment = A(assignmentId);
    if (assignment) {
      const count = assignment.questionIds.filter(answered).length;
      const badge = document.querySelector('.card-head .badge');
      if (badge) badge.textContent = `${count} / ${assignment.questionIds.length}`;
      assignment.questionIds.forEach((qid, index) => {
        const dot = document.querySelectorAll('.ans-dot')[index];
        if (dot) dot.classList.toggle('done', answered(qid));
      });
    }
  }
  if (el.dataset && el.dataset.act === 'ex-short-input' && el.dataset.id) {
    if (!ui.exerciseDraft) ui.exerciseDraft = {};
    const exId = el.dataset.id;
    const cur = ui.exerciseDraft[exId];
    ui.exerciseDraft[exId] = (cur && typeof cur === 'object')
      ? { text: el.value, images: cur.images || [] }
      : { text: el.value, images: [] };
  }
  if (el.dataset && el.dataset.act === 'practice-short' && el.dataset.id) {
    setPracticeShort(el.dataset.id, el.value);
  }
});

/* 照片作答：文件选择后压缩入库，不重绘以保留输入焦点 */
document.addEventListener('change', event => {
  const el = event.target;
  if (ui.examBuilder && el.dataset && el.dataset.ebField) { examBuilderSetField(el.dataset.ebField, el.value); render(); return; }
  if (el.id === 'eb-ocr-file' && el.files && el.files.length) { ocrQuestionsFromFiles(el.files); el.value = ''; return; }
  if (ui.publishDraft && (el.id === 'publish-whole-on' || el.id === 'publish-per-on')) {
    if (el.id === 'publish-whole-on') ui.publishDraft.wholeOn = el.checked;
    else ui.publishDraft.perOn = el.checked;
    return;
  }
  if (el.id === 'practice-count') {
    const v = Math.max(1, Math.min(10, Number(el.value) || 5));
    ui.practiceCount = v;
    el.value = v;
    return;
  }
  if (el.dataset && el.dataset.act === 'ex-due-change') {
    const ts = el.value ? new Date(el.value).getTime() : 0;
    if (ts && ts > Date.now()) ui.exDueAt = ts;
    return;
  }
  if (el.dataset && el.dataset.act === 'answer-file' && el.files && el.files.length) {
    handleAnswerFiles(el.files, el.dataset.kind, el.dataset.id);
    el.value = '';
  }
});

/* 回车发送 AI 追问 */
document.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.id === 'tutor-input') {
    event.preventDefault();
    const text = event.target.value.trim();
    if (text) askTutor(text);
  }
  if (event.key === 'Enter' && event.target.id === 'ai-home-input') {
    event.preventDefault();
    sendAiHome();
  }
  if (event.key === 'Enter' && event.target.id === 'ai-home-tutor-input') {
    event.preventDefault();
    sendAiHomeTutor();
  }
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && event.target.classList.contains('reply-input')) {
    event.preventDefault();
    sendReply(event.target.dataset.messageId, event.target.value);
  }
});

/* 课件文件选择 */
document.addEventListener('change', event => {
  if (event.target.dataset && event.target.dataset.vizFixed) {
    setPhysicsVisualizationFixed(event.target.dataset.vizFixed, event.target.value);
    return;
  }
  if (event.target.id === 'viz-section-filter') {
    ui.vizSectionFilter = event.target.value || 'all';
    render();
    return;
  }
  if (event.target.id === 'ai-map-filter') {
    ui.aiMapFilter = event.target.value || 'all';
    ui.aiMapEditId = null;
    ui.editingAiNode = null;
    ui.aiDrawerPoint = null;
    render();
    return;
  }
  if (event.target.id === 'mindmap-scope') {
    setMindmapScope(event.target.value);
    return;
  }
  if (event.target.id === 'mindmap-range-from' || event.target.id === 'mindmap-range-to') {
    setMindmapRange(event.target.dataset.side, event.target.value);
    return;
  }
  if (event.target.id === 'self-check-scope') {
    setSelfCheckScope(event.target.value);
    return;
  }
  if (event.target.id === 'ai-page-select') {
    setAiPage(event.target.value);
    return;
  }
  if (event.target.id === 'ai-home-question-select') {
    setAiHomeQuestion(event.target.value);
    return;
  }
  if (event.target.id === 'backup-input') {
    importBackup(event.target.files && event.target.files[0]);
    return;
  }
  if (event.target.id === 'dr-file') {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const title = document.getElementById('dr-title');
    if (title && !title.value.trim()) title.value = file.name.replace(/\.pptx$/i, '');
    const info = document.getElementById('dr-file-info');
    if (info) info.textContent = `已选择：${file.name} · ${(file.size / 1024 / 1024).toFixed(2)}MB；点击确认后将真实解析每页内容。`;
    return;
  }
  if (event.target.id === 'ppt-chapter-select') {
    ui.genChapterId = event.target.value;
    return;
  }
  if (event.target.id === 'ppt-input') {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    runGeneration(file.name, ui.genChapterId || db.mindMap[0]?.id);
  }
  if (event.target.id === 'exam-input') {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    runExamAnnotation(file.name);
  }
  if (event.target.id === 'class-switch') {
    switchClass(event.target.value);
  }
  if (event.target.id === 'course-switch') {
    switchCourse(event.target.value);
  }
  if (event.target.id === 'student-course-switch') {
    switchStudentCourse(event.target.value);
  }
});

/* 登录表单提交 */
document.addEventListener('submit', event => {
  if (event.target.id === 'password-form') {
    event.preventDefault();
    savePasswordChange(event.target);
    return;
  }
  if (event.target.id === 'join-form') {
    event.preventDefault();
    submitJoinForm();
    return;
  }
  if (event.target.id !== 'login-form') return;
  event.preventDefault();
  const user = document.getElementById('login-user');
  const pass = document.getElementById('login-pass');
  doLogin(user ? user.value : '', pass ? pass.value : '');
});

window.addEventListener('hashchange', render);

/* 其他标签页提交后，课上问答立即刷新 */
window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY) return;
  if (!location.hash.startsWith('#/teacher/live')) return;
  db = loadDb();
  render();
});

/* 登录态持久化：无论是否带 join 参数都先恢复有效会话，仅主动「退出登录」才清除；
   未登录的扫码用户仍通过 pendingJoin 在登录后自动入班。 */
const joinQuery = new URLSearchParams(location.search).get('join');
if (joinQuery) ui.pendingJoin = joinQuery.trim();

let restoredRole = null;
const s = db.session || {};
if (s.role === 'teacher' && s.teacherId && TEACHERS.some(t => t.id === s.teacherId)) {
  restoredRole = 'teacher';
  const teacher = TEACHERS.find(t => t.id === s.teacherId);
  const owned = coursesOfTeacher(teacher.id);
  const target = owned.some(c => c.id === db.courseId) ? db.courseId : teacher.courseId;
  if (db.courseId !== target) useCourse(db, target);
} else if (s.role === 'student' && s.userId) {
  restoredRole = 'student';
}

if (restoredRole) {
  const startHash = restoredRole === 'teacher'
    ? '#/teacher/studio'
    : (studentClassIds().length ? '#/student/learn' : '#/student/join');
  history.replaceState(null, '', startHash);
} else {
  db.session.role = null;
  db.session.userId = null;
  db.session.teacherId = null;
  saveDb();
  history.replaceState(null, '', '#/login');
}
/* 首次进入补 2 张章节导图示例卡片，保证卡片罗列不为空 */
ensureSeedAiMindMaps();
/* 历史 dataURL 作答图片迁入 IndexedDB，完成后自动重绘 */
migrateAnswerImagesToIdb();
render();
