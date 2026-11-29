/* ============================================================
 * 公共视图：登录、应用骨架、思维导图、抽屉、弹窗
 * ============================================================ */

function loginView() {
  const steps = [
    ['上传课件', '教师上传 PPT，解析章节结构'],
    ['生成导图与题目', '知识点可点击，标注页码'],
    ['课堂作答', '实时正答率，课后看讲解'],
    ['批改与学情', 'AI 初评，教师一键复核']
  ];

  return `
  <div class="landing">
    <header class="landing-top">
      <div class="landing-brand">
        <div class="logo-mark">知</div>
        <div><b>知课 AI</b><span>基于课件的教 · 学 · 练 · 评一体化平台</span></div>
      </div>
      <div class="landing-top-right">
        <span class="landing-pill">AI + 教育</span>
        <span class="landing-tag">「创熠」AI 聚变黑客松</span>
      </div>
    </header>

    <main class="landing-hero">
      <section class="hero-copy">
        <span class="hero-eyebrow">课件即课堂 · 全流程 AI 助教</span>
        <h1>把一份课件变成<br><em>教、学、练、评</em>的完整闭环</h1>
        <p class="hero-sub">上传课件，自动生成可点击的知识导图与课堂题目；学生作答、AI 批改、教师复核，每一步都能追溯到课件原文页码。</p>

        <div class="hero-flow">
          ${steps.map(([title, desc], i) => `
            <div class="hero-step">
              <i>${i + 1}</i>
              <b>${esc(title)}</b>
              <span>${esc(desc)}</span>
            </div>`).join('')}
        </div>

        <div class="hero-points">
          <div><b>可溯源</b><span>导图、答案均标课件页码</span></div>
          <div><b>双端协同</b><span>教师复核 · 学生自学</span></div>
        </div>

        <div class="hero-courses">
          <span>高等数学</span><span>大学物理</span>
        </div>
      </section>

      <aside class="hero-login">
        <div class="login-panel">
          <div class="login-panel-head">
            <b>登录工作台</b>
            <span>教师与学生使用同一入口，登录后直接进入本人课程</span>
          </div>
          <form id="login-form">
            <div class="field">
              <label for="login-user">账号</label>
              <input class="input" id="login-user" name="username" placeholder="请输入账号" autocomplete="username">
            </div>
            <div class="field">
              <label for="login-pass">密码</label>
              <input class="input" id="login-pass" name="password" type="password" placeholder="请输入密码" autocomplete="current-password">
            </div>
            <div class="login-error" id="login-error"></div>
            <button class="btn btn-primary btn-block" type="submit">登录</button>
          </form>
          <div class="login-accounts">
            <span><b>学生</b> student / wangyi / suqing</span>
            <span><b>教师</b> gaoshu / wuli</span>
            <span>演示口令不随源码公开，请向主办方索取 · 学生数据各自独立</span>
          </div>
        </div>
        <p class="login-foot">登录后只显示本人课程与班级的数据<br>AI 内容均标注课件来源页码，可回溯课本原文</p>
      </aside>
    </main>

    <footer class="landing-foot">知课 AI · 数据保存在本机浏览器</footer>
  </div>`;
}

function joinView() {
  return `
  <div class="join-wrap">
    <div class="card join-card">
      <div class="card-head">
        <div><h2>加入班级</h2><div class="sub">输入行政班班级号或扫码，入班后自动获得该班开设的全部课程</div></div>
      </div>
      <div class="card-body">
        <form id="join-form">
          <div class="field">
            <label for="join-code">班级号</label>
            <input class="input" id="join-code" placeholder="例如 AI-2401" autocomplete="off">
          </div>
          <button class="btn btn-primary btn-block" type="submit">加入班级</button>
        </form>
        <div class="form-hint">示例班级号：AI-2401 · AI-2402 · EI-2401</div>
        <div class="divider"></div>
        <button class="btn btn-block scan-open-btn" data-act="open-scan">📷 扫一扫加入班级</button>
        <div class="form-hint" style="text-align:center">扫描老师投屏或群里的班级二维码，自动进入对应班级</div>
        <div class="privacy-note" style="margin-top:12px">
          <span>📷</span>
          <div>摄像头画面仅在本机用于识别二维码，不会上传或保存；也可以继续使用上面的班级号手动加入。</div>
        </div>
      </div>
    </div>
  </div>`;
}

function scanModal() {
  if (!ui.scanOpen) return '';
  return `
  <div class="modal scan-modal">
    <div class="card-head">
      <div><h2>扫一扫加入班级</h2><div class="sub">对准老师提供的班级二维码</div></div>
      <button class="close-btn" data-act="close-scan">×</button>
    </div>
    <div class="modal-body">
      <div class="scan-stage">
        <video id="scan-video" class="scan-video" autoplay playsinline muted></video>
        <div class="scan-frame"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="scan-hint" id="scan-hint">正在打开摄像头…</div>
      <ul class="scan-tips">
        <li>保持二维码完整入框，约 1 秒即可识别</li>
        <li>识别成功后会加入对应行政班，并自动进入该班的第一门课程</li>
      </ul>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-act="close-scan">取消</button>
      <button class="btn" data-act="scan-manual">改用班级号</button>
    </div>
  </div>`;
}

const NAV_TEACHER = [
  { key: 'studio', icon: '📚', label: '课件工坊' },
  { key: 'live', icon: '📡', label: '课上问答' },
  { key: 'review', icon: '📝', label: '批改复核' },
  { key: 'exam', icon: '🗂', label: '试卷批注' },
  { key: 'textbook', icon: '📖', label: '例题习题' },
  { key: 'classes', icon: '🏫', label: '班级管理' },
  { key: 'qa', icon: '💬', label: '私信与广场' },
  { key: 'analytics', icon: '📊', label: '学情看板' }
];

const NAV_STUDENT = [
  { key: 'practice', icon: '✍️', label: '课堂与作业' },
  { key: 'practice-self', icon: '🎯', label: '举一反三' },
  { key: 'learn', icon: '🧭', label: '知识导图' },
  { key: 'wrong', icon: '🧾', label: '错题本' },
  { key: 'ai', icon: '🤖', label: 'AI 问答' },
  { key: 'messages', icon: '💬', label: '私信与问答' }
];

const TITLES = {
  'teacher/studio': ['课件工坊', '上传课件，生成知识导图与课堂题目'],
  'teacher/live': ['课上问答', '课堂题目实时正答率与选项分布'],
  'teacher/review': ['批改复核', '复核 AI 评分，发布最终成绩'],
  'teacher/exam': ['试卷批注', '上传整套试卷，AI 逐题批注并核对分数'],
  'teacher/textbook': ['教材例题与习题', '下发课后习题，教材例题仅在教师端展示'],
  'teacher/classes': ['班级管理', '创建行政班，同一门课可开设到多个班级'],
  'student/join': ['加入班级', '输入行政班班级号或扫码，入班后自动获得该班全部课程'],
  'student/exercise': ['课后习题', '完成老师下发的习题，页面不展示教材例题'],
  'teacher/qa': ['私信与广场', '处理学生私信与匿名公开问题'],
  'teacher/analytics': ['学情看板', '班级提交、正确率与知识点掌握情况'],
  'student/learn': ['知识导图', '点击章节与知识点，查看公式与课件来源'],
  'student/practice': ['课堂与作业', '完成课堂问答与课后作业'],
  'student/practice-self': ['举一反三 · 错题强化', '按错题知识点练习，自由选择往年真题、AI 出题或混合组卷'],
  'student/wrong': ['错题本 · 举一反三', '一键错题变式，或选择往年真题、AI 新题与混合组卷'],
  'student/ai': ['AI 问答', '基于课件的 AI 答疑，提问会汇总给老师讲评'],
  'student/messages': ['私信与问答', '向老师提问，或匿名分享给全班']
};

/* 真实 PPTX 解析结果渲染：文本和图片均来自教师上传文件 */
function parsedSlideContentHtml(deck, slide) {
  const width = Number(deck.width) || 12192000;
  const height = Number(deck.height) || 6858000;
  const widthInches = width / 914400;
  const elements = (slide.elements || []).map(el => {
    const left = Math.max(-100, Math.min(200, (Number(el.x) || 0) / width * 100));
    const top = Math.max(-100, Math.min(200, (Number(el.y) || 0) / height * 100));
    const w = Math.max(0.1, Math.min(300, (Number(el.cx) || width) / width * 100));
    const h = Math.max(0.1, Math.min(300, (Number(el.cy) || height * 0.1) / height * 100));
    const box = `left:${left}%;top:${top}%;width:${w}%;height:${h}%`;
    if (el.type === 'shape') {
      const fill = /^[0-9a-f]{6}$/i.test(el.fill || '') ? `#${el.fill}` : 'transparent';
      const radius = el.shape === 'ellipse' ? '50%' : (el.shape === 'roundRect' ? '8px' : '0');
      return `<div class="parsed-slide-shape" style="${box};background:${fill};border-radius:${radius}"></div>`;
    }
    if (el.type === 'image') {
      const src = slideDeckAssetUrl(deck, el.assetId);
      return src ? `<img class="parsed-slide-image" style="${box}" src="${esc(src)}" alt="">` : '';
    }
    if (el.type !== 'text' || !el.text) return '';
    const color = /^[0-9a-f]{6}$/i.test(el.color || '') ? `#${el.color}` : '#172033';
    const align = el.align === 'ctr' ? 'center' : (el.align === 'r' ? 'right' : (el.align === 'just' ? 'justify' : 'left'));
    const valign = el.valign === 'ctr' ? 'center' : (el.valign === 'b' ? 'flex-end' : 'flex-start');
    const fontSize = Math.max(0.35, ((Number(el.fontSize) || 18) / 72) / widthInches * 100);
    return `<div class="parsed-slide-text" style="${box};font-size:${fontSize}cqw;color:${color};text-align:${align};justify-content:${valign};font-weight:${el.bold ? 700 : 400}">${esc(el.text)}</div>`;
  }).join('');
  return `<div class="parsed-slide-canvas" style="aspect-ratio:${width}/${height}">${elements}</div>`;
}

function parsedSlideDeckModal() {
  const state = ui.slideDeck;
  const title = state.title || '课件 PPT';
  const close = '<button class="close-btn" data-act="close-slide-deck" aria-label="关闭">×</button>';
  if (state.loading || state.error || !state.deck) {
    return `<div class="modal-mask sd-mask" data-act="close-slide-deck"><div class="sd-modal sd-loading-modal" data-act="slide-deck-content">
      <div class="sd-head"><div class="sd-title"><h3>${esc(title)}</h3><div class="sub">真实 PPTX 课件</div></div>${close}</div>
      <div class="empty" style="padding:56px 20px">${state.loading ? '正在读取本地课件…' : esc(state.error || '课件暂不可用')}</div>
    </div></div>`;
  }
  const deck = state.deck;
  const total = deck.slides.length;
  const page = Math.max(1, Math.min(total, Number(state.page) || 1));
  const thumbs = deck.slides.map((slide, index) => {
    const first = (slide.elements || []).find(el => el.type === 'text' && el.text);
    const label = first ? first.text.split('\n')[0] : `第 ${index + 1} 页`;
    return `<button class="sd-thumb parsed-thumb ${index + 1 === page ? 'active' : ''}" data-act="slide-deck-page" data-page="${index + 1}" title="第 ${index + 1} 页"><span class="parsed-thumb-text">${esc(label)}</span><span>${index + 1}</span></button>`;
  }).join('');
  return `<div class="modal-mask sd-mask" data-act="close-slide-deck">
    <div class="sd-modal" data-act="slide-deck-content">
      <div class="sd-head"><div class="sd-title"><h3>${esc(title)}</h3><div class="sub">教师上传的真实 PPTX · 共 ${total} 页</div></div>
        <div class="sd-actions"><button class="btn btn-sm" data-act="slide-deck-fullscreen">⛶ 全屏</button>${close}</div></div>
      <div class="sd-stage parsed-stage" id="sd-stage" style="aspect-ratio:${deck.width}/${deck.height}">${parsedSlideContentHtml(deck, deck.slides[page - 1])}
        <button class="sd-nav prev" data-act="slide-deck-prev" aria-label="上一页">‹</button><button class="sd-nav next" data-act="slide-deck-next" aria-label="下一页">›</button>
        <div class="sd-counter"><b>${page}</b> / ${total}</div></div>
      <div class="sd-thumbs">${thumbs}</div>
      <div class="sd-hint">← → 翻页 · 点击缩略图跳转 · 空格下一页 · Esc 关闭${deck.unsupported && deck.unsupported.length ? ' · 部分复杂元素按文本/图片简化显示' : ''}</div>
    </div></div>`;
}

/* 幻灯片原图浏览模态层（学生/教师共用），图集见 js/slide-decks.js。
   ui.slideDeck 可带 pageStart/pageEnd/title，限定浏览范围（课件发放场景）。 */
function slideDeckModal() {
  if (!ui || !ui.slideDeck) return '';
  if (ui.slideDeck.kind === 'pptx') return parsedSlideDeckModal();
  const deck = SLIDE_DECKS[ui.slideDeck.id];
  if (!deck) return '';
  const fullTotal = deck.count;
  const start = Math.max(1, Number(ui.slideDeck.pageStart) || 1);
  const end = Math.min(fullTotal, Number(ui.slideDeck.pageEnd) || fullTotal);
  const lo = Math.min(start, end);
  const hi = Math.max(start, end);
  const ranged = lo > 1 || hi < fullTotal;
  const rangeTitle = ui.slideDeck.title || deck.title;
  let page = Number(ui.slideDeck.page) || lo;
  page = Math.max(lo, Math.min(hi, page));
  const thumbs = [];
  for (let n = lo; n <= hi; n++) {
    thumbs.push(`<button class="sd-thumb ${n === page ? 'active' : ''}" data-act="slide-deck-page" data-page="${n}" title="第 ${n} 页">
      <img src="${esc(slideImgSrc(deck, n))}" alt="第 ${n} 页" loading="lazy"><span>${n}</span>
    </button>`);
  }
  const rangeHint = ranged ? ` · 发放范围 第 ${lo}-${hi} 页` : '';
  const rangeNote = ranged ? ` <span style="color:#94a3b8;font-weight:400">(全册第 ${lo}-${hi} 页)</span>` : '';
  return `
  <div class="modal-mask sd-mask" data-act="close-slide-deck">
    <div class="sd-modal" data-act="slide-deck-content">
      <div class="sd-head">
        <div class="sd-title">
          <h3>${esc(rangeTitle)}</h3>
          <div class="sub">${esc(deck.sub || '')}${rangeHint} · 共 ${hi - lo + 1} 页</div>
        </div>
        <div class="sd-actions">
          ${!(ranged && db.session.role === 'student') ? `<a class="btn btn-sm" href="${esc(deck.file)}" download>⬇ 下载 PPT</a>` : ''}
          <button class="btn btn-sm" data-act="slide-deck-fullscreen">⛶ 全屏</button>
          <button class="close-btn" data-act="close-slide-deck" aria-label="关闭">×</button>
        </div>
      </div>
      <div class="sd-stage" id="sd-stage">
        <img class="sd-slide" src="${esc(slideImgSrc(deck, page))}" alt="第 ${page} 页">
        <button class="sd-nav prev" data-act="slide-deck-prev" aria-label="上一页">‹</button>
        <button class="sd-nav next" data-act="slide-deck-next" aria-label="下一页">›</button>
        <div class="sd-counter"><b>${ranged ? page - lo + 1 : page}</b> / ${hi - lo + 1}${rangeNote}</div>
      </div>
      <div class="sd-thumbs">${thumbs.join('')}</div>
      <div class="sd-hint">← → 翻页 · 点击缩略图跳转 · 空格下一页 · Esc 关闭</div>
    </div>
  </div>`;
}

function accountSettingsModal() {
  if (!ui.accountModalOpen) return '';
  const account = currentAccount();
  const isTeacher = db.session.role === 'teacher';
  return `
  <div class="backdrop" data-act="close-account-settings"></div>
  <div class="modal account-modal">
    <div class="drawer-head">
      <div>
        <h3>账号与数据</h3>
        <div class="sub">修改登录密码、导出整库备份 · 数据仅保存在本机浏览器</div>
      </div>
      <button class="close-btn" data-act="close-account-settings">×</button>
    </div>
    <div class="modal-body">
      <div class="account-summary">
        <span class="role-chip ${isTeacher ? '' : 'student'}"><i>${isTeacher ? '师' : '学'}</i>${esc(account.name)}</span>
        <span class="badge outline">账号 ${esc(account.username)}</span>
        <span class="badge">${isTeacher ? '教师端' : '学生端'}</span>
      </div>

      <form id="password-form">
        <h4 class="account-section-title">修改密码</h4>
        <div class="field">
          <label for="pw-old">当前密码</label>
          <input class="input" id="pw-old" name="oldPassword" type="password" autocomplete="current-password" placeholder="请输入当前密码">
        </div>
        <div class="field">
          <label for="pw-new">新密码</label>
          <input class="input" id="pw-new" name="newPassword" type="password" autocomplete="new-password" placeholder="至少 6 位">
        </div>
        <div class="field">
          <label for="pw-confirm">确认新密码</label>
          <input class="input" id="pw-confirm" name="confirmPassword" type="password" autocomplete="new-password" placeholder="再次输入新密码">
        </div>
        <button class="btn btn-primary" type="submit">保存新密码</button>
        <div class="form-hint">修改后立即生效；忘记密码只能重置本地数据，请牢记新密码。</div>
      </form>

      <div class="divider"></div>
      <h4 class="account-section-title">数据备份</h4>
      <div class="backup-row">
        <div>
          <b>导出整库备份</b>
          <div class="form-hint" style="margin:2px 0 0">包含课程、班级、作答记录、错题、提问与课件索引，保存为 JSON 文件</div>
        </div>
        <button class="btn" data-act="export-backup">导出 JSON</button>
      </div>
      <div class="backup-row">
        <div>
          <b>从备份恢复</b>
          <div class="form-hint" style="margin:2px 0 0">导入后会覆盖当前浏览器中的全部数据</div>
        </div>
        <label class="btn" style="margin:0">选择文件<input type="file" id="backup-input" accept="application/json,.json" hidden></label>
      </div>
      ${isTeacher ? '<div class="form-hint">学生管理：在「班级管理」页可查看本班学生、重置学生密码或将学生移出班级。</div>' : ''}
    </div>
    <div class="modal-foot">
      <button class="btn" data-act="close-account-settings">关闭</button>
    </div>
  </div>`;
}

function studentActionModal() {
  const act = ui.studentAction;
  if (!act) return '';
  const student = STUDENTS.find(s => s.id === act.studentId);
  const cls = (db.classes || []).find(c => c.id === act.classId);
  if (!student) return '';
  const isRemove = act.kind === 'remove';
  return `
  <div class="modal-mask">
    <div class="modal" role="alertdialog" aria-modal="true" style="max-width:440px">
      <div class="card-head"><h2>${isRemove ? `将${esc(student.name)}移出班级？` : `重置${esc(student.name)}的密码？`}</h2></div>
      <div class="card-body">
        <p style="margin:0;line-height:1.7">${isRemove
          ? `移出「${esc(cls ? cls.name : '当前班级')}」后，该学生将看不到本班课程；已有作答、错题与提问记录会保留，重新输入班级号即可再次加入。`
          : '密码将重置为演示初始密码 123456，学生下次登录时生效。'}</p>
      </div>
      <div class="modal-foot">
        <button class="btn" data-act="close-student-action">取消</button>
        <button class="btn btn-primary" data-act="confirm-student-action">${isRemove ? '确认移出' : '确认重置'}</button>
      </div>
    </div>
  </div>`;
}

function resetConfirmModal() {
  if (!ui.resetConfirmOpen) return '';
  return `
  <div class="modal-mask">
    <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="reset-confirm-title" aria-describedby="reset-confirm-desc" style="max-width:440px">
      <div class="card-head"><h2 id="reset-confirm-title">确认重置所有数据？</h2></div>
      <div class="card-body">
        <p id="reset-confirm-desc" style="margin:0;line-height:1.7">作答记录、班级修改和上传课件都会被删除，且无法撤销。若只想退出当前账号，请使用「退出登录」。</p>
      </div>
      <div class="modal-foot">
        <button class="btn" data-act="close-reset-confirm">取消</button>
        <button class="btn btn-primary" data-act="confirm-reset">确认重置</button>
      </div>
    </div>
  </div>`;
}

function shellView(pageKey, content) {
  const isTeacher = db.session.role === 'teacher';
  const nav = isTeacher ? NAV_TEACHER : NAV_STUDENT;
  const base = isTeacher ? 'teacher' : 'student';
  const current = pageKey.split('/')[1];
  const [title, desc] = TITLES[pageKey] || ['知课 AI', ''];
  const studentJoined = isTeacher ? [] : studentCourses();
  const activeClass = isTeacher ? currentClass() : myClass();
  const classLine = activeClass
    ? `${isTeacher ? '' : (activeClass.major ? `${esc(activeClass.major)} · ` : '')}${esc(activeClass.name)}`
    : esc(db.course.className);

  const navHtml = nav.map(item => `
    <a class="nav-item ${current === item.key ? 'active' : ''}" href="#/${base}/${item.key}">
      <span class="ic">${item.icon}</span><span>${item.label}</span>
    </a>`).join('');

  const mobileNav = nav.map(item => `
    <a class="${current === item.key ? 'active' : ''}" href="#/${base}/${item.key}">
      <span class="ic">${item.icon}</span><span>${item.label}</span>
    </a>`).join('');

  return `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="logo-mark">知</div>
        <div><b>知课 AI</b><span>${esc(db.course.name)}</span></div>
      </div>
      <nav class="nav">
        <div class="nav-label">${isTeacher ? '教师工作台' : '我的学习'}</div>
        ${navHtml}
      </nav>
      <div class="sidebar-foot">
        <b>AI 生成 · 内容对齐课件</b><br>
        ${isTeacher ? esc(currentTeacher().name) + ' · ' : ''}${classLine} · ${activeClass ? classStudentCount(activeClass) : 0} 人已加入
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div class="topbar-left">
          <span class="crumb">${isTeacher ? '教师端' : '学生端'} / <b>${esc(title)}</b></span>
          ${isTeacher
            ? (coursesOfTeacher().length > 1
              ? `<select class="class-select course-select" id="course-switch" title="切换课程">
                  ${coursesOfTeacher().map(c => `<option value="${c.id}" ${c.id === db.courseId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>`
              : `<span class="course-fixed" title="当前课程">${esc(db.course.name)}</span>`)
            : (studentJoined.length > 1
              ? `<select class="class-select course-select" id="student-course-switch" title="切换课程">
                  ${studentJoined.map(c => `<option value="${c.courseId}" ${c.courseId === db.courseId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>`
              : `<span class="course-fixed" title="当前课程">${esc(db.course.name)}</span>`)}
          ${isTeacher
            ? `<select class="class-select" id="class-switch" title="切换班级">
                ${classesOfCourse().map(c => `<option value="${c.id}" ${c.id === teacherClassId() ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>`
            : (myClass() ? `<span class="class-chip">${esc(myClass().name)}</span><button class="btn btn-sm btn-ghost" data-act="open-scan">扫码入班</button>` : '')}
        </div>
        <div class="topbar-right">
          <span class="role-chip ${isTeacher ? '' : 'student'}">
            <i>${isTeacher ? '师' : '学'}</i>${isTeacher ? esc(currentTeacher().name) : esc(currentStudent().name)}
          </span>
          <button class="btn btn-sm btn-ghost" data-act="open-account-settings" title="修改密码、导出整库备份">账号</button>
          <button class="btn btn-sm btn-ghost llm-entry" data-act="open-llm-settings" title="配置 AI 大模型">
            <span class="llm-dot ${llmReady() ? 'on' : ''}"></span>模型
          </button>
          <button class="btn btn-sm btn-ghost" data-act="logout">退出登录</button>
          <button class="btn btn-sm btn-ghost" data-act="reset-demo">重置数据</button>
        </div>
      </header>

      <div class="content">
        <div class="page-head">
          <div>
            <h1>${esc(title)}</h1>
            <p>${esc(desc)}</p>
          </div>
          ${pageActions(pageKey)}
        </div>
        ${content}
      </div>
    </div>

    <nav class="mobile-nav">${mobileNav}</nav>
    ${scanModal()}
    ${previewImageModal()}
    ${courseModal()}
    ${drawerPoint()}
    ${aiMindmapPointModal()}
    ${physicsVisualizationModal()}
    ${questionModal()}
    ${publishModal()}
    ${examBuilderModal()}
    ${llmSettingsModal()}
    ${accountSettingsModal()}
    ${studentActionModal()}
    ${aiMapModal()}
    ${resetConfirmModal()}
    ${mindmapModal()}
    ${aiMindmapModal()}
    ${tutorDrawer()}
    ${slideDeckModal()}
    ${deckReleaseModal()}
  </div>`;
}

/* 作答图片属性：dataURL 直接内联，IndexedDB 引用 key 先占位，渲染后由 hydrateAnswerImages 填充 */
function answerImageAttrs(src) {
  const key = answerImageKey(src);
  const url = answerImageSrc(src);
  return `src="${esc(url)}"${key ? ` data-answer-image="${esc(key)}"` : ''} data-src="${esc(src)}"`;
}

/* 作答内容展示（学生/教师共用）：兼容 string 与 {text, images}，图片可点击放大预览 */
function answerDisplayHtml(value, emptyText) {
  const u = unwrapAnswer(value);
  const textHtml = u.text.trim()
    ? esc(u.text).replace(/\n/g, '<br>')
    : `<span class="muted">${emptyText || '未作答'}</span>`;
  const imgsHtml = u.images.length
    ? `<div class="ans-imgs">${u.images.map((src, i) => `
        <span class="ans-thumb-wrap">
          <img class="ans-thumb" ${answerImageAttrs(src)} alt="作答图片" data-act="preview-image">
          <span class="ans-thumb-idx">${i + 1}</span>
        </span>`).join('')}</div>`
    : '';
  return `${textHtml}${imgsHtml}`;
}

/* 全局图片预览灯箱 */
function previewImageModal() {
  if (!ui.previewImage) return '';
  return `<div class="preview-overlay" data-act="close-preview">
    <div class="preview-body" onclick="event.stopPropagation()">
      <button class="preview-close" data-act="close-preview">×</button>
      <img ${answerImageAttrs(ui.previewImage)} alt="预览">
    </div>
  </div>`;
}

function courseModal() {
  if (!ui.courseModalOpen || db.session.role !== 'teacher') return '';
  const templates = SUBJECT_ORDER.filter(id => db.courses[id]);
  return `
  <div class="modal course-modal">
    <div class="card-head">
      <div><h2>新建课程</h2><div class="sub">课程可开设到多个行政班（可跨专业），学生入班后自动看到本班全部课程</div></div>
      <button class="close-btn" data-act="close-create-course">×</button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label for="course-name">课程名称</label>
        <input class="input" id="course-name" placeholder="例如 线性代数" autocomplete="off">
      </div>
      <div class="grid-2" style="gap:12px">
        <div class="field">
          <label for="course-code">课程代码</label>
          <input class="input" id="course-code" value="${esc(ui.courseDraftCode || '')}" placeholder="例如 MATH-102" autocomplete="off">
        </div>
        <div class="field">
          <label for="course-class">同时新建行政班（可选）</label>
          <input class="input" id="course-class" placeholder="例如 人工智能 2403 班" autocomplete="off">
        </div>
      </div>
      <div class="field" style="margin-bottom:8px">
        <label>开设班级（可多选，可跨专业）</label>
        <div class="class-pick">
          ${(db.classes || []).map(c => `
            <label class="check">
              <input type="checkbox" name="course-classes" value="${c.id}" checked>
              <span>${esc(c.name)}<span class="form-hint" style="margin:0"> · ${esc(c.major || '未分专业')} · ${esc(c.code)}</span></span>
            </label>`).join('') || '<div class="form-hint" style="margin:0">还没有行政班，可在上方新建一个</div>'}
        </div>
      </div>
      <div class="field">
        <label for="course-major">新班级所属专业（可选）</label>
        <input class="input" id="course-major" placeholder="例如 人工智能" autocomplete="off">
      </div>
      <div class="field" style="margin-bottom:8px">
        <label>内容模板</label>
        <div class="tpl-grid">
          ${templates.map(id => `
            <label class="tpl-card">
              <input type="radio" name="course-template" value="${id}" ${id === 'math' ? 'checked' : ''}>
              <b>${esc(db.courses[id].course.name)}</b>
              <span>复制其课件、导图、题目与教材习题</span>
            </label>`).join('')}
        </div>
      </div>
      <div class="privacy-note">
        <span>ℹ️</span>
        <div>创建后会自动生成一个班级号，可在「班级管理」继续添加班级；学生用班级号或扫码入班后，看到的是这门课程的内容。</div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" data-act="close-create-course">取消</button>
      <button class="btn btn-primary" data-act="create-course">创建课程</button>
    </div>
  </div>`;
}

function pageActions(pageKey) {
  if (pageKey === 'teacher/studio') {
    return `<div class="page-actions">
      <button class="btn" data-act="open-create-course">＋ 新建课程</button>
      <button class="btn" data-act="open-upload">上传课件</button>
      <button class="btn btn-primary" data-act="demo-generate">生成章节导图</button>
    </div>`;
  }
  if (pageKey === 'teacher/classes') {
    return `<div class="page-actions">
      <button class="btn btn-primary" data-act="open-create-course">＋ 新建课程</button>
    </div>`;
  }
  if (pageKey === 'student/practice') {
    return '';
  }
  return '';
}

/* ---------------- AI 章节思维导图卡片 ---------------- */

function aiMindmapPointCount(card) {
  return (card.sections || []).reduce((sum, section) => sum + (section.points || []).length, 0);
}

function aiMindmapPanel() {
  const isTeacher = db.session.role === 'teacher';
  const cards = availableAiMindMaps();
  /* 学生端：只在知识导图里保留一排小卡片，点开弹窗查看章节导图 */
  if (!isTeacher) return aiMindmapCompact(cards);
  const chapters = [];
  cards.forEach(card => {
    if (!chapters.some(chapter => chapter.id === card.chapterId)) {
      chapters.push({ id: card.chapterId, title: card.title });
    }
  });
  let filter = ui.aiMapFilter || 'all';
  if (filter !== 'all' && !chapters.some(chapter => chapter.id === filter)) filter = 'all';
  ui.aiMapFilter = filter;
  const visibleCards = filter === 'all' ? cards : cards.filter(card => card.chapterId === filter);
  const activeCard = visibleCards.find(card => card.id === ui.activeAiMapId) || null;
  if (!activeCard && ui.activeAiMapId) {
    ui.activeAiMapId = null;
    ui.aiMapEditId = null;
    ui.editingAiNode = null;
    ui.aiDrawerPoint = null;
  }

  const cardsHtml = visibleCards.map(card => {
    const reviewed = card.reviewStatus === 'reviewed';
    return `<button type="button" class="aimm-card ${activeCard?.id === card.id ? 'active' : ''}" data-act="select-ai-map" data-id="${esc(card.id)}">
      <span class="aimm-card-top">
        <span class="aimm-card-icon">AI</span>
        <span class="badge ${reviewed ? 'success' : 'warning'}">${reviewed ? '教师已复核' : '待教师复核'}</span>
      </span>
      <span class="aimm-card-title">${esc(card.title)}</span>
      <span class="aimm-card-file" title="${esc(card.fileName)}">${esc(card.fileName)}</span>
      <span class="aimm-card-stats">${(card.sections || []).length} 个小节 · ${aiMindmapPointCount(card)} 个知识点</span>
      <span class="aimm-card-foot">生成于 ${esc(formatReleaseTime(card.createdAt))}<span>查看导图 →</span></span>
    </button>`;
  }).join('');

  return `<section class="aimm-panel">
    <div class="aimm-panel-head">
      <div>
        <h2>PPT 章节思维导图</h2>
        <div class="sub">AI 按所选章节生成独立卡片 · ${isTeacher ? '编辑后完成复核，学生即可查看' : '仅展示教师已复核内容'}</div>
      </div>
      <span class="badge ai">${cards.length} 张卡片</span>
    </div>
    <div class="aimm-filterbar">
      <label for="ai-map-filter">章节筛选</label>
      <select class="input" id="ai-map-filter">
        <option value="all" ${filter === 'all' ? 'selected' : ''}>全部章节</option>
        ${chapters.map(chapter => `<option value="${esc(chapter.id)}" ${filter === chapter.id ? 'selected' : ''}>${esc(chapter.title)}</option>`).join('')}
      </select>
      <span>${visibleCards.length} 张导图卡片</span>
    </div>
    ${cardsHtml ? `<div class="aimm-card-grid">${cardsHtml}</div>` : `<div class="empty aimm-empty">${isTeacher ? '还没有章节导图卡片，请在上方选择章节并上传 PPT 生成。' : '暂时没有已复核的章节导图，请等待教师完成复核。'}</div>`}
    ${activeCard ? aiMindmapDetail(activeCard) : (visibleCards.length ? '<div class="aimm-detail-empty">选择上方卡片，查看该章节的思维导图卡片</div>' : '')}
  </section>`;
}

function aiMindmapCompact(cards) {
  const cardsHtml = cards.map(card => {
    const reviewed = card.reviewStatus === 'reviewed';
    return `<button type="button" class="aimm-mini-card" data-act="select-ai-map" data-id="${esc(card.id)}" title="${esc(card.title)}">
      <span class="aimm-mini-top">
        <span class="aimm-mini-icon">AI</span>
        <span class="aimm-mini-state ${reviewed ? 'ok' : ''}">${reviewed ? '已复核' : '待复核'}</span>
      </span>
      <span class="aimm-mini-title">${esc(card.title)}</span>
      <span class="aimm-mini-meta">${(card.sections || []).length} 小节 · ${aiMindmapPointCount(card)} 知识点</span>
    </button>`;
  }).join('');
  return `<section class="aimm-panel aimm-panel-compact">
    <div class="aimm-compact-head">
      <div><h2>PPT 章节思维导图</h2><div class="sub">按章节生成的小卡片 · 点击打开该章节导图</div></div>
      <span class="badge ai">${cards.length} 张</span>
    </div>
    ${cardsHtml ? `<div class="aimm-mini-row">${cardsHtml}</div>` : '<div class="empty aimm-empty">暂时没有已复核的章节导图，请等待教师完成复核。</div>'}
  </section>`;
}

/* 弹窗内：带连接线的思维导图树（默认展开，可逐节收起） */
function aiMindmapTreeView(card) {
  const sections = card.sections || [];
  const collapsed = ui.aiTreeCollapsed || {};
  const pointTotal = aiMindmapPointCount(card);
  const branches = sections.map(section => {
    const points = section.points || [];
    const isCollapsed = collapsed[section.id] === true;
    const leaves = points.length
      ? `<div class="aimm-tree-leaves">${points.map(point => `<button type="button" class="aimm-tree-leaf" data-act="open-ai-point" data-map="${esc(card.id)}" data-id="${esc(point.id)}">
          <span class="aimm-tree-leaf-top">
            <span class="aimm-tree-leaf-title">${esc(point.title)}</span>
            <span class="aimm-tree-page">第 ${Number(point.page) || 1} 页</span>
          </span>
          ${point.formulas && point.formulas[0] ? `<span class="aimm-tree-formula">${esc(point.formulas[0])}</span>` : ''}
          <span class="aimm-tree-leaf-more">查看公式与溯源 →</span>
        </button>`).join('')}</div>`
      : '<div class="aimm-tree-leaves"><div class="aimm-tree-empty">暂无知识点</div></div>';
    return `<div class="aimm-tree-branch ${isCollapsed ? 'is-collapsed' : ''}">
      <button type="button" class="aimm-tree-section" data-act="toggle-ai-tree-node" data-id="${esc(section.id)}" aria-expanded="${!isCollapsed}">
        <span class="aimm-tree-section-main">
          <span class="aimm-tree-section-title">${esc(section.title)}</span>
          <span class="aimm-tree-section-meta">${points.length} 个知识点</span>
        </span>
        <span class="aimm-tree-chevron">${isCollapsed ? '▸' : '▾'}</span>
      </button>
      ${isCollapsed ? '' : leaves}
    </div>`;
  }).join('');
  return `<div class="aimm-tree">
    <div class="aimm-tree-root">
      <span class="aimm-tree-root-icon">AI</span>
      <span class="aimm-tree-root-main">
        <span class="aimm-tree-root-title">${esc(card.title)}</span>
        <span class="aimm-tree-root-meta">${sections.length} 个小节 · ${pointTotal} 个知识点</span>
      </span>
    </div>
    ${sections.length ? `<div class="aimm-tree-branches">${branches}</div>` : '<div class="empty" style="margin-top:12px">该章节还没有小节内容</div>'}
  </div>`;
}

/* 学生端：点击小卡片后弹窗查看导图，不占页面大块面积 */
function aiMapModal() {
  if (!ui.aiMapModalId) return '';
  const card = aiMindmapCard(ui.aiMapModalId);
  if (!card || (db.session.role === 'student' && card.reviewStatus !== 'reviewed')) {
    ui.aiMapModalId = null;
    return '';
  }
  return `<div class="modal-mask" data-act="close-ai-map-modal">
    <div class="modal ai-map-modal" data-act="ai-map-modal-body">
      <div class="drawer-head">
        <div><h3>${esc(card.title)}</h3><div class="sub">${esc(card.fileName)} · 点击小节可收起或展开，点击知识点查看公式与溯源</div></div>
        <button class="close-btn" data-act="close-ai-map-modal">×</button>
      </div>
      <div class="modal-body">
        ${aiMindmapTreeView(card)}
      </div>
    </div>
  </div>`;
}

function aiMindmapDetail(card) {
  const isTeacher = db.session.role === 'teacher';
  const reviewed = card.reviewStatus === 'reviewed';
  const editing = isTeacher && ui.aiMapEditId === card.id;
  return `<div class="aimm-detail">
    <div class="aimm-detail-head">
      <div>
        <div class="aimm-detail-title"><h3>${esc(card.title)}</h3><span class="badge ${reviewed ? 'success' : 'warning'}">${reviewed ? '已复核' : '待复核'}</span></div>
        <div class="sub">来源：${esc(card.fileName)} · ${aiMindmapPointCount(card)} 个知识点</div>
      </div>
      <div class="aimm-detail-actions">
        ${isTeacher ? `<button class="btn btn-sm ${editing ? 'btn-primary' : ''}" data-act="toggle-ai-map-edit" data-id="${esc(card.id)}">${editing ? '完成编辑' : '编辑导图'}</button>
        ${reviewed ? '' : `<button class="btn btn-sm btn-primary" data-act="review-ai-map" data-id="${esc(card.id)}">完成复核</button>`}` : ''}
        <button class="btn btn-sm" data-act="export-ai-map-pdf" data-id="${esc(card.id)}">导出 PDF</button>
      </div>
    </div>
    ${reviewed ? `<div class="aimm-review-note success">已由 ${esc(card.reviewedBy || '教师')} 复核${card.reviewedAt ? ` · ${esc(formatReleaseTime(card.reviewedAt))}` : ''}</div>` : '<div class="aimm-review-note">AI 内容待教师复核，复核通过后才会在学生端展示；修改后需重新复核。</div>'}
    <div class="aimm-map-hint">点击小节卡片展开或收起知识点，点击知识点卡片查看公式与课件溯源</div>
    <div class="aimm-map-scroll aimm-cardview-scroll">${aiMindmapCardView(card)}</div>
    ${editing ? aiMindmapEditor(card) : ''}
  </div>`;
}

/* 卡片式章节导图详情：小节为卡片、知识点为子卡片网格，不绘制完整思维导图树 */
function aiMindmapCardView(card) {
  const collapsed = ui.aiMapCollapsed || {};
  const sections = card.sections || [];
  if (!sections.length) {
    return `<div class="aimm-cardview-empty">该章节还没有小节内容</div>`;
  }
  const html = sections.map(section => {
    const points = section.points || [];
    const isCollapsed = collapsed[section.id] !== false;
    const pointCards = isCollapsed ? '' : (points.length
      ? `<div class="aimm-point-grid">${points.map(point => `<button type="button" class="aimm-point-card" data-act="open-ai-point" data-map="${esc(card.id)}" data-id="${esc(point.id)}">
          <span class="aimm-point-card-head">
            <span class="aimm-point-title">${esc(point.title)}</span>
            <span class="aimm-point-page">第 ${Number(point.page) || 1} 页</span>
          </span>
          ${point.formulas && point.formulas[0] ? `<span class="aimm-point-formula" title="${esc(point.formulas[0])}">${esc(point.formulas[0])}</span>` : ''}
          <span class="aimm-point-more">查看公式与溯源 →</span>
        </button>`).join('')}</div>`
      : `<div class="aimm-sec-empty">暂无知识点</div>`);
    return `<div class="aimm-sec-card">
      <button type="button" class="aimm-sec-head" data-act="toggle-ai-map-node" data-id="${esc(section.id)}" aria-expanded="${!isCollapsed}">
        <span class="aimm-sec-title"><span class="aimm-sec-toggle">${isCollapsed ? '▸' : '▾'}</span>${esc(section.title)}</span>
        <span class="aimm-sec-count">${points.length} 个知识点</span>
      </button>
      ${pointCards}
    </div>`;
  }).join('');
  return `<div class="aimm-cardview">${html}</div>`;
}

function aiMindmapCanvas(card) {
  const rowH = 94;
  const padTop = 30;
  const colX = [0, 220, 472];
  const colW = [180, 190, 260];
  const collapsed = ui.aiMapCollapsed || {};
  const nodes = [];
  const links = [];
  let cursor = 0;
  const rowCenter = () => padTop + cursor * rowH + rowH / 2;
  const avgY = list => list.length ? Math.round(list.reduce((sum, node) => sum + node.y, 0) / list.length) : rowCenter();

  const sections = (card.sections || []).map(section => {
    const node = {
      id: section.id,
      type: 'section',
      title: section.title,
      meta: `${(section.points || []).length} 个知识点`,
      x: colX[1],
      w: colW[1],
      children: []
    };
    if (collapsed[section.id] === false && section.points?.length) {
      node.children = section.points.map(point => ({
        id: point.id,
        type: 'point',
        title: point.title,
        page: point.page,
        formula: point.formulas?.[0] || '',
        x: colX[2],
        w: colW[2],
        y: rowCenter()
      }));
      node.children.forEach(() => cursor++);
      node.y = avgY(node.children);
    } else {
      node.y = rowCenter();
      cursor++;
    }
    nodes.push(node, ...node.children);
    links.push(...node.children.map(child => ({ from: node, to: child })));
    return node;
  });

  const root = {
    id: `root-${card.id}`,
    type: 'root',
    title: card.title,
    x: colX[0],
    w: colW[0],
    y: avgY(sections)
  };
  links.push(...sections.map(section => ({ from: root, to: section })));
  const height = Math.max(padTop * 2 + cursor * rowH, 220);
  const width = colX[2] + colW[2];
  const paths = links.map(({ from, to }) => {
    const x1 = from.x + from.w;
    const y1 = from.y;
    const x2 = to.x;
    const y2 = to.y;
    const curve = Math.max(26, (x2 - x1) / 2);
    return `<path d="M ${x1} ${y1} C ${x1 + curve} ${y1}, ${x2 - curve} ${y2}, ${x2} ${y2}" /><circle cx="${x2}" cy="${y2}" r="3" />`;
  }).join('');

  const nodeHtml = [root, ...nodes].map(node => {
    const style = `left:${node.x}px;top:${node.y}px;width:${node.w}px`;
    if (node.type === 'root') {
      return `<div class="tree-node root" style="${style}"><div class="tn-title">AI 章节导图</div><div class="tn-meta" style="color:rgba(255,255,255,.62)">${esc(node.title)}</div></div>`;
    }
    if (node.type === 'point') {
      return `<button type="button" class="tree-node point" style="${style}" data-act="open-ai-point" data-map="${esc(card.id)}" data-id="${esc(node.id)}">
        <span class="tn-point-meta"><span class="tn-source">课件第 ${Number(node.page) || 1} 页</span></span>
        <span class="tn-title">${esc(node.title)}</span>
        ${node.formula ? `<span class="tn-formula">${esc(node.formula)}</span>` : ''}
      </button>`;
    }
    const isCollapsed = collapsed[node.id] !== false;
    return `<button type="button" class="tree-node section" style="${style}" data-act="toggle-ai-map-node" data-id="${esc(node.id)}" aria-expanded="${!isCollapsed}">
      <div class="tn-title">${esc(node.title)}<span class="tree-toggle">${isCollapsed ? '＋' : '－'}</span></div>
      <div class="tn-meta">${esc(node.meta)}</div>
    </button>`;
  }).join('');

  return `<div class="mm-stage" style="width:${width}px;height:${height}px">
    <div class="mindmap-canvas" style="width:${width}px;height:${height}px">
      <svg class="mm-lines" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${paths}</svg>
      ${nodeHtml}
    </div>
  </div>`;
}

function aiMindmapEditor(card) {
  return `<div class="mm-editor aimm-editor">
    <div class="mm-editor-head">
      <div><b>章节导图结构订正</b><span>保存后该卡将重新进入待复核状态，不影响旧思维导图</span></div>
      <span class="badge outline">${card.sections.length} 小节 · ${aiMindmapPointCount(card)} 知识点</span>
    </div>
    <div class="mm-edit-list">
      <div class="mm-edit-chapter">
        <div class="mm-edit-row is-chapter">
          <span class="mm-edit-name">${esc(card.title)}</span>
          <span class="mm-edit-count">${card.sections.length} 小节</span>
          <span class="mm-edit-tools">
            <button class="icon-btn" title="重命名章节" data-act="edit-ai-mm-node" data-map="${esc(card.id)}" data-type="chapter" data-id="${esc(card.id)}">✎</button>
            <button class="icon-btn add" title="新增小节" data-act="add-ai-mm-node" data-map="${esc(card.id)}" data-type="section">＋</button>
          </span>
        </div>
        ${card.sections.map(section => `<div class="mm-edit-section">
          <div class="mm-edit-row is-section">
            <span class="mm-edit-name">${esc(section.title)}</span>
            <span class="mm-edit-count">${section.points.length} 个知识点</span>
            <span class="mm-edit-tools">
              <button class="icon-btn" title="重命名小节" data-act="edit-ai-mm-node" data-map="${esc(card.id)}" data-type="section" data-id="${esc(section.id)}">✎</button>
              <button class="icon-btn add" title="新增知识点" data-act="add-ai-mm-node" data-map="${esc(card.id)}" data-type="point" data-parent="${esc(section.id)}">＋</button>
            </span>
          </div>
          <div class="mm-edit-points">
            ${section.points.map(point => `<button class="mm-edit-point" data-act="edit-ai-mm-node" data-map="${esc(card.id)}" data-type="point" data-id="${esc(point.id)}">
              <span class="mm-dot"></span><span class="mm-edit-name">${esc(point.title)}</span><span class="mm-edit-page">第 ${point.page} 页</span><span class="mm-edit-pencil">✎</span>
            </button>`).join('') || '<div class="mm-edit-empty">还没有知识点，点右上角 ＋ 添加</div>'}
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

function aiMindmapModal() {
  const node = ui.editingAiNode;
  if (!node) return '';
  const card = aiMindmapCard(node.mapId);
  if (!card) return '';
  const found = node.type === 'point' && node.id ? aiMindmapPoint(card, node.id) : null;
  const point = found?.point || null;
  const section = node.type === 'section' && node.id
    ? card.sections.find(item => item.id === node.id)
    : (node.type === 'point' ? (found?.section || card.sections.find(item => item.id === node.parentId)) : null);
  const titles = {
    chapter: '重命名章节',
    section: node.id ? '重命名小节' : '新增小节',
    point: node.id ? '订正知识点' : '新增知识点'
  };
  let fields = `<div class="field"><label>标题</label><input class="input" name="title" value="${esc(point?.title || section?.title || (node.type === 'chapter' ? card.title : '') || '')}" placeholder="填写名称"></div>`;
  if (node.type === 'point') {
    fields += `<div class="field"><label>核心公式（每行一条）</label><textarea class="textarea" name="formulas" style="min-height:72px">${esc((point?.formulas || []).join('\n'))}</textarea></div>
      <div class="field"><label>课件页码</label><input class="input" type="number" name="page" min="1" value="${point?.page || 1}" style="max-width:140px"></div>
      <div class="field"><label>讲解摘要</label><textarea class="textarea" name="summary" style="min-height:70px">${esc(point?.summary || '')}</textarea></div>
      <div class="field"><label>课件原文</label><textarea class="textarea" name="excerpt" style="min-height:70px">${esc(point?.excerpt || '')}</textarea></div>`;
  }
  return `<div class="backdrop" data-act="close-ai-mm-modal"></div>
    <div class="modal">
      <div class="drawer-head"><div><h3>${titles[node.type]}</h3><div class="sub">${node.type === 'point' ? `所属小节「${esc(section?.title || '')}」` : `所属章节「${esc(card.title)}」`}</div></div><button class="close-btn" data-act="close-ai-mm-modal">×</button></div>
      <form class="modal-body" id="ai-mm-form">${fields}<div class="form-hint">保存后需重新完成教师复核，学生端才会展示最新内容。</div></form>
      <div class="modal-foot"><button class="btn" data-act="close-ai-mm-modal">取消</button><button class="btn btn-primary" data-act="save-ai-mm-node">保存</button></div>
    </div>`;
}

function aiMindmapPointModal() {
  const ref = ui.aiDrawerPoint;
  if (!ref) return '';
  const card = aiMindmapCard(ref.mapId);
  if (!card || (db.session.role === 'student' && card.reviewStatus !== 'reviewed')) return '';
  const found = aiMindmapPoint(card, ref.pointId);
  if (!found) return '';
  const { point, section } = found;
  const block = (dot, title, content) => `<div class="kp-block"><div class="kp-block-title"><span class="kp-dot kp-dot-${dot}"></span>${title}</div>${content}</div>`;
  const blocks = [
    point.formulas?.length ? block('formula', '核心公式', `<div class="formula">${point.formulas.map(formula => `<div>${esc(formula)}</div>`).join('')}</div>`) : '',
    point.params?.length ? block('param', '公式参数', `<table class="kv"><tbody>${point.params.map(param => `<tr><th><code>${esc(param.sym)}</code> ${esc(param.name)}</th><td>${esc(param.desc)}</td></tr>`).join('')}</tbody></table>`) : '',
    point.example ? block('example', '生活化示例', `<div class="kp-example">${esc(point.example)}</div>`) : '',
    point.excerpt ? block('source', '课件溯源', `<div class="source-box"><b>${esc(card.fileName)} · 第 ${point.page} 页</b>${esc(point.excerpt)}</div>`) : ''
  ].join('');
  return `<div class="backdrop" data-act="close-ai-point"></div>
    <div class="modal point-modal">
      <div class="drawer-head"><div><h3>${esc(point.title)}</h3><div class="sub"><span class="crumb-pill">${esc(card.title)} / ${esc(section.title)}</span><span class="page-pill">第 ${point.page} 页</span></div></div><button class="close-btn" data-act="close-ai-point">×</button></div>
      <div class="drawer-body point-detail">${point.summary ? `<div class="kp-lead">${esc(point.summary)}</div>` : ''}${blocks}</div>
      <div class="drawer-foot"><button class="btn btn-block" data-act="close-ai-point">关闭</button></div>
    </div>`;
}

/* ---------------- 思维导图 ---------------- */

function mindmapView() {
  const rowH = 94;
  const padTop = 32;
  const colX = [0, 152, 356, 548];
  const colW = [108, 158, 144, 228];
  const collapsed = ui.mmCollapsed || {};
  let scope = ui.mmScope || 'all';
  let visibleMindMap = db.mindMap;
  if (scope.startsWith('ch:')) {
    const chapter = db.mindMap.find(ch => `ch:${ch.id}` === scope);
    if (chapter) visibleMindMap = [chapter];
    else scope = 'all';
  } else if (scope.startsWith('sec:')) {
    let found = false;
    for (const chapter of db.mindMap) {
      const section = (chapter.sections || []).find(sec => `sec:${sec.id}` === scope);
      if (!section) continue;
      visibleMindMap = [{ ...chapter, sections: [section] }];
      found = true;
      break;
    }
    if (!found) scope = 'all';
  } else if (scope.startsWith('range:')) {
    const rangeIds = scope.split(':');
    const ids = db.mindMap.map(ch => ch.id);
    let i = ids.indexOf(rangeIds[1]);
    let j = ids.indexOf(rangeIds[2]);
    if (i === -1) i = 0;
    if (j === -1) j = ids.length - 1;
    if (i > j) [i, j] = [j, i];
    visibleMindMap = db.mindMap.slice(i, j + 1);
  } else scope = 'all';
  if (scope === 'all') visibleMindMap = db.mindMap;
  const checkMap = db.session.role === 'student' ? selfCheckOf(db.courseId) : {};
  let cursor = 0;
  const nodes = [];
  const links = [];

  const rowCenter = () => padTop + cursor * rowH + rowH / 2;
  const avgY = list => Math.round(list.reduce((s, n) => s + n.y, 0) / list.length);

  function placeSection(sec) {
    const node = {
      id: sec.id, type: 'section', title: sec.title,
      meta: `${sec.points.length} 个知识点`, x: colX[2], w: colW[2], children: []
    };
    if (collapsed[sec.id] === false && sec.points.length) {
      sec.points.forEach(pid => {
        const p = P(pid);
        if (!p) return;
        node.children.push({
          id: p.id, type: 'point', title: p.title, page: p.page,
          formula: p.formulas[0], status: checkMap[p.id] || '',
          x: colX[3], w: colW[3], y: rowCenter()
        });
        cursor++;
      });
      if (node.children.length) {
        node.y = avgY(node.children);
      } else {
        node.y = rowCenter();
        cursor++;
      }
    } else {
      node.y = rowCenter();
      cursor++;
    }
    nodes.push(node, ...node.children);
    links.push(...node.children.map(child => ({ from: node, to: child })));
    return node;
  }

  function placeChapter(ch) {
    const node = {
      id: ch.id, type: 'chapter', title: ch.title,
      meta: `${ch.sections.length} 个小节`, x: colX[1], w: colW[1], children: []
    };
    if (collapsed[ch.id] === false) {
      node.children = ch.sections.map(placeSection);
      node.y = node.children.length ? avgY(node.children) : rowCenter();
    } else {
      node.y = rowCenter();
      cursor++;
    }
    nodes.push(node);
    links.push(...node.children.map(child => ({ from: node, to: child })));
    return node;
  }

  const chapters = visibleMindMap.map(placeChapter);
  const root = {
    id: 'root', type: 'root', title: db.course.name,
    x: 0, w: colW[0], children: chapters,
    y: chapters.length ? avgY(chapters) : padTop + rowH / 2
  };
  links.push(...chapters.map(ch => ({ from: root, to: ch })));

  const height = Math.max(padTop * 2 + cursor * rowH, 220);
  const width = Math.max(320, ...[root, ...nodes].map(node => node.x + node.w));
  const scale = Math.max(0.4, Math.min(3, Number(ui.mmScale) || 1));

  const paths = links.map(({ from, to }) => {
    const x1 = from.x + from.w;
    const y1 = from.y;
    const x2 = to.x;
    const y2 = to.y;
    const c = Math.max(26, (x2 - x1) / 2);
    return `<path d="M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}" />
      <circle cx="${x2}" cy="${y2}" r="3" />`;
  }).join('');

  const nodeHtml = [root, ...nodes].map(node => {
    const style = `left:${node.x}px;top:${node.y}px;width:${node.w}px`;
    if (node.type === 'root') {
      return `<div class="tree-node root" style="${style}">
        <div class="tn-title">知课 AI</div>
        <div class="tn-meta" style="color:rgba(255,255,255,.62)">${esc(node.title)}</div>
      </div>`;
    }
    if (node.type === 'point') {
      const status = node.status === 'mastered'
        ? ['mastered', '已掌握']
        : (node.status === 'review' ? ['review', '待复习'] : ['unmarked', '未标记']);
      return `<button class="tree-node point" style="${style}" data-act="open-point" data-id="${node.id}" title="查看 ${esc(node.title)} 详情">
        <span class="tn-point-meta">
          ${db.session.role === 'student' ? `<span class="tn-status ${status[0]}">${status[1]}</span>` : ''}
          <span class="tn-source">课件第 ${node.page} 页</span>
        </span>
        <span class="tn-title">${esc(node.title)}</span>
        ${node.formula ? `<span class="tn-formula">${esc(node.formula)}</span>` : ''}
      </button>`;
    }
    const isCollapsed = collapsed[node.id] !== false;
    return `<button class="tree-node ${node.type}" style="${style}" data-act="toggle-node" data-id="${node.id}" aria-expanded="${!isCollapsed}">
      <div class="tn-title">${esc(node.title)}<span class="tree-toggle">${isCollapsed ? '＋' : '－'}</span></div>
      <div class="tn-meta">${esc(node.meta)}</div>
    </button>`;
  }).join('');

  const scopeOptions = db.mindMap.map(ch => `
    <optgroup label="${esc(ch.title)}">
      <option value="ch:${esc(ch.id)}" ${scope === `ch:${ch.id}` ? 'selected' : ''}>整章：${esc(ch.title)}</option>
      ${(ch.sections || []).map(sec => `<option value="sec:${esc(sec.id)}" ${scope === `sec:${sec.id}` ? 'selected' : ''}>${esc(sec.title)}</option>`).join('')}
    </optgroup>`).join('');

  const isRange = scope.startsWith('range:');
  const rangeFromId = isRange ? scope.split(':')[1] : (ui.mmRangeFrom || db.mindMap[0]?.id);
  const rangeToId = isRange ? scope.split(':')[2] : (ui.mmRangeTo || db.mindMap[db.mindMap.length - 1]?.id);
  const chapterRangeOptions = selected => db.mindMap.map(ch =>
    `<option value="${esc(ch.id)}" ${ch.id === selected ? 'selected' : ''}>${esc(ch.title)}</option>`).join('');
  const rangeSecCount = visibleMindMap.reduce((n, ch) => n + (ch.sections || []).length, 0);
  const rangePointCount = visibleMindMap.reduce((n, ch) =>
    n + (ch.sections || []).reduce((m, sec) => m + sec.points.length, 0), 0);
  const rangeFromTitle = db.mindMap.find(ch => ch.id === rangeFromId)?.title || '';
  const rangeToTitle = db.mindMap.find(ch => ch.id === rangeToId)?.title || '';
  const scopeHint = isRange
    ? `当前范围：<b>${esc(rangeFromTitle)}</b> 至 <b>${esc(rangeToTitle)}</b>，共 ${visibleMindMap.length} 章 · ${rangeSecCount} 小节 · ${rangePointCount} 个知识点；起止顺序可自动校正。`
    : '点击章节展开小节，点击小节展开知识点；再次点击即可收起。';

  return `
  <div class="sc-scopebar mm-scopebar">
    <label class="sc-scope-label" for="mindmap-scope">导图范围</label>
    <select id="mindmap-scope" class="sc-scope-select mm-scope-mode">
      <option value="all" ${scope === 'all' ? 'selected' : ''}>整本书（全部章节）</option>
      <option value="range" ${isRange ? 'selected' : ''}>章节范围（自选起止章）</option>
      ${scopeOptions}
    </select>
    ${isRange ? `<div class="mm-range-row">
      <select id="mindmap-range-from" class="sc-scope-select" data-side="from" aria-label="起始章">
        ${chapterRangeOptions(rangeFromId)}
      </select>
      <span class="mm-range-sep">至</span>
      <select id="mindmap-range-to" class="sc-scope-select" data-side="to" aria-label="结束章">
        ${chapterRangeOptions(rangeToId)}
      </select>
    </div>` : ''}
    <div class="sc-scope-hint">${scopeHint}</div>
  </div>
  <div class="mindmap-toolbar">
    <span class="badge brand">章节</span>
    <span class="badge">小节</span>
    <span class="badge ai">知识点</span>
    <span class="mm-hint">点击章节或小节可折叠，点击知识点查看公式与课件页码 · Ctrl + 滚轮或右侧按钮可缩放</span>
    <div class="mm-zoom">
      <button type="button" class="mm-zoom-btn" data-act="mm-zoom" data-dir="out" title="缩小">－</button>
      <span class="mm-zoom-label">${Math.round(scale * 100)}%</span>
      <button type="button" class="mm-zoom-btn" data-act="mm-zoom" data-dir="in" title="放大">＋</button>
      <button type="button" class="mm-zoom-btn" data-act="mm-zoom" data-dir="reset" title="重置为 100%">⟲</button>
    </div>
    ${db.session.role === 'teacher' ? `<button class="btn btn-sm ${ui.mmEdit ? 'btn-primary' : ''}" data-act="toggle-mm-edit">${ui.mmEdit ? '完成编辑' : '✏️ 编辑导图'}</button>` : ''}
  </div>
  <div class="mindmap-scroll">
    <div class="mm-stage" style="width:${Math.ceil(width * scale)}px;height:${Math.ceil(height * scale)}px">
      <div class="mindmap-canvas" style="width:${width}px;height:${height}px;transform:scale(${scale});transform-origin:0 0">
        <svg class="mm-lines" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${paths}</svg>
        ${nodeHtml}
      </div>
    </div>
  </div>
  ${db.session.role === 'teacher' && ui.mmEdit ? mindmapEditor() : ''}`;
}

function mindmapEditor() {
  return `
  <div class="mm-editor">
    <div class="mm-editor-head">
      <div>
        <b>导图结构订正</b>
        <span>点击知识点直接修改 · ✎ 重命名 · ＋ 新增，保存后学生端立即同步</span>
      </div>
      <span class="badge outline">${db.mindMap.length} 章节 · ${db.points.length} 知识点</span>
    </div>
    <div class="mm-edit-list">
      ${db.mindMap.map(chapter => `
      <div class="mm-edit-chapter">
        <div class="mm-edit-row is-chapter">
          <span class="mm-edit-name">${esc(chapter.title)}</span>
          <span class="mm-edit-count">${chapter.sections.length} 小节</span>
          <span class="mm-edit-tools">
            <button class="icon-btn" title="重命名章节" data-act="edit-mm-node" data-type="chapter" data-id="${chapter.id}">✎</button>
            <button class="icon-btn add" title="新增小节" data-act="add-mm-node" data-type="section" data-parent="${chapter.id}">＋</button>
          </span>
        </div>
        ${chapter.sections.map(section => `
        <div class="mm-edit-section">
          <div class="mm-edit-row is-section">
            <span class="mm-edit-name">${esc(section.title)}</span>
            <span class="mm-edit-count">${section.points.length} 个知识点</span>
            <span class="mm-edit-tools">
              <button class="icon-btn" title="重命名小节" data-act="edit-mm-node" data-type="section" data-id="${section.id}">✎</button>
              <button class="icon-btn add" title="新增知识点" data-act="add-mm-node" data-type="point" data-parent="${section.id}">＋</button>
            </span>
          </div>
          <div class="mm-edit-points">
            ${section.points.map(pid => {
              const point = P(pid);
              if (!point) return '';
              return `<button class="mm-edit-point" data-act="edit-mm-node" data-type="point" data-id="${point.id}">
                <span class="mm-dot"></span>
                <span class="mm-edit-name">${esc(point.title)}</span>
                <span class="mm-edit-page">第 ${point.page} 页</span>
                <span class="mm-edit-pencil">✎</span>
              </button>`;
            }).join('') || '<div class="mm-edit-empty">还没有知识点，点右上角 ＋ 添加</div>'}
          </div>
        </div>`).join('')}
      </div>`).join('')}
    </div>
  </div>`;
}

function mindmapModal() {
  const node = ui.editingNode;
  if (!node) return '';

  const point = node.type === 'point' && node.id ? P(node.id) : null;
  const section = node.type === 'section' ? (node.id ? sectionOf(node.id) : sectionOf(node.parentId)) : null;
  const chapter = node.type === 'chapter' ? chapterOf(node.id) : null;

  const titles = {
    chapter: node.id ? '重命名章节' : '新增章节',
    section: node.id ? '重命名小节' : '新增小节',
    point: node.id ? '订正知识点' : '新增知识点'
  };

  let fields = `
    <div class="field">
      <label>标题</label>
      <input class="input" name="title" value="${esc(point?.title || section?.title || chapter?.title || '')}" placeholder="填写名称">
    </div>`;

  if (node.type === 'point') {
    fields += `
      <div class="field">
        <label>核心公式（每行一条）</label>
        <textarea class="textarea" name="formulas" style="min-height:72px">${esc((point?.formulas || []).join('\n'))}</textarea>
      </div>
      <div class="field">
        <label>教材页码</label>
        <input class="input" type="number" name="page" min="1" value="${point?.page || 1}" style="max-width:140px">
      </div>
      <div class="field">
        <label>讲解摘要</label>
        <textarea class="textarea" name="summary" style="min-height:70px">${esc(point?.summary || '')}</textarea>
      </div>
      <div class="field">
        <label>教材原文</label>
        <textarea class="textarea" name="excerpt" style="min-height:70px">${esc(point?.excerpt || '')}</textarea>
      </div>`;
  }

  return `
  <div class="backdrop" data-act="close-mm-modal"></div>
  <div class="modal">
    <div class="drawer-head">
      <div>
        <h3>${titles[node.type]}</h3>
        <div class="sub">${node.type === 'point' ? `所属小节「${esc(section?.title || '')}」` : node.type === 'section' ? `所属章节「${esc(chapter?.title || '')}」` : '调整章节名称'}</div>
      </div>
      <button class="close-btn" data-act="close-mm-modal">×</button>
    </div>
    <form class="modal-body" id="mm-form">
      ${fields}
      <div class="form-hint">保存后学生端知识导图同步更新。</div>
    </form>
    <div class="modal-foot">
      <button class="btn" data-act="close-mm-modal">取消</button>
      <button class="btn btn-primary" data-act="save-mm-node">保存</button>
    </div>
  </div>`;
}

/* ---------------- 大学物理 · 定一动三公式可视化 ---------------- */

function physicsVizModel(id) {
  return (db.visualizations || []).find(v => v.id === id) || null;
}

function physicsVizDefaults(model) {
  const values = {};
  (model?.variables || []).forEach(v => { values[v.key] = v.value; });
  return values;
}

function physicsVizState(model) {
  if (!ui.vizValues) ui.vizValues = {};
  if (!ui.vizFixed) ui.vizFixed = {};
  if (!ui.vizValues[model.id]) ui.vizValues[model.id] = physicsVizDefaults(model);
  const values = { ...physicsVizDefaults(model), ...ui.vizValues[model.id] };
  ui.vizValues[model.id] = values;
  const validFixed = model.variables.some(v => v.key === ui.vizFixed[model.id]);
  if (!validFixed) ui.vizFixed[model.id] = model.variables[model.variables.length - 1].key;
  return { values, fixed: ui.vizFixed[model.id] };
}

function physicsVizCalculate(model, values) {
  const engine = window.PHYSICS_VIZ_ENGINE && window.PHYSICS_VIZ_ENGINE[model.kind];
  if (!engine) return { value: NaN, substitution: '暂无可用的计算模型', aux: [] };
  return engine({ ...physicsVizDefaults(model), ...values });
}

function physicsVizSceneSvg(model, values, result) {
  const blue = '#315efb', red = '#e34d59', green = '#12977b', gray = '#64748b', orange = '#e58a23';
  const escText = value => esc(value);
  const charge = (x, y, r, label, name, value) => {
    const color = value > 0 ? red : (value < 0 ? blue : gray);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity=".14" stroke="${color}" stroke-width="2"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" class="pv-svg-charge" fill="${color}">${escText(label)}</text>
      <text x="${x}" y="${y + r + 18}" text-anchor="middle" class="pv-svg-label">${escText(name || '')}</text>`;
  };
  const arrow = (x1, y1, x2, y2, color = blue, width = 2.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" marker-end="url(#pv-arrow-${color === red ? 'red' : color === green ? 'green' : color === orange ? 'orange' : color === gray ? 'gray' : 'blue'})"/>`;
  const text = (x, y, value, cls = '') => `<text x="${x}" y="${y}" class="pv-svg-label ${cls}" text-anchor="middle">${escText(value)}</text>`;
  const defaults = physicsVizDefaults(model);
  const base = physicsVizCalculate(model, defaults).value;
  const ratio = base ? Math.abs(result.value / base) : (result.value ? 1 : 0);
  const level = result.value === 0 ? 0 : Math.max(.22, Math.min(1, Math.sqrt(ratio)));
  const len = 30 + 70 * level;
  let body = '';

  if (model.kind === 'charge') {
    body = [v => v.n1, v => v.n2, v => v.n3, v => v.n4].map((get, i) => {
      const n = get(values);
      return charge(90 + i * 125, 115, 25 + Math.min(14, Math.abs(n) * .7), n > 0 ? '+' : (n < 0 ? '−' : '0'), `n${i + 1}=${n}`, n);
    }).join('') + text(280, 220, `孤立系统总电荷 Σq = ${physicsVizFmt(result.value)} C`, 'pv-svg-emphasis');
  } else if (model.kind === 'coulomb') {
    const half = 65 + (values.r - .05) / .45 * 105;
    const x1 = 280 - half, x2 = 280 + half;
    const repel = values.q1 * values.q2 > 0;
    body = arrow(x1 + 25, 125, x2 - 25, 125, gray, 1.5)
      + charge(x1, 125, 30, values.q1 > 0 ? '+' : '−', `q₁=${values.q1} μC`, values.q1)
      + charge(x2, 125, 30, values.q2 > 0 ? '+' : '−', `q₂=${values.q2} μC`, values.q2)
      + (level ? arrow(x1, 78, x1 + (repel ? -len : len), 78, red) + arrow(x2, 78, x2 + (repel ? len : -len), 78, red) : '')
      + text(280, 220, `r=${values.r} m · ${repel ? '相互排斥' : (values.q1 * values.q2 < 0 ? '相互吸引' : '作用力为零')}`, 'pv-svg-emphasis');
  } else if (model.kind === 'netForce') {
    const dir = values.E >= 0 ? 1 : -1;
    body = [65, 115, 165, 215].map(y => arrow(dir > 0 ? 35 : 525, y, dir > 0 ? 525 : 35, y, green, 1.3)).join('')
      + [values.q1, values.q2, values.q3].map((q, i) => charge(180 + i * 100, 130, 25, q > 0 ? '+' : (q < 0 ? '−' : '0'), `q${i + 1}=${q} nC`, q)).join('')
      + (level ? arrow(280, 225, 280 + Math.sign(result.value) * len, 225, red, 3) : '')
      + text(280, 35, `匀强电场 E=${values.E} N/C`, 'pv-svg-emphasis');
  } else if (model.kind === 'fieldSuperposition') {
    const rad = values.theta * Math.PI / 180;
    const e1 = Math.abs(values.q1) / (values.r * values.r), e2 = Math.abs(values.q2) / (values.r * values.r);
    const a1 = -rad / 2, a2 = rad / 2;
    body = charge(95, 65, 28, values.q1 > 0 ? '+' : '−', 'Q₁', values.q1)
      + charge(95, 195, 28, values.q2 > 0 ? '+' : '−', 'Q₂', values.q2)
      + `<circle cx="410" cy="130" r="7" fill="#172033"/>` + text(410, 155, '场点 P')
      + arrow(410, 130, 410 + Math.cos(a1) * len, 130 + Math.sin(a1) * len, red)
      + arrow(410, 130, 410 + Math.cos(a2) * len, 130 + Math.sin(a2) * len, blue)
      + text(280, 235, `E₁ 与 E₂ 夹角 θ=${values.theta}° · 矢量合成`, 'pv-svg-emphasis');
  } else if (model.kind === 'lineField') {
    const half = 55 + values.L / 4 * 120;
    const py = 65 + (values.a - .1) / 1.9 * 120;
    body = `<line x1="${280 - half}" y1="205" x2="${280 + half}" y2="205" stroke="${orange}" stroke-width="10" stroke-linecap="round"/>`
      + text(280, 232, `均匀带电细棒 L=${values.L} m，λ=${values.lambda} μC/m`)
      + `<circle cx="280" cy="${py}" r="7" fill="#172033"/>` + text(330, py + 5, `P，a=${values.a} m`)
      + arrow(280, py, 280, py + (values.lambda >= 0 ? (py < 205 ? -len : len) : (py < 205 ? len : -len)), values.lambda >= 0 ? red : blue)
      + arrow(280, 195, 280, py + 8, gray, 1.3) + text(280, 35, '各电荷元在中垂线上的场强矢量积分', 'pv-svg-emphasis');
  } else if (model.kind === 'flux') {
    const c = Math.cos(values.theta * Math.PI / 180), s = Math.sin(values.theta * Math.PI / 180);
    body = [130, 230, 330, 430].map(x => arrow(x, 30, x, 220, green, 1.5)).join('')
      + `<polygon points="190,180 370,${180 - 65 * c} 400,${115 - 65 * c} 220,115" fill="#315efb" fill-opacity=".16" stroke="${blue}" stroke-width="3"/>`
      + arrow(290, 145, 290 + 80 * s, 145 - 80 * c, red) + text(390, 105, `法线 θ=${values.theta}°`)
      + text(280, 240, `矩形面积 ab=${physicsVizFmt(values.a * values.b)} m² · 有效投影决定通量`, 'pv-svg-emphasis');
  } else if (model.kind === 'gauss') {
    body = `<circle cx="280" cy="130" r="105" fill="#315efb" fill-opacity=".05" stroke="${blue}" stroke-width="3" stroke-dasharray="8 6"/>`
      + charge(225, 105, 25, values.q1 > 0 ? '+' : '−', `q₁=${values.q1} nC`, values.q1)
      + charge(330, 90, 25, values.q2 > 0 ? '+' : '−', `q₂=${values.q2} nC`, values.q2)
      + charge(290, 175, 25, values.q3 > 0 ? '+' : '−', `q₃=${values.q3} nC`, values.q3)
      + text(445, 70, '闭合高斯面') + text(280, 255, '总通量只取决于面内电荷代数和', 'pv-svg-emphasis');
  } else if (model.kind === 'shell') {
    const maxR = Math.max(values.R, values.r), rr = 105 * values.R / maxR, gr = 105 * values.r / maxR;
    body = `<circle cx="270" cy="130" r="${rr}" fill="#e58a23" fill-opacity=".12" stroke="${orange}" stroke-width="8"/>`
      + `<circle cx="270" cy="130" r="${gr}" fill="none" stroke="${blue}" stroke-width="2.5" stroke-dasharray="7 5"/>`
      + text(270, 135, `q=${values.q} μC`) + text(435, 75, `R=${values.R} m`) + text(435, 100, `r=${values.r} m`)
      + text(280, 255, values.r < values.R ? '高斯面在球壳内：E = 0' : '高斯面在球壳外：等效为球心点电荷', 'pv-svg-emphasis');
  } else if (model.kind === 'work' || model.kind === 'potentialDifference') {
    const rad = values.theta * Math.PI / 180, dlen = 80 + values.d / 2 * 180;
    const bx = 125 + Math.cos(rad) * dlen, by = 185 - Math.sin(rad) * dlen;
    body = [65, 115, 165, 215].map(y => arrow(35, y, 525, y, green, 1.2)).join('')
      + arrow(125, 185, bx, by, orange, 3) + charge(125, 185, 22, model.kind === 'work' ? (values.q >= 0 ? '+' : '−') : 'a', '起点 a', model.kind === 'work' ? values.q : 1)
      + `<circle cx="${bx}" cy="${by}" r="10" fill="${blue}"/>` + text(bx, by - 18, model.kind === 'work' ? '终点 b' : `b：Vᵦ=${values.Vb} V`)
      + text(280, 245, model.kind === 'work' ? `位移 d=${values.d} m · 电场力做功与路径无关` : `Vₐ=${physicsVizFmt(result.value)} V · 沿电场方向电势降低`, 'pv-svg-emphasis');
  } else if (model.kind === 'potentialSum') {
    body = charge(125, 195, 30, values.q1 > 0 ? '+' : '−', `q₁=${values.q1} nC`, values.q1)
      + charge(435, 195, 30, values.q2 > 0 ? '+' : '−', `q₂=${values.q2} nC`, values.q2)
      + `<circle cx="280" cy="55" r="9" fill="${blue}"/>` + text(280, 32, '场点 P')
      + `<line x1="145" y1="175" x2="273" y2="65" stroke="${gray}" stroke-dasharray="5 4"/><line x1="415" y1="175" x2="287" y2="65" stroke="${gray}" stroke-dasharray="5 4"/>`
      + text(280, 245, `r₁=r₂=${values.r} m · V=V₁+V₂（标量相加）`, 'pv-svg-emphasis');
  } else if (model.kind === 'gradient') {
    const dotX = 90 + (values.x + 2) / 4 * 380;
    const y1 = values.k >= 0 ? 195 : 55, y2 = values.k >= 0 ? 55 : 195;
    const dotY = y1 + (dotX - 90) / 380 * (y2 - y1);
    body = `<line x1="70" y1="210" x2="500" y2="210" stroke="${gray}"/><line x1="90" y1="230" x2="90" y2="35" stroke="${gray}"/>`
      + `<line x1="90" y1="${y1}" x2="470" y2="${y2}" stroke="${blue}" stroke-width="4"/>`
      + `<circle cx="${dotX}" cy="${dotY}" r="8" fill="${red}"/>` + text(dotX, 232, `x=${values.x} m`)
      + arrow(280, 125, 280 + (values.k > 0 ? -len : len), 125, green)
      + text(280, 30, `V(x)=${values.V0}${values.k >= 0 ? '+' : ''}${values.k}x · Eₓ=${physicsVizFmt(-values.k)} V/m`, 'pv-svg-emphasis');
  } else if (model.kind === 'conductor') {
    const sign = values.Q >= 0 ? '+' : '−';
    body = `<rect x="65" y="45" width="245" height="170" rx="20" fill="#94a3b8" fill-opacity=".3" stroke="${gray}" stroke-width="3"/>`
      + text(175, 135, '导体内部 E = 0', 'pv-svg-emphasis')
      + [65, 100, 135, 170, 205].map(y => text(300, y, sign, 'pv-svg-charge')).join('')
      + charge(445, 130, 26, values.q >= 0 ? '+' : '−', `q=${values.q} nC`, values.q)
      + (level ? arrow(445, 85, 445 + Math.sign(values.q * values.Q) * len, 85, red) : '')
      + text(280, 250, `σ=Q/A=${physicsVizFmt(values.Q * 1e-6 / values.A)} C/m² · 表面场强垂直表面`, 'pv-svg-emphasis');
  } else if (model.kind === 'dielectric') {
    body = `<rect x="105" y="45" width="350" height="170" fill="#8b5cf6" fill-opacity=".08" stroke="#8b5cf6" stroke-width="2"/>`
      + `<line x1="80" y1="30" x2="80" y2="230" stroke="${red}" stroke-width="8"/><line x1="480" y1="30" x2="480" y2="230" stroke="${blue}" stroke-width="8"/>`
      + [75, 115, 155, 195].map(y => [155, 255, 355].map(x => arrow(x - 20 - 12 * level, y, x + 20 + 12 * level, y, orange, 2)).join('')).join('')
      + text(280, 250, `介质内 E=E₀/εᵣ=${physicsVizFmt(values.E0 / values.er)} V/m · 电偶极矩沿场方向排列`, 'pv-svg-emphasis');
  } else if (model.kind === 'capacitance' || model.kind === 'energy') {
    const gap = 55 + (values.d - .001) / .019 * 150, x1 = 280 - gap / 2, x2 = 280 + gap / 2;
    const h = 90 + values.S / .1 * 100;
    const glow = model.kind === 'energy' ? Math.min(.35, .05 + level * .25) : .08;
    body = `<rect x="${x1}" y="${130 - h / 2}" width="${gap}" height="${h}" fill="#f4b942" fill-opacity="${glow}"/>`
      + `<line x1="${x1}" y1="${130 - h / 2}" x2="${x1}" y2="${130 + h / 2}" stroke="${red}" stroke-width="9"/><line x1="${x2}" y1="${130 - h / 2}" x2="${x2}" y2="${130 + h / 2}" stroke="${blue}" stroke-width="9"/>`
      + [80, 130, 180].filter(y => y > 130 - h / 2 && y < 130 + h / 2).map(y => arrow(x1 + 12, y, x2 - 12, y, green, 1.8)).join('')
      + text(x1 - 35, 135, '+Q', 'pv-svg-charge') + text(x2 + 35, 135, '−Q', 'pv-svg-charge')
      + text(280, 245, `d=${values.d} m · U=${values.U} V · ${model.kind === 'energy' ? '电场中储存能量' : '极板储存等量异号电荷'}`, 'pv-svg-emphasis');
  }

  return `<svg viewBox="0 0 560 270" role="img" aria-label="${esc(model.title)}动态物理场景">
    <defs>
      <marker id="pv-arrow-blue" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${blue}"/></marker>
      <marker id="pv-arrow-red" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${red}"/></marker>
      <marker id="pv-arrow-green" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${green}"/></marker>
      <marker id="pv-arrow-orange" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${orange}"/></marker>
      <marker id="pv-arrow-gray" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${gray}"/></marker>
    </defs>${body}</svg>`;
}

function physicsVizChartSvg(model, values, fixed) {
  const candidates = model.variables.filter(v => v.key !== fixed);
  const xVar = candidates.find(v => v.key === model.chartKey) || candidates[0];
  const samples = [];
  for (let i = 0; i <= 48; i++) {
    const x = xVar.min + (xVar.max - xVar.min) * i / 48;
    const y = physicsVizCalculate(model, { ...values, [xVar.key]: x }).value;
    samples.push({ x, y: Number.isFinite(y) ? y : 0 });
  }
  let minY = Math.min(...samples.map(p => p.y)), maxY = Math.max(...samples.map(p => p.y));
  if (minY === maxY) { minY -= Math.abs(minY || 1) * .1; maxY += Math.abs(maxY || 1) * .1; }
  const pad = (maxY - minY) * .08;
  minY -= pad; maxY += pad;
  const left = 62, right = 535, top = 18, bottom = 205;
  const sx = x => left + (x - xVar.min) / (xVar.max - xVar.min) * (right - left);
  const sy = y => bottom - (y - minY) / (maxY - minY) * (bottom - top);
  const path = samples.map((p, i) => `${i ? 'L' : 'M'}${sx(p.x).toFixed(2)},${sy(p.y).toFixed(2)}`).join(' ');
  const grid = [0, .5, 1].map(t => {
    const y = top + (bottom - top) * t, value = maxY - (maxY - minY) * t;
    return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" class="pv-chart-grid"/><text x="${left - 8}" y="${y + 4}" text-anchor="end" class="pv-chart-label">${physicsVizFmt(value)}</text>`;
  }).join('');
  const zero = minY < 0 && maxY > 0 ? `<line x1="${left}" y1="${sy(0)}" x2="${right}" y2="${sy(0)}" stroke="#94a3b8" stroke-width="1.2"/>` : '';
  const currentY = physicsVizCalculate(model, values).value;
  return `<svg viewBox="0 0 560 240" role="img" aria-label="${esc(model.output.symbol)}随${esc(xVar.symbol)}变化曲线">
    ${grid}${zero}<path d="${path}" fill="none" stroke="#315efb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${sx(values[xVar.key])}" cy="${sy(currentY)}" r="6" fill="#fff" stroke="#e34d59" stroke-width="3"/>
    <text x="${left}" y="228" class="pv-chart-label">${physicsVizInputFmt(xVar.min)}</text><text x="${right}" y="228" text-anchor="end" class="pv-chart-label">${physicsVizInputFmt(xVar.max)} ${esc(xVar.unit)}</text>
    <text x="${(left + right) / 2}" y="228" text-anchor="middle" class="pv-chart-axis">横轴 ${esc(xVar.symbol)} · 纵轴 ${esc(model.output.symbol)}${model.output.unit ? ` (${esc(model.output.unit)})` : ''}</text>
  </svg>`;
}

function physicsVizWorkspace(model) {
  const point = P(model.pointId);
  const state = physicsVizState(model);
  const result = physicsVizCalculate(model, state.values);
  const fixedVar = model.variables.find(v => v.key === state.fixed);
  const sliders = model.variables.filter(v => v.key !== state.fixed).map(v => `
    <div class="pv-slider-row">
      <div class="pv-slider-head"><label for="pv-${model.id}-${v.key}"><code>${esc(v.symbol)}</code> ${esc(v.name)}</label><output data-viz-value="${v.key}">${physicsVizInputFmt(state.values[v.key])}${v.unit ? ` ${esc(v.unit)}` : ''}</output></div>
      <input id="pv-${model.id}-${v.key}" type="range" min="${v.min}" max="${v.max}" step="${v.step}" value="${state.values[v.key]}" data-viz-id="${model.id}" data-viz-param="${v.key}">
      <div class="pv-slider-range"><span>${physicsVizInputFmt(v.min)}</span><span>${physicsVizInputFmt(v.max)}${v.unit ? ` ${esc(v.unit)}` : ''}</span></div>
    </div>`).join('');
  return `<div class="pv-workspace" data-viz-workspace="${model.id}">
    <div class="pv-formula-main"><span>课本模型</span><b>${esc(model.formula)}</b></div>
    <div class="pv-layout">
      <aside class="pv-controls">
        <div class="pv-fixed-select"><label for="pv-fixed-${model.id}">固定 1 个物理量</label><select class="input" id="pv-fixed-${model.id}" data-viz-fixed="${model.id}">${model.variables.map(v => `<option value="${v.key}" ${v.key === state.fixed ? 'selected' : ''}>${esc(v.symbol)} · ${esc(v.name)}</option>`).join('')}</select></div>
        <div class="pv-fixed-card"><span>已锁定</span><b>${esc(fixedVar.symbol)} = ${physicsVizInputFmt(state.values[fixedVar.key])}${fixedVar.unit ? ` ${esc(fixedVar.unit)}` : ''}</b><small>改变其余三个量时，此值保持不变</small></div>
        <div class="pv-control-title"><b>调节另外 3 个量</b><span>拖动滑块</span></div>
        ${sliders}
        <button class="btn btn-sm btn-block" data-act="viz-reset" data-id="${model.id}">恢复课本示例初值</button>
      </aside>
      <div class="pv-stage">
        <section class="pv-panel"><div class="pv-panel-title"><b>物理场景</b><span>随参数同步变化</span></div><div class="pv-scene" data-viz-scene>${physicsVizSceneSvg(model, state.values, result)}</div></section>
        <section class="pv-panel pv-readout"><div class="pv-panel-title"><b>实时公式代入</b><span>统一使用 SI 计算</span></div>
          <div class="pv-result" data-viz-result aria-live="polite"><span>${esc(model.output.symbol)} · ${esc(model.output.name)}</span><b>${physicsVizFmt(result.value)} <small>${esc(model.output.unit)}</small></b></div>
          <div class="pv-substitution" data-viz-substitution>${esc(result.substitution)}</div>
          <div class="pv-aux" data-viz-aux>${(result.aux || []).map(x => `<span>${esc(x)}</span>`).join('')}</div>
        </section>
        <section class="pv-panel"><div class="pv-panel-title"><b>关系曲线</b><span>红点为当前状态</span></div><div class="pv-chart" data-viz-chart>${physicsVizChartSvg(model, state.values, state.fixed)}</div></section>
      </div>
    </div>
    <div class="pv-explanation"><b>观察要点</b><p>${esc(model.insight)}</p><span>教材第 ${point?.page || '—'} 页 · ${esc(point?.title || '')} · 定一动三交互模型</span></div>
  </div>`;
}

function paintPhysicsVisualization(id) {
  const model = physicsVizModel(id);
  const host = document.querySelector(`[data-viz-workspace="${id}"]`);
  if (!model || !host) return;
  const state = physicsVizState(model);
  host.querySelectorAll('input[data-viz-param]').forEach(input => {
    const key = input.dataset.vizParam;
    state.values[key] = Number(input.value);
    const out = host.querySelector(`[data-viz-value="${key}"]`);
    const variable = model.variables.find(v => v.key === key);
    if (out) out.textContent = `${physicsVizInputFmt(state.values[key])}${variable?.unit ? ` ${variable.unit}` : ''}`;
  });
  const result = physicsVizCalculate(model, state.values);
  const scene = host.querySelector('[data-viz-scene]');
  const chart = host.querySelector('[data-viz-chart]');
  const substitution = host.querySelector('[data-viz-substitution]');
  const aux = host.querySelector('[data-viz-aux]');
  const output = host.querySelector('[data-viz-result] b');
  if (scene) scene.innerHTML = physicsVizSceneSvg(model, state.values, result);
  if (chart) chart.innerHTML = physicsVizChartSvg(model, state.values, state.fixed);
  if (substitution) substitution.textContent = result.substitution;
  if (aux) aux.innerHTML = (result.aux || []).map(x => `<span>${esc(x)}</span>`).join('');
  if (output) output.innerHTML = `${physicsVizFmt(result.value)} <small>${esc(model.output.unit)}</small>`;
}

function physicsVisualizationModal() {
  if (!ui.vizActiveId || db.courseId !== 'physics') return '';
  const model = physicsVizModel(ui.vizActiveId);
  if (!model) return '';
  const release = currentVisualizationReleases().find(r => r.modelId === model.id);
  if (db.session.role === 'student' && !release) return '';
  const point = P(model.pointId);
  const where = sectionTitleOfPoint(point);
  return `<div class="modal-mask pv-mask" data-act="viz-close"></div>
  <div class="modal pv-modal" role="dialog" aria-modal="true" aria-label="${esc(model.title)}">
    <div class="drawer-head"><div><h3>${esc(model.title)}</h3><div class="sub">${esc(where.chapter)} / ${esc(where.section)} · 教材第 ${point?.page || '—'} 页</div></div><button class="close-btn" data-act="viz-close" aria-label="关闭">×</button></div>
    <div class="modal-body">${physicsVizWorkspace(model)}</div>
    <div class="modal-foot"><span class="pv-foot-note">${db.session.role === 'teacher' ? '教师预览 · 学生端是否可见由发放状态决定' : `老师已于 ${formatDue(release.releasedAt)} 发放`}</span><button class="btn" data-act="viz-close">关闭</button></div>
  </div>`;
}

/* ---------------- 知识点抽屉 ---------------- */

function drawerPoint() {
  if (!ui.drawerPointId) return '';
  const p = P(ui.drawerPointId);
  if (!p) return '';
  const sectionName = (() => {
    for (const c of db.mindMap) {
      const s = c.sections.find(x => x.id === p.sectionId);
      if (s) return `${c.title} / ${s.title}`;
    }
    return '';
  })();

  const hasFormulas = !!(p.formulas && p.formulas.length);
  const hasParams = !!(p.params && p.params.length);
  const hasExample = !!p.example;
  const hasExcerpt = !!p.excerpt;
  const visual = db.courseId === 'physics' ? (db.visualizations || []).find(v => v.pointId === p.id) : null;
  const visualReleased = visual && currentVisualizationReleases().some(r => r.modelId === visual.id);
  const block = (dot, title, content) => `
    <div class="kp-block">
      <div class="kp-block-title"><span class="kp-dot kp-dot-${dot}"></span>${title}</div>
      ${content}
    </div>`;
  const blocks = [
    hasFormulas ? block('formula', '核心公式',
      `<div class="formula">${p.formulas.map(f => `<div>${esc(f)}</div>`).join('')}</div>`) : '',
    hasParams ? block('param', '公式参数',
      `<table class="kv"><tbody>${p.params.map(x => `<tr><th><code>${esc(x.sym)}</code> ${esc(x.name)}</th><td>${esc(x.desc)}</td></tr>`).join('')}</tbody></table>`) : '',
    hasExample ? block('example', '生活化示例',
      `<div class="kp-example">${esc(p.example)}</div>`) : '',
    hasExcerpt ? block('source', '课件溯源',
      `<div class="source-box"><b>${esc(db.courseware.fileName)} · 第 ${p.page} 页</b>${esc(p.excerpt)}</div>`) : ''
  ].join('');

  return `
  <div class="backdrop" data-act="close-drawer"></div>
  <div class="modal point-modal">
    <div class="drawer-head">
      <div>
        <h3>${esc(p.title)}</h3>
        <div class="sub">
          ${sectionName ? `<span class="crumb-pill">${esc(sectionName)}</span>` : ''}
          <span class="page-pill">📖 第 ${p.page} 页</span>
        </div>
      </div>
      <button class="close-btn" data-act="close-drawer">×</button>
    </div>
    <div class="drawer-body point-detail">
      ${p.summary ? `<div class="kp-lead">${esc(p.summary)}</div>` : ''}
      ${blocks}
    </div>
    <div class="drawer-foot">
      ${db.session.role === 'student'
        ? `<div style="display:flex;flex-direction:column;gap:8px;width:100%">
             ${visualReleased ? `<button class="btn btn-primary btn-block" data-act="viz-open" data-id="${visual.id}">打开老师已发放的公式可视化</button>` : ''}
             <button class="btn btn-block" data-act="open-courseware" data-page="${p.page}">查看课件第 ${p.page} 页</button>
             <button class="btn btn-primary btn-block" data-act="ask-from-point" data-id="${p.id}">就这个知识点向老师提问</button>
           </div>`
        : `<button class="btn btn-block" data-act="close-drawer">关闭</button>`}
    </div>
  </div>`;
}

/* ---------------- 题目编辑弹窗 ---------------- */

function questionModal() {
  if (!ui.editQuestionId) return '';
  const q = Q(ui.editQuestionId);
  if (!q) return '';

  const optionsHtml = q.type === 'single' ? `
    <div class="field">
      <label>选项（选择正确答案）</label>
      ${q.options.map((opt, i) => `
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">
          <input type="radio" name="answer" value="${i}" ${q.answer === i ? 'checked' : ''} style="accent-color:#315EFB">
          <input class="input" name="option-${i}" value="${esc(opt)}" placeholder="选项 ${String.fromCharCode(65 + i)}">
        </div>`).join('')}
    </div>` : `<div class="form-hint">主观题由 AI 按评分要点给出建议分数，教师可复核调整。</div>`;

  return `
  <div class="backdrop" data-act="close-modal"></div>
  <div class="modal">
    <div class="drawer-head">
      <div>
        <h3>编辑题目</h3>
        <div class="sub">${questionTypeLabel(q)} · 关联知识点「${esc(P(q.knowledgeId)?.title || '')}」</div>
      </div>
      <button class="close-btn" data-act="close-modal">×</button>
    </div>
    <form class="modal-body" id="question-form" data-qid="${q.id}">
      <div class="field">
        <label>题干</label>
        <textarea class="textarea" name="stem" style="min-height:70px">${esc(q.stem)}</textarea>
      </div>
      ${optionsHtml}
      <div class="field">
        <label>分值</label>
        <input class="input" type="number" name="score" min="1" max="50" value="${q.score}" style="max-width:140px">
      </div>
    </form>
    <div class="modal-foot">
      <button class="btn" data-act="close-modal">取消</button>
      <button class="btn btn-primary" data-act="save-question">保存题目</button>
    </div>
  </div>`;
}

/* ---------------- 发布任务 / 修改时间弹窗 ---------------- */

const DURATION_PRESETS = [5, 10, 15, 20, 30, 45, 60];
const QDURATION_PRESETS = [30, 60, 90, 120, 180, 300];

function publishModal() {
  if (!ui.publishDraft) return '';
  const draft = ui.publishDraft;
  const isEdit = !!draft.assignmentId;
  const assignment = isEdit ? A(draft.assignmentId) : null;
  const mode = isEdit ? (assignment && assignment.mode) : draft.mode;
  const q = !isEdit ? Q(draft.qid) : null;

  if (isEdit && !assignment) return '';

  const title = isEdit
    ? `修改任务时间 · ${esc(assignment.title)}`
    : `发布为${mode === 'quiz' ? '课堂问答' : '课后作业'}`;
  const sub = isEdit
    ? (mode === 'quiz' ? '调整本次课堂问答的做题时长，学生端倒计时同步更新' : '调整本次作业的截止时间，到期后学生无法再提交')
    : (mode === 'quiz'
      ? '可发布已有题目，也可现场新建选择题 / 判断题 / 填空题 / 大题；限时方式自由组合'
      : '可发布已有题目，也可现场新建题目；设置截止时间后到期无法提交');

  /* 字段默认值（新发布时读草稿，避免新增题目/切换题型后重置限时设置） */
  const wholeOn = isEdit ? !!assignment.duration : draft.wholeOn !== false;
  const perOn = isEdit ? !!assignment.qDuration : !!draft.perOn;
  const durVal = isEdit ? (assignment.duration || 10) : (draft.duration != null ? draft.duration : 10);
  const qDurVal = isEdit ? (assignment.qDuration || 60) : (draft.qDuration != null ? draft.qDuration : 60);

  const defaultDue = Date.now() + 3 * 24 * 3600 * 1000;
  const dueVal = isEdit
    ? (assignment.dueAt ? toLocalInputValue(assignment.dueAt) : '')
    : toLocalInputValue(defaultDue);
  const noDueChecked = isEdit ? !assignment.dueAt : false;

  const body = mode === 'quiz'
    ? `
      <div class="field">
        <div class="llm-row">
          <span>整场限时</span>
          <label class="switch"><input type="checkbox" id="publish-whole-on" ${wholeOn ? 'checked' : ''}><span class="slider"></span></label>
        </div>
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
          <input class="input" type="number" id="publish-duration" min="1" max="240" value="${durVal}" style="max-width:140px">
          <span class="form-hint" style="margin:0">分钟（1-240），到点自动交卷</span>
        </div>
        <div class="chip-row" style="margin-top:8px">
          ${DURATION_PRESETS.map(m => `<button type="button" class="chip-btn" data-act="publish-set-duration" data-min="${m}">${m} 分钟</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <div class="llm-row">
          <span>每题限时</span>
          <label class="switch"><input type="checkbox" id="publish-per-on" ${perOn ? 'checked' : ''}><span class="slider"></span></label>
        </div>
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
          <input class="input" type="number" id="publish-qduration" min="5" max="600" value="${qDurVal}" style="max-width:140px">
          <span class="form-hint" style="margin:0">秒（5-600），超时自动锁定该题</span>
        </div>
        <div class="chip-row" style="margin-top:8px">
          ${QDURATION_PRESETS.map(s => `<button type="button" class="chip-btn" data-act="publish-set-qduration" data-sec="${s}">${s % 60 === 0 ? `${s / 60} 分钟` : `${s} 秒`}</button>`).join('')}
        </div>
      </div>`
    : `
      <div class="field">
        <div class="llm-row">
          <span>不设截止时间</span>
          <label class="switch"><input type="checkbox" id="publish-nodue" data-act="publish-toggle-nodue" ${noDueChecked ? 'checked' : ''}><span class="slider"></span></label>
        </div>
      </div>
      <div class="field" id="publish-due-field">
        <label>截止日期与时间</label>
        <input class="input" type="datetime-local" id="publish-due" value="${dueVal}" ${noDueChecked ? 'disabled' : ''}>
      </div>
      <div class="field">
        <label>快捷设置</label>
        <div class="chip-row">
          <button type="button" class="chip-btn" data-act="publish-due-shift" data-hours="12">+12 小时</button>
          <button type="button" class="chip-btn" data-act="publish-due-shift" data-hours="24">+1 天</button>
          <button type="button" class="chip-btn" data-act="publish-due-shift" data-hours="72">+3 天</button>
          <button type="button" class="chip-btn" data-act="publish-due-shift" data-hours="168">+7 天</button>
        </div>
      </div>`;

  const questionPreview = (q && !isEdit) ? `
    <div class="privacy-note" style="margin-bottom:12px">
      <span>📝</span>
      <div><b>${esc(q.stem)}</b><br><span class="muted">${questionTypeLabel(q)} · ${q.score} 分 · ${esc(P(q.knowledgeId)?.title || '')}</span></div>
    </div>` : '';

  return `
  <div class="backdrop" data-act="close-publish"></div>
  <div class="modal ${isEdit ? '' : 'publish-modal'}">
    <div class="drawer-head">
      <div>
        <h3>${title}</h3>
        <div class="sub">${sub}</div>
      </div>
      <button class="close-btn" data-act="close-publish">×</button>
    </div>
    <form class="modal-body ${isEdit ? '' : 'publish-body'}" id="publish-form">
      ${questionPreview}
      ${isEdit ? body : `
        <section class="publish-section publish-settings">
          <div class="publish-section-head">
            <span class="publish-step">1</span>
            <div><h4>发布设置</h4><p>设置学生作答时间与自动交卷规则</p></div>
          </div>
          ${body}
        </section>
        ${publishBuilderHtml(draft)}`}
    </form>
    <div class="modal-foot">
      <button class="btn" data-act="close-publish">取消</button>
      <button class="btn btn-primary" data-act="confirm-publish">${isEdit ? '保存修改' : '确认发布'}</button>
    </div>
  </div>`;
}

/* ---------------- 考试组卷弹窗 ---------------- */

function examBuilderModal() {
  const eb = ui.examBuilder;
  if (!eb) return '';
  const ids = eb.questionIds || [];
  const points = db.points || [];
  const bank = (db.questions || []).filter(q => !eb.pointFilter || q.knowledgeId === eb.pointFilter);
  const ocrPending = eb.pendingOcr || [];

  const pointOpts = [`<option value="">全部知识点</option>`]
    .concat(points.map(p => `<option value="${p.id}" ${p.id === eb.pointFilter ? 'selected' : ''}>${esc(p.title)}（第 ${p.page} 页）</option>`))
    .join('');

  const bankHtml = bank.length ? bank.map((q, i) => {
    const on = ids.includes(q.id);
    return `
    <label class="eb-qrow ${on ? 'on' : ''}" data-act="eb-toggle" data-id="${q.id}">
      <input type="checkbox" ${on ? 'checked' : ''} style="pointer-events:none">
      <div style="min-width:0">
        <div class="q-stem">${i + 1}. ${esc(q.stem)}</div>
        <div class="q-meta"><span>${questionTypeLabel(q)}</span><span>·</span><span>${q.score} 分</span><span>·</span><span>${esc(P(q.knowledgeId)?.title || '')}</span><span>·</span><span>${esc(q.source || '')}</span></div>
      </div>
    </label>`;
  }).join('') : '<div class="empty" style="padding:16px">该知识点下暂无题目</div>';

  const selectedHtml = ids.length ? ids.map((qid, idx) => {
    const q = Q(qid);
    return q ? `
    <div class="eb-qrow on" style="cursor:default">
      <div style="min-width:0">
        <div class="q-stem">${idx + 1}. ${esc(q.stem)}</div>
        <div class="q-meta"><span>${questionTypeLabel(q)}</span><span>·</span><span>${q.score} 分</span></div>
      </div>
      <button class="btn btn-sm btn-ghost" data-act="eb-remove" data-idx="${idx}">移除</button>
    </div>` : '';
  }).join('') : '<div class="empty" style="padding:16px">还没有选题，请从题库勾选，或审核 AI / 上传识别题目后加入</div>';

  const ocrHtml = ocrPending.length ? ocrPending.map((raw, idx) => `
    <div class="eb-qrow" style="cursor:default">
      <div style="min-width:0">
        <div class="q-stem">${idx + 1}. ${esc(String(raw.stem || '').slice(0, 80))}${String(raw.stem || '').length > 80 ? '…' : ''}</div>
        <div class="q-meta"><span>${questionTypeLabel(raw)}</span><span>·</span><span>${esc(raw.reviewSource || 'OCR识别')}</span><span>·</span><span>待教师确认</span></div>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0">
        <button class="btn btn-sm btn-primary" data-act="eb-ocr-confirm" data-idx="${idx}">加入试卷</button>
        <button class="btn btn-sm btn-ghost" data-act="eb-ocr-remove" data-idx="${idx}">删除</button>
      </div>
    </div>`).join('') : '<div class="empty" style="padding:12px">AI 出题或上传图片 / PDF 后，题目会进入这里；只有教师点击“加入试卷”后才会采用</div>';

  const total = totalScore(ids);

  return `
  <div class="backdrop" data-act="close-exam-builder"></div>
  <div class="modal exam-builder-modal">
    <div class="drawer-head">
      <div>
        <h3>📝 组建章节小测</h3>
        <div class="sub">选题 / AI 出题 / 上传识别均可，设置发放与收卷时间后发布给学生</div>
      </div>
      <button class="close-btn" data-act="close-exam-builder">×</button>
    </div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:14px">
      <div class="card" style="box-shadow:none;border:1px solid var(--border)">
        <div class="card-body" style="padding:12px">
          <div class="field"><label>试卷标题</label><input class="input" id="eb-title" data-eb-field="title" value="${esc(eb.title)}" placeholder="如：第一章 导数概念 小测"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px" class="eb-grid">
            <div class="field"><label>发放时间（留空=立即发放）</label><input class="input" type="datetime-local" id="eb-open" data-eb-field="ebOpen" value="${eb.ebOpen}"></div>
            <div class="field"><label>收卷时间（必填，到点自动收卷）</label><input class="input" type="datetime-local" id="eb-close" data-eb-field="ebClose" value="${eb.ebClose}"></div>
          </div>
          <div class="field"><label>做题时长（分钟，0 = 不限时，但不晚于收卷时间）</label><input class="input" type="number" id="eb-duration" min="0" max="240" data-eb-field="duration" value="${eb.duration}" style="max-width:160px"></div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px" class="eb-grid">
        <div class="card" style="box-shadow:none;border:1px solid var(--border)">
          <div class="card-head"><h2>题库选题</h2></div>
          <div class="card-body" style="padding:10px">
            <select class="input" data-eb-field="pointFilter" style="margin-bottom:8px">${pointOpts}</select>
            <div style="max-height:260px;overflow:auto;border:1px solid var(--border);border-radius:8px">${bankHtml}</div>
            <div class="divider"></div>
            <label style="font-size:12px;font-weight:600">AI 出题难度</label>
            <select class="input" data-eb-field="aiDiff" style="margin:6px 0">
              <option value="基础" ${eb.aiDiff === '基础' ? 'selected' : ''}>基础</option>
              <option value="中等" ${eb.aiDiff === '中等' ? 'selected' : ''}>中等</option>
              <option value="困难" ${eb.aiDiff === '困难' ? 'selected' : ''}>困难</option>
            </select>
            <button class="btn btn-block btn-ai" data-act="eb-ai-gen" ${eb.generating ? 'disabled' : ''}>${eb.generating ? 'AI 出题中…' : '🤖 生成 3 道待审核题'}</button>
          </div>
        </div>

        <div class="card" style="box-shadow:none;border:1px solid var(--border)">
          <div class="card-head"><h2>已选题目 <span class="badge">${ids.length} 题 · ${total} 分</span></h2></div>
          <div class="card-body" style="padding:10px">
            <div style="max-height:240px;overflow:auto;border:1px solid var(--border);border-radius:8px;margin-bottom:10px">${selectedHtml}</div>
            <input type="file" id="eb-ocr-file" accept="image/*,.pdf" multiple style="display:none">
            <button class="btn btn-block" data-act="eb-ocr-pick" ${eb.ocrBusy ? 'disabled' : ''}>${eb.ocrBusy ? '识别中…' : '📤 上传图片 / PDF 识别题目'}</button>
            <div class="form-hint" style="margin:10px 0 6px">待教师确认（AI 出题 / 上传识别）</div>
            <div style="max-height:180px;overflow:auto;border:1px dashed var(--border);border-radius:8px">${ocrHtml}</div>
          </div>
        </div>
      </div>

      <div class="privacy-note">
        <span>📌</span>
        <div>考试按发放时间开放作答，收卷时间到点自动收卷并判分；客观题自动判分，大题由 AI 初评后教师复核。AI 出题和上传识别结果都必须经老师逐题确认后才入卷；上传识别依赖视觉模型（右上角「模型」配置）。</div>
      </div>

      <div class="modal-foot" style="display:flex;justify-content:flex-end;gap:8px">
        <button class="btn" data-act="close-exam-builder">取消</button>
        <button class="btn btn-primary" data-act="eb-publish">发布考试（${ids.length} 题）</button>
      </div>
    </div>
  </div>`;
}

/* ---------------- 课件发放：日期/状态辅助与弹窗 ---------------- */

/** 智能格式化发放时间：今天/昨天/明天显示相对日期，其余显示 MM-DD HH:mm */
function formatReleaseTime(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const today = new Date();
  const yesterday = new Date(today.getTime() - 86400000);
  const tomorrow = new Date(today.getTime() + 86400000);
  const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  if (sameDay(d, today)) return `今天 ${hm}`;
  if (sameDay(d, yesterday)) return `昨天 ${hm}`;
  if (sameDay(d, tomorrow)) return `明天 ${hm}`;
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${hm}`;
}

/** 展示状态由发放时间决定；今日/历史由实际上课日期决定 */
function releaseStatusInfo(r) {
  const now = Date.now();
  const diff = r.scheduledAt - now;
  if (diff > 0) {
    const hours = Math.ceil(diff / 3600000);
    const label = hours < 24 ? `${hours} 小时后发放` : `${Math.ceil(hours / 24)} 天后发放`;
    return { label, released: false, today: false, upcoming: false, style: 'background:#fff4e5;color:#d97706' };
  }
  const lessonDate = r.lessonDate || lessonDateFromTs(r.scheduledAt);
  const todayKey = lessonDateFromTs(Date.now());
  if (lessonDate === todayKey) return { label: '今日已发放', released: true, today: true, upcoming: false, style: 'background:#ecfdf5;color:#059669' };
  if (lessonDate > todayKey) return { label: '已提前发放', released: true, today: false, upcoming: true, style: 'background:#eff6ff;color:#2563eb' };
  return { label: '历史课件', released: true, today: false, upcoming: false, style: 'background:#f1f5f9;color:#64748b' };
}

function lessonDateHeading(date) {
  const d = new Date(`${date}T12:00:00`);
  const today = lessonDateFromTs(Date.now());
  const tomorrow = lessonDateFromTs(Date.now() + 86400000);
  const week = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
  const md = `${d.getMonth() + 1}月${d.getDate()}日`;
  if (date === today) return `今日课程 · ${md} 星期${week}`;
  if (date === tomorrow) return `明日课程 · ${md} 星期${week}`;
  return `${d.getFullYear()}年${md} · 星期${week}`;
}

function groupDeckReleases(list, studentMode) {
  const today = lessonDateFromTs(Date.now());
  const rank = r => {
    const date = r.lessonDate || lessonDateFromTs(r.scheduledAt);
    return !studentMode || date === today ? 0 : (date > today ? 1 : 2);
  };
  const sorted = list.slice().sort((a, b) => {
    const ra = rank(a), rb = rank(b);
    if (studentMode && ra !== rb) return ra - rb;
    const da = a.lessonDate || lessonDateFromTs(a.scheduledAt);
    const dbb = b.lessonDate || lessonDateFromTs(b.scheduledAt);
    if (da !== dbb) {
      if (studentMode && ra === 1) return da < dbb ? -1 : 1;
      return da < dbb ? 1 : -1;
    }
    return b.scheduledAt - a.scheduledAt;
  });
  const groups = [];
  sorted.forEach(r => {
    const date = r.lessonDate || lessonDateFromTs(r.scheduledAt);
    let group = groups[groups.length - 1];
    if (!group || group.date !== date) {
      group = { date, items: [] };
      groups.push(group);
    }
    group.items.push(r);
  });
  return groups;
}

/** 教师端：新增 / 编辑课件发放弹窗 */
function deckReleaseModal() {
  if (!ui.deckReleaseDraft) return '';
  const draft = ui.deckReleaseDraft;
  const isEdit = !!draft.id;
  const item = isEdit ? (currentDeckReleases().find(r => r.id === draft.id) || null) : null;
  if (isEdit && !item) return '';
  const title = item ? item.title : '';
  const lessonDate = item ? (item.lessonDate || lessonDateFromTs(item.scheduledAt)) : lessonDateFromTs(Date.now());
  const scheduledAt = item ? item.scheduledAt : (Date.now() + 3600 * 1000);
  const note = item ? (item.note || '') : '';
  const fileInfo = item
    ? `<div class="privacy-note"><b>${esc(item.fileName || '历史静态课件')}</b><br>${item.kind === 'pptx' ? `独立上传课件 · ${item.slideCount} 页` : `历史静态课件 · 全册第 ${item.pageStart || 1}-${item.pageEnd || item.slideCount || 1} 页`}；编辑仅调整日期与发放设置，不替换文件。</div>`
    : '';
  return `
  <div class="backdrop" data-act="close-deck-release"></div>
  <div class="modal deck-release-modal">
    <div class="drawer-head">
      <div>
        <h3>${isEdit ? '编辑课件发放' : '上传并发放课件'}</h3>
        <div class="sub">有课才发：每次上传一份独立 PPTX，上课日期用于归档，发放时间决定学生何时可见</div>
      </div>
      <button class="close-btn" data-act="close-deck-release">×</button>
    </div>
    <form class="modal-body" id="deck-release-form" onsubmit="return false">
      ${!isEdit ? `<div class="field">
        <label>独立课件 <span class="danger">*</span></label>
        <input class="input deck-file-input" type="file" id="dr-file" accept=".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation">
        <div class="form-hint" id="dr-file-info">真实解析每页文字与 PNG/JPEG 图片；支持 .pptx，不支持旧 .ppt、动画和复杂特效，最大 50MB。</div>
      </div>` : fileInfo}
      <div class="field">
        <label>课件标题</label>
        <input class="input" id="dr-title" value="${esc(title)}" placeholder="例如：第3讲 导数与微分">
      </div>
      <div class="field">
        <label>上课日期</label>
        <input class="input" type="date" id="dr-lesson-date" value="${lessonDate}">
        <div class="form-hint">学生端按此日期归入今日、明日或历史课件，与提前发放时间互不影响。</div>
      </div>
      <div class="field">
        <label>发放时间</label>
        <input class="input" type="datetime-local" id="dr-scheduled" value="${toLocalInputValue(scheduledAt)}">
        <div class="chip-row" style="margin-top:8px">
          <button type="button" class="chip-btn" data-act="dr-quick" data-mode="now">立即发放</button>
          <button type="button" class="chip-btn" data-act="dr-quick" data-mode="today18">今天 18:00</button>
          <button type="button" class="chip-btn" data-act="dr-quick" data-mode="tomorrow08">明天 08:00</button>
          <button type="button" class="chip-btn" data-act="dr-quick" data-mode="tomorrow">明天此时</button>
          <button type="button" class="chip-btn" data-act="dr-quick" data-mode="plus1d">+1 天</button>
        </div>
      </div>
      <div class="field">
        <label>备注（可选）</label>
        <input class="input" id="dr-note" value="${esc(note)}" placeholder="例如：今天上课用">
      </div>
      <div class="form-hint" id="dr-progress" aria-live="polite"></div>
    </form>
    <div class="modal-foot">
      <button class="btn" data-act="close-deck-release">取消</button>
      <button class="btn btn-primary" data-act="confirm-deck-release" data-edit="${isEdit ? draft.id : ''}">${isEdit ? '保存修改' : '解析并确认发放'}</button>
    </div>
  </div>`;
}

function deckReleaseFileMeta(r) {
  return r.kind === 'pptx'
    ? `${esc(r.fileName || '独立课件.pptx')} · ${r.slideCount || 0} 页`
    : `历史静态课件 · 全册第 ${r.pageStart || 1}-${r.pageEnd || r.slideCount || 1} 页`;
}

/** 教师端：按实际上课日期分组管理独立课件 */
function deckReleaseManageListHtml() {
  const list = currentDeckReleases();
  if (!list.length) return '<div class="empty">暂无发放记录，点击「上传并发放」上传独立课件</div>';
  return groupDeckReleases(list, false).map(group => `<section class="deck-date-group">
    <div class="deck-date-heading"><b>${lessonDateHeading(group.date)}</b><span>${group.items.length} 份</span></div>
    ${group.items.map(r => {
      const st = releaseStatusInfo(r);
      return `<div class="deck-release-row">
        <div class="deck-release-info">
          <div class="deck-release-title"><b>${esc(r.title)}</b><span class="badge" style="${st.style}">${st.label}</span></div>
          <div class="q-meta"><span>${deckReleaseFileMeta(r)}</span><span>·</span><span>发放 ${formatReleaseTime(r.scheduledAt)}</span>${r.note ? `<span>·</span><span>${esc(r.note)}</span>` : ''}</div>
        </div>
        <div class="q-actions deck-release-actions">
          <button class="btn btn-sm" data-act="open-slide-deck" data-release-id="${esc(r.id)}">预览</button>
          <button class="btn btn-sm btn-ghost" data-act="edit-deck-release" data-id="${esc(r.id)}">编辑</button>
          <button class="btn btn-sm btn-ghost" style="color:#ef4444" data-act="delete-deck-release" data-id="${esc(r.id)}">删除</button>
        </div>
      </div>`;
    }).join('')}
  </section>`).join('');
}

/** 学生端：只显示已到发放时间的课件，今日优先，提前发放与历史分组可查 */
function deckReleaseStudentListHtml() {
  const now = Date.now();
  const list = currentDeckReleases().filter(r => r.scheduledAt <= now);
  if (!list.length) return '<div class="empty">老师还没有发放课件，请稍后再来查看</div>';
  return groupDeckReleases(list, true).map(group => `<section class="deck-date-group student-deck-group">
    <div class="deck-date-heading"><b>${lessonDateHeading(group.date)}</b><span>${group.items.length} 份可查看</span></div>
    ${group.items.map(r => {
      const st = releaseStatusInfo(r);
      const border = st.today ? '#059669' : (st.upcoming ? '#3b82f6' : '#cbd5e1');
      return `<div class="card deck-student-card" style="border-left-color:${border}">
        <div class="deck-release-info">
          <div class="deck-release-title"><b>${esc(r.title)}</b><span class="badge" style="${st.style}">${st.label}</span></div>
          <div class="q-meta"><span>${deckReleaseFileMeta(r)}</span><span>·</span><span>发放于 ${formatReleaseTime(r.scheduledAt)}</span>${r.note ? `<span>·</span><span>${esc(r.note)}</span>` : ''}</div>
        </div>
        <button class="btn btn-sm btn-primary deck-view-btn" data-act="open-slide-deck" data-release-id="${esc(r.id)}">查看 PPT</button>
      </div>`;
    }).join('')}
  </section>`).join('');
}

/** 发布弹窗内的「现场新建题目」区块 */
function publishBuilderHtml(draft) {
  const type = draft.builderType || 'single';
  const types = [
    { key: 'single', label: '选择题', icon: '选', hint: '4 个选项，设置唯一答案' },
    { key: 'judge', label: '判断题', icon: '判', hint: '快速设置正确或错误' },
    { key: 'fill', label: '填空题', icon: '填', hint: '支持多个等价答案' },
    { key: 'short', label: '大题', icon: '答', hint: '配置参考答案与得分点' }
  ];
  const currentType = types.find(item => item.key === type) || types[0];
  const defaultScore = type === 'short' ? 10 : 5;
  const values = draft.builderValues || {};
  const val = (name, fallback = '') => esc(values[name] == null ? fallback : values[name]);
  const checked = (name, value) => String(values[name] == null ? '' : values[name]) === String(value) ? 'checked' : '';
  const customQuestions = Array.isArray(draft.customQuestions) ? draft.customQuestions : [];
  const customTotal = customQuestions.reduce((sum, item) => sum + (Number(item.score) || 0), 0);

  let fields = '';
  if (type === 'single') {
    fields = `
      <div class="field cq-answer-field">
        <label>选项与正确答案 <span class="cq-required">*</span></label>
        <div class="form-hint cq-field-hint">填写 4 个选项，点击左侧圆点指定正确答案</div>
        <div class="cq-option-list">
          ${[0, 1, 2, 3].map(i => `
            <div class="cq-option">
              <input type="radio" name="cq-answer-single" value="${i}" ${checked('cq-answer-single', i)} aria-label="设选项 ${String.fromCharCode(65 + i)} 为正确答案">
              <span class="cq-option-key">${String.fromCharCode(65 + i)}</span>
              <input class="input" name="cq-option-${i}" value="${val(`cq-option-${i}`)}" placeholder="输入选项 ${String.fromCharCode(65 + i)} 内容" aria-label="选项 ${String.fromCharCode(65 + i)}">
            </div>`).join('')}
        </div>
      </div>`;
  } else if (type === 'judge') {
    fields = `
      <div class="field cq-answer-field">
        <label>正确答案 <span class="cq-required">*</span></label>
        <div class="cq-judge-grid">
          <label class="cq-judge-option"><input type="radio" name="cq-answer-judge" value="0" ${checked('cq-answer-judge', 0)}><span class="cq-judge-mark">✓</span><span><b>正确</b><small>题干表述成立</small></span></label>
          <label class="cq-judge-option"><input type="radio" name="cq-answer-judge" value="1" ${checked('cq-answer-judge', 1)}><span class="cq-judge-mark">×</span><span><b>错误</b><small>题干表述不成立</small></span></label>
        </div>
      </div>`;
  } else if (type === 'fill') {
    fields = `
      <div class="field cq-answer-field">
        <label>标准答案 <span class="cq-required">*</span></label>
        <input class="input" name="cq-fill-answer" value="${val('cq-fill-answer')}" placeholder="例如：0.5；1/2">
        <div class="form-hint cq-field-hint">多个可接受答案用中文分号「；」分隔，学生作答会自动判分</div>
      </div>`;
  } else {
    fields = `
      <div class="cq-short-grid">
        <div class="field cq-answer-field">
          <label>参考答案 / 得分要点</label>
          <textarea class="textarea" name="cq-reference" placeholder="写出标准解答或分步得分点，AI 将对照学生照片逐步比对">${val('cq-reference')}</textarea>
        </div>
        <div class="field cq-answer-field">
          <label>判分关键词 <span class="cq-optional">选填</span></label>
          <input class="input" name="cq-keywords" value="${val('cq-keywords')}" placeholder="例如：求导、驻点、单调递增">
          <div class="form-hint cq-field-hint">用顿号或逗号分隔；大题由 AI 初评，教师可复核</div>
        </div>
      </div>`;
  }

  const list = customQuestions.map((cq, i) => `
    <div class="cq-added-item">
      <span class="cq-added-index">${i + 1}</span>
      <div class="cq-added-main">
        <div class="cq-added-stem">${esc(cq.stem)}</div>
        <div class="cq-added-meta"><span>${questionTypeLabel(cq)}</span><span>·</span><span>${cq.score} 分</span><span>·</span><span>课堂新建</span></div>
      </div>
      <button type="button" class="btn btn-sm btn-ghost cq-remove-btn" data-act="publish-remove-question" data-index="${i}">移除</button>
    </div>`).join('');

  return `
    <section class="publish-section publish-builder">
      <div class="publish-section-head">
        <span class="publish-step">2</span>
        <div><h4>现场新建题目</h4><p>无需离开发布窗口，连续添加多道课堂题目</p></div>
        ${customQuestions.length ? `<span class="badge brand">已加 ${customQuestions.length} 道</span>` : ''}
      </div>
      <div class="cq-type-grid" role="group" aria-label="选择题型">
        ${types.map(item => `<button type="button" class="cq-type-card ${type === item.key ? 'active' : ''}" data-act="publish-qtype" data-type="${item.key}" aria-pressed="${type === item.key}"><span class="cq-type-icon">${item.icon}</span><span class="cq-type-copy"><b>${item.label}</b><small>${item.hint}</small></span></button>`).join('')}
      </div>
      <div class="form-hint cq-type-hint">切换题型会保留已经填写的内容</div>
      <div class="cq-editor" id="publish-cq-form">
        <div class="cq-editor-head">
          <div><span>题目内容</span><h4>新建${currentType.label}</h4></div>
          <span class="badge ${type === 'short' ? 'ai' : 'success'}">${type === 'short' ? 'AI 初评 · 教师复核' : '提交后自动判分'}</span>
        </div>
        <div class="field cq-stem-field">
          <label>题干 <span class="cq-required">*</span></label>
          <textarea class="textarea" name="cq-stem" placeholder="请输入清晰、完整的题目内容，可包含公式或填空下划线">${val('cq-stem')}</textarea>
        </div>
        ${fields}
        <div class="cq-editor-foot">
          <div class="field cq-score-field">
            <label>本题分值</label>
            <div class="cq-score-input"><input class="input" type="number" name="cq-score" min="1" max="50" value="${val('cq-score', defaultScore)}"><span>分</span></div>
          </div>
          <button type="button" class="btn btn-primary cq-add-btn" data-act="publish-add-question">＋ 加入题目列表</button>
        </div>
      </div>
      ${list ? `<div class="cq-added"><div class="cq-added-head"><b>已加入题目</b><span>${customQuestions.length} 道 · 共 ${customTotal} 分</span></div><div class="cq-added-list">${list}</div></div>` : ''}
      <div class="cq-builder-note">新题随本次任务一起发布；确认发布前仍可移除，未加入列表的录入内容不会发布。</div>
    </section>`;
}

/* ---------------- AI 思考中动画 ---------------- */

function thinkingHtml(label) {
  return `<span class="ai-thinking"><span class="dot"></span><span class="dot"></span><span class="dot"></span><em>${esc(label || 'AI 正在思考')}</em></span>`;
}

/* ---------------- AI 模型设置弹窗 ---------------- */

function llmSettingsModal() {
  if (!ui.llmSettingsOpen) return '';
  const cfg = llmConfig;
  const ready = llmReady();
  const chips = Object.keys(LLM_PRESETS).map(k => {
    const p = LLM_PRESETS[k];
    return `<button type="button" class="chip-btn" data-act="llm-preset" data-key="${k}">${esc(p.label)}</button>`;
  }).join('');
  return `
  <div class="backdrop" data-act="close-llm-settings"></div>
  <div class="modal llm-modal">
    <div class="drawer-head">
      <div>
        <h3>AI 模型设置</h3>
        <div class="sub">接入真实大模型驱动 AI 问答 · Key 仅保存在本机浏览器（localStorage），不上传服务器</div>
      </div>
      <button class="close-btn" data-act="close-llm-settings">×</button>
    </div>
    <div class="modal-body">
      <form id="llm-settings-form">
        <div class="field">
          <div class="llm-row">
            <span>启用真实大模型</span>
            <label class="switch"><input type="checkbox" name="enabled" ${cfg.enabled ? 'checked' : ''}><span class="slider"></span></label>
            <span class="badge ${ready ? 'success' : 'warning'}" style="margin-left:auto">${ready ? '已配置 · 可用' : '未配置 Key · 将使用本地演示回答'}</span>
          </div>
        </div>
        <div class="field">
          <label>快捷预设（点一下自动填充地址与模型）</label>
          <div class="chip-row">${chips}</div>
        </div>
        <div class="field">
          <label>API Base URL</label>
          <input class="input" name="baseUrl" value="${esc(cfg.baseUrl)}" placeholder="https://api.agnes-ai.cn/v1">
        </div>
        <div class="field">
          <label>模型名称 Model</label>
          <input class="input" name="model" value="${esc(cfg.model)}" placeholder="agnes-3.0-flash">
        </div>
        <div class="field">
          <label>API Key</label>
          <div class="llm-key-row">
            <input class="input" type="password" name="apiKey" id="llm-key-input" value="${esc(cfg.apiKey)}" placeholder="粘贴 Key；Agnes 请到 platform.agnes-ai.cn 生成">
            <button type="button" class="btn btn-ghost" data-act="llm-toggle-key" id="llm-key-toggle">显示</button>
          </div>
        </div>
        <div class="divider"></div>
        <div class="field">
          <label>视觉模型（选填 · 用于识别手写照片）</label>
          <div class="llm-row" style="margin-bottom:8px">
            <span>手写照片识别状态</span>
            <span class="badge ${llmVisionReady() ? 'success' : 'warning'}" style="margin-left:auto">${llmVisionReady() ? '视觉可用 · 将识别手写照片' : '未单独配置 · 与文本模型共用'}</span>
          </div>
          <input class="input" name="visionBaseUrl" value="${esc(cfg.visionBaseUrl || '')}" placeholder="视觉 API Base URL，留空则使用上方地址">
          <div style="height:8px"></div>
          <input class="input" name="visionModel" value="${esc(cfg.visionModel || '')}" placeholder="视觉模型名，如 qwen-vl-plus、openai/gpt-4o-mini；留空则使用上方模型">
          <div class="form-hint" style="margin-top:6px">配置后，学生上传手写解题照片时，视觉模型会把手写公式识别为 LaTeX，再与标准解答逐步比对后判分；未配置时只评阅文本框内容（照片仍保存供教师查阅）。API Key 默认与上方共用。</div>
          <div style="margin-top:10px"><button type="button" class="btn btn-sm" data-act="llm-vision-test">测试视觉连接</button></div>
        </div>
      </form>
    </div>
    <div class="modal-foot">
      <button class="btn" data-act="llm-clear">清除配置</button>
      <button class="btn" data-act="close-llm-settings">取消</button>
      <button class="btn" data-act="llm-test">测试连接</button>
      <button class="btn btn-primary" data-act="llm-save">保存</button>
    </div>
  </div>`;
}

/* ---------------- AI 答疑抽屉 ---------------- */

function tutorDrawer() {
  if (!ui.tutorQuestionId) return '';
  const q = Q(ui.tutorQuestionId);
  if (!q) return '';
  const point = P(q.knowledgeId);
  const chats = ui.aiChats[q.id] || [];
  const submitted = db.session.role === 'teacher' || !!mySubmission(assignmentOfQuestion(q.id)?.id || '');

  return `
  <div class="backdrop" data-act="close-tutor"></div>
  <aside class="drawer">
    <div class="drawer-head">
      <div>
        <h3>AI 作业答疑</h3>
        <div class="sub">关联「${esc(point?.title || '')}」· 第 ${point?.page} 页</div>
      </div>
      <button class="close-btn" data-act="close-tutor">×</button>
    </div>
    <div class="drawer-body">
      <div class="q-stem" style="margin-bottom:12px">${esc(q.stem)}</div>

      <div class="source-box" style="margin-bottom:12px">
        <b>📖 ${esc(db.courseware.fileName)} · 第 ${point?.page} 页</b>
        ${esc(point?.excerpt || '')}
      </div>

      <div class="notice">
        <span>💡</span>
        <div><b>只依据本课程课件作答</b>：提交前只给思路提示，不直接给答案；每条回答都会标注课件页码，可随时回到原文核对。</div>
      </div>
      <div class="q-actions" style="margin-top:0">
        <button class="btn btn-sm" data-act="ai-hint" data-level="0">给我一点提示</button>
        <button class="btn btn-sm" data-act="ai-hint" data-level="1">再提示一步</button>
        <button class="btn btn-sm ${submitted ? '' : 'btn-ghost'}" data-act="ai-hint" data-level="2" ${submitted ? '' : 'disabled title="提交后可查看完整解析"'}>查看完整解析</button>
        <button class="btn btn-sm btn-ghost" data-act="open-point-from-tutor" data-id="${q.knowledgeId}">查看课件原文</button>
      </div>

      <div class="divider"></div>

      <div class="chat">
        ${chats.length ? chats.map(c => `
          <div class="bubble ${c.role}">
            <span class="who">${c.role === 'ai' ? 'AI 助教' : '我'}</span>${c.pending ? thinkingHtml() : esc(c.text).replace(/\n/g, '<br>')}
          </div>`).join('') : `
          <div class="bubble ai"><span class="who">AI 助教</span>我是基于本课程课件训练的助教，可以给你提示、讲解知识点，但不会直接替你写答案。你想先看哪一步？</div>`}
      </div>

      <div class="chat-input">
        <input class="input" id="tutor-input" placeholder="描述你卡在哪一步…">
        <button class="btn btn-ai" data-act="tutor-send">发送</button>
      </div>
    </div>
  </aside>`;
}

/* ---------------- 知识点掌握度雷达图（纯 SVG，零依赖） ---------------- */

/**
 * 纯 SVG 雷达图：呈现各知识点掌握度强弱，一眼看出薄弱环节。
 * @param {Array<{title:string, rate:number, tested?:boolean}>} items - rate 为 0-100 的掌握率；tested:false 表示暂无作答（落到中心，标签显示「未测」，不臆造掌握率）
 * @param {{size?:number}} [opts]
 * @returns {string} SVG 字符串；知识点不足 3 个时返回空串（调用方自行回退到条形列表）
 */
function radarChartSvg(items, opts) {
  opts = opts || {};
  const size = opts.size || 320;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 56; // 外圈留给标签
  const n = (items || []).length;
  if (n < 3) return '';

  const clamp = v => Math.max(0, Math.min(100, Number(v) || 0));
  const angle = i => (Math.PI * 2 * i) / n - Math.PI / 2; // 从正上方起顺时针
  const pt = (i, ratio) => {
    const a = angle(i);
    return [cx + Math.cos(a) * radius * ratio, cy + Math.sin(a) * radius * ratio];
  };
  const fmt = v => (Math.round(v * 10) / 10).toFixed(1);

  const rings = [20, 40, 60, 80, 100];
  const gridPolys = rings.map(r => {
    const pts = items.map((_, i) => {
      const [x, y] = pt(i, r / 100);
      return `${fmt(x)},${fmt(y)}`;
    }).join(' ');
    return `<polygon points="${pts}" class="radar-grid" />`;
  }).join('');

  const ringLabels = rings.map(r => {
    const y = cy - radius * (r / 100);
    return `<text x="${fmt(cx - 6)}" y="${fmt(y + 3)}" text-anchor="end" class="radar-ring-label">${r}</text>`;
  }).join('');

  const axes = items.map((_, i) => {
    const [x, y] = pt(i, 1);
    return `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(x)}" y2="${fmt(y)}" class="radar-axis" />`;
  }).join('');

  const dataPts = items.map((it, i) => {
    const [x, y] = pt(i, clamp(it.rate) / 100);
    return `${fmt(x)},${fmt(y)}`;
  }).join(' ');

  const dots = items.map((it, i) => {
    if (it.tested === false) return ''; // 未测点落在中心，不重复绘制顶点
    const [x, y] = pt(i, clamp(it.rate) / 100);
    const tone = it.rate < 50 ? 'weak' : (it.rate < 75 ? 'mid' : 'strong');
    return `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="3.5" class="radar-dot ${tone}" />`;
  }).join('');

  const labels = items.map((it, i) => {
    const [x, y] = pt(i, 1.22);
    const anchor = Math.abs(x - cx) < 5 ? 'middle' : (x > cx ? 'start' : 'end');
    const untested = it.tested === false;
    const tone = untested ? 'untested' : (it.rate < 50 ? 'weak' : (it.rate < 75 ? 'mid' : 'strong'));
    const val = untested ? '未测' : `${clamp(it.rate)}%`;
    return `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="middle" class="radar-label ${tone}">${esc(it.title)} · ${val}</text>`;
  }).join('');

  return `<svg class="radar-chart" viewBox="0 0 ${size} ${size}" width="100%" height="${size}" role="img" aria-label="知识点掌握度雷达图">${gridPolys}${ringLabels}${axes}<polygon points="${dataPts}" class="radar-data" />${dots}${labels}</svg>`;
}

/* ---------------- 手写公式识别结果 + 逐步比对（学生/教师共用） ---------------- */

const STEP_VERDICT_META = {
  match: { label: '✓ 等价', cls: 'success' },
  partial: { label: '≈ 部分', cls: 'warning' },
  wrong: { label: '✗ 错误', cls: 'danger' },
  missing: { label: '— 缺失', cls: 'outline' }
};

/**
 * 渲染「手写识别 LaTeX + 逐步比对」两张卡片；无相关数据时返回空串。
 * @param {object} review - 判分结果（含 latex / stepCompare）
 */
function latexReviewHtml(review) {
  if (!review) return '';
  const latex = review.latex;
  const cmp = Array.isArray(review.stepCompare) ? review.stepCompare : [];
  if (!latex && !cmp.length) return '';

  let html = '';
  if (latex && Array.isArray(latex.steps) && latex.steps.length) {
    const conf = Number(latex.confidence) || 0;
    const confCls = conf >= 0.8 ? 'success' : conf >= 0.5 ? 'warning' : 'danger';
    const rows = latex.steps.map((s, i) => `
      <div class="latex-step">
        <span class="latex-idx">${i + 1}</span>
        <code class="latex-code">${esc(s.latex)}</code>
        ${s.note ? `<span class="latex-note">${esc(s.note)}</span>` : ''}
      </div>`).join('');
    html += `
    <div class="review-card ai">
      <div class="review-head">
        <b>🔍 手写公式识别 · LaTeX</b>
        ${conf ? `<span class="badge ${confCls}">置信度 ${Math.round(conf * 100)}%</span>` : ''}
      </div>
      <div class="latex-steps">${rows}</div>
      ${latex.finalAnswer ? `<div class="latex-final">最终答案：<code class="latex-code">${esc(latex.finalAnswer)}</code></div>` : ''}
    </div>`;
  }

  if (cmp.length) {
    const tally = { match: 0, partial: 0, wrong: 0, missing: 0 };
    cmp.forEach(r => { if (tally[r.verdict] !== undefined) tally[r.verdict]++; });
    const rows = cmp.map((r, i) => {
      const meta = STEP_VERDICT_META[r.verdict] || STEP_VERDICT_META.partial;
      return `
      <div class="sc-row">
        <span class="sc-idx">${i + 1}</span>
        <span class="sc-mine">${r.student ? `<code class="latex-code">${esc(r.student)}</code>` : '<span class="sc-empty">（未写）</span>'}</span>
        <span class="sc-expect">${esc(r.expected || '—')}</span>
        <span class="sc-verdict"><span class="badge ${meta.cls}">${meta.label}</span></span>
        <span class="sc-note">${esc(r.note || '')}</span>
      </div>`;
    }).join('');
    const tallyHtml = [
      `<span class="badge success">等价 ${tally.match}</span>`,
      `<span class="badge warning">部分 ${tally.partial}</span>`,
      `<span class="badge danger">错误 ${tally.wrong}</span>`,
      `<span class="badge outline">缺失 ${tally.missing}</span>`
    ].join(' ');
    html += `
    <div class="review-card">
      <div class="review-head"><b>🧮 逐步比对</b><span class="sc-tally">${tallyHtml}</span></div>
      <div class="step-compare">
        <div class="sc-row sc-head">
          <span class="sc-idx">#</span>
          <span class="sc-mine">我的步骤</span>
          <span class="sc-expect">标准步骤</span>
          <span class="sc-verdict">判定</span>
          <span class="sc-note">说明</span>
        </div>
        ${rows}
      </div>
    </div>`;
  }

  return html;
}
