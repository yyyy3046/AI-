/* ============================================================
 * 知课 AI · 课程与知识库数据核心
 * 支持两门课程：高等数学 / 大学物理
 * ============================================================ */

const STORAGE_KEY = 'zhike-ai-demo:v13';
/* 课程内容（教材/知识点/题目）的版本号：更新 SUBJECTS 数据后递增此值，
   loadDb 会检测到变化并自动刷新本地缓存的课程内容，同时保留学生答题进度与错题。 */
const SEED_VERSION = '2026-11-29-physics-visualizations-v2';
const SUBJECT_ORDER = ['math', 'physics'];
const SUBJECTS = window.SUBJECTS;

/* 教师账号；每门课配一位主讲 + 一位助教，共同答疑 */
const TEACHERS = [
  { id: 't-math', name: '张老师', username: 'gaoshu', password: '123456', courseId: 'math', courseName: '高等数学' },
  { id: 't-math2', name: '陈老师', username: 'gaoshu2', password: '123456', courseId: 'math', courseName: '高等数学' },
  { id: 't-physics', name: '刘老师', username: 'wuli', password: '123456', courseId: 'physics', courseName: '大学物理' },
  { id: 't-physics2', name: '赵老师', username: 'wuli2', password: '123456', courseId: 'physics', courseName: '大学物理' }
];

/* 学生账号：同一班级多名学生可分别登录，答题、错题、提问按账号隔离 */
const STUDENTS = [
  { id: 's1', name: '李同学', username: 'student', password: '123456' },
  { id: 's2', name: '王一', username: 'wangyi', password: '123456' },
  { id: 's3', name: '苏晴', username: 'suqing', password: '123456' },
  { id: 's4', name: '邓超', username: 'dengchao', password: '123456' },
  { id: 's5', name: '赵敏', username: 'zhaomin', password: '123456' },
  { id: 's6', name: '周航', username: 'zhouhang', password: '123456' }
];
const STUDENT_ACCOUNT = STUDENTS[0];

/** 当前登录的学生账号 */
function currentStudent() {
  return STUDENTS.find(s => s.id === db.session.userId) || STUDENTS[0];
}

function currentStudentId() {
  return currentStudent().id;
}

function currentTeacher() {
  return TEACHERS.find(t => t.id === db.session.teacherId) || TEACHERS[0];
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

/** 本地日期 YYYY-MM-DD；课件的上课日期与发放时间分开保存 */
function lessonDateFromTs(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** 把顶层字段指向指定课程的数据（共享引用，修改即持久） */
function useCourse(target, courseId) {
  const course = target.courses[courseId];
  target.courseId = courseId;
  target.course = course.course;
  target.courseware = course.courseware;
  target.mindMap = course.mindMap;
  if (!Array.isArray(course.aiMindMaps)) course.aiMindMaps = [];
  target.aiMindMaps = course.aiMindMaps;
  target.points = course.points;
  target.questions = course.questions;
  target.assignments = course.assignments;
  target.examPapers = course.examPapers;
  target.textbook = course.textbook;
  target.distributed = course.distributed;
  target.deckReleases = course.deckReleases;
  target.visualizations = course.visualizations;
  target.visualizationReleases = course.visualizationReleases;
}

/** 生成课件发放演示数据：历史已发放、今日已发放、明日未发放各一条，日期相对当前动态计算 */
function buildDeckReleases(courseId) {
  const now = Date.now();
  const DAY = 24 * 3600 * 1000;
  const deck = (typeof SLIDE_DECKS !== 'undefined' && SLIDE_DECKS[courseId]) ? SLIDE_DECKS[courseId] : null;
  const max = deck ? deck.count : 16;
  const half = Math.max(1, Math.floor(max / 2));
  const titles = courseId === 'physics'
    ? ['第1讲 静电场的基本概念', '第2讲 高斯定理与电势', '第3讲 静电场中的导体']
    : ['第1讲 极限与连续（上）', '第2讲 极限与连续（下）', '第3讲 导数与微分'];
  const raw = [
    { title: titles[0], pageStart: 1, pageEnd: half, scheduledAt: now - 3 * DAY, note: '已讲评' },
    { title: titles[1], pageStart: half + 1, pageEnd: max, scheduledAt: now - 2 * 3600 * 1000, note: '今天上课用' },
    { title: titles[2], pageStart: 1, pageEnd: max, scheduledAt: now + 1 * DAY, note: '明天提前发放' }
  ];
  return raw.map((r, i) => ({
    id: `${courseId}-rel-${i + 1}`,
    courseId,
    deckId: courseId,
    kind: 'static',
    title: r.title,
    fileName: deck ? deck.file : `${courseId}.pptx`,
    slideCount: r.pageEnd - r.pageStart + 1,
    lessonDate: lessonDateFromTs(r.scheduledAt),
    pageStart: r.pageStart,
    pageEnd: r.pageEnd,
    scheduledAt: r.scheduledAt,
    createdAt: r.scheduledAt - 3600 * 1000,
    note: r.note
  }));
}

/** 生成一份已由 AI 批注过的整卷 */
function buildExamPapers(subject) {
  const items = [];
  const letter = i => String.fromCharCode(65 + i);

  subject.questions.filter(q => q.type === 'single').slice(0, 3).forEach((q, index) => {
    const point = subject.points.find(p => p.id === q.knowledgeId);
    const wrong = index === 1;
    const picked = wrong ? (q.answer + 1) % q.options.length : q.answer;
    items.push({
      no: items.length + 1,
      type: 'single',
      stem: q.stem,
      options: q.options,
      studentAnswer: letter(picked),
      correctAnswer: letter(q.answer),
      score: wrong ? 0 : q.score,
      max: q.score,
      aiComment: wrong
        ? `作答错误。学生选择了 ${letter(picked)}（${q.options[picked]}），正确答案是 ${letter(q.answer)}（${q.options[q.answer]}）。错因是把相近结论混用，请对照课件第 ${point.page} 页「${point.title}」重看推导过程。`
        : `作答正确。该题考查「${point.title}」，结论与课件第 ${point.page} 页的表述一致。`,
      knowledgeId: q.knowledgeId,
      page: point.page
    });
  });

  /* 填空题：按采分点判分，标出漏写条件或空白 */
  subject.points.slice(1, 3).forEach((point, index) => {
    const formula = point.formulas[0];
    if (index === 0) {
      const hasCondition = /（[^）]*）/.test(formula);
      const studentAnswer = hasCondition
        ? formula.replace(/（[^）]*）/, '').trim()
        : formula.replace(/[=＝]/, '= ');
      items.push({
        no: items.length + 1,
        type: 'fill',
        stem: `填空题：写出「${point.title}」的核心公式：______。`,
        studentAnswer,
        correctAnswer: formula,
        score: 3,
        max: 6,
        aiComment: hasCondition
          ? `公式主体写对了，但漏写括号中的适用条件，按采分点扣 3 分。请对照课件第 ${point.page} 页补全条件后再检查一遍符号。`
          : `公式符号书写有误，按采分点扣 3 分。请对照课件第 ${point.page} 页逐个核对符号含义，尤其是等式两边的对应关系。`,
        knowledgeId: point.id,
        page: point.page
      });
    } else {
      items.push({
        no: items.length + 1,
        type: 'fill',
        stem: `填空题：写出「${point.title}」的关键结论：______。`,
        studentAnswer: '（未填写）',
        correctAnswer: formula,
        score: 0,
        max: 6,
        aiComment: `本题空白，未作答。建议先抄写课件第 ${point.page} 页的核心公式，再用自己的话说明每个符号的含义，下次遇到同类填空可直接套用。`,
        knowledgeId: point.id,
        page: point.page
      });
    }
  });

  const shortQ = subject.questions.find(q => q.type === 'short');  if (shortQ) {
    const point = subject.points.find(p => p.id === shortQ.knowledgeId);
    const answer = (subject.shortAnswers && subject.shortAnswers.mid) || '（作答略）';
    const score = Math.round(shortQ.score * 0.7);
    items.push({
      no: items.length + 1,
      type: 'short',
      stem: shortQ.stem,
      studentAnswer: answer,
      correctAnswer: `参考要点：${(shortQ.keywords || []).join('、') || '见课件原文'}`,
      score,
      max: shortQ.score,
      aiComment: `要点基本覆盖，但表述停留在结论层面，缺少适用条件与推导过程。建议对照第 ${point.page} 页原文，按「定义—公式—条件」重新组织，可补 3—5 分。`,
      knowledgeId: shortQ.knowledgeId,
      page: point.page
    });
  }

  const lastPoint = subject.points[subject.points.length - 1];
  items.push({
    no: items.length + 1,
    type: 'short',
    comprehensive: true,
    stem: `综合题：结合课件第 ${lastPoint.page} 页，说明「${lastPoint.title}」的核心思想，并写出它的核心公式。`,
    studentAnswer: `${lastPoint.summary.slice(0, 28)}……公式写成：${lastPoint.formulas[0]}`,
    correctAnswer: `参考要点：${lastPoint.summary} 核心公式：${lastPoint.formulas[0]}`,
    score: 8,
    max: 12,
    aiComment: `公式写对了，但说明部分缺少对符号含义的解释，也没有点明使用条件。请补充第 ${lastPoint.page} 页中对各符号的定义。`,
    knowledgeId: lastPoint.id,
    page: lastPoint.page
  });

  items.forEach(item => { item.aiScore = item.score; });

  return [{
    id: `${subject.id}-exam-1`,
    title: `${subject.course.name} · 期中模拟卷`,
    fileName: `${subject.course.name}期中模拟卷_李同学.pdf`,
    studentName: '李同学',
    uploadedAt: '11-28 16:20',
    status: 'pending',
    items
  }];
}

/** 教材例题（教师端可见，含解析）与课后习题（可下发，学生端只见题目） */
function buildTextbook(subject) {
  /* 已按真实教材整理例题与习题的课程，直接使用其教材数据 */
  if (subject.textbook && subject.textbook.examples && subject.textbook.exercises) {
    return clone(subject.textbook);
  }
  const levels = ['基础', '提高', '综合'];

  const examples = subject.points.map((point, index) => ({
    id: `${subject.id}-exm-${index + 1}`,
    title: `例题 ${index + 1} · ${point.title}`,
    page: point.page,
    knowledgeId: point.id,
    stem: point.example,
    solution: `${point.formulas.join('；')}。${point.summary}`,
    source: `教材第 ${point.page} 页`
  }));

  const exercises = subject.points.map((point, index) => {
    const level = levels[index % levels.length];
    return {
      id: `${subject.id}-exr-${index + 1}`,
      title: `${point.title} · 课后习题`,
      page: point.page,
      knowledgeId: point.id,
      difficulty: level,
      stem: `【${level}】请写出「${point.title}」的核心公式，并说明各符号的含义；再结合教材第 ${point.page} 页的例题，说明该结论的适用条件。`,
      reference: `${point.formulas.join('；')}。${point.summary}`
    };
  });

  return { examples, exercises };
}

function buildSeed() {  const seed = {
    version: 5,
  storageKey: STORAGE_KEY,
    session: { role: null, userId: null },
    courseId: 'math',
    courses: {},
    classes: [
      { id: 'c-ai-2401', name: '人工智能 2401 班', code: 'AI-2401', major: '人工智能', createdAt: '09-02' },
      { id: 'c-ai-2402', name: '人工智能 2402 班', code: 'AI-2402', major: '人工智能', createdAt: '09-02' },
      { id: 'c-ei-2401', name: '电子信息 2401 班', code: 'EI-2401', major: '电子信息', createdAt: '09-02' }
    ],
    studentClassId: null,
    /* 每个学生账号各自的行政班：{ 学生id: 班级id }；s1 默认未加入，用于演示入班流程 */
    studentClasses: {
      s2: 'c-ai-2401', s3: 'c-ai-2401', s4: 'c-ai-2401', s5: 'c-ai-2401', s6: 'c-ai-2401'
    },
    redoRecords: [],
    reviewList: [],
    submissions: [],
    exerciseSubmissions: [],
    aiQuestions: [],
    messages: [],
    selfCheck: {},
    practiceRecords: [],
    quizStart: {},
    quizDrafts: {}
  };

  /* 行政班与课程的开设关系：公共课跨专业，专业课面向本专业 */
  const COURSE_CLASSES = {
    math: ['c-ai-2401', 'c-ai-2402', 'c-ei-2401'],
    physics: ['c-ai-2401', 'c-ai-2402']
  };
  const DEFAULT_CLASS = 'c-ai-2401';

  SUBJECT_ORDER.forEach(id => {
    const subject = SUBJECTS[id];
    const textbook = buildTextbook(subject);
    seed.courses[id] = {
      course: { ...clone(subject.course), teacherId: (TEACHERS.find(t => t.courseId === id) || {}).id, teacherIds: TEACHERS.filter(t => t.courseId === id).map(t => t.id) },
      classIds: COURSE_CLASSES[id].slice(),
      courseware: clone(subject.courseware),
      mindMap: clone(subject.mindMap),
      aiMindMaps: [],
      points: clone(subject.points),
      questions: clone(subject.questions),
      examQuestions: clone(subject.examQuestions || []),
      assignments: clone(subject.assignments),
      examPapers: buildExamPapers(subject).map(paper => ({ ...paper, classId: DEFAULT_CLASS })),
      textbook,
      distributed: [{
        id: `${id}-dist-1`,
        classId: DEFAULT_CLASS,
        title: '第 1 组练习',
        exerciseIds: textbook.exercises.slice(0, 2).map(e => e.id),
        distributedAt: '11-28 17:10',
        dueAt: Date.now() + 2 * 24 * 3600 * 1000
      }],
      deckReleases: buildDeckReleases(id),
      visualizations: clone(id === 'physics' ? (window.PHYSICS_VISUALIZATIONS || []) : []),
      visualizationReleases: []
    };
    /* 课后作业默认 3 天后截止；课堂问答默认限时 10 分钟 */
    seed.courses[id].assignments.forEach(a => {
      if (a.mode === 'homework') a.dueAt = Date.now() + 3 * 24 * 3600 * 1000;
      if (a.mode === 'quiz' && !a.duration) a.duration = 10;
    });
  });

  useCourse(seed, 'math');

  SUBJECT_ORDER.forEach(id => {
    const source = SUBJECTS[id];
    const subject = seed.courses[id];

    (source.seedMessages || []).forEach(msg => {
      seed.messages.push({ ...clone(msg), courseId: id, classId: DEFAULT_CLASS });
    });

    const aiSeeds = [
      { studentId: 's2', name: '王一', point: subject.points[0], q: `「${subject.points[0].title}」到底怎么理解？书上这一段没看懂。` },
      { studentId: 's3', name: '苏晴', point: subject.points[2], q: `能不能用一句话讲清「${subject.points[2].title}」的适用条件？` },
      { studentId: 's4', name: '邓超', point: subject.points[4], q: `考试里遇到「${subject.points[4].title}」一般先写哪一步？` }
    ];
    aiSeeds.forEach((item, index) => {
      const point = item.point;
      seed.aiQuestions.push({
        id: `${id}-aiq-${index + 1}`,
        courseId: id,
        classId: DEFAULT_CLASS,
        studentId: item.studentId,
        studentName: item.name,
        question: item.q,
        answer: `${point.summary}\n核心公式：${point.formulas[0]}\n课件依据：《${subject.courseware.fileName}》第 ${point.page} 页。`,
        knowledgeId: point.id,
        createdAt: `11-28 1${index + 7}:2${index}`,
        reviewed: false
      });
    });
  });

  seed.seedVersion = SEED_VERSION;
  return seed;
}
