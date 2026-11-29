/* ============================================================
 * 业务动作：登录、课件生成、发布、作答、批改、问答
 * ============================================================ */

async function doLogin(username, password) {
  const user = String(username || '').trim().toLowerCase();
  /* 口令不落地明文：对输入实时计算 SHA-256，与 accounts.js 中的 passHash 比对 */
  let passHash;
  try {
    passHash = await hashPassword(password);
  } catch (e) {
    showLoginError('当前环境不支持本地校验，请用现代浏览器通过 localhost 或文件方式打开');
    return;
  }

  const teacher = TEACHERS.find(t => t.username === user);
  if (teacher) {
    if (passHash !== accountPassHash(teacher)) {
      showLoginError('密码错误，请重新输入');
      return;
    }
    showLoginError('');
    loginAs('teacher', teacher.id);
    return;
  }

  const student = STUDENTS.find(s => s.username === user);
  if (student) {
    if (passHash !== accountPassHash(student)) {
      showLoginError('密码错误，请重新输入');
      return;
    }
    showLoginError('');
    loginAs('student', student.id);
    return;
  }

  showLoginError('账号不存在，请检查输入或联系管理员');
}

function showLoginError(message) {
  const el = document.getElementById('login-error');
  if (!el) return;
  el.textContent = message;
  if (message) {
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }
}

/* ---------------- 思维导图订正 ---------------- */

/** 归一化导图章节范围：返回 { ids, i, j, from, to }，自动校正起止顺序并回写 ui */
function resolveMindmapRange() {
  const ids = (db.mindMap || []).map(ch => ch.id);
  let from = ui.mmRangeFrom && ids.includes(ui.mmRangeFrom) ? ui.mmRangeFrom : ids[0];
  let to = ui.mmRangeTo && ids.includes(ui.mmRangeTo) ? ui.mmRangeTo : ids[ids.length - 1];
  let i = ids.indexOf(from);
  let j = ids.indexOf(to);
  if (i > j) {
    [from, to] = [to, from];
    [i, j] = [j, i];
  }
  ui.mmRangeFrom = from;
  ui.mmRangeTo = to;
  return { ids, i, j, from, to };
}

function setMindmapScope(scope) {
  const next = scope || 'all';
  ui.mmCollapsed = ui.mmCollapsed || {};
  if (next === 'range') {
    const { ids, i, j } = resolveMindmapRange();
    ui.mmScope = `range:${ids[i]}:${ids[j]}`;
    for (let k = i; k <= j; k++) ui.mmCollapsed[ids[k]] = false;
  } else {
    ui.mmScope = next;
    if (next.startsWith('ch:')) ui.mmCollapsed[next.slice(3)] = false;
    if (next.startsWith('sec:')) {
      const sectionId = next.slice(4);
      const chapter = (db.mindMap || []).find(ch =>
        (ch.sections || []).some(sec => sec.id === sectionId));
      if (chapter) ui.mmCollapsed[chapter.id] = false;
      ui.mmCollapsed[sectionId] = false;
    }
  }
  render();
}

/** 调整章节范围的起始章或结束章 */
function setMindmapRange(side, chapterId) {
  if (side === 'from') ui.mmRangeFrom = chapterId;
  else if (side === 'to') ui.mmRangeTo = chapterId;
  setMindmapScope('range');
}

function saveMindmapNode() {
  const form = document.getElementById('mm-form');
  const node = ui.editingNode;
  if (!form || !node) return;
  const read = name => {
    const el = form.querySelector(`[name="${name}"]`);
    return el ? el.value.trim() : '';
  };
  const title = read('title');

  if (!title) {
    toast('请填写标题');
    return;
  }

  if (node.type === 'chapter') {
    const chapter = chapterOf(node.id);
    if (!chapter) return;
    chapter.title = title;
  } else if (node.type === 'section') {
    if (node.id) {
      const section = sectionOf(node.id);
      if (!section) return;
      section.title = title;
    } else {
      const chapter = chapterOf(node.parentId);
      if (!chapter) return;
      chapter.sections.push({
        id: `sec-${db.courseId}-${Date.now()}`,
        title,
        points: []
      });
    }
  } else if (node.type === 'point') {
    const formulas = read('formulas').split('\n').map(line => line.trim()).filter(Boolean);
    const page = Number(read('page')) || 1;
    const summary = read('summary');
    const excerpt = read('excerpt');

    if (node.id) {
      const point = P(node.id);
      if (!point) return;
      point.title = title;
      point.page = page;
      if (formulas.length) point.formulas = formulas;
      if (summary) point.summary = summary;
      if (excerpt) point.excerpt = excerpt;
    } else {
      const section = sectionOf(node.parentId);
      if (!section) return;
      const id = `p-${db.courseId}-${Date.now()}`;
      db.points.push({
        id,
        sectionId: section.id,
        title,
        page,
        formulas: formulas.length ? formulas : ['见教材原文'],
        params: [],
        summary: summary || '教师补充的知识点，请结合教材原文阅读。',
        excerpt: excerpt || '教师补充内容，暂无教材原文摘录。'
      });
      section.points.push(id);
    }
  }

  ui.editingNode = null;
  saveDb();
  render();
  toast('已保存，学生端知识导图同步更新');
}

function saveAiMindmapNode() {
  if (db.session.role !== 'teacher') return;
  const form = document.getElementById('ai-mm-form');
  const node = ui.editingAiNode;
  const card = node ? aiMindmapCard(node.mapId) : null;
  if (!form || !node || !card) return;
  const read = name => {
    const input = form.querySelector(`[name="${name}"]`);
    return input ? input.value.trim() : '';
  };
  const title = read('title');
  if (!title) {
    toast('请填写标题');
    return;
  }

  if (node.type === 'chapter') {
    card.title = title;
  } else if (node.type === 'section') {
    if (node.id) {
      const section = card.sections.find(item => item.id === node.id);
      if (!section) return;
      section.title = title;
    } else {
      card.sections.push({ id: `${card.id}-sec-${Date.now()}`, title, points: [] });
    }
  } else if (node.type === 'point') {
    const formulas = read('formulas').split('\n').map(line => line.trim()).filter(Boolean);
    const page = Number(read('page')) || 1;
    const summary = read('summary');
    const excerpt = read('excerpt');
    if (node.id) {
      const found = aiMindmapPoint(card, node.id);
      if (!found) return;
      const point = found.point;
      point.title = title;
      point.page = page;
      if (formulas.length) point.formulas = formulas;
      if (summary) point.summary = summary;
      if (excerpt) point.excerpt = excerpt;
    } else {
      const section = card.sections.find(item => item.id === node.parentId);
      if (!section) return;
      section.points.push({
        id: `${card.id}-point-${Date.now()}`,
        title,
        page,
        formulas: formulas.length ? formulas : ['见课件原文'],
        params: [],
        summary: summary || '教师补充的知识点，请结合课件原文阅读。',
        excerpt: excerpt || '教师补充内容，暂无课件原文摘录。',
        example: ''
      });
    }
  } else return;

  const wasReviewed = card.reviewStatus === 'reviewed';
  card.reviewStatus = 'pending';
  card.reviewedBy = '';
  card.reviewedAt = null;
  ui.editingAiNode = null;
  ui.aiDrawerPoint = null;
  saveDb();
  render();
  toast(wasReviewed ? '修改已保存，该卡已转为待复核，学生端暂时隐藏' : '修改已保存，请完成教师复核');
}

function reviewAiMindmap(id) {
  if (db.session.role !== 'teacher') return;
  const card = aiMindmapCard(id);
  if (!card) return;
  if (card.reviewStatus === 'reviewed') {
    toast('该章节导图已完成复核');
    return;
  }
  card.reviewStatus = 'reviewed';
  card.reviewedBy = currentTeacher().name;
  card.reviewedAt = Date.now();
  ui.aiMapEditId = null;
  ui.editingAiNode = null;
  saveDb();
  render();
  toast(`「${card.title}」已完成复核，学生端现在可以查看`);
}

function loginAs(role, accountId) {
  db.session.role = role;
  if (role === 'teacher') {
    const teacher = TEACHERS.find(t => t.id === accountId) || TEACHERS[0];
    db.session.teacherId = teacher.id;
    db.session.userId = teacher.id;
    /* 优先回到上次使用的本人课程（含自建课程） */
    const owned = coursesOfTeacher(teacher.id);
    const last = owned.some(c => c.id === db.courseId) ? db.courseId : teacher.courseId;
    useCourse(db, last);
    const first = classesOfCourse()[0];
    db.session.classId = first ? first.id : null;
  } else {
    const student = STUDENTS.find(s => s.id === accountId) || STUDENTS[0];
    db.session.userId = student.id;
    /* 恢复该学生自己的入班状态，而不是沿用上一个账号的班级 */
    db.studentClassId = (db.studentClasses || {})[student.id] || null;
    const lastCourseId = db.courseId;
    useCourse(db, 'math');
    ui.learnTab = 'map';
    ui.pptPage = null;
    const pending = ui.pendingJoin;
    ui.pendingJoin = '';
    if (pending && joinClass(pending)) {
      /* 扫码进入：登录后自动加入对应班级 */
    } else if (myClass()) {
      const joined = studentCourses();
      if (joined.length) {
        const active = joined.find(c => c.courseId === lastCourseId) || joined[0];
        useCourse(db, active.courseId);
      }
    } else {
      db.studentClassId = null;
    }
  }
  ui.chapterId = db.mindMap[0]?.id || null;
  ui.sectionId = db.mindMap[0]?.sections[0]?.id || null;
  ui.mmCollapsed = {};
  ui.mmScope = 'all';
  ui.mmRangeFrom = null;
  ui.mmRangeTo = null;
  ui.mmEdit = false;
  ui.editingNode = null;
  resetAiMindmapUi();
  saveDb();
  const fallback = role === 'teacher' ? '#/teacher/studio' : (studentClassIds().length ? '#/student/learn' : '#/student/join');
  location.hash = fallback;
  render();
  const cls = role === 'teacher' ? currentClass() : myClass();
  if (cls && role === 'student') toast(`已进入 ${cls.name}`, 2200);
}

function logout() {
  stopScan();
  ui.scanOpen = false;
  ui.courseModalOpen = false;
  ui.courseDraftCode = '';
  db.session.role = null;
  db.session.userId = null;
  saveDb();
  location.hash = '#/login';
  render();
}

/* ---------------- 班级创建、切换与加入 ---------------- */

function switchClass(id) {
  const cls = (db.classes || []).find(c => c.id === id);
  if (!cls || !courseClassIds().includes(id)) return;
  db.session.classId = cls.id;
  ui.activeSubmissionId = null;
  ui.reviewDraft = null;
  ui.activeExamId = null;
  ui.activeMessageId = null;
  ui.reviewPointId = null;
  ui.exTargets = null;
  saveDb();
  render();
  toast(`已切换到 ${cls.name}`);
}

function createClass() {
  const input = document.getElementById('class-name');
  const majorInput = document.getElementById('class-major');
  const name = input ? input.value.trim() : '';
  const major = (majorInput ? majorInput.value.trim() : '') || '未分专业';
  if (!name) {
    toast('请填写班级名称');
    return;
  }
  let code;
  do {
    code = `CLS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  } while ((db.classes || []).some(c => c.code === code));

  const id = `cls-${Date.now()}`;
  db.classes.push({
    id,
    name,
    major,
    code,
    createdAt: '今天'
  });
  /* 行政班创建后自动开设到当前课程 */
  const data = db.courses[db.courseId];
  if (data) {
    data.classIds = Array.isArray(data.classIds) ? data.classIds : [];
    if (!data.classIds.includes(id)) data.classIds.push(id);
  }
  db.session.classId = id;
  saveDb();
  render();
  toast(`已创建 ${name}，班级号 ${code}`, 3600);
}

/* ---------------- 创建课程与切换课程 ---------------- */

function suggestCourseCode() {
  const prefix = (db.course.code || 'NEW-101').split('-')[0].toUpperCase();
  const used = new Set(Object.values(db.courses || {}).map(c => (c.course.code || '').toUpperCase()));
  let number = 101;
  while (used.has(`${prefix}-${number}`) && number < 999) number++;
  return `${prefix}-${number}`;
}

function openCreateCourse() {
  if (db.session.role !== 'teacher') return;
  ui.courseModalOpen = true;
  ui.courseDraftCode = suggestCourseCode();
  render();
}

function closeCreateCourse() {
  ui.courseModalOpen = false;
  ui.courseDraftCode = '';
  render();
}

function createCourse() {
  if (db.session.role !== 'teacher') return;
  const name = (document.getElementById('course-name')?.value || '').trim();
  const code = (document.getElementById('course-code')?.value || '').trim().toUpperCase();
  const classInput = (document.getElementById('course-class')?.value || '').trim();
  const majorInput = (document.getElementById('course-major')?.value || '').trim();
  const templateId = document.querySelector('input[name="course-template"]:checked')?.value || 'math';
  const template = (db.courses || {})[templateId];

  if (!name) { toast('请填写课程名称'); return; }
  if (!/^[A-Z]{2,8}-\d{2,4}$/.test(code)) { toast('课程代码格式如 MATH-102'); return; }
  if (!template) { toast('请选择内容模板'); return; }
  if (Object.values(db.courses || {}).some(c => (c.course.code || '').toUpperCase() === code)) {
    toast('课程代码已存在，请换一个');
    return;
  }

  const targetIds = [...document.querySelectorAll('input[name="course-classes"]:checked')]
    .map(el => el.value)
    .filter(id => (db.classes || []).some(c => c.id === id));
  if (!targetIds.length && !classInput) {
    toast('请至少选择一个班级');
    return;
  }

  const newId = `course-${Date.now().toString(36)}`;

  /* 可选：同时新建行政班并开设本课程 */
  if (classInput) {
    let newCode;
    do {
      newCode = `CLS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    } while ((db.classes || []).some(c => c.code === newCode));
    const newClassId = `cls-${Date.now()}`;
    db.classes.push({
      id: newClassId,
      name: classInput,
      major: majorInput || '未分专业',
      code: newCode,
      createdAt: '今天'
    });
    targetIds.push(newClassId);
  }

  const firstClass = (db.classes || []).find(c => c.id === targetIds[0]);

  db.courses[newId] = {
    course: {
      name,
      code,
      className: firstClass ? firstClass.name : `${name} 2401 班`,
      teacher: currentTeacher().name,
      teacherId: db.session.teacherId
    },
    classIds: targetIds,
    courseware: { ...clone(template.courseware), fileName: `${name}课件.pptx` },
    mindMap: clone(template.mindMap),
    aiMindMaps: [],
    points: clone(template.points),
    questions: clone(template.questions),
    assignments: clone(template.assignments).map(a => (
      a.mode === 'homework'
        ? { ...a, dueAt: Date.now() + 3 * 24 * 3600 * 1000 }
        : a
    )),
    examPapers: [],
    textbook: clone(template.textbook),
    distributed: []
  };

  useCourse(db, newId);
  db.session.classId = targetIds[0];
  ui.chapterId = db.mindMap[0]?.id || null;
  ui.sectionId = db.mindMap[0]?.sections[0]?.id || null;
  ui.mmCollapsed = {};
  ui.mmScope = 'all';
  ui.mmRangeFrom = null;
  ui.mmRangeTo = null;
  ui.mmEdit = false;
  ui.editingNode = null;
  resetAiMindmapUi();
  ui.drawerPointId = null;
  ui.activeSubmissionId = null;
  ui.reviewDraft = null;
  ui.activeExamId = null;
  ui.activeMessageId = null;
  ui.activeAiQuestionId = null;
  ui.courseModalOpen = false;
  ui.courseDraftCode = '';
  saveDb();

  if (!location.hash.startsWith('#/teacher/')) location.hash = '#/teacher/studio';
  render();
  toast(`课程「${name}」已创建，开设到 ${targetIds.length} 个班级`, 3600);
}

function switchCourse(id) {
  if (db.session.role !== 'teacher' || !id || id === db.courseId) return;
  if (!coursesOfTeacher().some(c => c.id === id)) return;
  useCourse(db, id);
  const first = classesOfCourse()[0];
  db.session.classId = first ? first.id : null;
  ui.chapterId = db.mindMap[0]?.id || null;
  ui.sectionId = db.mindMap[0]?.sections[0]?.id || null;
  ui.mmCollapsed = {};
  ui.mmScope = 'all';
  ui.mmRangeFrom = null;
  ui.mmRangeTo = null;
  ui.mmEdit = false;
  ui.editingNode = null;
  resetAiMindmapUi();
  ui.drawerPointId = null;
  ui.activeSubmissionId = null;
  ui.reviewDraft = null;
  ui.activeExamId = null;
  ui.activeMessageId = null;
  ui.activeAiQuestionId = null;
  ui.reviewPointId = null;
  ui.exTargets = null;
  ui.vizActiveId = null;
  ui.vizSectionFilter = 'all';
  saveDb();
  render();
  toast(`已切换到「${db.course.name}」`);
}

function joinClass(code) {
  const value = String(code || '').trim().toUpperCase();
  const cls = (db.classes || []).find(c => c.code.toUpperCase() === value);
  if (!cls) return false;
  /* 一个班级号对应一个行政班，入班后自动获得该班开设的全部课程 */
  setStudentClass(cls.id);
  const offered = studentCourses();
  const active = offered.find(c => c.courseId === db.courseId) || offered[0];
  if (active) useCourse(db, active.courseId);
  saveDb();
  return true;
}

/** 学生切换到已加入的另一门课程 */
function switchStudentCourse(courseId, silent) {
  const cls = classOfCourseForStudent(courseId);
  if (!cls) {
    toast('还没有加入这门课程，请先用班级号加入');
    return;
  }
  if (db.courseId === courseId && db.studentClassId === cls.id) return;
  useCourse(db, courseId);
  setStudentClass(cls.id);
  ui.chapterId = db.mindMap[0]?.id || null;
  ui.sectionId = db.mindMap[0]?.sections[0]?.id || null;
  ui.mmCollapsed = {};
  ui.mmScope = 'all';
  ui.mmRangeFrom = null;
  ui.mmRangeTo = null;
  ui.mmEdit = false;
  ui.mmScale = 1;
  ui.editingNode = null;
  resetAiMindmapUi();
  ui.drawerPointId = null;
  ui.practiceItem = null;
  ui.prefillMessage = '';
  ui.aiHomeChat = [];
  ui.aiHomeMode = 'textbook';
  ui.aiHomeQuestionId = null;
  ui.aiPage = null;
  ui.aiSection = null;
  ui.aiPagePicked = false;
  ui.redo = null;
  ui.wrongSelected = [];
  ui.wrongPointFilter = '';
  ui.wrongCourseId = courseId;
  ui.pptPage = null;
  ui.selfCheckFilter = 'all';
  ui.selfCheckScope = 'all';
  ui.selfCheckCollapsed = {};
  ui.vizActiveId = null;
  if (courseId !== 'physics' && ui.learnTab === 'visual') ui.learnTab = 'map';
  saveDb();
  render();
  if (!silent) toast(`已切换到「${db.course.name}」`);
}

/* ---------------- 学生课件 PPT ---------------- */

function switchLearnTab(tab) {
  ui.learnTab = tab === 'visual' && db.courseId === 'physics'
    ? 'visual'
    : (tab === 'ppt' ? 'ppt' : (tab === 'check' ? 'check' : 'map'));
  render();
}

/* ---------------- 大学物理 · 定一动三可视化发放 ---------------- */

function currentVisualizationReleases() {
  if (!Array.isArray(db.visualizationReleases)) db.visualizationReleases = [];
  return db.visualizationReleases;
}

function openPhysicsVisualization(id) {
  if (db.courseId !== 'physics') return;
  const model = physicsVizModel(id);
  if (!model) return;
  const released = currentVisualizationReleases().some(r => r.modelId === id);
  if (db.session.role === 'student' && !released) { toast('老师还没有发放这个可视化'); return; }
  if (db.session.role !== 'student' && db.session.role !== 'teacher') return;
  physicsVizState(model);
  ui.drawerPointId = null;
  ui.vizActiveId = id;
  render();
}

function closePhysicsVisualization() {
  ui.vizActiveId = null;
  render();
}

function resetPhysicsVisualization(id) {
  const model = physicsVizModel(id);
  if (!model) return;
  ui.vizValues[id] = physicsVizDefaults(model);
  ui.vizFixed[id] = model.variables[model.variables.length - 1].key;
  render();
}

function setPhysicsVisualizationFixed(id, key) {
  const model = physicsVizModel(id);
  if (!model || !model.variables.some(v => v.key === key)) return;
  physicsVizState(model);
  ui.vizFixed[id] = key;
  render();
}

function releasePhysicsVisualization(id) {
  if (db.session.role !== 'teacher' || db.courseId !== 'physics') return;
  const model = physicsVizModel(id);
  if (!model) return;
  const list = currentVisualizationReleases();
  if (list.some(r => r.modelId === id)) { toast('这个可视化已经发放'); return; }
  list.unshift({
    id: `${db.courseId}-viz-${Date.now()}`,
    courseId: db.courseId,
    modelId: id,
    pointId: model.pointId,
    releasedAt: Date.now(),
    teacherId: currentTeacher().id,
    teacherName: currentTeacher().name
  });
  saveDb();
  render();
  toast(`已发放「${model.title}」，学生端现在可见`, 2800);
}

function withdrawPhysicsVisualization(id) {
  if (db.session.role !== 'teacher' || db.courseId !== 'physics') return;
  const list = currentVisualizationReleases();
  const index = list.findIndex(r => r.modelId === id);
  if (index < 0) return;
  const model = physicsVizModel(id);
  list.splice(index, 1);
  if (ui.vizActiveId === id) ui.vizActiveId = null;
  saveDb();
  render();
  toast(`已撤回「${model?.title || '可视化'}」，学生端已隐藏`);
}

/** 思维导图学习概览：回到导图、练习或自我检测 */
function openLearnStat(kind) {
  const scrollToLearnCard = () => {
    const tabs = document.querySelector('.learn-tabs');
    const card = tabs && tabs.closest('.card');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (kind === 'points') {
    scrollToLearnCard();
    return;
  }
  if (kind === 'practice') {
    ui.practiceTab = 'homework';
    ui.practiceItem = null;
    location.hash = '#/student/practice';
    return;
  }
  if (kind === 'mastered') {
    ui.selfCheckFilter = 'all';
    switchLearnTab('check');
    requestAnimationFrame(scrollToLearnCard);
  }
}

function setSelfCheckFilter(f) {
  ui.selfCheckFilter = f;
  render();
}

function setSelfCheckScope(scope) {
  ui.selfCheckScope = scope || 'all';
  if (scope.startsWith('ch:')) ui.selfCheckCollapsed[scope] = false;
  if (scope.startsWith('sec:')) {
    const chapter = (db.mindMap || []).find(ch =>
      (ch.sections || []).some(sec => `sec:${sec.id}` === scope));
    if (chapter) ui.selfCheckCollapsed[`ch:${chapter.id}`] = false;
    ui.selfCheckCollapsed[scope] = false;
  }
  render();
}

function toggleSelfCheckNode(key) {
  if (!key) return;
  const isCollapsed = ui.selfCheckCollapsed[key] !== false;
  ui.selfCheckCollapsed[key] = !isCollapsed;
  render();
}

/** 标记某个知识点的自我检测状态（mastered/review）；再次点同一状态则取消标记 */
function setSelfCheck(pointId, status) {
  const map = selfCheckOf(db.courseId);
  if (map[pointId] === status) delete map[pointId];
  else map[pointId] = status;
  saveDb();
  render();
}

function resetSelfCheck() {
  db.selfCheck[db.courseId] = {};
  saveDb();
  render();
  toast('已清空本课程的自我检测记录');
}

function gotoPptPage(page) {
  const target = Number(page);
  if (!target) return;
  if (!coursewarePages().some(item => item.page === target)) return;
  ui.learnTab = 'ppt';
  ui.pptPage = target;
  render();
}

/** 从知识点抽屉跳到课件对应页 */
function openCoursewareAt(page) {
  ui.drawerPointId = null;
  ui.learnTab = 'ppt';
  ui.pptPage = Number(page) || null;
  if (location.hash !== '#/student/learn') location.hash = '#/student/learn';
  render();
}

/* ---------------- 教师课件管理 ---------------- */

function openTeacherPpt(page) {
  const pages = coursewarePages();
  ui.pptPreviewPage = Number(page) || (pages[0] ? pages[0].page : 1);
  render();
}

function gotoTeacherPptPage(page) {
  const target = Number(page);
  if (!target) return;
  ui.pptPreviewPage = target;
  render();
}

function closeTeacherPpt() {
  ui.pptPreviewPage = null;
  render();
}

/** 保存教师标注的知识点课件页码 */
function savePointPages() {
  let changed = 0;
  document.querySelectorAll('[data-point-page]').forEach(input => {
    const point = P(input.dataset.pointPage);
    const value = Number(input.value);
    if (!point || !value || value === point.page) return;
    point.page = value;
    changed++;
  });
  if (!changed) {
    toast('页码没有变化');
    return;
  }
  saveDb();
  render();
  toast(`已更新 ${changed} 个知识点的课件页码，学生端同步`);
}

/** 在学生作业页右侧查看某次已完成的作业/习题 */
function openPracticeItem(kind, id, courseId) {
  if (courseId && courseId !== db.courseId) {
    const cls = classOfCourseForStudent(courseId);
    if (cls) {
      useCourse(db, courseId);
      setStudentClass(cls.id);
    }
  }
  ui.practiceItem = { kind, id };
  saveDb();
  render();
}

/** 学生作业页：开始作答某项（自动切到对应课程） */
function startPracticeItem(kind, id, courseId) {
  if (courseId && courseId !== db.courseId) {
    const cls = classOfCourseForStudent(courseId);
    if (cls) {
      useCourse(db, courseId);
      setStudentClass(cls.id);
      ui.practiceItem = null;
      saveDb();
    }
  }
  if (kind === 'exercise') {
    location.hash = `#/student/exercise/${id}`;
    render();
  } else {
    startAssignment(id);
  }
}

/* ---------------- 错题本与错题重做 ---------------- */

/** 错题本当前查看的课程 */
function currentWrongCourseId() {
  const courses = studentCourses();
  if (courses.some(c => c.courseId === ui.wrongCourseId)) return ui.wrongCourseId;
  if (courses.some(c => c.courseId === db.courseId)) return db.courseId;
  return courses[0] ? courses[0].courseId : '';
}

function switchWrongCourse(courseId) {
  if (!classOfCourseForStudent(courseId)) return;
  ui.wrongCourseId = courseId;
  ui.wrongSelected = [];
  ui.wrongPointFilter = '';
  render();
}

/** 勾选/取消勾选一道错题（只允许同一门课程） */
function toggleWrongSelection(qid) {
  const list = ui.wrongSelected || [];
  if (list.includes(qid)) {
    ui.wrongSelected = list.filter(x => x !== qid);
  } else {
    ui.wrongSelected = [...list, qid];
  }
  render();
}

function selectAllWrongQuestions() {
  const courseId = currentWrongCourseId();
  ui.wrongSelected = courseId ? studentWrongQuestions(courseId).map(w => w.qid) : [];
  render();
}

function clearWrongSelection() {
  ui.wrongSelected = [];
  render();
}

/** 为一道原题生成 n 道同知识点的 AI 变式题（举一反三） */
async function generateVariantsFor(courseId, originalQ, n) {
  const pointId = originalQ.knowledgeId || '';
  const difficulty = originalQ.difficulty || '基础';
  let res;
  try {
    res = await generateAiQuestions(courseId, pointId, difficulty, n);
  } catch (e) {
    return [];
  }
  if (!res || !res.ok || !Array.isArray(res.questions)) return [];
  return res.questions.map(vq => ({ ...vq, variantOf: originalQ.id, isOriginal: false }));
}

/** 勾选同一门课程的错题后开始变式重做：每道原题 + AI 生成的同知识点变式题 */
async function startWrongRedo() {
  const ids = (ui.wrongSelected || []).slice();
  if (!ids.length) {
    toast('请先选择要重做的错题');
    return;
  }
  const courseId = currentWrongCourseId();
  const cls = classOfCourseForStudent(courseId);
  if (!cls) {
    toast('请先加入对应课程');
    return;
  }
  useCourse(db, courseId);
  setStudentClass(cls.id);
  const originals = (db.questions || [])
    .filter(q => ids.includes(q.id))
    .map(q => ({ ...q, variantOf: null, isOriginal: true }));
  if (!originals.length) {
    toast('未找到选中的题目');
    return;
  }
  const answers = {};
  originals.forEach(q => { answers[q.id] = { text: '', images: [] }; });
  ui.redo = { courseId, questions: originals.slice(), answers, result: null, generating: true };
  ui.wrongSelected = [];
  ui.drawerPointId = null;
  saveDb();
  location.hash = '#/student/redo';
  render();

  /* 异步生成变式题：未配置模型或生成失败时优雅降级为只做原题 */
  let variants = [];
  if (llmReady()) {
    toast(`正在为 ${originals.length} 道错题生成 AI 变式题…`);
    const results = await Promise.all(originals.map(q => generateVariantsFor(courseId, q, 2)));
    variants = results.flat();
  } else {
    toast('未配置大模型，本次仅重做原题（在右上角「模型」配置后可获得举一反三变式题）');
  }
  variants.forEach(vq => { answers[vq.id] = { text: '', images: [] }; });
  ui.redo.questions = originals.concat(variants);
  ui.redo.answers = answers;
  ui.redo.generating = false;
  if (llmReady() && !variants.length) toast('AI 变式题生成失败，已仅保留原题');
  saveDb();
  render();
}

function setRedoOption(qid, index) {
  if (!ui.redo || ui.redo.result) return;
  const cur = ui.redo.answers[qid];
  ui.redo.answers[qid] = (cur && typeof cur === 'object')
    ? { text: String(index), images: cur.images || [] }
    : { text: String(index), images: [] };
  render();
}

function setRedoShort(qid, value) {
  if (!ui.redo || ui.redo.result) return;
  const cur = ui.redo.answers[qid];
  ui.redo.answers[qid] = (cur && typeof cur === 'object') ? { text: value, images: cur.images || [] } : { text: value, images: [] };
}

function exitRedo() {
  ui.redo = null;
  location.hash = '#/student/wrong';
  render();
}

async function submitRedo() {
  const redo = ui.redo;
  if (!redo || redo.result || redo.generating) return;
  const questions = Array.isArray(redo.questions) ? redo.questions.filter(Boolean) : [];
  if (!questions.length) return;
  const missing = questions.filter(q => !answerHasContent(redo.answers[q.id]));
  if (missing.length) {
    toast(`还有 ${missing.length} 道题未作答`);
    return;
  }

  const items = [];
  for (const q of questions) {
    if (!Number.isFinite(q.score)) q.score = q.type === 'single' ? 5 : 10;
    const value = redo.answers[q.id];
    let score, review = null;
    if (q.type === 'single') {
      const t = answerText(value).trim();
      score = (t !== '' && Number(t) === q.answer) ? q.score : 0;
    } else {
      review = await gradeShortAnswerLLM(q, answerText(value), answerImages(value));
      score = review.score;
    }
    items.push({ qid: q.id, score, max: q.score, answer: value, review });
  }
  const total = items.reduce((sum, item) => sum + item.score, 0);
  const max = items.reduce((sum, item) => sum + item.max, 0);

  redo.result = { total, max, items };
  if (!Array.isArray(db.redoRecords)) db.redoRecords = [];
  db.redoRecords.unshift({
    id: `redo-${Date.now()}`,
    courseId: redo.courseId,
    at: nowStamp(),
    items
  });
  saveDb();
  render();
  toast(`重做完成，得分 ${total} / ${max}`);
}

function submitJoinForm() {
  const input = document.getElementById('join-code');
  const code = input ? input.value : '';
  if (!joinClass(code)) {
    toast('班级号不存在，请检查后重试');
    return;
  }
  location.hash = '#/student/learn';
  render();
  toast(`已加入 ${myClass() ? myClass().name : '班级'}`, 2600);
}

/* ---------------- 课件发放 ---------------- */

function currentDeckReleases() {
  if (!Array.isArray(db.deckReleases)) db.deckReleases = [];
  return db.deckReleases;
}

async function createDeckRelease(opts) {
  const file = opts.file;
  const title = String(opts.title || '').trim();
  const lessonDate = normalizeLessonDate(opts.lessonDate);
  const scheduledAt = Number(opts.scheduledAt);
  if (!file) throw new Error('请选择要上传的 .pptx 课件');
  if (!title) throw new Error('请填写课件标题');
  if (!lessonDate) throw new Error('请选择正确的上课日期');
  if (!Number.isFinite(scheduledAt) || scheduledAt <= 0) throw new Error('请选择正确的发放时间');

  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const deckKey = `${db.courseId}-deck-${stamp}`;
  let stored = false;
  try {
    const parsed = await pptxParseFile(file, opts.onProgress);
    if (!parsed.slides.length) throw new Error('这份 PPTX 没有可发放的幻灯片');
    await deckStorePut(deckKey, parsed);
    stored = true;
    const item = {
      id: `${db.courseId}-rel-${stamp}`,
      courseId: db.courseId,
      kind: 'pptx',
      deckKey,
      deckId: deckKey,
      title,
      fileName: file.name,
      slideCount: parsed.slides.length,
      lessonDate,
      scheduledAt,
      createdAt: Date.now(),
      note: String(opts.note || '').trim()
    };
    currentDeckReleases().unshift(item);
    saveDb();
    return item;
  } catch (err) {
    if (stored) {
      try { await deckStoreDelete(deckKey); } catch (cleanupErr) { console.warn('清理未完成课件失败', cleanupErr); }
    }
    throw err;
  }
}

function updateDeckRelease(id, opts) {
  const list = currentDeckReleases();
  const item = list.find(r => r.id === id);
  if (!item) throw new Error('课件发放记录不存在');
  const title = String(opts.title == null ? item.title : opts.title).trim();
  const lessonDate = normalizeLessonDate(opts.lessonDate == null ? item.lessonDate : opts.lessonDate);
  const scheduledAt = opts.scheduledAt == null ? item.scheduledAt : Number(opts.scheduledAt);
  if (!title) throw new Error('课件标题不能为空');
  if (!lessonDate) throw new Error('请选择正确的上课日期');
  if (!Number.isFinite(scheduledAt) || scheduledAt <= 0) throw new Error('请选择正确的发放时间');
  item.title = title;
  item.lessonDate = lessonDate;
  item.scheduledAt = scheduledAt;
  if (opts.note != null) item.note = String(opts.note).trim();
  saveDb();
  return item;
}

async function deleteDeckRelease(id) {
  const list = currentDeckReleases();
  const idx = list.findIndex(r => r.id === id);
  if (idx < 0) return false;
  const item = list[idx];
  if (item.kind === 'pptx' && item.deckKey) await deckStoreDelete(item.deckKey);
  list.splice(idx, 1);
  saveDb();
  return true;
}

/* ---------------- 扫码加入班级 ---------------- */

let scanStream = null;
let scanTimer = null;
let scanRaf = null;
let scanHintTimer = null;
let jsQrPromise = null;

function openScan() {
  if (db.session.role !== 'student') return;
  ui.scanOpen = true;
  render();
  startScan();
}

function closeScan() {
  ui.scanOpen = false;
  stopScan();
  render();
}

function scanToManual() {
  ui.scanOpen = false;
  stopScan();
  location.hash = '#/student/join';
  render();
}

function stopScan() {
  if (scanTimer) {
    clearInterval(scanTimer);
    scanTimer = null;
  }
  if (scanHintTimer) {
    clearTimeout(scanHintTimer);
    scanHintTimer = null;
  }
  if (scanRaf) {
    cancelAnimationFrame(scanRaf);
    scanRaf = null;
  }
  if (scanStream) {
    scanStream.getTracks().forEach(track => track.stop());
    scanStream = null;
  }
}

/** 只更新提示文字，不重绘，避免摄像头反复重启 */
function setScanHint(text, isError, halt) {
  const hint = document.getElementById('scan-hint');
  if (hint) {
    hint.textContent = text;
    hint.classList.toggle('danger', !!isError);
  }
  if (halt) stopScan();
}

function startScan() {
  const video = document.getElementById('scan-video');
  if (!video) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setScanHint('当前浏览器不支持摄像头扫码，请改用班级号加入', true, true);
    return;
  }
  /* 摄像头授权长时间无响应时给出兜底提示 */
  scanHintTimer = setTimeout(() => {
    if (ui.scanOpen && !scanStream) {
      setScanHint('摄像头没有画面，请检查浏览器权限，或改用班级号加入', true, false);
    }
  }, 8000);
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
    .then(stream => {
      if (scanHintTimer) {
        clearTimeout(scanHintTimer);
        scanHintTimer = null;
      }
      if (!ui.scanOpen) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      scanStream = stream;
      video.srcObject = stream;
      video.play().catch(() => {});
      setScanHint('正在识别二维码…');
      startDecode(video);
    })
    .catch(() => {
      if (scanHintTimer) {
        clearTimeout(scanHintTimer);
        scanHintTimer = null;
      }
      setScanHint('无法打开摄像头，请检查浏览器权限，或改用班级号加入', true, true);
    });
}

function startDecode(video) {
  if (scanTimer) {
    clearInterval(scanTimer);
    scanTimer = null;
  }
  if (scanRaf) {
    cancelAnimationFrame(scanRaf);
    scanRaf = null;
  }

  let detector = null;
  if ('BarcodeDetector' in window) {
    try {
      detector = new window.BarcodeDetector({ formats: ['qr_code'] });
    } catch (err) {
      detector = null;
    }
  }

  if (detector) {
    scanTimer = setInterval(() => {
      if (!ui.scanOpen) return;
      detector.detect(video)
        .then(codes => {
          if (codes && codes.length) onScanResult(codes[0].rawValue);
        })
        .catch(() => {});
    }, 400);
    return;
  }

  loadJsQr().then(ok => {
    if (!ok) {
      setScanHint('扫码组件加载失败，请改用班级号加入', true, true);
      return;
    }
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const tick = () => {
      if (!ui.scanOpen) return;
      if (video.readyState === video.HAVE_ENOUGH_DATA && video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const found = window.jsQR(image.data, image.width, image.height, { inversionAttempts: 'dontInvert' });
        if (found && found.data) {
          onScanResult(found.data);
          return;
        }
      }
      scanRaf = requestAnimationFrame(tick);
    };
    scanRaf = requestAnimationFrame(tick);
  });
}

function loadJsQr() {
  if (window.jsQR) return Promise.resolve(true);
  if (jsQrPromise) return jsQrPromise;
  const sources = [
    'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
    'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js'
  ];
  jsQrPromise = new Promise(resolve => {
    let index = 0;
    const tryNext = () => {
      if (index >= sources.length) {
        jsQrPromise = null;
        resolve(false);
        return;
      }
      const script = document.createElement('script');
      script.src = sources[index++];
      script.onload = () => resolve(true);
      script.onerror = () => {
        script.remove();
        tryNext();
      };
      document.head.appendChild(script);
    };
    tryNext();
  });
  return jsQrPromise;
}

/** 从二维码内容里取出班级号：支持入班链接与纯班级号 */
function parseJoinCode(text) {
  const raw = String(text || '').trim();
  if (!raw) return '';
  const matched = raw.match(/[?&]join=([^&#]+)/i);
  if (matched) return decodeURIComponent(matched[1]).trim().toUpperCase();
  if (/^[A-Za-z]{2,8}-[A-Za-z0-9]{3,10}$/.test(raw)) return raw.toUpperCase();
  return '';
}

function onScanResult(text) {
  const code = parseJoinCode(text);
  if (!code) {
    setScanHint('没有识别到班级信息，请扫描老师提供的班级二维码', true);
    return;
  }
  if (!joinClass(code)) {
    setScanHint(`未找到班级号 ${code}，请确认二维码是否来自本课程老师`, true);
    return;
  }
  const clsName = myClass() ? myClass().name : '班级';
  stopScan();
  ui.scanOpen = false;
  location.hash = '#/student/learn';
  render();
  toast(`已加入 ${clsName}`, 2600);
}

function resetDemo() {
  resetDb();
  ui.mmScale = 1;
  location.hash = '#/login';
  render();
  toast('数据已重置');
}

/* ---------------- 课件生成 ---------------- */

const GEN_STEPS = [
  '正在读取课件文件',
  '提取章节与知识点',
  '构建知识思维导图',
  '生成课堂题目'
];

function buildAiMindmapCard(courseId, chapterId, fileName, cardId, createdAt) {
  const course = db.courses[courseId];
  const chapter = course?.mindMap.find(ch => ch.id === chapterId);
  if (!course || !chapter) return null;
  /* 课件导图按讲次组织：把教材小节按 3 节一组归并，并标注该讲在课件中的页码范围 */
  const rawSections = (chapter.sections || []).map((section, sectionIndex) => ({
    id: `${cardId}-sec-${sectionIndex}`,
    title: section.title,
    points: (section.points || []).map((pointId, pointIndex) => {
      const point = course.points.find(p => p.id === pointId);
      if (!point) return null;
      return {
        id: `${cardId}-point-${sectionIndex}-${pointIndex}`,
        title: point.title,
        page: point.page,
        formulas: clone(point.formulas || []),
        params: clone(point.params || []),
        summary: point.summary || '',
        excerpt: point.excerpt || '',
        example: point.example || ''
      };
    }).filter(Boolean)
  })).filter(section => section.points.length);
  const sections = [];
  for (let i = 0; i < rawSections.length; i += 3) {
    const group = rawSections.slice(i, i + 3);
    const pages = group
      .flatMap(section => section.points.map(point => Number(point.page) || 0))
      .filter(page => page > 0);
    const minPage = pages.length ? Math.min(...pages) : 0;
    const maxPage = pages.length ? Math.max(...pages) : 0;
    sections.push({
      id: `${cardId}-lec-${sections.length + 1}`,
      title: `第 ${sections.length + 1} 讲`,
      meta: minPage ? `P${minPage}–P${maxPage}` : '',
      points: group.flatMap(section => section.points)
    });
  }
  return {
    id: cardId,
    chapterId: chapter.id,
    title: chapter.title,
    fileName,
    createdAt,
    reviewStatus: 'pending',
    reviewedBy: '',
    reviewedAt: null,
    sections
  };
}

function runGeneration(fileName, chapterId) {
  if (db.session.role !== 'teacher') return;
  const courseId = db.courseId;
  const createdAt = Date.now();
  const generationId = `gen-${createdAt}`;
  const cardId = `ai-map-${courseId}-${createdAt}`;
  const selectedChapterId = chapterId || db.mindMap[0]?.id;
  const card = buildAiMindmapCard(courseId, selectedChapterId, fileName, cardId, createdAt);
  if (!card) {
    toast('请选择要生成导图的章节');
    return;
  }
  ui.gen = { id: generationId, step: 0, fileName, courseId, chapterId: selectedChapterId };
  render();

  GEN_STEPS.forEach((_, index) => {
    setTimeout(() => {
      if (!ui.gen || ui.gen.id !== generationId) return;
      ui.gen.step = index + 1;
      render();
    }, 650 * (index + 1));
  });

  setTimeout(() => {
    if (!ui.gen || ui.gen.id !== generationId) return;
    const course = db.courses[courseId];
    if (!course) return;
    if (!Array.isArray(course.aiMindMaps)) course.aiMindMaps = [];
    /* 同一章节只保留最新一张导图卡片：生成时先移除该章节旧卡片再追加，避免重复堆叠 */
    course.aiMindMaps = course.aiMindMaps.filter(c => c && c.chapterId !== card.chapterId);
    course.aiMindMaps.push(card);
    course.courseware.fileName = fileName;
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    course.courseware.uploadedAt = `${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    course.courseware.status = 'done';
    ui.gen = null;
    if (db.courseId === courseId) {
      db.aiMindMaps = course.aiMindMaps;
      ui.activeAiMapId = card.id;
      ui.aiMapFilter = 'all';
      ui.aiMapEditId = null;
      ui.editingAiNode = null;
    }
    saveDb();
    toast(`AI 已生成「${card.title}」章节导图，请完成教师复核`, 4000);
    render();
  }, 650 * GEN_STEPS.length + 300);
}

/**
 * 首次进入时若某门课还没有任何章节导图卡片，则根据已上传课件自动补 2 张示例卡片，
 * 保证“PPT 章节思维导图”的卡片罗列不为空。标记为已复核，师生两端均可见。
 * 已有卡片（无论用户生成还是删除后为空之外的情况）不覆盖。
 */
function ensureSeedAiMindMaps() {
  let changed = false;
  const now = Date.now();
  (SUBJECT_ORDER || []).forEach(courseId => {
    const course = db.courses && db.courses[courseId];
    if (!course) return;
    if (!Array.isArray(course.aiMindMaps)) course.aiMindMaps = [];
    /* 旧版示例卡片按教材小节组织，升级为课件讲次（含页码范围）结构 */
    course.aiMindMaps.forEach((card, index) => {
      if (!card || !String(card.id).includes('-seed-')) return;
      if ((card.sections || []).some(section => section.meta)) return;
      const rebuilt = buildAiMindmapCard(courseId, card.chapterId, card.fileName, card.id, card.createdAt);
      if (!rebuilt) return;
      rebuilt.reviewStatus = card.reviewStatus;
      rebuilt.reviewedBy = card.reviewedBy;
      rebuilt.reviewedAt = card.reviewedAt;
      course.aiMindMaps[index] = rebuilt;
      changed = true;
    });
    if (changed && db.courseId === courseId) db.aiMindMaps = course.aiMindMaps;
    if (course.aiMindMaps.length > 0) return;
    const chapters = (course.mindMap || []).slice(0, 2);
    if (!chapters.length) return;
    const reviewer = (TEACHERS.find(t => t.courseId === courseId) || {}).name || '教师';
    chapters.forEach((chapter, i) => {
      const cardId = `ai-map-${courseId}-seed-${i}`;
      const card = buildAiMindmapCard(courseId, chapter.id, course.courseware.fileName, cardId, now - i * 60000);
      if (!card) return;
      card.reviewStatus = 'reviewed';
      card.reviewedBy = reviewer;
      card.reviewedAt = now;
      course.aiMindMaps.push(card);
    });
    if (course.aiMindMaps.length && db.courseId === courseId) {
      db.aiMindMaps = course.aiMindMaps;
    }
    changed = true;
  });
  if (changed) saveDb();
  return changed;
}

/* ---------------- 题目编辑与发布 ---------------- */

function openQuestionEditor(qid) {
  ui.editQuestionId = qid;
  render();
}

function closeQuestionEditor() {
  ui.editQuestionId = null;
  render();
}

function saveQuestionEditor(form) {
  const q = Q(form.qid);
  if (!q) return;
  q.stem = form.stem;
  if (q.type === 'single') {
    q.options = form.options;
    q.answer = Number(form.answer);
  }
  q.score = Number(form.score) || q.score;
  saveDb();
  ui.editQuestionId = null;
  render();
  toast('题目已保存');
}

/**
 * 发布一场课堂问答 / 课后作业。
 * 每次发布新建一场任务，避免多场课堂问答共用同一份限时。
 * opts.customQuestions 为弹窗内现场新建的题目（尚未写入 db.questions）。
 */
function publishQuestion(qid, mode, opts) {
  const o = opts || {};
  const ids = [];
  if (qid && Q(qid)) ids.push(qid);

  const custom = Array.isArray(o.customQuestions) ? o.customQuestions : [];
  const stamp = Date.now();
  custom.forEach((raw, i) => {
    if (!raw || !String(raw.stem || '').trim()) return;
    const q = { ...raw, id: `cq-${stamp}-${i}` };
    if (!q.source) q.source = '课堂新建';
    db.questions.push(q);
    ids.push(q.id);
  });

  if (!ids.length) {
    toast('请至少选择或新建一道题目');
    return false;
  }

  const duration = mode === 'quiz' && o.duration ? clampDuration(o.duration) : null;
  const qDuration = mode === 'quiz' && o.qDuration ? clampQDuration(o.qDuration) : null;
  const dueAt = mode === 'homework' ? (o.noDue ? null : Number(o.dueAt) || null) : null;

  let note;
  if (mode === 'quiz') {
    const parts = [];
    if (duration) parts.push(`整场限时 ${duration} 分钟`);
    if (qDuration) parts.push(`每题限时 ${qDuration} 秒`);
    note = parts.length ? parts.join(' · ') : '不限时';
  } else {
    note = dueAt ? `截止 ${formatDue(dueAt)} 前提交` : '不设截止';
  }

  const publishedAt = formatToday();
  const sessionNo = db.assignments.filter(a => a.mode === 'quiz').length + 1;
  db.assignments.push({
    id: `${db.courseId}-a${stamp}`,
    mode,
    title: mode === 'quiz' ? `第 ${sessionNo} 次课堂问答` : '课后作业 · 新增题目',
    questionIds: ids,
    publishedAt,
    note,
    dueAt,
    duration,
    qDuration
  });
  saveDb();
  render();
  toast(`已发布为${mode === 'quiz' ? '课堂问答' : '课后作业'}（${ids.length} 题）`);
  return true;
}

/** 限制做题时长（分钟）取值范围：1 ~ 240 */
function clampDuration(v) {
  const n = Math.floor(Number(v));
  if (!n || n < 1) return 10;
  return Math.min(240, n);
}

/** 每题限时（秒）取值范围：5 ~ 600，非法返回 null */
function clampQDuration(v) {
  const n = Math.floor(Number(v));
  if (!n || n < 5) return null;
  return Math.min(600, n);
}

/* ============================================================
 * 考试（章节小测）：组卷 / AI 出题 / 上传识别 / 定时发布
 * ============================================================ */

function openExamBuilder(initialQuestionId) {
  const initial = initialQuestionId ? Q(initialQuestionId) : null;
  const chapter = initial && db.mindMap.find(ch =>
    (ch.sections || []).some(sec => (sec.points || []).includes(initial.knowledgeId))
  );
  ui.examBuilder = {
    questionIds: initial ? [initial.id] : [],
    pendingOcr: [],
    title: chapter ? `章节小测 · ${chapter.title}` : `章节小测 · ${formatToday()}`,
    ebOpen: '',
    ebClose: toLocalInputValue(Date.now() + 2 * 24 * 3600 * 1000),
    duration: 30,
    pointFilter: initial ? (initial.knowledgeId || '') : '',
    aiDiff: '基础',
    generating: false,
    ocrBusy: false
  };
  render();
}
function closeExamBuilder() { ui.examBuilder = null; render(); }

function examBuilderToggleQuestion(qid) {
  const eb = ui.examBuilder; if (!eb) return;
  const i = eb.questionIds.indexOf(qid);
  if (i >= 0) eb.questionIds.splice(i, 1); else eb.questionIds.push(qid);
  render();
}
function examBuilderSetField(field, value) {
  const eb = ui.examBuilder; if (!eb) return;
  if (field === 'duration') eb.duration = Math.max(0, Math.min(240, Number(value) || 0));
  else if (field === 'aiDiff') eb.aiDiff = value;
  else eb[field] = value;
}
function examBuilderRemoveQuestion(idx) {
  const eb = ui.examBuilder; if (!eb) return;
  eb.questionIds.splice(Number(idx), 1);
  render();
}
function examBuilderRemoveOcr(idx) {
  const eb = ui.examBuilder; if (!eb) return;
  eb.pendingOcr.splice(Number(idx), 1);
  render();
}

/** 确认一条 OCR 识别结果：写入题库并加入已选 */
function examBuilderConfirmOcr(idx) {
  const eb = ui.examBuilder; if (!eb) return;
  const raw = eb.pendingOcr[Number(idx)]; if (!raw) return;
  const q = normalizeOcrQuestion(raw);
  if (!q) { toast('该题信息不完整，无法加入试卷'); return; }
  db.questions.push(q);
  eb.questionIds.push(q.id);
  eb.pendingOcr.splice(Number(idx), 1);
  saveDb(); render();
  toast('已加入试卷');
}

/** AI 出题：先进入待确认列表，教师逐题审核后才写入题库并加入试卷 */
async function examBuilderAiGenerate() {
  const eb = ui.examBuilder; if (!eb || eb.generating) return;
  if (!llmReady()) { toast('请先在右上角「模型」中配置可用的大模型'); return; }
  eb.generating = true; render();
  const res = await generateAiQuestions(db.courseId, eb.pointFilter || '', eb.aiDiff, 3);
  eb.generating = false;
  if (!res.ok || !res.questions.length) { toast('AI 出题失败，请重试或检查模型配置'); render(); return; }
  res.questions.forEach(q => {
    eb.pendingOcr.push({ ...q, reviewSource: 'AI生成' });
  });
  render();
  toast(`AI 已生成 ${res.questions.length} 道待审核题，请逐题确认后加入试卷`);
}

/** 把 OCR / AI 待确认题目规范化为题库结构（容错，避免 demo 崩溃） */
function normalizeOcrQuestion(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const stem = String(raw.stem || '').trim();
  if (!stem) return null;
  let type = String(raw.type || '').toLowerCase();
  const stamp = Date.now() + Math.floor(Math.random() * 1000);
  const base = {
    id: `ocr-${stamp}`,
    stem, source: raw.reviewSource || 'OCR识别',
    knowledgeId: raw.knowledgeId || (ui.examBuilder && ui.examBuilder.pointFilter) || firstPracticePoint(db.courseId),
    difficulty: raw.difficulty || '基础'
  };
  if (type === 'judge') {
    base.type = 'judge';
    base.options = ['正确', '错误'];
    const a = raw.answer;
    base.answer = (a === 1 || a === '1' || a === true || a === '正确' || a === '对' || a === 'T') ? 0 : 1;
    base.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 5)));
    return base;
  }
  if (type === 'fill') {
    base.type = 'fill';
    base.answer = String(raw.answer != null ? raw.answer : '').trim();
    base.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 5)));
    return base;
  }
  if (type === 'short') {
    base.type = 'short';
    base.options = [];
    base.answer = null;
    base.reference = String(raw.reference != null ? raw.reference : (raw.answer || '')).trim();
    base.keywords = Array.isArray(raw.keywords) ? raw.keywords.map(k => String(k).trim()).filter(Boolean).slice(0, 8) : [];
    base.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 10)));
    return base;
  }
  /* 默认按单选题处理 */
  const options = Array.isArray(raw.options) ? raw.options.map(o => String(o).trim()).filter(Boolean) : [];
  if (options.length >= 2) {
    base.type = 'single';
    base.options = options.slice(0, 6);
    let ans = Number(raw.answer);
    if (!Number.isInteger(ans) || ans < 0 || ans >= base.options.length) ans = 0;
    base.answer = ans;
    base.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 5)));
    return base;
  }
  /* 实在识别不出选项，降级为简答题（标准答案取 answer 文本），老师可在题库里编辑 */
  base.type = 'short';
  base.options = [];
  base.answer = null;
  base.reference = String(raw.answer != null ? raw.answer : '').trim() || '（请教师补充标准答案）';
  base.keywords = [];
  base.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 10)));
  return base;
}

/** 加载 pdf.js（CDN），失败则 reject；用于把 PDF 每页渲染成图片再 OCR */
function loadPdfJs() {
  return new Promise((resolve, reject) => {
    if (window.pdfjsLib) { resolve(window.pdfjsLib); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    s.onload = () => {
      if (window.pdfjsLib) { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; resolve(window.pdfjsLib); }
      else reject(new Error('pdfjs undefined'));
    };
    s.onerror = () => reject(new Error('pdfjs load failed'));
    document.head.appendChild(s);
  });
}

/** PDF 文件 → 每页 dataURL(jpeg) */
async function pdfPagesToImages(file) {
  const lib = await loadPdfJs();
  const buf = await file.arrayBuffer();
  const pdf = await lib.getDocument({ data: buf }).promise;
  const imgs = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.6 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width; canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    imgs.push(canvas.toDataURL('image/jpeg', 0.82));
  }
  return imgs;
}

/** 上传图片 / PDF → 视觉模型识别出结构化题目，进入「待确认」列表 */
async function ocrQuestionsFromFiles(fileList) {
  const eb = ui.examBuilder; if (!eb || eb.ocrBusy) return;
  const files = Array.from(fileList || []);
  if (!files.length) return;
  if (!llmVisionReady()) { toast('请先在右上角「模型」中配置视觉模型，才能识别图片/PDF 题目'); return; }
  eb.ocrBusy = true; render();
  try {
    let images = [];
    for (const f of files) {
      if (!f.type || (!f.type.startsWith('image/') && f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name || ''))) { toast(`已跳过不支持的文件：${f.name}`); continue; }
      try {
        if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name || '')) {
          images = images.concat(await pdfPagesToImages(f));
        } else {
          images.push(await compressImageFile(f));
        }
      } catch (e) { toast(`文件读取失败：${f.name}`); }
    }
    if (!images.length) { toast('未获得可识别的图片'); return; }

    const system = `你是试卷题目识别引擎。请识别图片中的每一道题，输出严格 JSON 数组，不要任何多余文字。
每个元素结构：{"type":"single|judge|fill|short","stem":"题干完整文本","options":["A选项","B选项",...],"answer":单选/判断填正确项索引整数(从0开始；判断0=正确1=错误)，填空填答案字符串，简答填标准答案或要点字符串,"score":分值整数,"keywords":["得分关键词"],"reference":"简答题标准答案"}
要求：1. 只识别题目本身，不要解答；2. 数学公式用文本或 LaTeX（\\frac、\\sqrt 等）；3. 图片里有几道题就输出几个元素；4. 无法确定的题型填 short。`;
    const content = [{ type: 'text', text: '请识别图片中的所有题目，按约定返回 JSON 数组。' }];
    images.forEach(img => content.push({ type: 'image_url', image_url: { url: img } }));
    let res;
    try {
      res = await callLLM({ messages: [{ role: 'system', content: system }, { role: 'user', content }], useVision: true, temperature: 0.2, maxTokens: 2000 });
    } catch (e) { toast('识别失败：网络或模型错误'); return; }
    if (!res.ok) { toast('识别失败：' + (res.reason || '模型未就绪')); return; }
    const arr = parseQuestionArray(res.text).map(deepDecodeEscapes);
    if (!arr.length) { toast('未识别到有效题目，请重试或转为手动加入'); return; }
    arr.forEach(raw => {
      const stem = String(raw && raw.stem || '').trim();
      if (stem) eb.pendingOcr.push(raw);
    });
    toast(`识别到 ${eb.pendingOcr.length} 道题，请逐条确认`);
  } finally {
    eb.ocrBusy = false; render();
  }
}

/** 发布考试：校验题目与时间，写入 assignment（mode=exam） */
function examBuilderPublish() {
  const eb = ui.examBuilder; if (!eb) return;
  const ids = (eb.questionIds || []).filter(qid => Q(qid));
  if (!ids.length) { toast('请至少选择或生成一道题目'); return; }
  const closeAt = eb.ebClose ? new Date(eb.ebClose).getTime() : 0;
  if (!closeAt || closeAt <= Date.now()) { toast('收卷时间需晚于当前时间'); return; }
  let openAt = eb.ebOpen ? new Date(eb.ebOpen).getTime() : 0;
  if (openAt && openAt >= closeAt) { toast('发放时间需早于收卷时间'); return; }
  if (!openAt) openAt = null;
  const duration = eb.duration > 0 ? clampDuration(eb.duration) : null;

  const stamp = Date.now();
  const parts = [];
  parts.push(openAt ? `发放 ${formatDue(openAt)}` : '立即发放');
  parts.push(`收卷 ${formatDue(closeAt)}`);
  parts.push(duration ? `做题 ${duration} 分钟` : '不限做题时长');
  db.assignments.push({
    id: `${db.courseId}-exam-${stamp}`,
    mode: 'exam',
    title: (eb.title || '').trim() || `章节小测 · ${formatToday()}`,
    questionIds: ids,
    publishedAt: formatToday(),
    note: parts.join(' · '),
    openAt, closeAt, duration
  });
  ui.examBuilder = null;
  saveDb(); render();
  toast(`已发布考试（${ids.length} 题）`);
}

/** 暂存现场新建题表单，切换题型或刷新列表时保留录入内容 */
function savePublishBuilderInputs() {
  const draft = ui.publishDraft;
  const form = document.getElementById('publish-cq-form');
  if (!draft || !form) return;
  const values = draft.builderValues || {};
  form.querySelectorAll('[name]').forEach(el => {
    if (el.type === 'radio') {
      if (el.checked) values[el.name] = el.value;
    } else {
      values[el.name] = el.value;
    }
  });
  draft.builderValues = values;
}

/** 现场新建题目：读取发布弹窗表单，校验后加入待发布列表 */
function addPublishCustomQuestion() {
  const draft = ui.publishDraft;
  if (!draft) return;
  const form = document.getElementById('publish-cq-form');
  if (!form) return;

  const type = draft.builderType || 'single';
  const read = name => {
    const el = form.querySelector(`[name="${name}"]`);
    return el ? el.value.trim() : '';
  };
  const stem = read('cq-stem');
  if (!stem) { toast('请填写题干'); return; }

  let score = Math.floor(Number(read('cq-score')));
  if (!Number.isFinite(score) || score < 1 || score > 50) score = type === 'short' ? 10 : 5;

  const q = { type, stem, score, source: '课堂新建' };
  if (type === 'single') {
    const options = [0, 1, 2, 3].map(i => read(`cq-option-${i}`));
    if (options.some(opt => !opt)) { toast('选择题需要填写 4 个选项'); return; }
    const ansEl = form.querySelector('[name="cq-answer-single"]:checked');
    if (!ansEl) { toast('请勾选正确选项'); return; }
    q.options = options;
    q.answer = Number(ansEl.value);
    q.reference = '';
    q.keywords = [];
  } else if (type === 'judge') {
    const ansEl = form.querySelector('[name="cq-answer-judge"]:checked');
    if (!ansEl) { toast('请选择正确答案'); return; }
    q.options = JUDGE_OPTIONS.slice();
    q.answer = Number(ansEl.value);
    q.reference = '';
    q.keywords = [];
  } else if (type === 'fill') {
    const answer = read('cq-fill-answer');
    if (!answer) { toast('请填写填空题标准答案'); return; }
    q.answer = answer;
    q.options = [];
    q.reference = '';
    q.keywords = [];
  } else {
    q.type = 'short';
    q.reference = read('cq-reference');
    q.keywords = read('cq-keywords').split(/[，,、;；]/).map(s => s.trim()).filter(Boolean);
    q.options = [];
  }

  if (!Array.isArray(draft.customQuestions)) draft.customQuestions = [];
  draft.customQuestions.push(q);
  draft.builderValues = {};
  render();
  toast('已加入本次发布');
}

function removePublishCustomQuestion(index) {
  const draft = ui.publishDraft;
  if (!draft || !Array.isArray(draft.customQuestions)) return;
  const i = Number(index);
  if (!Number.isInteger(i) || i < 0 || i >= draft.customQuestions.length) return;
  savePublishBuilderInputs();
  draft.customQuestions.splice(i, 1);
  render();
}

/** 修改已发布任务的截止时间 / 做题时长 */
function updateAssignmentSchedule(assignmentId, opts) {
  const a = A(assignmentId);
  if (!a) return;
  const o = opts || {};
  if (a.mode === 'quiz') {
    a.duration = o.duration ? clampDuration(o.duration) : null;
    a.qDuration = o.qDuration ? clampQDuration(o.qDuration) : null;
    const parts = [];
    if (a.duration) parts.push(`整场限时 ${a.duration} 分钟`);
    if (a.qDuration) parts.push(`每题限时 ${a.qDuration} 秒`);
    a.note = parts.length ? parts.join(' · ') : '不限时';
  } else {
    if (o.noDue) {
      a.dueAt = null;
      a.note = '不设截止';
    } else {
      const ts = Number(o.dueAt);
      if (ts && ts > Date.now()) {
        a.dueAt = ts;
        a.note = `截止 ${formatDue(ts)} 前提交`;
      } else {
        toast('截止时间需晚于当前时间');
        return false;
      }
    }
  }
  saveDb();
  render();
  toast('任务时间已更新');
  return true;
}

/** 打开发布配置弹窗（新发布） */
function openPublishModal(qid, mode) {
  ui.publishDraft = {
    qid,
    mode,
    customQuestions: [],
    builderType: 'single',
    wholeOn: true,
    perOn: false,
    duration: 10,
    qDuration: 60
  };
  render();
}

/** 打开修改任务时间弹窗（编辑已发布任务） */
function openScheduleModal(assignmentId) {
  ui.publishDraft = { assignmentId };
  render();
}

function closePublishModal() {
  ui.publishDraft = null;
  render();
}

/* ---------------- 整卷上传与 AI 批注 ---------------- */

const EXAM_STEPS = [
  '识别试卷版面与题号',
  '切分题目并定位知识点',
  '生成逐题批注'
];

function runExamAnnotation(fileName) {
  ui.examGen = { step: 0, fileName };
  render();

  EXAM_STEPS.forEach((_, index) => {
    setTimeout(() => {
      if (!ui.examGen) return;
      ui.examGen.step = index + 1;
      render();
    }, 700 * (index + 1));
  });

  setTimeout(() => {
    if (!ui.examGen) return;
    const paper = buildUploadedExam(fileName);
    db.examPapers.unshift(paper);
    ui.examGen = null;
    ui.activeExamId = paper.id;
    saveDb();
    render();
    toast('AI 已完成整卷批注，请老师核对后发布', 3200);
  }, 700 * EXAM_STEPS.length + 300);
}

function buildUploadedExam(fileName) {
  const base = db.examPapers[0];
  const items = base.items.map((item, index) => ({
    ...clone(item),
    score: index === 0 ? item.max : Math.max(0, Math.round(item.score * 0.8))
  }));
  return {
    id: `${db.courseId}-exam-${Date.now()}`,
    classId: teacherClassId(),
    title: `${db.course.name} · 随堂测验（新上传）`,
    fileName,
    studentName: '王一',
    uploadedAt: '今天 10:26',
    status: 'pending',
    items
  };
}

function openExam(id) {
  ui.activeExamId = id;
  render();
}

/* 批量处理试卷中的客观题（选择题 + 填空题） */
function activeExam() {
  return (db.examPapers || []).find(p => p.id === ui.activeExamId) || null;
}

function batchObjective(action) {
  const paper = activeExam();
  if (!paper) return;
  if (paper.status === 'confirmed') {
    toast('该卷已确认，不能再批量批改');
    return;
  }
  const items = paper.items.filter(item => item.type !== 'short');

  if (action === 'adopt') {
    items.forEach(item => { item.score = item.aiScore !== undefined ? item.aiScore : item.score; });
    toast('已采纳 AI 对客观题的判分');
  } else if (action === 'full') {
    items.forEach(item => { item.score = item.max; });
    toast('客观题已全部设为满分');
  } else if (action === 'add') {
    const input = document.getElementById('batch-delta');
    const delta = Number(input ? input.value : 0);
    if (!delta || Number.isNaN(delta)) {
      toast('请输入要调整的分值');
      return;
    }
    items.forEach(item => {
      item.score = Math.max(0, Math.min(item.max, item.score + delta));
    });
    toast(`客观题已统一${delta > 0 ? '+' : ''}${delta} 分`);
  }

  saveDb();
  render();
}

function confirmExam() {  const paper = db.examPapers.find(p => p.id === ui.activeExamId);
  if (!paper) return;

  document.querySelectorAll('[data-exam-score]').forEach(input => {
    const item = paper.items.find(i => String(i.no) === input.dataset.examScore);
    if (!item) return;
    const value = Number(input.value);
    item.score = Math.max(0, Math.min(item.max, Number.isNaN(value) ? item.score : value));
  });
  document.querySelectorAll('[data-exam-comment]').forEach(input => {
    const item = paper.items.find(i => String(i.no) === input.dataset.examComment);
    if (!item) return;
    if (input.value.trim()) item.teacherComment = input.value.trim();
  });

  paper.status = 'confirmed';
  paper.confirmedAt = '今天 10:32';
  saveDb();
  render();
  toast('批注已确认，可投屏讲评');
}

/* ---------------- 教材例题与课后习题 ---------------- */

function toggleExerciseSelect(id) {
  const list = ui.exSelected || (ui.exSelected = []);
  const index = list.indexOf(id);
  if (index >= 0) list.splice(index, 1);
  else list.push(id);
  ui.exRecommendReason = '';
  render();
}

function toggleExerciseGroup(knowledgeId) {
  const ids = db.textbook.exercises.filter(e => e.knowledgeId === knowledgeId).map(e => e.id);
  const selected = new Set(ui.exSelected || []);
  const allIn = ids.every(id => selected.has(id));
  ids.forEach(id => (allIn ? selected.delete(id) : selected.add(id)));
  ui.exSelected = [...selected];
  ui.exRecommendReason = '';
  render();
}

function toggleExerciseDifficulty(level) {
  const ids = db.textbook.exercises.filter(e => e.difficulty === level).map(e => e.id);
  const selected = new Set(ui.exSelected || []);
  const allIn = ids.every(id => selected.has(id));
  ids.forEach(id => (allIn ? selected.delete(id) : selected.add(id)));
  ui.exSelected = [...selected];
  ui.exRecommendReason = '';
  render();
}

function clearExerciseSelection() {
  ui.exSelected = [];
  ui.exRecommendReason = '';
  render();
}

/** 按本班错题分布推荐习题：优先薄弱知识点，无数据时每个知识点推荐一道基础题 */
function recommendExercises() {
  const subs = db.submissions.filter(s => s.courseId === db.courseId && s.classId === teacherClassId());
  const wrong = {};
  subs.forEach(sub => {
    Object.entries(sub.scores || {}).forEach(([qid, score]) => {
      const q = Q(qid);
      if (!q || q.type !== 'single' || score === q.score) return;
      wrong[q.knowledgeId] = (wrong[q.knowledgeId] || 0) + 1;
    });
  });

  const weakIds = Object.entries(wrong).sort((a, b) => b[1] - a[1]).map(([kid]) => kid);
  const pool = [];
  weakIds.slice(0, 3).forEach(kid => {
    db.textbook.exercises.filter(e => e.knowledgeId === kid).forEach(e => pool.push(e.id));
  });

  if (pool.length) {
    const names = weakIds.slice(0, 3).map(kid => P(kid)?.title).filter(Boolean);
    return { ids: [...new Set(pool)].slice(0, 5), reason: `本班错题集中在：${names.join('、')}` };
  }

  const seen = new Set();
  db.textbook.exercises.forEach(e => {
    if (e.difficulty !== '基础' || seen.has(e.knowledgeId)) return;
    seen.add(e.knowledgeId);
    pool.push(e.id);
  });
  return { ids: [...new Set(pool)].slice(0, 5), reason: '本班暂无错题数据，先按知识点各推荐一道基础题' };
}

function applyRecommendedExercises() {
  const result = recommendExercises();
  if (!result.ids.length) {
    toast('暂无可推荐的习题');
    return;
  }
  ui.exSelected = result.ids;
  ui.exRecommendReason = result.reason;
  render();
  toast(`${result.reason}，已勾选 ${result.ids.length} 道`, 3600);
}

function selectAllExercises() {
  const all = db.textbook.exercises.map(e => e.id);
  ui.exSelected = (ui.exSelected || []).length === all.length ? [] : all;
  ui.exRecommendReason = '';
  render();
}

function distributeExercises() {
  const ids = ui.exSelected || [];
  if (!ids.length) {
    toast('请先选择要下发的习题');
    return;
  }
  const classIds = (ui.exTargets === null
    ? [teacherClassId()]
    : ui.exTargets.filter(id => courseClassIds().includes(id)));
  if (!classIds.length) {
    toast('请选择发放班级');
    return;
  }
  /* 读取老师设置的截止时间，无效则回退默认 3 天 */
  const dueInput = document.getElementById('ex-due');
  let dueAt = dueInput && dueInput.value ? new Date(dueInput.value).getTime() : 0;
  if (!dueAt || dueAt <= Date.now()) {
    dueAt = Date.now() + 3 * 24 * 3600 * 1000;
  }
  ui.exDueAt = dueAt;
  classIds.forEach(classId => {
    const count = db.distributed.filter(d => d.classId === classId).length;
    db.distributed.unshift({
      id: `${db.courseId}-dist-${classId}-${Date.now()}-${count}`,
      classId,
      title: `第 ${count + 1} 组练习`,
      exerciseIds: [...ids],
      distributedAt: formatToday(),
      dueAt
    });
  });
  ui.exSelected = [];
  ui.exRecommendReason = '';
  saveDb();
  render();
  toast(`已下发 ${ids.length} 道习题到 ${classIds.length} 个班级`);
}

/** 选择性发放：切换目标班级 */
function toggleExTarget(classId) {
  if (!courseClassIds().includes(classId)) return;
  const list = ui.exTargets === null ? [teacherClassId()] : ui.exTargets.slice();
  ui.exTargets = list.includes(classId) ? list.filter(id => id !== classId) : [...list, classId];
  render();
}

/* ---------------- 错题讲评清单 ---------------- */

function inReviewList(pointId) {
  return currentReviewList().some(item => item.pointId === pointId);
}

function currentReviewList() {
  return (db.reviewList || []).filter(item => item.courseId === db.courseId && item.classId === teacherClassId());
}

function toggleReviewPoint(pointId) {
  if (!Array.isArray(db.reviewList)) db.reviewList = [];
  const courseId = db.courseId;
  const classId = teacherClassId();
  const index = db.reviewList.findIndex(item => item.courseId === courseId && item.classId === classId && item.pointId === pointId);
  if (index >= 0) {
    db.reviewList.splice(index, 1);
    ui.reviewPointId = null;
    saveDb();
    render();
    toast('已移出讲评清单');
    return;
  }
  const row = (analyticsData().wrongPoints || []).find(item => item.id === pointId);
  if (!row) {
    toast('该知识点暂无可讲评的错题');
    return;
  }
  db.reviewList.unshift({
    courseId,
    classId,
    pointId,
    title: row.title,
    page: row.page,
    wrong: row.wrong,
    students: row.students,
    rate: row.rate,
    stems: row.stems
  });
  saveDb();
  render();
  toast('已加入下节课讲评清单', 2600);
}

function removeReviewPoint(pointId) {
  if (!Array.isArray(db.reviewList)) return;
  db.reviewList = db.reviewList.filter(item => !(item.courseId === db.courseId && item.classId === teacherClassId() && item.pointId === pointId));
  if (ui.reviewPointId === pointId) ui.reviewPointId = null;
  saveDb();
  render();
  toast('已移出讲评清单');
}

function clearReviewList() {
  db.reviewList = (db.reviewList || []).filter(item => !(item.courseId === db.courseId && item.classId === teacherClassId()));
  ui.reviewPointId = null;
  saveDb();
  render();
  toast('讲评清单已清空');
}

function openReviewPoint(pointId) {
  ui.reviewPointId = pointId;
  render();
}

function closeReviewPoint() {
  ui.reviewPointId = null;
  render();
}

function submitExercise(distId) {
  const dist = distributedOf(distId);
  if (!dist) return;
  if (myExerciseSubmission(distId)) {
    toast('本次习题已提交');
    return;
  }

  if (!ui.exerciseDraft) ui.exerciseDraft = {};
  const answers = {};
  let missing = 0;
  dist.exerciseIds.forEach(id => {
    const d = ui.exerciseDraft[id] || { text: '', images: [] };
    if (!answerHasContent(d)) missing++;
    answers[id] = { text: d.text || '', images: Array.isArray(d.images) ? d.images : [] };
  });
  if (missing) {
    toast(`还有 ${missing} 道题未作答`);
    return;
  }

  db.exerciseSubmissions.unshift({
    id: `exsub-${distId}`,
    courseId: db.courseId,
    classId: db.studentClassId,
    distId,
    studentId: currentStudentId(),
    studentName: currentStudent().name,
    answers,
    submittedAt: '今天 10:45',
    status: 'submitted'
  });
  saveDb();
  render();
  toast('已提交，等待老师批阅');
}

/* ---------------- 学生 AI 问答（汇总给教师端） ---------------- */

/* ---------------- 学生 AI 问答：知识点匹配（打分制） ---------------- */

// 主命中阈值：达到该分数才视为"教材覆盖"；低于则诚实返回未覆盖，不再硬塞无关知识点
const AI_MATCH_THRESHOLD = 2;

// 提问中常见的无意义词，提取关键词时忽略
const AI_STOPWORDS = new Set([
  '什么', '怎么', '怎样', '如何', '为什么', '为何', '请问', '一下', '讲讲', '解释', '说明', '介绍',
  '定义', '概念', '内容', '意思', '含义', '相关', '有关', '关于', '这个', '那个', '这些', '哪些', '哪个',
  '我', '你', '他', '她', '它', '的', '了', '和', '与', '或', '吗', '呢', '啊', '吧', '呀', '求', '证明', '判断'
]);

// 把知识点标题拆成有意义的词块（≥2字）
function splitAiTitle(t) {
  return String(t || '').split(/[·、，,（）()\s\/:：]+/).filter(w => w && w.length >= 2);
}

// 从问题文本提取关键词：中文 2~8 字连续片段 + 英文单词，去停用词去重；
// 中文片段额外生成 2/3-gram 滑动窗口，避免整句（≤8字）被当成一个长词而无法命中知识点
function extractAiKeywords(text) {
  const raw = String(text || '').toLowerCase();
  const segs = raw.match(/[\u4e00-\u9fa5]{2,8}|[a-zA-Z][a-zA-Z0-9]*/g) || [];
  const out = [], seen = new Set();
  const add = s => {
    if (!s || s.length < 2 || AI_STOPWORDS.has(s) || seen.has(s)) return;
    seen.add(s); out.push(s);
  };
  for (const s of segs) {
    add(s);
    if (/[\u4e00-\u9fa5]/.test(s)) {
      for (let n = 2; n <= 3 && n < s.length; n++) {
        for (let i = 0; i + n <= s.length; i++) add(s.slice(i, i + n));
      }
    }
  }
  return out;
}

// 汇总一个知识点的可匹配内容，分域以区分权重
function pointMatchFields(point) {
  const where = sectionTitleOfPoint(point);
  return {
    title:   [point.title, ...splitAiTitle(point.title)].join(' '),
    chapter: where.chapter || '',
    section: where.section || '',
    body:    [point.summary, point.excerpt, point.example].filter(Boolean).join(' '),
    formula: (point.formulas || []).join(' '),
    param:   (point.params || []).map(p => [p.sym, p.name, p.desc].join(' ')).join(' '),
    syms:    (point.params || []).map(p => p.sym).filter(Boolean)
  };
}

/**
 * 打分匹配：返回 [{ point, score }]，按分数降序。
 * 命中维度（权重）：标题(3) > 章节/小节、摘要/原文/例题(2) > 公式/参数(1)；
 * 另加反向命中（知识点标题词出现在问题里，2）与单符号命中（如 ε、δ、∞，1）。
 */
function matchPointsByText(text) {
  const kws = extractAiKeywords(text);
  const low = String(text || '').toLowerCase();
  const rows = [];
  for (const point of db.points) {
    const f = pointMatchFields(point);
    const title = point.title || '';
    const tl = title.toLowerCase();
    const fTitle = f.title.toLowerCase();
    const fChap = f.chapter.toLowerCase();
    const fSec = f.section.toLowerCase();
    const fBody = f.body.toLowerCase();
    const fForm = f.formula.toLowerCase();
    const fParam = f.param.toLowerCase();
    let score = 0;
    for (const kw of kws) {
      if (!kw) continue;
      // 标题开头命中：最强信号 —— 知识点的核心主题就是该术语
      if (tl.startsWith(kw)) score += 6;
      if (fTitle.includes(kw)) score += 3;
      if (fSec.includes(kw)) score += 2;
      if (fBody.includes(kw)) score += 2;
      // 章节匹配较泛化，降权避免同章所有知识点得分被拉平
      if (fChap.includes(kw)) score += 1;
      if (fForm.includes(kw)) score += 1;
      if (fParam.includes(kw)) score += 1;
    }
    // 反向命中：把标题切成 2~3 字片段，出现在问题中的加分（增强"导数的定义"命中"导数"）
    for (let n = 2; n <= 3 && n <= title.length; n++) {
      for (let i = 0; i + n <= title.length; i++) {
        const w = title.slice(i, i + n).toLowerCase();
        if (AI_STOPWORDS.has(w)) continue;
        if (low.includes(w)) score += 2;
      }
    }
    for (const sym of f.syms) {
      if (sym && (text || '').includes(sym)) score += 1;
    }
    if (score > 0) rows.push({ point, score });
  }
  rows.sort((a, b) => b.score - a.score);
  return rows;
}

// 兼容旧调用：取最高分知识点（无命中返回 null）
function matchPointByText(text) {
  const rows = matchPointsByText(text);
  return rows.length ? rows[0].point : null;
}

function aiHomeReply(text, page, pagePicked) {
  const pagePoints = page ? db.points.filter(point => point.page === Number(page)) : [];
  if (/练习题|来一道|出题|考考我/.test(text)) {
    const question = db.questions.find(q => q.type === 'single' && pagePoints.some(point => point.id === q.knowledgeId))
      || db.questions.find(q => q.type === 'single')
      || db.questions[0];
    const point = P(question.knowledgeId);
    return {
      pointId: point.id,
      page: point.page,
      grounded: true,
      source: {
        page: point.page,
        title: point.title,
        section: sectionTitleOfPoint(point).section,
        excerpt: point.excerpt
      },
      answer: `可以试试这道题：\n${question.stem}\n\n先自己判断，再点「给我一点提示」，不要直接看答案。\n\n${citePoint(point, true)}`
    };
  }

  const rows = matchPointsByText(text);
  const hit = rows.find(r => r.score >= AI_MATCH_THRESHOLD);
  const related = rows
    .filter(r => r.score >= AI_MATCH_THRESHOLD && (!hit || r.point.id !== hit.point.id))
    .slice(0, 2);

  // 主命中用最高分知识点；未命中时仅在「用户主动选了页」且满足弱相关/指示词条件下退化到当前页，否则诚实返回未覆盖
  const matched = !!hit;
  let point = hit ? hit.point : null;
  if (!point && pagePicked && pagePoints.length) {
    const pageBest = pagePoints
      .map(p => ({ p, s: (rows.find(r => r.point.id === p.id) || { score: 0 }).score }))
      .sort((a, b) => b.s - a.s)[0];
    const hintsThisPage = /这页|本节|本页|当前页|这一节|这一章|讲什么|讲了什么|说什么|什么内容/.test(text);
    if ((pageBest && pageBest.s > 0) || hintsThisPage) point = pageBest ? pageBest.p : pagePoints[0];
  }

  if (!point) {
    return {
      pointId: null,
      page: null,
      grounded: false,
      source: null,
      relatedPointIds: [],
      answer: `教材（${db.course.name} 当前收录章节）中没有检索到与「${text}」直接对应的知识点。\n为避免给出超出教材的说法，我不做额外发挥；建议换用教材中的术语提问，或直接向老师确认。`
    };
  }
  return {
    pointId: point.id,
    page: point.page,
    grounded: true,
    relatedPointIds: related.map(r => r.point.id),
    source: {
      page: point.page,
      title: point.title,
      section: sectionTitleOfPoint(point).section,
      excerpt: point.excerpt
    },
    answer: `${matched ? '' : `教材中没有直接出现你这句话的表述，我先按当前页「${point.title}」回答：\n\n`}${point.summary}\n\n核心结论：${point.formulas[0]}\n\n${citePoint(point, true)}`
  };
}

/* ---------------- 大模型上下文构造：把课本原文 + 真题库喂给模型（RAG / few-shot） ---------------- */

/** 截断字符串到 n 字（非字符串转字符串），末尾用省略号 */
function truncateStr(value, n) {
  if (typeof value !== 'string') return value == null ? '' : String(value);
  const s = value.trim();
  if (s.length <= n) return s;
  return s.slice(0, Math.max(0, n - 1)) + '…';
}

/** 取某门课程的数据容器（跨课程自主练习 / 错题变式时使用） */
function courseDataOf(courseId) {
  return (db.courses && db.courses[courseId]) || null;
}

/**
 * 构造「教材片段」上下文文本块，供出题 / 判分 / 答疑注入。
 * 包含：章节/小节/页码/标题、内容摘要、核心公式、符号说明、教材原文、命中的教材例题。
 * @param {string} courseId 课程 id
 * @param {string[]} pointIds 知识点 id 列表（主知识点放最前）
 */
function buildKnowledgeContext(courseId, pointIds, opts) {
  const o = opts || {};
  const maxPoints = Math.max(1, Math.min(5, Number(o.maxPoints) || 3));
  const maxExamples = Math.max(0, Math.min(4, Number(o.maxExamples) || 2));
  const excerptLen = Math.max(80, Math.min(1200, Number(o.excerptLen) || 400));
  const withExcerpt = o.withExcerpt !== false;

  const data = courseDataOf(courseId);
  const points = (data && Array.isArray(data.points)) ? data.points : [];
  const mindMap = (data && Array.isArray(data.mindMap)) ? data.mindMap : db.mindMap;
  const examples = (data && data.textbook && Array.isArray(data.textbook.examples)) ? data.textbook.examples : [];

  const locate = point => {
    for (const ch of mindMap) {
      const sec = (ch.sections || []).find(s => s.id === point.sectionId);
      if (sec) return { chapter: ch.title, section: sec.title };
    }
    return { chapter: '', section: '' };
  };

  const ids = Array.isArray(pointIds) ? pointIds.filter(Boolean) : [];
  const seen = new Set();
  const picked = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const p = points.find(x => x.id === id) || P(id);
    if (p) { picked.push(p); seen.add(id); }
    if (picked.length >= maxPoints) break;
  }
  if (!picked.length) return '';

  const lines = [];
  picked.forEach((point, idx) => {
    const where = locate(point);
    const place = [where.chapter, where.section].filter(Boolean).join(' / ');
    lines.push(`${idx === 0 ? '【主知识点】' : '【相关知识点】'}第 ${point.page} 页「${point.title}」${place ? `（${place}）` : ''}`);
    if (point.summary) lines.push(`内容摘要：${truncateStr(point.summary, excerptLen)}`);
    if (Array.isArray(point.formulas) && point.formulas.length) {
      lines.push(`核心公式：${point.formulas.slice(0, 6).map(f => truncateStr(f, 160)).join('；')}`);
    }
    if (Array.isArray(point.params) && point.params.length) {
      lines.push(`符号说明：${point.params.slice(0, 8).map(p => `${p.sym}=${p.name}`).join('；')}`);
    }
    if (withExcerpt && point.excerpt) lines.push(`教材原文：${truncateStr(point.excerpt, excerptLen)}`);
    if (maxExamples > 0) {
      const exs = examples.filter(e => e.knowledgeId === point.id).slice(0, maxExamples);
      exs.forEach((e, i) => {
        lines.push(`教材例题${i + 1}${e.source ? `（${e.source}）` : ''}：${truncateStr(e.stem, 180)} → ${truncateStr(e.solution, 240)}`);
      });
    }
  });
  return lines.join('\n');
}

/**
 * 从真题库抽取风格样本（few-shot），供 AI 出题模仿本课程的题干 / 解析写法。
 * 优先：同知识点 + 同难度 → 同课程同难度 → 课程任意真题 → 课堂题库兜底。
 * @returns {string} 样本块（无可用样本时返回空串）
 */
function sampleQuestionExemplars(courseId, pointId, difficulty, n) {
  const want = Math.max(1, Math.min(5, Number(n) || 3));
  const data = courseDataOf(courseId);
  const examPool = (data && Array.isArray(data.examQuestions)) ? data.examQuestions.slice() : [];
  const classPool = (data && Array.isArray(data.questions))
    ? data.questions.slice()
    : (Array.isArray(db.questions) ? db.questions.slice() : []);

  const typeLabel = t => ({ single: '单选', judge: '判断', fill: '填空', short: '简答' })[t] || t || '题';
  const fmt = q => {
    const opts = Array.isArray(q.options) && q.options.length
      ? '\n选项：' + q.options.map((o, i) => `${String.fromCharCode(65 + i)}.${o}`).join(' ')
      : '';
    let ans = '';
    if (q.type === 'single' || q.type === 'judge') {
      const idx = Number(q.answer);
      ans = Number.isInteger(idx) && idx >= 0 ? `答案：${String.fromCharCode(65 + idx)}` : '';
    } else if (q.answer != null && String(q.answer).trim() !== '') {
      ans = `答案：${truncateStr(String(q.answer), 80)}`;
    }
    const ref = q.reference ? `\n解析：${truncateStr(String(q.reference), 260)}` : '';
    return `[${typeLabel(q.type)}·${q.difficulty || ''}·${q.source || ''}] ${truncateStr(String(q.stem), 220)}${opts}${ans ? '\n' + ans : ''}${ref}`;
  };

  const chosen = [];
  const pushUnique = list => {
    for (const q of list) {
      if (chosen.length >= want) break;
      if (q && !chosen.includes(q)) chosen.push(q);
    }
  };
  pushUnique(examPool.filter(q => (!pointId || q.knowledgeId === pointId) && (!difficulty || q.difficulty === difficulty)));
  if (chosen.length < want) pushUnique(examPool.filter(q => !difficulty || q.difficulty === difficulty));
  if (chosen.length < want) pushUnique(examPool);
  if (chosen.length < want) pushUnique(classPool);
  if (!chosen.length) return '';
  return chosen.map(fmt).join('\n\n');
}

/* ---------------- 大模型提示词 ---------------- */

/**
 * 教材问答：把匹配到的知识点内容作为【教材片段】喂给模型，
 * 约束其严格依据教材、标注页码；history 已包含当前用户提问（含多轮上下文）。
 */
function buildTextbookMessages(history, point, page, relatedPoints) {
  const messages = [];
  if (point) {
    const where = sectionTitleOfPoint(point);
    const extras = (relatedPoints || [])
      .filter(p => p && p.id !== point.id)
      .slice(0, 2)
      .map(p => {
        const w = sectionTitleOfPoint(p);
        return `- 第 ${p.page} 页「${p.title}」（${w.section || ''}）：${p.summary || ''}`;
      });
    const extrasBlock = extras.length
      ? [`【相关补充知识点】`, ...extras, `（仅在与学生问题相关时参考，主回答以上方主知识点为准）`]
      : [];
    const tbExamples = (db.textbook && Array.isArray(db.textbook.examples) ? db.textbook.examples : []).filter(e => e.knowledgeId === point.id).slice(0, 2);
    const exampleBlock = tbExamples.length
      ? [``, `【教材例题（讲解参考，不要直接把例题答案抛给学生）】`, ...tbExamples.map((e, i) => `${i + 1}. ${e.title}：${truncateStr(e.stem, 140)} → ${truncateStr(e.solution, 200)}`)]
      : [];
    messages.push({
      role: 'system',
      content: [
        `你是「${db.course.name}」课程的 AI 助教，正在回答学生关于教材的提问。`,
        `你必须严格依据下面给出的【教材片段】作答，禁止引入教材之外的内容。`,
        ``,
        `【教材片段】`,
        `课程：${db.course.name}`,
        `章节：${where.chapter || ''} / 小节：${where.section || ''}`,
        `页码：第 ${point.page} 页`,
        `知识点：${point.title}`,
        point.summary ? `内容摘要：${point.summary}` : '',
        point.formulas && point.formulas.length ? `核心公式：${point.formulas.join('；')}` : '',
        point.params && point.params.length ? `符号说明：${point.params.map(p => `${p.sym} 表示${p.name}`).join('；')}` : '',
        point.excerpt ? `教材原文：${point.excerpt}` : '',
        ``,
        ...extrasBlock,
        ...exampleBlock,
        `回答要求：`,
        `1. 用中文，先给结论再展开，分点清晰。`,
        `2. 只能依据上述教材片段（含相关补充）；如果学生的问题在这些内容中没有依据，直接说明“教材未覆盖该内容”，不要猜测或发挥。`,
        `3. 在回答中自然提及“第 ${point.page} 页「${point.title}」”，方便学生回到原文核对。`,
        `4. 不要整段复述教材原文，页面会单独展示原文卡片。`,
        `5. 学生要求练习、出题或考考他时，必须现场依据教材片段原创一道题，先给题干与必要选项，不要直接透露答案；不要照抄题库原题。`
      ].filter(Boolean).join('\n')
    });
  } else {
    messages.push({
      role: 'system',
      content: `你是「${db.course.name}」课程的 AI 助教。当前选中的教材页（第 ${page || '?'} 页）没有匹配到相关知识点。如果学生的问题不在教材范围内，请直接说明“教材未覆盖该内容”，不要额外发挥。用中文简洁回答。`
    });
  }
  (history || []).forEach(m => {
    if (!m || m.pending) return;
    if (m.role === 'user') messages.push({ role: 'user', content: m.text });
    else if (m.role === 'ai') messages.push({ role: 'assistant', content: m.text });
  });
  return messages;
}

/**
 * 作业题追问：把题目 + 关联教材内容喂给模型，引导思路、不直接给答案；
 * history 已包含当前追问（含多轮上下文）。
 */
function buildTutorMessages(history, q) {
  const point = q ? P(q.knowledgeId) : null;
  const messages = [];
  if (q && point) {
    const where = sectionTitleOfPoint(point);
    const opts = q.options ? q.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join('\n') : '';
    const tbExamples = (db.textbook && Array.isArray(db.textbook.examples) ? db.textbook.examples : []).filter(e => e.knowledgeId === point.id).slice(0, 2);
    messages.push({
      role: 'system',
      content: [
        `你是「${db.course.name}」课程的 AI 助教，正在辅导学生解一道作业题。`,
        ``,
        `【题目】`,
        q.stem,
        opts ? `选项：\n${opts}` : '',
        q.type === 'single' ? `（这是单选题，正确选项是 ${String.fromCharCode(65 + q.answer)}；学生未提交前不要直接透露答案）` : '',
        ``,
        `【关联教材】`,
        `知识点：${point.title}（第 ${point.page} 页，${where.section || ''}）`,
        point.summary ? `摘要：${point.summary}` : '',
        point.formulas && point.formulas.length ? `公式：${point.formulas.join('；')}` : '',
        point.excerpt ? `教材原文：${point.excerpt}` : '',
        ...(tbExamples.length ? [``, `【教材例题（解题示范，不要直接把例题答案抛给学生）】`, ...tbExamples.map((e, i) => `${i + 1}. ${e.title}：${truncateStr(e.stem, 140)} → ${truncateStr(e.solution, 200)}`)] : []),
        ``,
        `回答要求：`,
        `1. 用中文，像老师一样引导思路，不要直接给出最终答案（除非学生明确表示已提交、想看解析）。`,
        `2. 严格依据题目和上述教材内容，不超纲发挥。`,
        `3. 在回答中提及“第 ${point.page} 页”，帮助学生回看原文。`,
        `4. 简洁，每次回复聚焦一步。`
      ].filter(Boolean).join('\n')
    });
  } else {
    messages.push({ role: 'system', content: '你是课程 AI 助教，辅导学生解题，引导思路、不直接给答案，依据课件内容作答，用中文简洁回复。' });
  }
  (history || []).forEach(c => {
    if (!c || c.pending) return;
    if (c.role === 'me' || c.role === 'user') messages.push({ role: 'user', content: c.text });
    else if (c.role === 'ai') messages.push({ role: 'assistant', content: c.text });
  });
  return messages;
}

/** 滚动聊天区域到底部（兼容 AI 问答页与答疑抽屉） */
function scrollChatBottom() {
  document.querySelectorAll('.chat-body, .drawer .chat').forEach(el => { el.scrollTop = el.scrollHeight; });
}

/** 当前提问关联的教材页：优先所选小节，其次手动选择，最后第一页 */
function aiSectionChoices() {
  return sectionsWithPages().flatMap(group => group.sections.map(item => ({ chapter: group.chapter, ...item })));
}

function aiCurrentPage() {
  const flat = aiSectionChoices();
  if (!flat.length) return null;
  if (ui.aiSection) {
    const section = flat.find(item => item.section.id === ui.aiSection);
    if (section && section.pages.length) {
      const wanted = Number(ui.aiPage);
      return section.pages.includes(wanted) ? wanted : section.pages[0];
    }
  }
  const pages = coursewarePages();
  const wanted = Number(ui.aiPage || ui.pptPage);
  return pages.some(item => item.page === wanted) ? wanted : pages[0].page;
}

function setAiPage(page) {
  const value = Number(page) || null;
  ui.aiPage = value;
  ui.aiPagePicked = true;
  const section = aiSectionChoices().find(item => item.pages.includes(value));
  if (section) ui.aiSection = section.section.id;
  render();
}

function setAiSection(sectionId) {
  const section = aiSectionChoices().find(item => item.section.id === sectionId);
  if (!section) return;
  ui.aiSection = sectionId;
  ui.aiPage = section.pages[0] || null;
  ui.aiPagePicked = true;
  render();
}

function setAiChapter(chapterId) {
  const group = sectionsWithPages().find(item => item.chapter.id === chapterId);
  if (!group || !group.sections.length) return;
  setAiSection(group.sections[0].section.id);
}

function describeLlmFailure(res) {
  const reason = String(res && res.reason || 'unknown');
  if (reason === 'not-configured') return '未配置可用的大模型，请从右上角「模型」完成配置';
  if (reason === 'timeout') return '模型请求超时（40 秒），请稍后重试';
  if (reason === 'network') return '无法连接模型服务，请检查网络、接口地址或 CORS 设置';
  if (reason === 'empty') return '模型返回了空内容';
  const http = reason.match(/^http-(\d+)$/);
  if (http) return `模型接口返回 HTTP ${http[1]}，请检查 Key、额度与模型名称`;
  return '模型调用失败，请检查模型配置';
}

async function askAiHome(text) {
  const question = String(text || '').trim();
  if (!question) {
    toast('先输入你的问题');
    return false;
  }
  const page = aiCurrentPage();
  const reply = aiHomeReply(question, page, !!ui.aiPagePicked); // 复用检索结果提供教材上下文；本地答案仅在无模型或失败时使用

  ui.aiHomeChat.push({ role: 'user', text: question });
  const pendingMsg = {
    role: 'ai', text: '', pending: true,
    pointId: reply.pointId, page: reply.page,
    grounded: reply.grounded, source: reply.source
  };
  ui.aiHomeChat.push(pendingMsg);
  render();
  scrollChatBottom();

  let answerText = reply.answer;
  let usedLLM = false;
  let fallbackReason = '未配置可用的大模型，请从右上角「模型」完成配置';
  if (llmReady()) {
    const point = reply.pointId ? P(reply.pointId) : null;
    const relatedPoints = (reply.relatedPointIds || []).map(P).filter(Boolean);
    const messages = buildTextbookMessages(ui.aiHomeChat, point, page, relatedPoints);
    const res = await callLLM({ messages, temperature: 0.5, maxTokens: 900 });
    if (res.ok && res.text.trim()) {
      answerText = res.text.trim();
      usedLLM = true;
      fallbackReason = '';
    } else {
      fallbackReason = describeLlmFailure(res);
    }
  }

  pendingMsg.text = answerText;
  pendingMsg.pending = false;
  pendingMsg.usedLLM = usedLLM;
  pendingMsg.model = usedLLM ? llmConfig.model : '';
  pendingMsg.fallbackReason = fallbackReason;

  db.aiQuestions.unshift({
    id: `aiq-${Date.now()}`,
    courseId: db.courseId,
    classId: db.studentClassId,
    studentId: currentStudentId(),
    studentName: currentStudent().name,
    question,
    answer: answerText,
    answerSource: usedLLM ? 'llm' : 'local',
    knowledgeId: reply.pointId,
    createdAt: nowStamp(),
    reviewed: false
  });
  saveDb();
  render();
  scrollChatBottom();
  return true;
}

function sendAiHome() {
  const input = document.getElementById('ai-home-input');
  if (!input) return;
  if (askAiHome(input.value)) input.value = '';
}

function openAiQuestion(id) {
  ui.activeAiQuestionId = id;
  render();
}

function toggleAiReviewed(id) {
  const item = (db.aiQuestions || []).find(q => q.id === id);
  if (!item) return;
  item.reviewed = !item.reviewed;
  saveDb();
  render();
  toast(item.reviewed ? '已标记为已讲评' : '已改回待讲评');
}

/* ---------------- 学生作答 ---------------- */

/** 课堂问答与章节小测草稿：持久化到 db，刷新/切页不丢，到点自动判分 */
let quizDraftTimer = null;

function persistQuizDraftNow() {
  if (quizDraftTimer) { clearTimeout(quizDraftTimer); quizDraftTimer = null; }
  const aid = ui.draftAssignmentId;
  if (!aid) return;
  const a = A(aid);
  if (!a || (a.mode !== 'quiz' && a.mode !== 'exam') || mySubmission(aid)) return;
  if (!db.quizDrafts) db.quizDrafts = {};
  db.quizDrafts[aid] = JSON.parse(JSON.stringify(ui.draft || {}));
  saveDb();
}

function schedulePersistQuizDraft() {
  const aid = ui.draftAssignmentId;
  if (!aid) return;
  if (quizDraftTimer) clearTimeout(quizDraftTimer);
  quizDraftTimer = setTimeout(persistQuizDraftNow, 400);
}

/** 当前作业的作答草稿：优先内存，其次已持久化的课堂草稿 */
function draftFor(assignmentId) {
  if (ui.draftAssignmentId === assignmentId) return ui.draft || {};
  const saved = db.quizDrafts && db.quizDrafts[assignmentId];
  return saved || {};
}

/** 进入任务页时恢复草稿；限时任务首次进入即开始计时（刷新不重置） */
function ensureAssignmentDraft(assignmentId) {
  if (ui.draftAssignmentId === assignmentId) return;
  const a = A(assignmentId);
  if (!a) return;
  const saved = (a.mode === 'quiz' || a.mode === 'exam') ? (db.quizDrafts && db.quizDrafts[assignmentId]) : null;
  ui.draft = saved ? JSON.parse(JSON.stringify(saved)) : {};
  a.questionIds.forEach(qid => {
    const q = Q(qid);
    if (q && q.type === 'short' && ui.draft[qid] === undefined) ui.draft[qid] = '';
  });
  ui.draftAssignmentId = assignmentId;
  const examOpen = a.mode !== 'exam' || !!mySubmission(assignmentId) || examCanEnter(a);
  const isTimed = examOpen && ((a.mode === 'quiz' && (a.duration || a.qDuration)) || (a.mode === 'exam' && (a.duration || a.closeAt)));
  if (isTimed && !mySubmission(assignmentId)) {
    if (!db.quizStart) db.quizStart = {};
    if (!db.quizStart[assignmentId]) { db.quizStart[assignmentId] = Date.now(); saveDb(); }
    if (a.mode === 'quiz' && a.qDuration) {
      if (!db.quizQStart) db.quizQStart = {};
      if (!db.quizQStart[assignmentId]) {
        db.quizQStart[assignmentId] = {};
        const first = a.questionIds[0];
        if (first) db.quizQStart[assignmentId][first] = Date.now();
        saveDb();
      }
    }
  }
}

function startQuizQuestionFor(a, qid) {
  if (!a || a.mode !== 'quiz' || !a.qDuration) return;
  if (quizQuestionLocked(a, qid)) return;
  if (startQuizQuestion(a, qid)) saveDb();
}

/** 答完当前题后，立即启动下一道未开始题目的计时 */
function startNextQuizQuestion(afterQid) {
  const a = ui.draftAssignmentId ? A(ui.draftAssignmentId) : null;
  if (!a || a.mode !== 'quiz' || !a.qDuration) return;
  const idx = a.questionIds.indexOf(afterQid);
  if (idx < 0) return;
  const map = quizQStartMap(a.id);
  const next = a.questionIds.slice(idx + 1).find(qid => qid && !map[qid]);
  if (next) { map[next] = Date.now(); saveDb(); }
}

function selectOption(qid, index) {
  const a = ui.draftAssignmentId ? A(ui.draftAssignmentId) : null;
  if (a && quizQuestionLocked(a, qid)) { toast('本题已超时锁定'); return; }
  if (a) startQuizQuestionFor(a, qid);
  const cur = ui.draft[qid];
  ui.draft[qid] = (cur && typeof cur === 'object')
    ? { text: String(index), images: cur.images || [] }
    : { text: String(index), images: [] };
  startNextQuizQuestion(qid);
  schedulePersistQuizDraft();
  render();
}

function setShortAnswer(qid, value) {
  const a = ui.draftAssignmentId ? A(ui.draftAssignmentId) : null;
  if (a && quizQuestionLocked(a, qid)) return;
  if (a) startQuizQuestionFor(a, qid);
  const cur = ui.draft[qid];
  ui.draft[qid] = (cur && typeof cur === 'object') ? { text: value, images: cur.images || [] } : { text: value, images: [] };
  startNextQuizQuestion(qid);
  schedulePersistQuizDraft();
}

function setFillAnswer(qid, value) {
  const a = ui.draftAssignmentId ? A(ui.draftAssignmentId) : null;
  if (a && quizQuestionLocked(a, qid)) return;
  if (a) startQuizQuestionFor(a, qid);
  const cur = ui.draft[qid];
  ui.draft[qid] = (cur && typeof cur === 'object') ? { text: value, images: cur.images || [] } : { text: value, images: [] };
  startNextQuizQuestion(qid);
  schedulePersistQuizDraft();
}

/* ---------------- 照片作答 ---------------- */

/** 压缩图片为 JPEG dataURL：最长边 1000px、质量 0.72；随后写入 IndexedDB，答案只保留引用 key */
function compressImageFile(file, max = 1000, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let width = img.width, height = img.height;
        if (width > max || height > max) {
          if (width >= height) { height = Math.round(height * max / width); width = max; }
          else { width = Math.round(width * max / height); height = max; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        try { resolve(canvas.toDataURL('image/jpeg', quality)); }
        catch (e) { reject(e); }
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** 取某题作答状态引用（统一升级为 { text, images } 对象） */
function answerStateRef(kind, qid) {
  if (kind === 'draft') {
    const cur = ui.draft[qid];
    if (!cur || typeof cur !== 'object') ui.draft[qid] = { text: cur == null ? '' : String(cur), images: [] };
    return ui.draft[qid];
  }
  if (kind === 'redo') {
    if (!ui.redo) return null;
    const cur = ui.redo.answers[qid];
    if (!cur || typeof cur !== 'object') ui.redo.answers[qid] = { text: cur == null ? '' : String(cur), images: [] };
    return ui.redo.answers[qid];
  }
  if (kind === 'exercise') {
    if (!ui.exerciseDraft) ui.exerciseDraft = {};
    const cur = ui.exerciseDraft[qid];
    if (!cur || typeof cur !== 'object') ui.exerciseDraft[qid] = { text: cur == null ? '' : String(cur), images: [] };
    return ui.exerciseDraft[qid];
  }
  if (kind === 'practice') {
    if (!ui.practice) return null;
    if (!ui.practice.answers) ui.practice.answers = {};
    const cur = ui.practice.answers[qid];
    if (!cur || typeof cur !== 'object') ui.practice.answers[qid] = { text: cur == null ? '' : String(cur), images: [] };
    return ui.practice.answers[qid];
  }
  return null;
}

/* 回退到本地键值存储时允许的单张图片 dataURL 体积上限（约 1MB）；超限先重压，仍超则拒绝，避免撑爆 localStorage */
const MAX_FALLBACK_DATAURL = 1024 * 1024;

async function handleAnswerFiles(fileList, kind, qid) {
  if (kind === 'draft') {
    const a = ui.draftAssignmentId ? A(ui.draftAssignmentId) : null;
    if (a && quizQuestionLocked(a, qid)) { toast('本题已超时锁定'); return; }
    if (a) startQuizQuestionFor(a, qid);
  }
  const ref = answerStateRef(kind, qid);
  if (!ref) return;
  const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
  if (!files.length) return;
  if (ref.images.length >= MAX_ANSWER_IMAGES) { toast(`每题最多上传 ${MAX_ANSWER_IMAGES} 张图片`); return; }
  for (const f of files) {
    if (ref.images.length >= MAX_ANSWER_IMAGES) { toast(`每题最多上传 ${MAX_ANSWER_IMAGES} 张图片`); break; }
    try {
      let dataUrl = await compressImageFile(f);
      /* 图片 Blob 存 IndexedDB，答案里只保留引用 key，避免 dataURL 写入本地键值存储 */
      try { ref.images.push(await answerImagePut(dataUrl)); }
      catch (error) {
        /* 图片库不可用时回退本地键值存储，但限制单图体积：超限先重压，仍超硬上限则拒绝，避免撑爆 localStorage */
        if (dataUrl.length > MAX_FALLBACK_DATAURL) {
          try { dataUrl = await compressImageFile(f, 640, 0.5); } catch (e2) { /* 重压失败则沿用原 dataUrl 再按下限判断 */ }
        }
        if (dataUrl.length > MAX_FALLBACK_DATAURL) { toast('图片过大且当前无法入库，请重试或更换浏览器'); continue; }
        ref.images.push(dataUrl);
        toast('图片库不可用，本次图片仅临时保存');
      }
    }
    catch (e) { toast('图片读取失败，请重试'); }
  }
  if (kind === 'draft') { persistQuizDraftNow(); startNextQuizQuestion(qid); }
  render();
}

function removeAnswerImage(kind, qid, idx) {
  if (kind === 'draft') {
    const a = ui.draftAssignmentId ? A(ui.draftAssignmentId) : null;
    if (a && quizQuestionLocked(a, qid)) { toast('本题已超时锁定'); return; }
  }
  const ref = answerStateRef(kind, qid);
  if (!ref || !Array.isArray(ref.images)) return;
  /* 只移除答案引用；图片记录可能已被提交记录共用，不在此删除 IndexedDB 内容 */
  ref.images.splice(Number(idx), 1);
  if (kind === 'draft') persistQuizDraftNow();
  render();
}

/** 把历史 dataURL 作答图片迁移到 IndexedDB，答案改存引用 key，释放本地键值存储空间 */
async function migrateAnswerImagesToIdb() {
  /* 幂等可重复：每次启动扫描残留 dataURL（含 IndexedDB 失败回退的图），迁入 IndexedDB 后改存引用 key。
     walk 只命中 data:image 前缀，已是 idb key 的自动跳过；仅在有变更时才保存与重绘。 */
  if (typeof answerImagePut !== 'function') return;
  const seen = new WeakSet();
  let changed = false;
  const walk = async (node) => {
    if (!node || typeof node !== 'object' || seen.has(node)) return;
    seen.add(node);
    if (Array.isArray(node)) {
      for (const item of node) await walk(item);
      return;
    }
    if (Array.isArray(node.images)) {
      for (let i = 0; i < node.images.length; i++) {
        const src = node.images[i];
        if (typeof src !== 'string' || src.indexOf('data:image') !== 0) continue;
        try {
          node.images[i] = await answerImagePut(src);
          changed = true;
        } catch (error) {
          console.warn('迁移作答图片失败', error);
        }
      }
    }
    for (const key of Object.keys(node)) await walk(node[key]);
  };
  try {
    await walk(db);
  } catch (error) {
    console.warn('迁移作答图片失败', error);
  }
  if (changed) { saveDb(); render(); }
}

function openPreviewImage(src) { ui.previewImage = src || null; render(); }
function closePreviewImage() { ui.previewImage = null; render(); }

/* ---------------- 大模型判分 ---------------- */

function nowStamp() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** 从模型返回文本中提取第一个 JSON 对象 */
function extractJsonObject(s) {
  if (typeof s !== 'string') return null;
  const i = s.indexOf('{');
  const j = s.lastIndexOf('}');
  if (i < 0 || j < i) return null;
  try { return JSON.parse(s.slice(i, j + 1)); } catch (e) { return null; }
}

/** 本地回退评分：无模型 / 模型失败时使用，保持与原逻辑一致 */
function localGradeShort(q, text, images) {
  const point = P(q.knowledgeId);
  const hasImg = Array.isArray(images) && images.length;
  let review;
  if (!String(text || '').trim() && hasImg) {
    review = {
      score: Math.round(q.score * 0.4),
      comment: `已提交 ${images.length} 张作答图片，AI 暂不评阅图片内容，请教师查阅图片后给出最终评分。${citePoint(point)}`
    };
  } else {
    review = mockAi.gradeShortAnswer(q, text || '');
    if (hasImg) review = { ...review, comment: `${review.comment}\n（另附 ${images.length} 张作答图片，教师可查阅）` };
  }
  return { score: review.score, comment: review.comment, steps: review.steps || [], usedLLM: false, usedVision: false };
}

/* ---------------- 手写公式识别（LaTeX）+ 逐步比对 ---------------- */

/**
 * 第一步：视觉模型把手写作答逐行转录为 LaTeX，只识别、不判分。
 * @returns {Promise<{ok:boolean, latex?:{steps:Array<{latex:string,note:string}>, finalAnswer:string, confidence:number}, reason?:string}>}
 */
async function recognizeLatexFromImages(images, q) {
  const hasImg = Array.isArray(images) && images.length;
  if (!hasImg || !llmVisionReady()) return { ok: false, reason: 'no-vision' };
  const systemPrompt = `你是数学与物理手写公式识别引擎。请把图片中的学生手写解答逐行转录为 LaTeX。
【题目】${q ? q.stem : ''}
【要求】
1. 只做识别与转录，严禁计算、评判，也不要补全学生没有写的内容。
2. 按书写顺序逐行输出，每行一个公式或推导步骤。
3. 上标 ^、下标 _、分式 \\frac{}{}、根号 \\sqrt{}、积分 \\int、极限 \\lim_{...}、求和 \\sum、希腊字母 \\alpha 等。
4. 无法辨认的符号用 \\square 占位，不要臆造。
5. note 用不超过 12 个字说明这一行在做什么（如“代入求导公式”）。
【输出】只返回严格 JSON，不要任何多余文字：
{"steps":[{"latex":"...","note":"..."}],"finalAnswer":"学生最终答案的 LaTeX，未写则留空","confidence":0到1之间的小数}`;
  const content = [{ type: 'text', text: '请逐行转录图片中的手写解答为 LaTeX，并按约定返回 JSON。' }];
  images.forEach(img => content.push({ type: 'image_url', image_url: { url: img } }));

  let res;
  try {
    res = await callLLM({
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content }],
      useVision: true, temperature: 0.1, maxTokens: 900
    });
  } catch (e) { return { ok: false, reason: 'network' }; }
  if (!res.ok) return { ok: false, reason: res.reason, error: res.error };

  const obj = deepDecodeEscapes(extractJsonObject(res.text));
  if (!obj || !Array.isArray(obj.steps)) return { ok: false, reason: 'bad-format' };
  const steps = obj.steps
    .map(s => ({ latex: String((s && s.latex) || '').trim(), note: String((s && s.note) || '').trim() }))
    .filter(s => s.latex)
    .slice(0, 12);
  if (!steps.length) return { ok: false, reason: 'empty' };
  return {
    ok: true,
    latex: {
      steps,
      finalAnswer: String(obj.finalAnswer || '').trim(),
      confidence: Math.max(0, Math.min(1, Number(obj.confidence) || 0))
    }
  };
}

/**
 * 第二步：文本模型把识别出的 LaTeX 步骤与标准答案逐步比对并给出分数。
 * @returns {Promise<{ok:boolean, score?:number, comment?:string, steps?:Array<{student:string,expected:string,verdict:string,note:string}>, reason?:string}>}
 */
async function compareStepsWithReference(q, latex, text) {
  if (!llmReady()) return { ok: false, reason: 'not-configured' };
  const refText = q.reference || '';
  const kwText = Array.isArray(q.keywords) && q.keywords.length ? `关键词：${q.keywords.join('、')}` : '';
  const studentSteps = ((latex && latex.steps) || [])
    .map((s, i) => `${i + 1}. ${s.latex}${s.note ? `（${s.note}）` : ''}`).join('\n') || '（无）';
  const textbookRef = buildKnowledgeContext(db.courseId, q.knowledgeId ? [q.knowledgeId] : [], { maxPoints: 1, maxExamples: 0, excerptLen: 320 });
  const systemPrompt = `你是严谨的数学/物理阅卷助教，擅长逐步比对解题过程。
【满分】${q.score} 分
【题目】${q.stem}
【标准答案/要点】${refText}${kwText ? '\n' + kwText : ''}
${textbookRef ? `【关联教材要点】\n${textbookRef}` : ''}
【学生手写步骤（已识别为 LaTeX）】
${studentSteps}
【学生文字补充】${String(text || '').trim() || '（空）'}
【任务】
1. 逐步比对：学生第 i 步对应标准解法的哪一步，判定为 match（数学等价）、partial（部分正确/写法不完整）、wrong（错误）、missing（缺失关键步骤）。
2. 依据步骤完成度与最终结果给分，满分 ${q.score} 分，给整数。
3. 评语具体指出错在哪一步、缺了哪一步，不超过 120 字。
【输出】只返回严格 JSON：
{"score":0到${q.score}的整数,"comment":"...","steps":[{"student":"学生该步（LaTeX 或简述）","expected":"对应标准步骤","verdict":"match|partial|wrong|missing","note":"差异说明，≤20字"}]}`;

  let res;
  try {
    res = await callLLM({
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: '请按要求逐步比对并返回 JSON。' }],
      temperature: 0.2, maxTokens: 900
    });
  } catch (e) { return { ok: false, reason: 'network' }; }
  if (!res.ok) return { ok: false, reason: res.reason, error: res.error };

  const obj = deepDecodeEscapes(extractJsonObject(res.text));
  if (!obj) return { ok: false, reason: 'bad-format' };
  let score = Number(obj.score);
  if (!Number.isFinite(score)) return { ok: false, reason: 'bad-score' };
  score = Math.max(0, Math.min(q.score, Math.round(score)));
  const verdicts = ['match', 'partial', 'wrong', 'missing'];
  const steps = Array.isArray(obj.steps) ? obj.steps.map(s => ({
    student: String((s && s.student) || '').trim(),
    expected: String((s && s.expected) || '').trim(),
    verdict: verdicts.includes(s && s.verdict) ? s.verdict : 'partial',
    note: String((s && s.note) || '').trim()
  })).slice(0, 12) : [];
  return { ok: true, score, comment: String(obj.comment || '').trim().slice(0, 300), steps };
}

/**
 * 真实大模型主观题判分；有照片且配置了视觉模型时走「LaTeX 识别 + 逐步比对」两阶段，
 * 任一阶段失败则回退到通用视觉判分或本地评分。
 * 始终返回 { score, comment, steps, usedLLM, usedVision, latex?, stepCompare? }。
 */
async function gradeShortAnswerLLM(q, text, images) {
  if (!Number.isFinite(q.score)) q.score = q.type === 'single' ? 5 : 10;
  const point = P(q.knowledgeId);
  const hasImg = Array.isArray(images) && images.length;
  const local = () => localGradeShort(q, text, images);

  if (!llmReady() && !(hasImg && llmVisionReady())) return local();

  /* 数理简答题杀手锏：照片 → LaTeX 识别 → 与标准解答逐步比对 */
  if (hasImg && llmVisionReady()) {
    const rec = await recognizeLatexFromImages(images, q);
    if (rec.ok) {
      const cmp = await compareStepsWithReference(q, rec.latex, text);
      if (cmp.ok) {
        return {
          score: cmp.score,
          comment: cmp.comment || '',
          steps: [],
          usedLLM: true,
          usedVision: true,
          latex: rec.latex,
          stepCompare: cmp.steps
        };
      }
      /* 第二步失败：把识别出的 LaTeX 并入文本，走通用视觉判分兜底 */
      const recognized = rec.latex.steps.map(s => s.latex).join('\n');
      const base = String(text || '').trim();
      text = `${base}${base ? '\n' : ''}[手写识别 LaTeX]\n${recognized}`;
    }
  }

  const refText = q.reference || '';
  const kwText = Array.isArray(q.keywords) && q.keywords.length ? `关键词：${q.keywords.join('、')}` : '';
  const knowledgeRef = buildKnowledgeContext(db.courseId, point ? [point.id] : [], { maxPoints: 1, maxExamples: 0, excerptLen: 360 }) || citePoint(point);
  const systemPrompt = `你是严谨的课程助教。请对学生的主观题作答评分并给出简短评语。
【满分】${q.score} 分
【题目】${q.stem}
【标准答案/要点】${refText}${kwText ? '\n' + kwText : ''}
【关联教材】
${knowledgeRef}
【任务】先阅读学生作答（若提供了图片，请先识别图片中的手写内容，再结合文本框内容综合判断），再依据标准答案要点给分。
【输出】只返回严格 JSON，不要任何多余文字：{"score":0到${q.score}的整数,"comment":"不超过120字的评语","steps":["分步解析要点"]}`;

  const userText = `学生文本框作答：${String(text || '').trim() || '（空）'}`;
  let messages, useVision = false;
  if (hasImg && llmVisionReady()) {
    useVision = true;
    const content = [{ type: 'text', text: userText + '\n以下是学生上传的作答图片，请识别其中的手写内容并结合文本评分：' }];
    images.forEach(img => content.push({ type: 'image_url', image_url: { url: img } }));
    messages = [{ role: 'system', content: systemPrompt }, { role: 'user', content }];
  } else if (llmReady()) {
    const tail = hasImg ? `\n（学生另附 ${images.length} 张作答图片，但当前未配置视觉模型，无法识别图片，请基于文本评分并提醒教师查阅图片。）` : '';
    messages = [{ role: 'system', content: systemPrompt }, { role: 'user', content: userText + tail }];
  } else {
    return local();
  }

  let res;
  try {
    res = await callLLM({ messages, useVision, temperature: 0.3, maxTokens: 700 });
  } catch (e) {
    toast('AI 判分失败，已用本地评分');
    return local();
  }
  if (!res.ok) {
    if (res.reason !== 'not-configured') toast('AI 判分暂不可用，已用本地评分');
    return local();
  }
  const obj = deepDecodeEscapes(extractJsonObject(res.text));
  if (!obj) { toast('AI 返回格式异常，已用本地评分'); return local(); }
  let score = Number(obj.score);
  if (!Number.isFinite(score)) { toast('AI 分数异常，已用本地评分'); return local(); }
  score = Math.max(0, Math.min(q.score, Math.round(score)));
  const comment = String(obj.comment || '').trim().slice(0, 300) || local().comment;
  const steps = Array.isArray(obj.steps) ? obj.steps.map(String).slice(0, 8) : [];
  return { score, comment, steps, usedLLM: true, usedVision: useVision };
}

/* ---------------- 自主练习（真题库抽题 + AI 现场出题） ---------------- */

function firstPracticePoint(courseId) {
  const eq = db.courses[courseId] && db.courses[courseId].examQuestions;
  return (eq && eq[0] && eq[0].knowledgeId) || (db.points[0] && db.points[0].id) || '';
}

/** 解码字符串中残留的字面量 \uXXXX / \xXX 转义序列为真实字符。
 *  修复部分模型（如 Agnes）生成 JSON 时把中文双重转义，经两层 JSON.parse 后
 *  仍剩一层反斜杠、导致题干/评语显示成 \u5bfc\u6570 的乱码问题。
 *  只匹配 \u+4位十六进制 / \x+2位十六进制，不会误伤 \frac、\alpha 等 LaTeX 命令。 */
function decodeUnicodeEscapes(str) {
  if (typeof str !== 'string') return str;
  let prev;
  do {
    prev = str;
    str = str.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    str = str.replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  } while (str !== prev);
  return str;
}
/** 递归解码对象/数组中所有字符串字段的残留转义 */
function deepDecodeEscapes(value) {
  if (typeof value === 'string') return decodeUnicodeEscapes(value);
  if (Array.isArray(value)) return value.map(deepDecodeEscapes);
  if (value && typeof value === 'object') {
    const out = {};
    for (const k of Object.keys(value)) out[k] = deepDecodeEscapes(value[k]);
    return out;
  }
  return value;
}

/** 从模型返回中提取题目 JSON 数组（兼容 [...] 与 {"questions":[...]}） */
function parseQuestionArray(text) {
  if (typeof text !== 'string') return [];
  const obj = extractJsonObject(text);
  if (obj && Array.isArray(obj.questions)) return obj.questions;
  const i = text.indexOf('[');
  const j = text.lastIndexOf(']');
  if (i >= 0 && j > i) {
    try { const a = JSON.parse(text.slice(i, j + 1)); return Array.isArray(a) ? a : []; } catch (e) { /* ignore */ }
  }
  return [];
}

function normalizeAiQuestion(raw, idx, courseId, pointId, difficulty) {
  if (!raw || typeof raw !== 'object') return null;
  const type = raw.type === 'short' ? 'short' : 'single';
  const stem = String(raw.stem || '').trim();
  if (!stem) return null;
  const q = {
    id: `ai-${Date.now()}-${idx}`,
    type, stem,
    source: 'AI生成',
    difficulty: difficulty || raw.difficulty || '基础',
    knowledgeId: pointId || firstPracticePoint(courseId)
  };
  if (type === 'single') {
    const options = Array.isArray(raw.options) ? raw.options.map(o => String(o).trim()).filter(Boolean) : [];
    if (options.length < 2) return null;
    let ans = Number(raw.answer);
    if (!Number.isInteger(ans) || ans < 0 || ans >= options.length) return null;
    q.options = options.slice(0, 6);
    q.answer = ans;
    q.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 5)));
    q.reference = '';
    q.keywords = [];
  } else {
    const ref = String(raw.reference != null ? raw.reference : raw.answer).trim();
    if (!ref) return null;
    q.options = [];
    q.answer = null;
    q.reference = ref;
    q.keywords = Array.isArray(raw.keywords) ? raw.keywords.map(k => String(k).trim()).filter(Boolean).slice(0, 8) : [];
    q.score = Math.max(1, Math.min(30, Math.round(Number(raw.score) || 10)));
  }
  return q;
}

async function generateAiQuestions(courseId, pointId, difficulty, count, focusPointIds) {
  if (!llmReady()) return { ok: false, reason: 'not-configured' };
  const n = Math.max(1, Math.min(5, Number(count) || 3));
  const courseData = db.courses[courseId] || null;
  const course = courseData && courseData.course;
  const courseName = (course && course.name) ? course.name : '';
  const focusIds = Array.isArray(focusPointIds) ? focusPointIds.filter(Boolean) : [];
  const focusPointId = pointId || (focusIds.length ? focusIds[Math.floor(Math.random() * focusIds.length)] : '');
  const point = focusPointId ? (((courseData && courseData.points) || []).find(p => p.id === focusPointId) || P(focusPointId)) : null;
  const diff = difficulty || '基础';

  /* 培训材料①：目标知识点（+ 最多 2 个相关）的课本原文 / 公式 / 教材例题 */
  const contextIds = [];
  if (focusPointId) contextIds.push(focusPointId);
  focusIds.forEach(id => { if (!contextIds.includes(id)) contextIds.push(id); });
  const knowledgeBlock = buildKnowledgeContext(courseId, contextIds, { maxPoints: 3, maxExamples: 2, excerptLen: 380 });

  /* 培训材料②：真题库里同知识点 / 同难度的真实题目（带解析）作为风格样本 */
  const exemplarBlock = sampleQuestionExemplars(courseId, focusPointId, diff, 3);

  const system = [
    `你是高校「${courseName}」课程的命题专家，正在为学生生成练习题。`,
    '',
    '【教材依据】以下是本课程该知识点对应的教材片段（原文 / 公式 / 例题），你必须以此为主要命题依据：',
    knowledgeBlock || '（未取到该知识点的教材片段，请仅依据课程名与知识点标题命题，不要编造教材未涉及的内容）',
    '',
    exemplarBlock
      ? `【本课程真题风格样本】请模仿这些题目的题干表述、公式记号（数学/物理公式用 LaTeX，如 e^{x}、\\frac{}{}、\\sqrt{}、\\int、\\lim_{x\\to 0}）、难度分层与解析写法。以上仅为风格参考，禁止在输出中复述或照抄这些题干：\n${exemplarBlock}`
      : '',
    '',
    '【命题要求】',
    '1. 以上述教材片段为主要依据；可以出同类常规考法，但不得与教材中的定义、公式、结论冲突，且应落在对应知识点范围内。',
    `2. 难度对标所选档位（${diff}）：基础题直接考定义/公式的简单应用，提高题需要多步变形或综合。`,
    '3. 单选题 4 个选项且只有 1 个正确；简答题给出标准答案要点（reference）与得分关键词（keywords），便于后续判分。',
    '4. 公式一律用 LaTeX 写法（如 \\frac{}{}、\\sqrt{}、\\int、\\lim、e^{x}），不要用纯文本歧义写法。',
    '5. 题干清晰、可判分，不要出现开放性无标准答案的设问。',
    '【输出】严格只输出一个 JSON 数组，不要任何解释、代码块标记或多余文字。每个元素结构：',
    '{"type":"single 或 short","stem":"题干文本","options":["选项A","选项B","选项C","选项D"],"answer":单选填正确选项索引整数(从0开始)，简答填空字符串或留空,"score":单选5或简答10,"keywords":["得分关键词"],"reference":"简答题标准答案与要点，单选填空字符串"}'
  ].filter(Boolean).join('\n');

  const around = point ? `围绕知识点「${point.title}」（教材第 ${point.page} 页）` : '覆盖本课程核心知识点';
  const user = `请生成 ${n} 道${diff}难度的练习题，${around}。单选与简答均可（建议混合），严格按系统要求只返回 JSON 数组。`;
  let res;
  try {
    res = await callLLM({ messages: [{ role: 'system', content: system }, { role: 'user', content: user }], temperature: 0.7, maxTokens: 1500 });
  } catch (e) {
    return { ok: false, reason: 'error', error: String(e) };
  }
  if (!res.ok) return { ok: false, reason: res.reason, error: res.error };
  const arr = parseQuestionArray(res.text).map(deepDecodeEscapes);
  const questions = [];
  arr.forEach((raw, idx) => {
    const q = normalizeAiQuestion(raw, idx, courseId, focusPointId, diff);
    if (q) questions.push(q);
  });
  return { ok: true, questions };
}

function startPracticePaper(questions, courseId) {
  const list = (questions || []).filter(Boolean);
  if (!list.length) { toast('没有可用的题目，请调整筛选条件'); return; }
  if (db.courses[courseId]) useCourse(db, courseId);
  const answers = {};
  list.forEach(q => { answers[q.id] = { text: '', images: [] }; });
  ui.practice = { courseId, questions: list, answers, result: null, at: Date.now() };
  location.hash = '#/student/practice-play';
  render();
}

function practiceWrongPointIds(courseId) {
  return [...new Set(studentWrongQuestions(courseId)
    .map(w => (w.question && w.question.knowledgeId) || (w.point && w.point.id))
    .filter(Boolean))];
}

function openWrongPractice() {
  const courseId = currentWrongCourseId() || db.courseId || 'math';
  const wrongs = studentWrongQuestions(courseId);
  ui.practiceCourse = courseId;
  ui.practicePoint = '';
  ui.practiceWrongOnly = wrongs.length > 0;
  location.hash = '#/student/practice-self';
  render();
}

function startAllWrongRedo() {
  const wrongs = studentWrongQuestions(currentWrongCourseId());
  if (!wrongs.length) { toast('当前课程暂无错题'); return; }
  ui.wrongSelected = wrongs.map(w => w.qid);
  startWrongRedo();
}

function buildPracticeExam() {
  const courseId = ui.practiceCourse || db.courseId || 'math';
  const qs = sampleExamQuestions(courseId, {
    pointId: ui.practicePoint || '',
    pointIds: ui.practiceWrongOnly ? practiceWrongPointIds(courseId) : null,
    difficulty: ui.practiceDifficulty || '',
    count: ui.practiceCount || 5
  });
  startPracticePaper(qs, courseId);
}

async function buildPracticeAi() {
  if (!llmReady()) { toast('请先在右上角「模型」中配置可用的大模型'); render(); return; }
  const courseId = ui.practiceCourse || db.courseId || 'math';
  const focusPointIds = ui.practiceWrongOnly ? practiceWrongPointIds(courseId) : null;
  ui.practiceGenLoading = true;
  render();
  const res = await generateAiQuestions(courseId, ui.practicePoint || '', ui.practiceDifficulty || '', ui.practiceCount || 5, focusPointIds);
  ui.practiceGenLoading = false;
  if (!res.ok) { toast('AI 出题失败，请稍后重试或检查模型配置'); render(); return; }
  if (!res.questions.length) { toast('AI 未返回有效题目，请重试'); render(); return; }
  startPracticePaper(res.questions, courseId);
}

async function buildPracticeMixed() {
  if (!llmReady()) { toast('混合组卷需要先配置可用的大模型'); render(); return; }
  const total = Math.max(1, Math.min(10, Number(ui.practiceCount) || 5));
  if (total < 2) { toast('混合组卷至少需要 2 道题，请增加题目数量'); return; }
  const courseId = ui.practiceCourse || db.courseId || 'math';
  const pointId = ui.practicePoint || '';
  const difficulty = ui.practiceDifficulty || '';
  const focusPointIds = ui.practiceWrongOnly ? practiceWrongPointIds(courseId) : null;
  const examCount = Math.floor(total / 2);
  const examQuestions = sampleExamQuestions(courseId, {
    pointId, pointIds: focusPointIds, difficulty, count: examCount
  });
  if (!examQuestions.length) { toast('当前筛选条件下没有往年真题，请调整后再混合组卷'); return; }
  ui.practiceGenLoading = true;
  render();
  const res = await generateAiQuestions(courseId, pointId, difficulty, total - examQuestions.length, focusPointIds);
  ui.practiceGenLoading = false;
  if (!res.ok || !res.questions.length) {
    toast('AI 出题失败，混合组卷未开始，请检查模型配置后重试');
    render();
    return;
  }
  const questions = [];
  const size = Math.max(examQuestions.length, res.questions.length);
  for (let i = 0; i < size; i++) {
    if (examQuestions[i]) questions.push(examQuestions[i]);
    if (res.questions[i]) questions.push(res.questions[i]);
  }
  startPracticePaper(questions, courseId);
}

function setPracticeOption(qid, index) {
  const ref = answerStateRef('practice', qid);
  if (!ref) return;
  ref.text = String(index);
  render();
}

function setPracticeShort(qid, value) {
  const ref = answerStateRef('practice', qid);
  if (!ref) return;
  ref.text = value;
}

async function submitPractice() {
  const paper = ui.practice;
  if (!paper || paper.result) return;
  const items = [];
  for (const q of paper.questions) {
    const value = paper.answers[q.id] || { text: '', images: [] };
    let score, review = null;
    if (q.type === 'single') {
      const t = answerText(value).trim();
      score = (t !== '' && Number(t) === q.answer) ? q.score : 0;
    } else {
      review = await gradeShortAnswerLLM(q, answerText(value), answerImages(value));
      score = review.score;
    }
    items.push({ qid: q.id, score, max: q.score, answer: value, review });
  }
  const total = items.reduce((s, it) => s + it.score, 0);
  const max = items.reduce((s, it) => s + it.max, 0);
  paper.result = { total, max, items };
  if (!Array.isArray(db.practiceRecords)) db.practiceRecords = [];
  db.practiceRecords.unshift({
    id: `pr-${Date.now()}`,
    courseId: paper.courseId,
    studentId: currentStudentId(),
    studentName: currentStudent().name,
    at: nowStamp(),
    total, max,
    questions: JSON.parse(JSON.stringify(paper.questions)),
    items
  });
  saveDb();
  render();
  toast(`练习完成，得分 ${total} / ${max}`);
}

function openPracticeRecord(id) {
  const rec = (db.practiceRecords || []).find(r => r.id === id);
  if (!rec) return;
  const answers = {};
  (rec.items || []).forEach(it => { answers[it.qid] = it.answer || { text: '', images: [] }; });
  ui.practice = {
    courseId: rec.courseId,
    questions: JSON.parse(JSON.stringify(rec.questions || [])),
    answers,
    result: { total: rec.total, max: rec.max, items: rec.items },
    at: rec.at,
    historyId: rec.id
  };
  location.hash = '#/student/practice-play';
  render();
}

function exitPractice() {
  ui.practice = null;
  location.hash = '#/student/practice-self';
  render();
}

function startAssignment(id) {
  const assignment = A(id);
  if (!assignment) return;
  if (!mySubmission(id)) {
    if (isExpired(assignment)) { toast('本次作业已截止，无法开始作答'); return; }
    if (assignment.mode === 'exam' && !examCanEnter(assignment)) {
      const s = examStatus(assignment);
      if (s === 'scheduled') toast(`未到考试发放时间（${formatDue(assignment.openAt)}），请稍后再试`);
      else if (s === 'closed') toast('考试已结束，无法作答');
      return;
    }
  }
  /* 课堂问答：首次开始时记录起始时刻，刷新不重置，到点自动交卷 */
  ensureAssignmentDraft(id);
  ui.activeQuestionId = assignment.questionIds[0];
  location.hash = `#/student/practice/${id}`;
  render();
}

/** 提交互斥：页面倒计时与全局看门狗可能同时到达归零点，避免重复交卷 */
const submitLocks = {};

async function submitAssignment(assignmentId, opts) {
  const assignment = A(assignmentId);
  if (!assignment) return;
  const auto = !!(opts && opts.auto);

  if (!auto && isAssignmentLockedForSubmit(assignment)) {
    if (assignment.mode === 'exam') toast('考试已到收卷时间，无法提交');
    else toast('本次作业已截止，无法提交');
    return;
  }
  if (submitLocks[assignmentId]) return;
  submitLocks[assignmentId] = true;

  try {
    if (auto) persistQuizDraftNow();
    const draft = draftFor(assignmentId);
    const missing = assignment.questionIds.filter(qid => !answerHasContent(draft[qid]) && !quizQuestionLocked(assignment, qid));
    if (!auto && missing.length) {
      toast(`还有 ${missing.length} 道题未作答`);
      return;
    }
    if (mySubmission(assignmentId)) {
      toast('本次任务已提交');
      return;
    }

    const answers = {};
    const scores = {};
    const aiReviews = {};
    let total = 0;

    for (const qid of assignment.questionIds) {
      const q = Q(qid);
      const value = draft[qid];
      answers[qid] = value;
      if (!q) { scores[qid] = 0; continue; }
      if (q.type === 'single' || q.type === 'judge') {
        const t = answerText(value).trim();
        const got = (t !== '' && Number(t) === q.answer) ? q.score : 0;
        scores[qid] = got;
        total += got;
        const imgs = answerImages(value);
        if (imgs.length) aiReviews[qid] = { score: got, comment: `附 ${imgs.length} 张解题过程照片，仅供教师参考，不影响客观题判分。`, usedLLM: false };
      } else if (q.type === 'fill') {
        const got = fillAnswerCorrect(q, value) ? q.score : 0;
        scores[qid] = got;
        total += got;
      } else {
        const review = await gradeShortAnswerLLM(q, answerText(value), answerImages(value));
        scores[qid] = review.score;
        aiReviews[qid] = review;
        total += review.score;
      }
    }

    if (mySubmission(assignmentId)) { saveDb(); render(); return; }

    const hasShort = assignment.questionIds.some(qid => { const q = Q(qid); return q && q.type === 'short'; });

    db.submissions.unshift({
      id: `sub-own-${assignmentId}`,
      courseId: db.courseId,
      classId: db.studentClassId,
      assignmentId,
      studentId: currentStudentId(),
      studentName: currentStudent().name,
      answers,
      scores,
      aiReviews,
      total,
      max: totalScore(assignment.questionIds),
      status: hasShort ? 'ai_reviewed' : 'auto',
      submittedAt: nowStamp()
    });

    /* 提交后清除限时开始记录与草稿，停止倒计时 */
    if (db.quizStart && assignmentId in db.quizStart) delete db.quizStart[assignmentId];
    if (db.quizQStart && assignmentId in db.quizQStart) delete db.quizQStart[assignmentId];
    if (db.quizDrafts && assignmentId in db.quizDrafts) delete db.quizDrafts[assignmentId];
    if (ui.draftAssignmentId === assignmentId) { ui.draftAssignmentId = null; ui.draft = {}; }

    saveDb();
    render();
    toast(auto ? '⏱ 时间到，已自动交卷并判分' : '已提交，AI 已完成初评');
  } finally {
    delete submitLocks[assignmentId];
  }
}

/* ---------------- 教师复核 ---------------- */

/** 取该次提交所属作业中的简答题（支持同一课程存在多份作业） */
function reviewShortQuestion(sub) {
  const assignment = sub ? A(sub.assignmentId) : null;
  if (!assignment) return null;
  return assignment.questionIds.map(id => Q(id)).find(q => q && q.type === 'short') || null;
}

function prepareReviewDraft(sub) {
  const shortQ = reviewShortQuestion(sub);
  const shortId = shortQ ? shortQ.id : null;
  const pointScore = shortId && sub.scores[shortId] !== undefined ? sub.scores[shortId] : 0;
  ui.reviewDraft = {
    score: sub.teacherReview ? sub.teacherReview.score : pointScore,
    comment: sub.teacherReview ? sub.teacherReview.comment : (shortId && sub.aiReviews?.[shortId]?.comment) || ''
  };
}

function openReview(subId) {
  const sub = submissionOf(subId);
  if (!sub) { toast('未找到该提交记录'); return; }
  ui.activeSubmissionId = subId;
  const target = '#/teacher/review';
  const onReviewPage = location.hash === target;
  /* 从学情看板跳入时切到对应分区，保证该记录出现在左侧列表 */
  if (!onReviewPage) {
    const shortQ = reviewShortQuestion(sub);
    ui.reviewFilter = shortQ ? (sub.status === 'reviewed' ? 'reviewed' : 'pending') : 'auto';
  }
  prepareReviewDraft(sub);
  if (onReviewPage) render();
  else location.hash = target;
}

function quickScore(kind) {
  const sub = submissionOf(ui.activeSubmissionId);
  const shortQ = reviewShortQuestion(sub);
  if (!sub || !shortQ || !ui.reviewDraft) return;

  const scoreInput = document.getElementById('review-score');
  const commentInput = document.getElementById('review-comment');
  if (scoreInput) ui.reviewDraft.score = scoreInput.value;
  if (commentInput) ui.reviewDraft.comment = commentInput.value;

  const generated = sub.aiReviews?.[shortQ.id];
  if (kind === 'ai') ui.reviewDraft.score = generated ? generated.score : 0;
  else if (kind === 'max') ui.reviewDraft.score = shortQ.score;
  else ui.reviewDraft.score = 0;

  render();
}

function quickComment(text) {
  if (!ui.reviewDraft) return;
  const scoreInput = document.getElementById('review-score');
  const commentInput = document.getElementById('review-comment');
  if (scoreInput) ui.reviewDraft.score = scoreInput.value;

  const base = commentInput ? commentInput.value.trim() : (ui.reviewDraft.comment || '');
  ui.reviewDraft.comment = base ? `${base}\n${text}` : text;
  render();
}

function batchAdoptReviews() {
  const homeworkIds = new Set((db.assignments || []).filter(a => a.mode === 'homework').map(a => a.id));
  /* 纯客观题已自动判分，不进入人工复核 */
  const pending = db.submissions.filter(s => homeworkIds.has(s.assignmentId) && s.classId === teacherClassId() && s.status !== 'reviewed' && !!reviewShortQuestion(s));
  if (!pending.length) {
    toast('没有待复核的提交');
    return;
  }

  pending.forEach(sub => {
    const shortQ = reviewShortQuestion(sub);
    const review = shortQ ? sub.aiReviews?.[shortQ.id] : null;
    if (shortQ && review) {
      sub.scores[shortQ.id] = review.score;
      sub.teacherReview = {
        score: review.score,
        comment: review.comment,
        reviewedAt: nowStamp(),
        reviewedBy: db.course.teacher
      };
    } else {
      sub.teacherReview = {
        score: sub.total,
        comment: '已复核，无补充说明。',
        reviewedAt: nowStamp(),
        reviewedBy: db.course.teacher
      };
    }
    sub.total = Object.values(sub.scores).reduce((a, b) => a + b, 0);
    sub.status = 'reviewed';
  });

  if (ui.activeSubmissionId) {
    const active = submissionOf(ui.activeSubmissionId);
    if (active) prepareReviewDraft(active);
  }
  saveDb();
  render();
  toast(`已复核 ${pending.length} 份，成绩已同步学生端`);
}

function saveReview() {
  const sub = submissionOf(ui.activeSubmissionId);
  if (!sub || !ui.reviewDraft) return;
  const shortQ = reviewShortQuestion(sub);
  if (!shortQ) return;
  const max = shortQ.score;
  const rawScore = String(ui.reviewDraft.score ?? '').trim();
  if (!rawScore) {
    toast('请先填写简答题得分再完成复核');
    return;
  }
  let score = Number(rawScore);
  if (Number.isNaN(score)) {
    toast('请输入有效的得分');
    return;
  }
  score = Math.max(0, Math.min(max, score));

  sub.teacherReview = {
    score,
    comment: ui.reviewDraft.comment.trim() || '已复核，无补充说明。',
    reviewedAt: nowStamp(),
    reviewedBy: db.course.teacher
  };
  sub.scores[shortQ.id] = score;
  sub.total = Object.values(sub.scores).reduce((a, b) => a + b, 0);
  sub.status = 'reviewed';

  const nextPending = db.submissions
    .filter(s => s.assignmentId === sub.assignmentId && s.id !== sub.id && s.status !== 'reviewed')
    .sort((a, b) => (a.submittedAt < b.submittedAt ? -1 : 1))[0];

  if (nextPending) {
    ui.activeSubmissionId = nextPending.id;
    prepareReviewDraft(nextPending);
  } else {
    ui.reviewDraft = null;
  }
  saveDb();
  render();
  toast(nextPending ? '复核完成，已切换到下一位待复核' : '复核完成，学生端已同步成绩');
}

/* ---------------- 私信与问答 ---------------- */

function sendMessage(form) {
  const body = (form.body || '').trim();
  if (!body) {
    toast('请输入问题内容');
    return;
  }
  /* 学生手动选择请教哪位老师；未选时默认该课程主讲老师 */
  const teacher = TEACHERS.find(t => t.id === form.addressedTo) || teachersOfCourse(db.courseId)[0] || null;
  db.messages.unshift({
    id: 'm' + Date.now(),
    courseId: db.courseId,
    classId: db.studentClassId,
    authorId: currentStudentId(),
    authorName: currentStudent().name,
    anonymous: form.anonymous,
    visibility: form.anonymous ? 'public' : 'private',
    body,
    questionId: form.questionId || null,
    addressedTo: teacher ? teacher.id : null,
    addressedToName: teacher ? teacher.name : db.course.teacher,
    answer: null,
    answeredBy: null,
    answeredById: null,
    createdAt: nowStamp(),
    answeredAt: null,
    answers: []
  });
  ui.prefillMessage = '';
  saveDb();
  render();
  toast(form.anonymous ? '已匿名公开到课程问答广场' : `已发送给${teacher ? teacher.name : db.course.teacher}`);
}

function openMessage(id) {
  ui.activeMessageId = id;
  render();
}

function sendReply(id, text) {
  const message = db.messages.find(m => m.id === id);
  const body = (text || '').trim();
  const isTeacher = db.session.role === 'teacher';
  const isStudent = db.session.role === 'student';
  if (!message || (!isTeacher && !isStudent)) return;
  if (!body) {
    toast('请输入回答内容');
    return;
  }
  const classId = isTeacher ? teacherClassId() : db.studentClassId;
  if (message.courseId !== db.courseId || message.classId !== classId) {
    toast('只能回答当前课程和班级的问题');
    return;
  }
  if (message.visibility !== 'public' && !isTeacher) {
    toast('私信仅任课老师可以回答');
    return;
  }

  const at = nowStamp();
  const teacher = isTeacher ? currentTeacher() : null;
  const reply = {
    id: `a-${Date.now()}`,
    body,
    authorId: teacher ? teacher.id : currentStudentId(),
    authorName: teacher ? teacher.name : currentStudent().name,
    authorRole: teacher ? 'teacher' : 'student',
    anonymous: !teacher,
    createdAt: at
  };

  if (message.visibility === 'public') {
    message.answers = messageAnswers(message).concat(reply);
  } else {
    message.answer = body;
    message.answeredBy = teacher.name;
    message.answeredById = teacher.id;
    message.answeredAt = at;
    message.answers = [reply];
  }
  saveDb();
  render();
  toast(message.visibility === 'public' ? '回答已发布到问答广场' : '已回答');
}

function reopenReply(id) {
  const message = db.messages.find(m => m.id === id);
  if (db.session.role !== 'teacher' || !message || message.visibility !== 'private') return;
  if (message.courseId !== db.courseId || message.classId !== teacherClassId()) return;
  message.answer = null;
  message.answeredBy = null;
  message.answeredById = null;
  message.answeredAt = null;
  message.answers = [];
  saveDb();
  render();
}

/* ---------------- AI 答疑 ---------------- */

function openTutor(qid) {
  ui.tutorQuestionId = qid;
  if (!ui.aiChats[qid]) ui.aiChats[qid] = [];
  render();
}

function closeTutor() {
  ui.tutorQuestionId = null;
  render();
}

function askHint(level, qid) {
  qid = qid || ui.tutorQuestionId;
  if (!qid) return;
  const text = ['给我一点提示', '再提示一步', '查看完整解析'][level];
  askTutor(text, qid);
}

async function askTutor(text, qid) {
  qid = qid || ui.tutorQuestionId || ui.aiHomeQuestionId;
  if (!qid) return;
  const q = Q(qid);
  if (!q) return;
  const chats = ui.aiChats[qid] || (ui.aiChats[qid] = []);
  chats.push({ role: 'me', text });
  const pending = { role: 'ai', text: '', pending: true };
  chats.push(pending);
  render();
  scrollChatBottom();

  let answer = mockAi.reply(q, text);
  let usedLLM = false;
  let fallbackReason = '未配置可用的大模型，请从右上角「模型」完成配置';
  if (llmReady()) {
    const messages = buildTutorMessages(chats, q);
    const res = await callLLM({ messages, temperature: 0.6, maxTokens: 700 });
    if (res.ok && res.text.trim()) {
      answer = res.text.trim();
      usedLLM = true;
      fallbackReason = '';
    } else {
      fallbackReason = describeLlmFailure(res);
    }
  }
  pending.text = answer;
  pending.pending = false;
  pending.usedLLM = usedLLM;
  pending.model = usedLLM ? llmConfig.model : '';
  pending.fallbackReason = fallbackReason;
  render();
  scrollChatBottom();
}

function setAiHomeMode(mode) {
  ui.aiHomeMode = mode === 'question' ? 'question' : 'textbook';
  render();
}

function setAiHomeQuestion(qid) {
  if (!Q(qid)) return;
  ui.aiHomeQuestionId = qid;
  if (!ui.aiChats[qid]) ui.aiChats[qid] = [];
  render();
}

function sendAiHomeTutor() {
  const input = document.getElementById('ai-home-tutor-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  askTutor(text, ui.aiHomeQuestionId);
}

/* ---------------- AI 模型设置 ---------------- */

function openLlmSettings() {
  ui.llmSettingsOpen = true;
  render();
}

function closeLlmSettings() {
  ui.llmSettingsOpen = false;
  render();
}

/* ---------------- 账号设置与数据备份 ---------------- */

function openAccountSettings() {
  ui.accountModalOpen = true;
  render();
}

function closeAccountSettings() {
  ui.accountModalOpen = false;
  render();
}

/** 修改当前登录账号的密码：校验旧密码后写入 SHA-256 覆盖值 */
async function savePasswordChange(form) {
  if (!form) return;
  const account = currentAccount();
  const oldPass = String(form.oldPassword.value || '');
  const newPass = String(form.newPassword.value || '');
  const confirmPass = String(form.confirmPassword.value || '');
  if (!oldPass || !newPass || !confirmPass) { toast('请完整填写当前密码、新密码和确认密码'); return; }
  if (newPass.length < 6) { toast('新密码至少 6 位'); return; }
  if (newPass !== confirmPass) { toast('两次输入的新密码不一致'); return; }
  if (newPass === oldPass) { toast('新密码不能与当前密码相同'); return; }
  const oldHash = await hashPassword(oldPass);
  if (oldHash !== accountPassHash(account)) { toast('当前密码不正确'); return; }
  setAccountPassHash(account.id, await hashPassword(newPass));
  saveDb();
  form.reset();
  toast('密码已更新，下次登录请使用新密码');
}

/** 导出整库备份（课程、班级、作答、错题、提问、课件索引） */
function exportBackup() {
  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
  const payload = { app: 'zhike-ai', exportedAt: d.toISOString(), data: db };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `知课AI-整库备份-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('已导出整库备份');
}

/** 从备份文件恢复：校验版本后覆盖本地数据并刷新 */
function importBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      const data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || data.version !== 5 || !data.courses) throw new Error('不是知课 AI 的整库备份');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      toast('备份已恢复，正在刷新…');
      setTimeout(() => location.reload(), 600);
    } catch (err) {
      toast(`备份文件无效：${err.message || '无法解析'}`);
    }
  };
  reader.readAsText(file);
}

/** 打开学生管理确认弹窗（移出班级 / 重置密码） */
function askStudentAction(kind, studentId) {
  const cls = currentClass();
  if (!cls) { toast('请先选择班级'); return; }
  ui.studentAction = { kind, studentId, classId: cls.id };
  render();
}

function closeStudentAction() {
  ui.studentAction = null;
  render();
}

function confirmStudentAction() {
  const act = ui.studentAction;
  ui.studentAction = null;
  if (!act) return;
  const student = STUDENTS.find(s => s.id === act.studentId);
  if (!student) { render(); return; }
  if (act.kind === 'remove') {
    if (db.studentClasses && db.studentClasses[student.id] === act.classId) delete db.studentClasses[student.id];
    if (db.session.role === 'student' && db.session.userId === student.id && db.studentClassId === act.classId) db.studentClassId = null;
    saveDb();
    render();
    toast(`已将${student.name}移出班级，学习记录仍保留`);
    return;
  }
  setAccountPassHash(student.id, student.passHash);
  saveDb();
  render();
  toast(`已将${student.name}的密码重置为初始密码`);
}

function applyLlmPreset(key) {
  const p = LLM_PRESETS[key];
  if (!p) return;
  const f = document.getElementById('llm-settings-form');
  if (!f) return;
  if (p.baseUrl) f.baseUrl.value = p.baseUrl;
  if (p.model) f.model.value = p.model;
  toast(`已填入「${p.label}」预设，确认 Key 后点保存`);
}

function toggleLlmKeyVisibility() {
  const input = document.getElementById('llm-key-input');
  const btn = document.getElementById('llm-key-toggle');
  if (!input) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  if (btn) btn.textContent = show ? '隐藏' : '显示';
}

function saveLlmSettings() {
  const f = document.getElementById('llm-settings-form');
  if (!f) return;
  const data = {};
  new FormData(f).forEach((v, k) => { data[k] = v; });
  const baseUrl = String(data.baseUrl || '').trim();
  const model = String(data.model || '').trim();
  const visionBaseUrl = String(data.visionBaseUrl || '').trim();
  const visionModel = String(data.visionModel || '').trim();
  if (!/^https?:\/\//i.test(baseUrl)) { toast('Base URL 需以 http(s):// 开头'); return; }
  if (!model) { toast('模型名称不能为空'); return; }
  if (visionBaseUrl && !/^https?:\/\//i.test(visionBaseUrl)) { toast('视觉 Base URL 需以 http(s):// 开头'); return; }
  saveLlmConfig({
    enabled: data.enabled === 'on',
    baseUrl,
    model,
    apiKey: String(data.apiKey || ''),
    visionBaseUrl,
    visionModel
  });
  toast('已保存 AI 模型配置');
  ui.llmSettingsOpen = false;
  render();
}

async function testLlmVisionConnection() {
  if (!llmReady()) { toast('请先填写文本模型的 Base URL、模型名称和 API Key'); return; }
  toast('正在测试视觉连接…');
  const res = await callLLM({
    useVision: true,
    messages: [{ role: 'user', content: '只回复四个字：视觉就绪' }],
    temperature: 0,
    maxTokens: 20
  });
  if (res.ok) toast(`视觉连接成功：${(res.text || '').trim().slice(0, 30)}`);
  else toast(`视觉连接失败（${res.reason}）：${(res.error || '').slice(0, 60)}`);
}

function clearLlmSettingsAction() {
  clearLlmConfig();
  toast('已清除配置，恢复默认 Agnes 预设（需重新填写 Key）');
  render();
}

async function testLlmConnection() {
  if (!llmReady()) { toast('请先填写 Base URL、模型名称和 API Key'); return; }
  toast('正在测试连接…');
  const res = await callLLM({
    messages: [{ role: 'user', content: '只回复四个字：连接成功' }],
    temperature: 0,
    maxTokens: 20
  });
  if (res.ok) toast(`连接成功：${(res.text || '').trim().slice(0, 30)}`);
  else toast(`连接失败（${res.reason}）：${(res.error || '').slice(0, 60)}`);
}
