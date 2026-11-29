/* ============================================================
 * 状态管理、本地持久化、AI 服务
 * ============================================================ */

let db = loadDb();

/* 仅存在于内存的界面状态，不写入 localStorage */
const ui = {
  chapterId: db.mindMap[0].id,
  sectionId: db.mindMap[0].sections[0].id,
  pointId: null,
  drawerPointId: null,
  editQuestionId: null,
  mmCollapsed: {},
  mmScope: 'all',
  mmRangeFrom: null,
  mmRangeTo: null,
  mmEdit: false,
  mmScale: 1,
  editingNode: null,
  activeQuestionId: 'q1',
  qaTab: 'summary',
  practiceTab: 'quiz',
  activeMessageId: null,
  activeSubmissionId: null,
  reviewDraft: null,
  reviewFilter: 'pending',
  draft: {},
  draftAssignmentId: null,
  exerciseDraft: {},
  previewImage: null,
  aiChats: {},
  tutorQuestionId: null,
  prefillMessage: '',
  gen: null,
  genChapterId: db.mindMap[0]?.id || null,
  aiMapFilter: 'all',
  activeAiMapId: null,
  aiMapCollapsed: {},
  aiMapEditId: null,
  editingAiNode: null,
  aiDrawerPoint: null,
  activeExamId: null,
  examGen: null,
  tbTab: 'examples',
  exSelected: [],
  pendingJoin: '',
  learnTab: 'map',
  selfCheckFilter: 'all',
  selfCheckScope: 'all',
  selfCheckCollapsed: {},
  pptPage: null,
  aiPage: null,
  aiSection: null,
  aiPagePicked: false, // 用户是否主动选过页/小节（默认页不算）
  pptPreviewPage: null,
  slideDeck: null, // 幻灯片原图浏览：{ id, page }，见 js/slide-decks.js
  aiHomeChat: [],
  aiHomeMode: 'textbook',
  aiHomeQuestionId: null,
  activeAiQuestionId: null,
  scanOpen: false,
  courseModalOpen: false,
  courseDraftCode: '',
  exRecommendReason: '',
  practiceItem: null,
  wrongCourseId: '',
  wrongSelected: [],
  wrongPointFilter: '',
  practiceWrongOnly: false,
  practiceSource: 'exam',
  redo: null,
  exTargets: null,
  reviewPointId: null,
  llmSettingsOpen: false,
  accountModalOpen: false,
  /* 学生端 PPT 导图树：小节收起状态，默认展开 */
  aiTreeCollapsed: {},
  /* 学生端章节块是否展开导图：默认收起，点一下才出现 */
  aiChapterOpen: {},
  /* 学生端全书知识框架是否展开：默认收起 */
  mmPanelOpen: false,
  /* 学生管理确认弹窗：{ kind: 'remove' | 'reset', studentId, classId } */
  studentAction: null,
  llmPending: false,
  resetConfirmOpen: false,
  /* 发布/修改任务时间弹窗：新建 { qid, mode }，编辑 { assignmentId } */
  publishDraft: null,
  /* 教材习题下发的截止时间（时间戳），null 表示用默认 3 天 */
  exDueAt: null,
  /* 课件发放记录弹窗：新建 {} ，编辑 { id } */
  deckReleaseDraft: null,
  /* 考试组卷面板：null=关闭；打开时 { questionIds, pendingOcr, title, openAt, closeAt, duration, pointFilter, generating, ocrBusy } */
  examBuilder: null,
  /* 大学物理定一动三可视化：目录筛选、当前预览与各模型参数（仅内存） */
  vizSectionFilter: 'all',
  vizActiveId: null,
  vizValues: {},
  vizFixed: {}
};

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 5 && parsed.courses) {
        if (!Array.isArray(parsed.redoRecords)) parsed.redoRecords = [];
        if (!Array.isArray(parsed.reviewList)) parsed.reviewList = [];
        if (!Array.isArray(parsed.practiceRecords)) parsed.practiceRecords = [];
        if (!parsed.quizStart || typeof parsed.quizStart !== 'object') parsed.quizStart = {};
        if (!parsed.quizDrafts || typeof parsed.quizDrafts !== 'object') parsed.quizDrafts = {};
        if (!parsed.selfCheck || typeof parsed.selfCheck !== 'object') parsed.selfCheck = {};
        /* 多学生账号：旧数据没有入班映射时补一个空表，并把原有班级归给 s1 */
        if (!parsed.studentClasses || typeof parsed.studentClasses !== 'object') parsed.studentClasses = {};
        if (!parsed.studentClasses.s1 && parsed.studentClassId) parsed.studentClasses.s1 = parsed.studentClassId;
        if (!parsed.accountPassHashes || typeof parsed.accountPassHashes !== 'object') parsed.accountPassHashes = {};
        /* 旧版本预置的模拟提交不参与任何真实学习流程，仅保留学生本人实际产生的记录。 */
        const storedSubmissions = Array.isArray(parsed.submissions) ? parsed.submissions : [];
        parsed.submissions = storedSubmissions.filter(s =>
          s && s.isDemo !== true && !/^(?:math|physics)-sub-/.test(String(s.id || ''))
        );
        if (parsed.submissions.length !== storedSubmissions.length) {
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed)); } catch (e) { /* ignore */ }
        }
        /* 学生端不再出现「课后习题」字样，旧数据统一改为中性名称 */
        Object.entries(parsed.courses).forEach(([courseId, data]) => {
          (data.distributed || []).forEach(d => {
            if (typeof d.title === 'string' && d.title.indexOf('课后习题') === 0) {
              d.title = d.title.replace(/^课后习题\s*·\s*/, '');
            }
          });
          /* 兼容旧数据：缺少真题库或限时字段时补默认值 */
          if (!Array.isArray(data.examQuestions)) data.examQuestions = [];
          if (!Array.isArray(data.deckReleases)) data.deckReleases = [];
          if (!Array.isArray(data.aiMindMaps)) data.aiMindMaps = [];
          if (!Array.isArray(data.visualizations) || (courseId === 'physics' && !data.visualizations.length)) data.visualizations = clone(courseId === 'physics' ? (window.PHYSICS_VISUALIZATIONS || []) : []);
          if (!Array.isArray(data.visualizationReleases)) data.visualizationReleases = [];
          data.deckReleases.forEach(r => {
            if (!r.lessonDate) r.lessonDate = lessonDateFromTs(r.scheduledAt || r.createdAt || Date.now());
            if (!r.kind) r.kind = 'static';
            if (!r.slideCount) r.slideCount = r.pageEnd && r.pageStart ? r.pageEnd - r.pageStart + 1 : 0;
          });
          (data.assignments || []).forEach(a => {
            if (a.mode === 'quiz' && !a.duration) a.duration = 10;
            if (a.mode === 'exam') {
              if (a.openAt === undefined) a.openAt = null;
              if (a.closeAt === undefined) a.closeAt = null;
              if (a.duration === undefined) a.duration = null;
            }
          });
        });
        /* 课程内容版本检测：SUBJECTS 数据更新后，自动刷新本地缓存的课程内容，
           仅替换 courses（教材/知识点/题目等内容），保留学生答题进度、错题等顶层数据；
           API Key 存在独立的 localStorage 键，不受影响。 */
        if (parsed.seedVersion !== SEED_VERSION) {
          const uploadedReleases = {};
          const visualReleases = {};
          const aiMindMaps = {};
          Object.entries(parsed.courses).forEach(([courseId, data]) => {
            uploadedReleases[courseId] = (data.deckReleases || []).filter(r => r.kind === 'pptx' && r.deckKey);
            visualReleases[courseId] = data.visualizationReleases || [];
            aiMindMaps[courseId] = data.aiMindMaps || [];
          });
          const fresh = buildSeed();
          Object.entries(fresh.courses).forEach(([courseId, data]) => {
            data.deckReleases = [...(uploadedReleases[courseId] || []), ...(data.deckReleases || [])];
            data.visualizationReleases = (visualReleases[courseId] || []).filter(r => (data.visualizations || []).some(v => v.id === r.modelId));
            data.aiMindMaps = aiMindMaps[courseId] || [];
          });
          parsed.courses = fresh.courses;
          parsed.seedVersion = SEED_VERSION;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed)); } catch (e) { /* ignore */ }
        }
        useCourse(parsed, parsed.courseId || 'math');
        return parsed;
      }
    }
  } catch (err) {
    console.warn('读取本地数据失败，已重新初始化', err);
  }
  return buildSeed();
}

function saveDb() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn('保存本地数据失败', err);
  }
}

function resetDb() {
  if (typeof deckStoreClear === 'function') deckStoreClear().catch(err => console.warn('清理本地上传课件失败', err));
  if (typeof answerImageClear === 'function') answerImageClear().catch(err => console.warn('清理本地作答图片失败', err));
  if (typeof releaseSlideDeckAssets === 'function') releaseSlideDeckAssets();
  if (typeof slideDeckLoadToken !== 'undefined') ++slideDeckLoadToken;
  db = buildSeed();
  ui.chapterId = db.mindMap[0].id;
  ui.sectionId = db.mindMap[0].sections[0].id;
  ui.drawerPointId = null;
  ui.editQuestionId = null;
  ui.mmCollapsed = {};
  ui.mmScope = 'all';
  ui.mmRangeFrom = null;
  ui.mmRangeTo = null;
  ui.activeQuestionId = 'q1';
  ui.qaTab = 'summary';
  ui.practiceTab = 'quiz';
  ui.activeMessageId = null;
  ui.activeSubmissionId = null;
  ui.reviewDraft = null;
  ui.reviewFilter = 'pending';
  ui.draft = {};
  ui.draftAssignmentId = null;
  ui.exerciseDraft = {};
  ui.practice = null;
  ui.practiceCourse = 'math';
  ui.practicePoint = '';
  ui.practiceDifficulty = '';
  ui.practiceCount = 5;
  ui.practiceGenLoading = false;
  ui.practiceWrongOnly = false;
  ui.previewImage = null;
  ui.aiChats = {};
  ui.gen = null;
  resetAiMindmapUi();
  ui.activeExamId = null;
  ui.examGen = null;
  ui.tbTab = 'examples';
  ui.exSelected = [];
  ui.aiHomeChat = [];
  ui.aiHomeMode = 'textbook';
  ui.aiHomeQuestionId = null;
  ui.activeAiQuestionId = null;
  ui.scanOpen = false;
  ui.courseModalOpen = false;
  ui.courseDraftCode = '';
  ui.publishDraft = null;
  ui.exDueAt = null;
  ui.deckReleaseDraft = null;
  ui.vizSectionFilter = 'all';
  ui.vizActiveId = null;
  ui.vizValues = {};
  ui.vizFixed = {};
  ui.exRecommendReason = '';
  ui.practiceItem = null;
  ui.learnTab = 'map';
  ui.selfCheckFilter = 'all';
  ui.selfCheckScope = 'all';
  ui.selfCheckCollapsed = {};
  ui.pptPage = null;
  ui.aiPage = null;
  ui.aiSection = null;
  ui.pptPreviewPage = null;
  ui.slideDeck = null;
  ui.wrongCourseId = '';
  ui.wrongSelected = [];
  ui.wrongPointFilter = '';
  ui.redo = null;
  ui.exTargets = null;
  ui.reviewPointId = null;
  saveDb();
}

/* ---------------- 查询辅助 ---------------- */

const Q = id => db.questions.find(q => q.id === id);
/* 先查当前激活课程的知识点；未命中则回退到全部课程（支撑跨课程自主练习） */
function P(id) {
  if (!id) return null;
  const direct = db.points.find(p => p.id === id);
  if (direct) return direct;
  const courses = db.courses || {};
  for (const cid of Object.keys(courses)) {
    const pts = courses[cid] && courses[cid].points;
    if (Array.isArray(pts)) {
      const f = pts.find(p => p.id === id);
      if (f) return f;
    }
  }
  return null;
}
const A = id => db.assignments.find(a => a.id === id);

function chapterOf(chapterId) {
  return db.mindMap.find(c => c.id === chapterId) || db.mindMap[0];
}

function pointsOfSection(sectionId) {
  return db.points.filter(p => p.sectionId === sectionId);
}

function sectionOf(sectionId) {
  for (const chapter of db.mindMap) {
    const section = chapter.sections.find(s => s.id === sectionId);
    if (section) return section;
  }
  return null;
}

/* ---------------- AI 章节思维导图 ---------------- */

function aiMindmapCard(id) {
  return (db.aiMindMaps || []).find(card => card.id === id) || null;
}

function availableAiMindMaps() {
  const cards = db.aiMindMaps || [];
  const visible = db.session.role === 'student' ? cards.filter(card => card.reviewStatus === 'reviewed') : cards;
  /* 同一章节只展示一张导图卡片：优先已复核，其次创建时间最新，避免历史重复卡片堆叠 */
  const byChapter = new Map();
  visible.forEach(card => {
    if (!card) return;
    const key = card.chapterId || card.id;
    const prev = byChapter.get(key);
    if (!prev) { byChapter.set(key, card); return; }
    const score = c => (c.reviewStatus === 'reviewed' ? 1 : 0);
    if (score(card) > score(prev) || (score(card) === score(prev) && (card.createdAt || 0) > (prev.createdAt || 0))) {
      byChapter.set(key, card);
    }
  });
  return Array.from(byChapter.values());
}

function aiMindmapPoint(card, pointId) {
  for (const section of (card?.sections || [])) {
    const point = (section.points || []).find(p => p.id === pointId);
    if (point) return { point, section };
  }
  return null;
}

function resetAiMindmapUi() {
  ui.genChapterId = db.mindMap[0]?.id || null;
  ui.aiMapFilter = 'all';
  ui.activeAiMapId = null;
  ui.aiMapCollapsed = {};
  ui.aiMapEditId = null;
  ui.editingAiNode = null;
  ui.aiDrawerPoint = null;
}

function mySubmission(assignmentId) {
  return db.submissions.find(s => s.assignmentId === assignmentId && s.studentId === currentStudentId());
}

function assignmentOfQuestion(qid) {
  return db.assignments.find(a => a.questionIds.includes(qid));
}

function totalScore(ids) {
  return ids.reduce((sum, id) => sum + (Q(id)?.score || 0), 0);
}

/* ---------------- 截止时间 ---------------- */

function isExpired(assignment) {
  return assignment.mode === 'homework' && !!assignment.dueAt && Date.now() > assignment.dueAt;
}

/** 提交门槛：作业已截止 / 考试已到收卷时间 → 不可再提交（auto 收卷除外，由调用方放行） */
function isAssignmentLockedForSubmit(assignment) {
  if (!assignment) return false;
  if (isExpired(assignment)) return true;
  if (assignment.mode === 'exam') return isExamClosed(assignment);
  return false;
}

/* ---------------- 考试（章节小测）状态 ---------------- */

function examStatus(a) {
  if (!a || a.mode !== 'exam') return '';
  const now = Date.now();
  if (a.openAt && now < a.openAt) return 'scheduled';
  if (a.closeAt && now >= a.closeAt) return 'closed';
  return 'open';
}
function examCanEnter(a) {
  return examStatus(a) === 'open';
}
function isExamClosed(a) {
  return !!a && a.mode === 'exam' && !!a.closeAt && Date.now() >= a.closeAt;
}
/** 考试做题时长剩余秒数；未开始 / 无时长返回 null */
function examRemaining(a) {
  if (!a || a.mode !== 'exam' || !a.duration) return null;
  const startedAt = db.quizStart && db.quizStart[a.id];
  if (!startedAt) return null;
  return Math.round(a.duration * 60 - (Date.now() - startedAt) / 1000);
}
/** 整场剩余秒数：课堂问答看做题时长；考试同时受做题时长和统一收卷时间约束 */
function wholeDurationRemaining(a) {
  if (!a) return null;
  if (a.mode === 'quiz') return quizRemaining(a);
  if (a.mode === 'exam') {
    const values = [examRemaining(a)];
    if (a.closeAt) values.push(Math.round((a.closeAt - Date.now()) / 1000));
    const available = values.filter(v => v !== null && v !== undefined);
    return available.length ? Math.min(...available) : null;
  }
  return null;
}

function formatDue(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** 「今天 MM-DD HH:mm」，用于任务发布时间展示 */
function formatToday() {
  return `今天 ${formatDue(Date.now())}`;
}

/** 把时间戳转成 datetime-local 输入框的值（本地时区 YYYY-MM-DDTHH:mm） */
function toLocalInputValue(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** 把日期输入框的 YYYY-MM-DD 规范化为本地日期；非法值返回空串 */
function normalizeLessonDate(value) {
  const text = String(value || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return '';
  const d = new Date(`${text}T12:00:00`);
  return Number.isNaN(d.getTime()) || lessonDateFromTs(d.getTime()) !== text ? '' : text;
}

function remainingText(assignment) {
  if (!assignment.dueAt) return '';
  const diff = assignment.dueAt - Date.now();
  if (diff <= 0) return '已截止';
  const hours = Math.floor(diff / 3600000);
  if (hours >= 24) return `剩余 ${Math.floor(hours / 24)} 天 ${hours % 24} 小时`;
  return `剩余 ${hours} 小时 ${Math.floor((diff % 3600000) / 60000)} 分`;
}

/* ---------------- 课堂问答倒计时 ---------------- */

function formatClock(totalSec) {
  const s = Math.max(0, Math.floor(Number(totalSec) || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/* 距课堂问答结束的秒数；未开始 / 非问答 / 无时长返回 null（不显示倒计时） */
function quizRemaining(assignment) {
  if (!assignment || assignment.mode !== 'quiz' || !assignment.duration) return null;
  const startedAt = db.quizStart && db.quizStart[assignment.id];
  if (!startedAt) return null;
  return Math.round(assignment.duration * 60 - (Date.now() - startedAt) / 1000);
}

/* ---------------- 题型与判分辅助 ---------------- */

const JUDGE_OPTIONS = ['正确', '错误'];

/** 题型统一中文标签 */
function questionTypeLabel(q) {
  if (!q) return '';
  if (q.type === 'judge') return '判断题';
  if (q.type === 'fill') return '填空题';
  if (q.type === 'short') return '大题';
  return '选择题';
}

/** 客观题（可自动判分）：选择 / 判断 / 填空 */
function isObjectiveQuestion(q) {
  return !!q && (q.type === 'single' || q.type === 'judge' || q.type === 'fill');
}

/** 填空答案归一化：去空白、转半角、忽略大小写与首尾标点 */
function normalizeFillAnswer(v) {
  return String(v == null ? '' : v)
    .replace(/[\uFF01-\uFF5E]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
    .replace(/\u3000/g, '')
    .replace(/\s+/g, '')
    .toLowerCase()
    .replace(/^[\s,，。.；;：:！!？?、]+|[\s,，。.；;：:！!？?、]+$/g, '');
}

/** 填空题可接受答案：支持用 ；或 | 分隔多个写法 */
function fillAcceptedAnswers(q) {
  const raw = typeof q.answer === 'string' ? q.answer : String(q.answer == null ? '' : q.answer);
  return raw.split(/[；;|｜]/).map(s => normalizeFillAnswer(s)).filter(Boolean);
}

/** 学生填空题答案是否命中任一标准答案 */
function fillAnswerCorrect(q, value) {
  const got = normalizeFillAnswer(answerText(value));
  if (!got) return false;
  const accepted = fillAcceptedAnswers(q);
  if (!accepted.length) return false;
  return accepted.includes(got);
}

/* ---------------- 每题限时 ---------------- */

function quizQStartMap(assignmentId) {
  if (!db.quizQStart) db.quizQStart = {};
  if (!db.quizQStart[assignmentId]) db.quizQStart[assignmentId] = {};
  return db.quizQStart[assignmentId];
}

/** 某题剩余秒数；未开始 / 未配置返回 null */
function quizQuestionRemaining(assignment, qid) {
  if (!assignment || assignment.mode !== 'quiz' || !assignment.qDuration) return null;
  const map = db.quizQStart && db.quizQStart[assignment.id];
  const startedAt = map && map[qid];
  if (!startedAt) return null;
  return Math.round(assignment.qDuration - (Date.now() - startedAt) / 1000);
}

/** 该题是否已超时锁定 */
function quizQuestionLocked(assignment, qid) {
  if (!assignment || !assignment.qDuration) return false;
  const r = quizQuestionRemaining(assignment, qid);
  return r !== null && r <= 0;
}

/** 是否所有题目都已锁定（用于自动交卷） */
function quizAllQuestionsLocked(assignment) {
  if (!assignment || !assignment.qDuration || !assignment.questionIds.length) return false;
  return assignment.questionIds.every(qid => quizQuestionLocked(assignment, qid));
}

/** 启动某题的计时（首次进入 / 首次作答时调用），已启动返回 false */
function startQuizQuestion(assignment, qid) {
  if (!assignment || assignment.mode !== 'quiz' || !assignment.qDuration) return false;
  const map = quizQStartMap(assignment.id);
  if (map[qid]) return false;
  map[qid] = Date.now();
  return true;
}

/** 顺序推进：前面的题都锁定后，自动启动下一道未开始的题 */
function advanceQuizQuestions(assignment) {
  if (!assignment || assignment.mode !== 'quiz' || !assignment.qDuration) return false;
  const map = quizQStartMap(assignment.id);
  for (let i = 0; i < assignment.questionIds.length; i++) {
    const qid = assignment.questionIds[i];
    if (map[qid]) continue;
    const canStart = assignment.questionIds.slice(0, i).every(pid => map[pid] && quizQuestionLocked(assignment, pid));
    if (!canStart) return false;
    map[qid] = Date.now();
    return true;
  }
  return false;
}

/* 从课程真题库按知识点 / 难度过滤并随机抽样 */
function sampleExamQuestions(courseId, opts) {
  const data = db.courses && db.courses[courseId];
  const pool = (data && Array.isArray(data.examQuestions)) ? data.examQuestions.slice() : [];
  const o = opts || {};
  let list = pool.filter(q => {
    if (o.pointId && q.knowledgeId !== o.pointId) return false;
    if (Array.isArray(o.pointIds) && o.pointIds.length && !o.pointIds.includes(q.knowledgeId)) return false;
    if (o.difficulty && q.difficulty !== o.difficulty) return false;
    return true;
  });
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  const count = Math.max(1, Math.min(20, Number(o.count) || 5));
  return list.slice(0, count);
}

function submissionOf(subId) {
  return db.submissions.find(s => s.id === subId);
}

const EX = id => (db.textbook ? db.textbook.exercises.find(e => e.id === id) : null);

/** 某门课程面向的行政班 id 列表 */
function courseClassIds(courseId) {
  const data = db.courses && db.courses[courseId || db.courseId];
  return data && Array.isArray(data.classIds) ? data.classIds : [];
}

/** 某门课程面向的行政班（默认当前课程） */
function classesOfCourse(courseId) {
  return courseClassIds(courseId)
    .map(id => (db.classes || []).find(c => c.id === id))
    .filter(Boolean);
}

/** 课程的全部任课老师（含共同答疑的多位老师），兼容旧数据 */
function teachersOfCourse(courseId) {
  const data = db.courses && db.courses[courseId];
  let ids = (data && data.course && data.course.teacherIds) || null;
  if (!ids || !ids.length) {
    ids = TEACHERS.filter(t => t.courseId === courseId).map(t => t.id);
  }
  return ids
    .map(id => TEACHERS.find(t => t.id === id))
    .filter(Boolean);
}

/** 课程归属的主讲教师：取任课老师列表第一位，兼容旧数据 */
function teacherIdOfCourse(courseId) {
  return teachersOfCourse(courseId)[0]?.id || null;
}

/** 某位教师名下的全部课程（含自建课程）；共同答疑的老师都能看到同一门课 */
function coursesOfTeacher(teacherId) {
  const tid = teacherId || db.session.teacherId;
  return Object.keys(db.courses || {})
    .filter(id => teachersOfCourse(id).some(t => t.id === tid))
    .map(id => ({ id, name: db.courses[id].course.name, code: db.courses[id].course.code }));
}

function teacherClassId() {
  const ids = courseClassIds();
  const match = (db.classes || []).find(c => c.id === db.session.classId && ids.includes(c.id));
  return (match || classesOfCourse()[0] || {}).id || null;
}

function currentClass() {
  return (db.classes || []).find(c => c.id === teacherClassId()) || null;
}

function myClass() {
  return (db.classes || []).find(c => c.id === db.studentClassId) || null;
}

/** 设置当前学生所属班级（同时写入该学生自己的入班记录） */
function setStudentClass(classId) {
  if (!db.studentClasses || typeof db.studentClasses !== 'object') db.studentClasses = {};
  db.studentClassId = classId || null;
  const studentId = currentStudentId();
  if (classId) db.studentClasses[studentId] = classId;
  else delete db.studentClasses[studentId];
}

/** 真正加入了某个行政班的学生账号 id 列表（不是写死的班级人数） */
function classRoster(classId) {
  const map = db.studentClasses || {};
  return STUDENTS.filter(s => map[s.id] === classId).map(s => s.id);
}

/** 班级实际已加入的学生人数 */
function classStudentCount(cls) {
  return cls ? classRoster(cls.id).length : 0;
}

/* 问答回答：新数据使用 answers，旧单条教师回答动态转换，保证本地记录继续可见 */
function messageAnswers(message) {
  if (Array.isArray(message.answers)) return message.answers;
  if (!message.answer) return [];
  return [{
    id: `${message.id}-legacy`,
    body: message.answer,
    authorId: message.answeredById || null,
    authorName: message.answeredBy || message.addressedToName || '老师',
    authorRole: 'teacher',
    anonymous: false,
    createdAt: message.answeredAt || ''
  }];
}

/* ---------------- 学生班级与课程 ---------------- */

/** 学生所属行政班 id 列表（固定一个班，保留数组形式兼容调用方） */
function studentClassIds() {
  return db.studentClassId ? [db.studentClassId] : [];
}

/** 学生所属的行政班 */
function myClasses() {
  return studentClassIds()
    .map(id => (db.classes || []).find(c => c.id === id))
    .filter(Boolean);
}

/** 学生所在班级开设的全部课程 */
function studentCourses() {
  const cls = myClass();
  if (!cls) return [];
  return Object.keys(db.courses || {})
    .filter(id => courseClassIds(id).includes(cls.id))
    .map(id => {
      const data = db.courses[id];
      return {
        courseId: id,
        classId: cls.id,
        name: data.course.name,
        code: data.course.code,
        teacher: data.course.teacher,
        className: cls.name,
        major: cls.major || ''
      };
    });
}

/** 指定课程是否面向学生所在班级 */
function classOfCourseForStudent(courseId) {
  const cls = myClass();
  if (!cls) return null;
  return courseClassIds(courseId).includes(cls.id) ? cls : null;
}

/** 某门课的学生自我检测结果：{ 知识点id: 'mastered' | 'review' }，未标记的不在其中 */
function selfCheckOf(courseId) {
  if (!db.selfCheck) db.selfCheck = {};
  if (!db.selfCheck[courseId] || typeof db.selfCheck[courseId] !== 'object') db.selfCheck[courseId] = {};
  return db.selfCheck[courseId];
}

/* ---------------- 学生错题本 ---------------- */

/** 某门课程里学生做错的题（按题目去重，保留最低得分） */
function studentWrongQuestions(courseId) {
  const data = db.courses ? db.courses[courseId] : null;
  if (!data) return [];
  const subs = db.submissions.filter(s => s.studentId === currentStudentId() && s.courseId === courseId);
  const map = {};
  subs.forEach(sub => {
    Object.entries(sub.scores || {}).forEach(([qid, score]) => {
      const question = data.questions.find(q => q.id === qid);
      if (!question || score >= question.score) return;
      const point = data.points.find(p => p.id === question.knowledgeId) || null;
      const prev = map[qid];
      if (prev && prev.score <= score) return;
      map[qid] = {
        qid,
        courseId,
        question,
        point,
        score,
        max: question.score,
        answer: sub.answers ? sub.answers[qid] : '',
        submittedAt: sub.submittedAt
      };
    });
  });
  return Object.values(map);
}

/** 该错题是否在重做中已订正（拿满分） */
function redoCleared(courseId, qid) {
  return (db.redoRecords || []).some(record => record.courseId === courseId
    && record.items.some(item => item.qid === qid && item.score >= item.max));
}

/** 学生各门课程的错题数量 */
function wrongCountOfCourse(courseId) {
  return studentWrongQuestions(courseId).length;
}

function distributedOf(id) {
  return (db.distributed || []).find(d => d.id === id);
}

function myExerciseSubmission(distId) {
  return (db.exerciseSubmissions || []).find(s => s.distId === distId && s.studentId === currentStudentId());
}

/* ---------------- 作答答案统一解析（兼容 string | {text, images}） ---------------- */
const MAX_ANSWER_IMAGES = 3;

/** 把任意形态的答案统一成 { text, images }，兼容旧数据的纯字符串 */
function unwrapAnswer(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return {
      text: value.text == null ? '' : String(value.text),
      images: Array.isArray(value.images) ? value.images.filter(Boolean) : []
    };
  }
  return { text: value == null ? '' : String(value), images: [] };
}
function answerText(value) { return unwrapAnswer(value).text; }
function answerImages(value) { return unwrapAnswer(value).images; }
/** 是否算“已作答”：有文字 或 有图片 均视为已作答 */
function answerHasContent(value) {
  const u = unwrapAnswer(value);
  return u.text.trim() !== '' || u.images.length > 0;
}

/* ---------------- AI 能力 ---------------- */

/** 定位知识点所属章节与小节 */
function sectionTitleOfPoint(point) {
  if (!point) return { chapter: '', section: '' };
  for (const chapter of db.mindMap) {
    const section = chapter.sections.find(s => s.id === point.sectionId);
    if (section) return { chapter: chapter.title, section: section.title };
  }
  return { chapter: '', section: '' };
}

/** 统一生成教材引用，保证每段 AI 输出都能回溯课本原文 */
function citePoint(point, withExcerpt) {
  if (!point) return '';
  const where = sectionTitleOfPoint(point);
  const place = [where.chapter, where.section].filter(Boolean).join(' · ');
  const head = `教材依据：${place ? place + '，' : ''}第 ${point.page} 页「${point.title}」`;
  return withExcerpt ? `${head}\n原文：“${point.excerpt}”` : `（${head}）`;
}

const mockAi = {
  /** 根据主观题答案给出确定性评分 */
  gradeShortAnswer(question, answer) {
    const point = P(question.knowledgeId);
    const text = (answer || '').trim();
    const pageRef = point ? `第 ${point.page} 页「${point.title}」` : '课件相关章节';
    if (!text) {
      return { score: 0, comment: `未作答。建议翻开${pageRef}，先写出定义与公式，再分步骤作答。${citePoint(point)}` };
    }
    const hit = (question.keywords || []).filter(k => text.includes(k));
    let score = 4 + hit.length * 4;
    if (text.length >= 60) score += 4;
    score = Math.min(question.score || 0, score);

    const missing = (question.keywords || []).filter(k => !text.includes(k));
    let comment;
    if (score >= (question.score || 0) * 0.85) {
      comment = `要点覆盖完整，与课件${pageRef}的表述一致，可以再补充一个具体情境让答案更扎实。`;
    } else if (score >= (question.score || 0) * 0.5) {
      comment = `答案提到了${hit.join('、') || '部分要点'}，但${missing.length ? `缺少对“${missing.join('、')}”的说明，` : ''}建议对照${pageRef}的原文，按“定义—公式—条件”重新组织。`;
    } else {
      comment = `要点覆盖不足。请回到${pageRef}，先抄写核心公式，再用自己的话解释每个符号的含义。`;
    }
    return { score, comment: `${comment}\n${citePoint(point)}` };
  },

  /** 分级提示，每一级都标注课件页码 */
  hint(question, level) {
    const point = P(question.knowledgeId);
    const hints = question.hints && question.hints.length
      ? question.hints
      : ['先回到题干条件，圈出已知量与待求量，再尝试写出相关公式。'];
    const base = hints[Math.min(level, hints.length - 1)];
    return `${base}\n${citePoint(point)}`;
  },

  /** 开放式追问的模板化回答 */
  reply(question, text) {
    const point = P(question.knowledgeId);
    const cite = citePoint(point, true);
    const t = (text || '').trim();
    if (!point) {
      return `${t ? `关于你的问题「${t}」：` : '可以再具体一点描述卡住的地方。'}这道题是课堂新建题目，暂无课件页码。建议先圈出已知条件，再对照教师给出的参考答案逐步核对。`;
    }
    if (!t) return `可以再具体一点描述卡住的地方，我会结合课件第 ${point.page} 页帮你拆解。`;
    const hints = question.hints && question.hints.length ? question.hints : ['先回到题干条件，写出相关公式。'];
    if (/答案|选什么|选哪个|结果/.test(t)) {
      return `直接给答案会削弱判断力。先看这一步：${hints[Math.min(1, hints.length - 1)]}\n对照课件第 ${point.page} 页自己推一遍，再回来看结果。\n${cite}`;
    }
    if (/为什么|原因|原理/.test(t)) {
      return `这个问题对应「${point.title}」。${point.summary}\n${cite}`;
    }
    if (/公式|符号|参数|怎么算/.test(t)) {
      return `「${point.title}」的核心公式是 ${point.formulas[0]}。其中 ${point.params.map(p => `${p.sym} 表示${p.name}`).join('，')}。\n${cite}`;
    }
    return `我按课件内容理解为：${point.summary}\n如果你问的是解题步骤，建议先完成这一步——${hints[0]}\n${cite}`;
  },

  /** 课后讲题步骤：提交后展示，逐步对齐课件 */
  solutionSteps(question) {
    const point = P(question.knowledgeId);
    const formula = point && point.formulas[0] ? point.formulas[0] : '见课件原文';
    const params = point && point.params && point.params.length
      ? point.params.map(p => `${p.sym} 表示${p.name}`).join('，')
      : '';
    const where = point ? `对应课件第 ${point.page} 页。` : '本题为课堂新建题目，暂无课件页码。';
    const steps = [`定位考点：本题考「${point ? point.title : question.stem}」，${where}`];

    if (question.type === 'single') {
      steps.push(`写出依据：${formula}${params ? `，其中 ${params}` : ''}。`);
      steps.push(`逐项判断：${(question.hints && question.hints[0]) || '逐项代入验证，排除错误选项。'}`);
      steps.push(`得出结论：正确选项是 ${String.fromCharCode(65 + question.answer)}（${question.options[question.answer]}）。`);
    } else if (question.type === 'judge') {
      steps.push(`判断结论：${(question.options && question.options.length ? question.options : JUDGE_OPTIONS)[question.answer]}。`);
      steps.push(`判断依据：${(question.keywords || []).join('、') || '结合题干条件逐条核对。'}`);
    } else if (question.type === 'fill') {
      steps.push(`标准答案：${question.answer}。`);
      steps.push('核对写法：忽略空格、大小写与全角半角差异后，与标准答案一致即可。');
    } else {
      steps.push(`写出定义与公式：${formula}。`);
      steps.push(`组织答案要点：${(question.keywords || []).join('、') || question.reference || '按参考答案分步作答'}。`);
      steps.push(`对照原文自检：${point ? point.excerpt : (question.reference || '按参考答案逐步核对')}`);
    }
    return { steps, page: point ? point.page : null, cite: citePoint(point) };
  },

  /** 错题诊断，附带课件原文 */
  diagnose(question) {
    const point = P(question.knowledgeId);
    return {
      pointTitle: point ? point.title : '相关知识点',
      page: point ? point.page : null,
      excerpt: point ? point.excerpt : '',
      ...question.diagnosis
    };
  }
};

/* ============================================================
 * 大模型接入（OpenAI 兼容接口，前端直连，Key 仅存本机）
 * ============================================================ */

const LLM_STORAGE_KEY = 'zhike_llm_config';

/* 预设：均已验证支持浏览器 CORS 直连 */
const LLM_PRESETS = {
  agnes:       { label: 'Agnes AI（免费）', baseUrl: 'https://api.agnes-ai.cn/v1', model: 'agnes-3.0-flash' },
  deepseek:    { label: 'DeepSeek',          baseUrl: 'https://api.deepseek.com/v1',    model: 'deepseek-chat' },
  siliconflow: { label: '硅基流动',           baseUrl: 'https://api.siliconflow.cn/v1',  model: 'Qwen/Qwen2.5-7B-Instruct' },
  openrouter:  { label: 'OpenRouter',         baseUrl: 'https://openrouter.ai/api/v1',   model: 'openai/gpt-4o-mini' },
  dashscope:   { label: '通义千问',           baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen-plus' },
  custom:      { label: '自定义',             baseUrl: '', model: '' }
};

let llmConfig = loadLlmConfig();

function loadLlmConfig() {
  const base = {
    enabled: true, baseUrl: LLM_PRESETS.agnes.baseUrl, model: LLM_PRESETS.agnes.model, apiKey: '',
    visionModel: '', visionBaseUrl: '', visionApiKey: ''
  };
  try {
    const raw = localStorage.getItem(LLM_STORAGE_KEY);
    if (raw) {
      const c = JSON.parse(raw);
      if (c && typeof c === 'object') {
        // 迁移：旧版误用了 apihub 域名，Agnes 官方正确域名为 api.agnes-ai.cn
        let url = (c.baseUrl || base.baseUrl).replace(/\/+$/, '');
        url = url.replace(/apihub\.agnes-ai\.(com|cn)/, 'api.agnes-ai.cn');
        return {
          enabled: c.enabled !== false,
          baseUrl: url,
          model: c.model || base.model,
          apiKey: c.apiKey || '',
          visionModel: c.visionModel || '',
          visionBaseUrl: (c.visionBaseUrl || '').replace(/\/+$/, ''),
          visionApiKey: c.visionApiKey || ''
        };
      }
    }
  } catch (e) { /* ignore */ }
  return base;
}

function saveLlmConfig(cfg) {
  llmConfig = {
    enabled: cfg.enabled !== false,
    baseUrl: String(cfg.baseUrl || '').trim().replace(/\/+$/, ''),
    model: String(cfg.model || '').trim(),
    apiKey: cfg.apiKey || '',
    visionModel: String(cfg.visionModel || '').trim(),
    visionBaseUrl: String(cfg.visionBaseUrl || '').trim().replace(/\/+$/, ''),
    visionApiKey: cfg.visionApiKey || ''
  };
  try { localStorage.setItem(LLM_STORAGE_KEY, JSON.stringify(llmConfig)); } catch (e) { /* ignore */ }
}

/** 视觉模型生效配置：未单独配置时回退到文本模型配置 */
function visionConfig() {
  return {
    baseUrl: (llmConfig.visionBaseUrl || llmConfig.baseUrl || '').replace(/\/+$/, ''),
    model: llmConfig.visionModel || llmConfig.model || '',
    apiKey: llmConfig.visionApiKey || llmConfig.apiKey || ''
  };
}

/** 视觉模型是否可用（启用 + 有 Key + 有地址和模型；视觉字段空时回退文本配置） */
function llmVisionReady() {
  if (llmConfig.enabled === false) return false;
  const v = visionConfig();
  return !!(v.baseUrl && v.model && v.apiKey);
}

function clearLlmConfig() {
  try { localStorage.removeItem(LLM_STORAGE_KEY); } catch (e) { /* ignore */ }
  llmConfig = loadLlmConfig();
}

/** 是否已配置可用（启用 + 有 Key + 有地址和模型） */
function llmReady() {
  return !!(llmConfig.enabled && llmConfig.apiKey && llmConfig.baseUrl && llmConfig.model);
}

/**
 * 调用大模型（OpenAI 兼容 /chat/completions）。
 * @returns {Promise<{ok:boolean,text?:string,reason?:string,error?:string}>}
 */
async function callLLM(opts) {
  const useVision = !!(opts && opts.useVision);
  const cfg = useVision ? visionConfig() : llmConfig;
  const ready = useVision ? llmVisionReady() : llmReady();
  if (!ready) return { ok: false, reason: 'not-configured' };
  const { messages, temperature = 0.5, maxTokens = 900, signal } = opts || {};
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 40000);
  if (signal) signal.addEventListener('abort', () => controller.abort(), { once: true });
  try {
    const resp = await fetch(`${cfg.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cfg.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: false
      }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!resp.ok) {
      let detail = '';
      try { detail = (await resp.text()).slice(0, 220); } catch (e) { /* ignore */ }
      return { ok: false, reason: `http-${resp.status}`, error: detail || resp.statusText };
    }
    const data = await resp.json();
    const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (text == null) return { ok: false, reason: 'empty', error: JSON.stringify(data).slice(0, 220) };
    return { ok: true, text: String(text) };
  } catch (e) {
    clearTimeout(timer);
    const aborted = e && (e.name === 'AbortError' || (e.message && /abort/i.test(e.message)));
    return { ok: false, reason: aborted ? 'timeout' : 'network', error: String((e && e.message) || e) };
  }
}

/* ---------------- 提示 ---------------- */

let toastTimer = null;
function toast(message, duration) {
  let host = document.getElementById('toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'toast-host';
    document.body.appendChild(host);
  }
  host.innerHTML = `<div class="toast">${esc(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { host.innerHTML = ''; }, duration || 2400);
}

function esc(value) {
  return String(value === undefined || value === null ? '' : value).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}
