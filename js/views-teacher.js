/* ============================================================
 * 教师端页面
 * ============================================================ */

function studioView() {
  const totalPoints = db.points.length;
  const publishedCount = db.assignments.reduce((sum, a) => sum + a.questionIds.length, 0);
  const gen = ui.gen && ui.gen.courseId === db.courseId ? ui.gen : null;
  const genChapterId = db.mindMap.some(ch => ch.id === ui.genChapterId) ? ui.genChapterId : (db.mindMap[0]?.id || '');
  const pageNums = db.points.map(p => Number(p.page)).filter(n => Number.isFinite(n) && n > 0);
  const pageRange = pageNums.length ? `P${Math.min(...pageNums)} – P${Math.max(...pageNums)}` : '未标注';
  const unpublishedCount = db.questions.filter(q => !assignmentOfQuestion(q.id)).length;

  const stepsHtml = GEN_STEPS.map((label, i) => {
    let cls = '';
    let mark = '';
    if (gen) {
      if (i < gen.step) { cls = 'done'; mark = '✓'; }
      else if (i === gen.step) { cls = 'active'; mark = '·'; }
    } else {
      cls = 'done'; mark = '✓';
    }
    return `<div class="gen-step ${cls}"><span class="dot">${mark}</span>${esc(label)}</div>`;
  }).join('');

  const questionHtml = db.questions.map((q, index) => {
    const used = assignmentOfQuestion(q.id);
    const point = P(q.knowledgeId);
    return `
    <div class="q-card">
      <div class="q-head">
        <div style="min-width:0">
          <div class="q-stem"><span class="q-no">Q${index + 1}</span> ${esc(q.stem)}</div>
          <div class="q-meta">
            <span>${questionTypeLabel(q)}</span>
            <span>·</span><span>${q.score} 分</span>
            <span>·</span><span>${esc(point?.title || '')}</span>
            <span>·</span><span>${point ? `第 ${point.page} 页` : '课堂新建'}</span>
            ${used ? `<span class="badge brand">已用于${used.mode === 'quiz' ? '课堂问答' : used.mode === 'exam' ? '考试' : '课后作业'}</span>` : '<span class="badge warning">未发布</span>'}
          </div>
        </div>
        <button class="btn btn-sm" data-act="edit-question" data-id="${q.id}">编辑</button>
      </div>
      ${q.type === 'single' || q.type === 'judge' ? `
        <div>
          ${(q.options && q.options.length ? q.options : JUDGE_OPTIONS).map((opt, i) => `
            <div class="option ${q.answer === i ? 'correct' : ''}">
              <span class="key">${q.type === 'judge' ? (i === 0 ? '✓' : '✗') : String.fromCharCode(65 + i)}</span>
              <span>${esc(opt)}</span>
            </div>`).join('')}
        </div>` : q.type === 'fill' ? `<div class="privacy-note">标准答案：<b>${esc(q.answer)}</b>（学生答案归一化后比对）</div>` : `<div class="privacy-note">大题支持学生拍照上传，AI 识别照片内容并按步骤给出建议分数，教师可复核调整。</div>`}
      <div class="q-actions">
        <button class="btn btn-sm" data-act="publish" data-mode="quiz" data-id="${q.id}">发布为课堂问答</button>
        <button class="btn btn-sm" data-act="publish" data-mode="homework" data-id="${q.id}">发布为课后作业</button>
        <button class="btn btn-sm" data-act="open-exam-builder" data-id="${q.id}">发布为章节小测</button>
        <button class="btn btn-sm btn-ghost" data-act="preview-question" data-id="${q.id}">学生视角预览</button>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="grid-3 studio-top-grid" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><h2>课件 · ${esc(db.course.name)}</h2>${gen ? '<span class="badge ai">AI 处理中</span>' : '<span class="badge success">已解析</span>'}</div>
      <div class="card-body">
        <div class="file-row">
          <div class="file-ico">PPT</div>
          <div style="min-width:0">
            <b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block">${esc(db.courseware.fileName)}</b>
            <span>${esc(db.courseware.size)} · ${db.courseware.pages} 页 · ${esc(db.courseware.uploadedAt)}</span>
          </div>
        </div>
        <div class="divider"></div>
        <div class="gen-steps">${stepsHtml}</div>
        <div class="field aimm-generation-chapter">
          <label for="ppt-chapter-select">生成所属章节</label>
          <select class="input" id="ppt-chapter-select">
            ${db.mindMap.map(chapter => `<option value="${esc(chapter.id)}" ${chapter.id === genChapterId ? 'selected' : ''}>${esc(chapter.title)}</option>`).join('')}
          </select>
          <div class="form-hint">一份 PPT 对应一个章节，生成独立导图卡片</div>
        </div>
        <input type="file" id="ppt-input" accept=".ppt,.pptx" style="display:none">
        <div class="q-actions" style="margin-top:10px">
          <button class="btn btn-sm" data-act="teacher-ppt-preview">预览课件</button>
          <span class="form-hint" style="margin:0">可在下方标注知识点页码</span>
        </div>
        <button class="btn btn-block" style="margin-top:10px" data-act="open-upload">${gen ? '正在处理…' : '选择新的课件文件'}</button>
      </div>
    </div>

    <div class="card studio-result-card">
      <div class="card-head"><h2>生成结果</h2><span class="badge">AI 生成</span></div>
      <div class="card-body">
        <div class="studio-metrics">
          <div class="studio-metric"><span class="k">章节</span><b class="v">${db.mindMap.length}</b></div>
          <div class="studio-metric"><span class="k">知识点</span><b class="v">${totalPoints}</b></div>
          <div class="studio-metric"><span class="k">已生成题目</span><b class="v">${db.questions.length}</b></div>
          <div class="studio-metric"><span class="k">已发布题次</span><b class="v">${publishedCount}</b></div>
        </div>
        <div class="studio-result-rows">
          <div class="row"><span class="k">课件页码覆盖</span><b>${pageRange}</b></div>
          <div class="row"><span class="k">待发布题目</span><b class="${unpublishedCount ? 'warn' : ''}">${unpublishedCount} 道</b></div>
        </div>
        <div class="studio-result-links">
          <button class="btn btn-sm btn-ghost" data-act="studio-scroll" data-target="studio-ai-mindmaps">🧭 查看导图</button>
          <button class="btn btn-sm btn-ghost" data-act="studio-scroll" data-target="studio-questions">📝 题目库</button>
        </div>
        <div class="privacy-note">
          导图与题目均标注了课件页码，学生点击知识点可直接回溯原文，避免 AI 脱离课件自由发挥。
        </div>
      </div>
    </div>

    <div class="card studio-task-card">
      <div class="card-head"><h2>课程任务</h2><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><button class="btn btn-sm btn-primary" data-act="open-exam-builder">📝 新建考试</button><span class="badge">${db.assignments.length} 个</span></div></div>
      <div class="card-body">
        ${db.assignments.map(a => {
          const modeLabel = a.mode === 'quiz' ? '课堂问答' : a.mode === 'exam' ? '章节小测' : '课后作业';
          const modeShortLabel = a.mode === 'quiz' ? '课堂' : a.mode === 'exam' ? '小测' : '作业';
          const badgeCls = a.mode === 'quiz' ? 'brand' : a.mode === 'exam' ? 'warning' : 'ai';
          let timeHtml = '';
          let danger = false;
          if (a.mode === 'quiz') {
            const parts = [];
            if (a.qDuration) parts.push(`每题 ${a.qDuration} 秒`);
            if (a.duration) parts.push(`整场 ${a.duration} 分钟`);
            timeHtml = `<span class="studio-task-time">⏱ ${parts.join(' · ') || '不限时'}</span>`;
          } else if (a.mode === 'homework') {
            danger = isExpired(a);
            timeHtml = a.dueAt
              ? `<span class="studio-task-time ${danger ? 'danger' : ''}">⏰ ${formatDue(a.dueAt)} 截止</span>`
              : '<span class="studio-task-time">⏰ 不设截止</span>';
          } else {
            const closed = isExamClosed(a);
            const stateLabel = examStatus(a) === 'scheduled' ? '未开始' : closed ? '已结束' : '进行中';
            timeHtml = `<span class="studio-task-time ${closed ? 'danger' : ''}">📝 收卷 ${formatDue(a.closeAt)} · ${stateLabel}</span>`;
          }
          return `
          <div class="studio-task ${danger ? 'is-danger' : ''}">
            <span class="badge ${badgeCls}"><span class="studio-task-mode-full">${modeLabel}</span><span class="studio-task-mode-short">${modeShortLabel}</span></span>
            <b class="studio-task-title">${esc(a.title)}</b>
            <div class="studio-task-info">
              <span class="studio-task-meta">${a.questionIds.length} 题</span>
              ${timeHtml}
              ${a.mode !== 'exam' ? `<button class="btn btn-sm btn-ghost studio-task-edit" data-act="edit-schedule" data-id="${a.id}" aria-label="修改任务时间" title="修改任务时间"><span class="studio-task-edit-label">改期</span><span class="studio-task-edit-more" aria-hidden="true">⋮</span></button>` : ''}
            </div>
          </div>`;
        }).join('') || '<div class="empty">暂无任务</div>'}
        <a class="btn btn-block" style="margin-top:14px" href="#/teacher/analytics">查看学情看板</a>
      </div>
    </div>

    <div class="card" id="studio-decks" style="margin-top:16px">
      <div class="card-head">
        <div>
          <h2>课件发放</h2>
          <div class="sub">按上课安排上传独立 PPTX，课前设置发放时间；到点自动对学生可见，历史可查</div>
        </div>
        <button class="btn btn-sm btn-primary" data-act="open-deck-release-modal">＋ 上传并发放</button>
      </div>
      <div class="card-body">
        ${deckReleaseManageListHtml()}
      </div>
    </div>
  </div>

  ${db.courseId === 'physics' ? physicsVisualizationManageHtml() : ''}

  <div class="card" id="studio-ai-mindmaps">
    <div class="card-body" style="padding:0">${aiMindmapPanel()}</div>
  </div>

  <div class="card" id="studio-mindmap" style="margin-top:16px">
    <div class="card-head">
      <div>
        <h2>原有思维导图</h2>
        <div class="sub">点击章节 → 小节 → 知识点，查看公式、参数与课件原文</div>
      </div>
      <div class="tag-row">
        <span class="badge outline">${db.mindMap.length} 章节</span>
        <span class="badge outline">${db.points.length} 知识点</span>
      </div>
    </div>
    <div class="card-body" style="padding:0">${mindmapView()}</div>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head">
      <div>
        <h2>课件页码标注</h2>
        <div class="sub">修改后学生端知识导图、课件 PPT 与 AI 回答引用同步更新</div>
      </div>
      <div class="tag-row">
        <button class="btn btn-sm" data-act="teacher-ppt-preview">预览课件</button>
        ${(typeof slideDeckOf !== 'undefined' && slideDeckOf()) ? '<button class="btn btn-sm" data-act="open-slide-deck">🖼️ 幻灯片原图</button>' : ''}
        <button class="btn btn-sm btn-primary" data-act="save-point-pages">保存页码</button>
      </div>
    </div>
    <div class="card-body" style="padding:0 18px">
      <table class="table">
        <thead><tr><th>知识点</th><th>所属章节</th><th>课件页码</th></tr></thead>
        <tbody>
          ${db.mindMap.flatMap(chapter => chapter.sections.flatMap(section => section.points.map(id => ({ chapter, section, point: P(id) }))))
            .filter(row => row.point)
            .map(row => `
              <tr>
                <td>${esc(row.point.title)}</td>
                <td>${esc(row.chapter.title)} / ${esc(row.section.title)}</td>
                <td><input class="input" type="number" min="1" max="${db.courseware.pages}" value="${row.point.page}" data-point-page="${row.point.id}" style="width:90px"></td>
              </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>

  <div class="card" id="studio-questions">
    <div class="card-head">
      <div>
        <h2>AI 生成题目</h2>
        <div class="sub">题目均标注来源知识点与页码，可编辑后发布</div>
      </div>
      <span class="badge ai">AI 生成 · 可编辑</span>
    </div>
    <div class="card-body">${questionHtml}</div>
  </div>
  ${teacherPptModal(ui.pptPreviewPage)}`;
}

/** 大学物理公式可视化管理：教师可按课程小节筛选、预览并选择性发放 */
function physicsVisualizationManageHtml() {
  const models = db.visualizations || [];
  const releases = currentVisualizationReleases();
  const sections = db.mindMap.flatMap(chapter => chapter.sections.map(section => ({ ...section, chapterTitle: chapter.title })));
  if (ui.vizSectionFilter !== 'all' && !sections.some(s => s.id === ui.vizSectionFilter)) ui.vizSectionFilter = 'all';
  const visible = models.filter(model => {
    const point = P(model.pointId);
    return ui.vizSectionFilter === 'all' || point?.sectionId === ui.vizSectionFilter;
  });
  return `<div class="card pv-manage-card">
    <div class="card-head"><div><h2>大学物理 · 定一动三公式可视化</h2><div class="sub">依据课本知识点选择性发放；学生只能看到已发放内容，撤回后立即隐藏</div></div><span class="badge brand">已发放 ${releases.length} / ${models.length}</span></div>
    <div class="card-body">
      <div class="pv-manage-toolbar"><div><b>按课程进展选择知识点</b><span>每个模型固定 1 量、开放 3 个滑块</span></div><select class="input" id="viz-section-filter"><option value="all">全部章节与小节</option>${sections.map(s => `<option value="${s.id}" ${s.id === ui.vizSectionFilter ? 'selected' : ''}>${esc(s.chapterTitle)} / ${esc(s.title)}</option>`).join('')}</select></div>
      <div class="pv-manage-grid">${visible.map(model => {
        const point = P(model.pointId);
        const release = releases.find(r => r.modelId === model.id);
        const where = sectionTitleOfPoint(point);
        return `<article class="pv-model-card ${release ? 'released' : ''}">
          <div class="pv-model-meta"><span>${esc(where.section)}</span><span>教材 P${point?.page || '—'}</span>${release ? '<span class="badge success">学生可见</span>' : '<span class="badge">未发放</span>'}</div>
          <h3>${esc(point?.title || model.title)}</h3><p>${esc(model.title)}</p>
          <div class="pv-model-formula">${esc(model.formula)}</div>
          <div class="pv-model-params">${model.variables.map(v => `<span>${esc(v.symbol)} ${esc(v.name)}</span>`).join('')}</div>
          ${release ? `<div class="pv-release-time">${esc(release.teacherName || '老师')} · ${formatDue(release.releasedAt)} 发放</div>` : '<div class="pv-release-time">学生端暂不可见，可先预览再发放</div>'}
          <div class="q-actions"><button class="btn btn-sm" data-act="viz-open" data-id="${model.id}">预览交互</button>${release ? `<button class="btn btn-sm btn-ghost" data-act="viz-withdraw" data-id="${model.id}">撤回</button>` : `<button class="btn btn-sm btn-primary" data-act="viz-release" data-id="${model.id}">发放给学生</button>`}</div>
        </article>`;
      }).join('') || '<div class="empty"><b>当前小节暂无模型</b>请选择其他课程小节</div>'}</div>
    </div>
  </div>`;
}

/** 教师课件预览弹窗：与学生端共用幻灯片渲染 */
function teacherPptModal(activePage) {
  if (!activePage) return '';
  const pages = coursewarePages();
  if (!pages.length) return '';
  const total = db.courseware.pages || pages[pages.length - 1].page;
  const current = pages.find(item => item.page === Number(activePage)) || pages[0];
  const index = pages.indexOf(current);
  const prev = pages[index - 1];
  const next = pages[index + 1];

  return `
  <div class="modal-mask">
    <div class="modal teacher-ppt-modal">
      <div class="drawer-head">
        <div>
          <h3>课件预览</h3>
          <div class="sub">${esc(db.courseware.fileName)} · 第 ${current.page} 页 / 共 ${total} 页 · 仅教师可见</div>
        </div>
        <button class="close-btn" data-act="close-teacher-ppt">×</button>
      </div>
      <div class="card-body">
        <div class="ppt-pages" style="flex-direction:row;overflow-x:auto;max-height:none;margin-bottom:12px">
          ${pages.map(item => `
            <button class="ppt-page-chip ${item.page === current.page ? 'active' : ''}" data-act="teacher-ppt-page" data-page="${item.page}">
              <b>${item.page}</b><span>${esc(item.points[0].title)}</span>
            </button>`).join('')}
        </div>
        <div class="ppt-stage">${pptSlideHtml(current, total)}</div>
        <div class="ppt-nav">
          <button class="btn btn-sm" data-act="teacher-ppt-page" data-page="${prev ? prev.page : ''}" ${prev ? '' : 'disabled'}>← 上一页</button>
          <span class="ppt-nav-hint">第 ${current.page} 页 · 已标注 ${index + 1}/${pages.length}</span>
          <button class="btn btn-sm" data-act="teacher-ppt-page" data-page="${next ? next.page : ''}" ${next ? '' : 'disabled'}>下一页 →</button>
        </div>
      </div>
    </div>
  </div>`;
}

function reviewView() {
  /* 覆盖当前课程的全部作业提交：纯客观题作业已自动判分，保留只读详情供教师查看作答 */
  const submissions = db.submissions.filter(s => {
    if (s.classId !== teacherClassId()) return false;
    const assignment = A(s.assignmentId);
    return !!assignment && assignment.mode === 'homework';
  });
  const active = ui.activeSubmissionId ? submissionOf(ui.activeSubmissionId) : null;

  const filter = ui.reviewFilter || 'pending';
  const needsReview = s => !!reviewShortQuestion(s);
  const isReviewed = s => s.status === 'reviewed';
  const pendingCount = submissions.filter(s => needsReview(s) && !isReviewed(s)).length;
  const reviewedCount = submissions.filter(s => needsReview(s) && isReviewed(s)).length;
  const autoCount = submissions.filter(s => !needsReview(s)).length;

  const visible = submissions
    .filter(s => filter === 'all' ? true
      : filter === 'pending' ? (needsReview(s) && !isReviewed(s))
      : filter === 'auto' ? !needsReview(s)
      : (needsReview(s) && isReviewed(s)))
    .sort((a, b) => {
      const p = (needsReview(a) && !isReviewed(a) ? 0 : 1) - (needsReview(b) && !isReviewed(b) ? 0 : 1);
      return p !== 0 ? p : (a.submittedAt < b.submittedAt ? 1 : -1);
    });

  const listHtml = visible.map(s => {
    const reviewed = isReviewed(s);
    const statusBadge = !needsReview(s)
      ? '<span class="badge">自动判分</span>'
      : `<span class="badge ${reviewed ? 'success' : 'ai'}">${reviewed ? '已复核' : 'AI 初评'}</span>`;
    return `
    <div class="msg clickable ${active && active.id === s.id ? 'active' : ''}" data-act="open-review" data-id="${s.id}">
      <div class="msg-head">
        <span class="avatar">${esc(s.studentName.slice(0, 1))}</span>
        <span class="msg-author">${esc(s.studentName)}</span>
        ${statusBadge}
        <span class="msg-time">${esc(s.submittedAt)}</span>
      </div>
      <div class="msg-body">得分 ${s.total} / ${s.max}</div>
    </div>`;
  }).join('');

  let detailHtml;
  if (!active) {
    detailHtml = `<div class="empty"><b>选择一名学生的提交</b>查看答案、AI 评分依据并进行复核</div>`;
  } else {
    const activeHomework = active.assignmentId ? A(active.assignmentId) : null;
    const questions = activeHomework ? activeHomework.questionIds.map(id => Q(id)).filter(Boolean) : [];
    const shortQ = reviewShortQuestion(active);
    const shortId = shortQ ? shortQ.id : null;
    const generated = shortId ? active.aiReviews?.[shortId] : null;
    const readOnly = !shortQ;

    const questionHtml = (q, index) => {
      if (q.type === 'short') {
        /* 同一作业存在多道大题时，仅第一道进入复核流程，其余按只读展示 */
        if (q.id !== shortId) {
          return `
          <div style="margin-top:18px">
            <div class="q-stem">${index + 1}. ${esc(q.stem)}</div>
            <div class="q-meta"><span>${questionTypeLabel(q)} · ${q.score} 分</span><span>·</span><span>得分 ${active.scores[q.id] || 0}</span></div>
            <div class="review-card" style="background:var(--surface-2)">
              <div class="review-head"><b>学生作答</b></div>
              <div class="review-text">${answerDisplayHtml(active.answers[q.id])}</div>
            </div>
          </div>`;
        }
        return `
        <div style="margin-top:18px">
        <div class="q-stem">大题 · ${esc(q.stem)}</div>
        <div class="q-meta"><span>${questionTypeLabel(q)} · ${q.score} 分</span><span>·</span><span>AI 建议 ${generated ? generated.score : 0} 分</span></div>
        <div class="review-card" style="background:var(--surface-2)">
          <div class="review-head"><b>学生作答</b></div>
          <div class="review-text">${answerDisplayHtml(active.answers[q.id])}</div>
        </div>
        ${generated ? `
        <div class="review-card ai">
          <div class="review-head">
            <b>🤖 AI 初评</b>
            <span class="badge ai">建议 ${generated.score} 分</span>
            ${generated.usedLLM ? '<span class="badge" style="margin-left:6px;background:#eef2ff;color:#4f46e5">AI 生成 · 仅供参考</span>' : ''}
            ${generated.usedVision ? '<span class="badge" style="margin-left:6px;background:#fff7ed;color:#c2410c">已识别手写照片</span>' : ''}
          </div>
          <div class="review-text">${esc(generated.comment).replace(/\n/g, '<br>')}</div>
        </div>
        ${latexReviewHtml(generated)}` : ''}

        <div class="divider"></div>
        <div class="grid-2" style="gap:12px">
          <div class="field" style="margin-bottom:0">
            <label>教师最终得分（满分 ${q.score}）</label>
            <input class="input" type="number" id="review-score" min="0" max="${q.score}" value="${ui.reviewDraft ? ui.reviewDraft.score : (generated ? generated.score : 0)}">
          </div>
          <div class="field" style="margin-bottom:0">
            <label>复核状态</label>
            <input class="input" value="${active.teacherReview ? '已复核 · ' + esc(active.teacherReview.reviewedAt) : '尚未复核'}" disabled>
          </div>
        </div>
        <div class="field" style="margin-top:12px">
          <label>教师评语</label>
          <textarea class="textarea" id="review-comment" style="min-height:80px">${esc(ui.reviewDraft ? ui.reviewDraft.comment : (generated ? generated.comment : ''))}</textarea>
        </div>
        <div class="quick-row">
          <span class="quick-label">快捷评分</span>
          <button class="chip-btn" data-act="quick-score" data-score="ai">采纳 AI（${generated ? generated.score : 0}）</button>
          <button class="chip-btn" data-act="quick-score" data-score="max">满分（${q.score}）</button>
          <button class="chip-btn" data-act="quick-score" data-score="zero">0 分</button>
        </div>
        <div class="quick-row">
          <span class="quick-label">常用评语</span>
          <button class="chip-btn" data-act="quick-comment" data-text="要点完整，术语准确，继续保持。">要点完整</button>
          <button class="chip-btn" data-act="quick-comment" data-text="缺少公式与推导过程，请对照课件补全。">缺少推导</button>
          <button class="chip-btn" data-act="quick-comment" data-text="适用条件说明不清，请回到课件对应页码复习。">条件不清</button>
        </div>
        <div class="q-actions">
          <button class="btn btn-primary" data-act="save-review">完成复核 · 自动下一位</button>
          ${pendingCount > 1 ? `<span class="quick-hint">还有 ${pendingCount - 1} 份待复核，保存后自动切换</span>` : ''}
        </div>
        </div>`;
      }

      /* 客观题 / 填空题：只读展示学生答案与标准答案 */
      const value = active.answers[q.id];
      const got = active.scores[q.id] || 0;
      const full = q.score || 0;
      const correct = full > 0 && got >= full;
      let answerHtml;
      if (q.type === 'single' || q.type === 'judge') {
        const options = q.type === 'judge' ? JUDGE_OPTIONS : (q.options || []);
        const raw = answerText(value).trim();
        const picked = raw === '' ? null : Number(raw);
        const studentLabel = picked !== null && options[picked] !== undefined ? options[picked] : '未作答';
        const correctLabel = options[Number(q.answer)] || '';
        const imgs = answerImages(value);
        const imgHtml = imgs.length
          ? `<br>附 ${imgs.length} 张解题过程照片：<div class="ans-imgs" style="margin-top:6px">${imgs.map((src, i) => `<span class="ans-thumb-wrap"><img class="ans-thumb" ${answerImageAttrs(src)} alt="作答图片" data-act="preview-image"><span class="ans-thumb-idx">${i + 1}</span></span>`).join('')}</div>`
          : '';
        answerHtml = `学生答案：<b>${esc(studentLabel)}</b><br>正确答案：${esc(correctLabel)}${imgHtml}`;
      } else {
        answerHtml = `${answerDisplayHtml(value)}<div class="muted" style="margin-top:6px">标准答案：${esc(q.answer || '')}</div>`;
      }
      return `
      <div style="margin-top:18px">
        <div class="q-stem">${index + 1}. ${esc(q.stem)}</div>
        <div class="q-meta"><span>${questionTypeLabel(q)} · ${full} 分</span><span>·</span><span>得分 ${got}</span></div>
        <div class="review-card">
          <div class="review-head"><b>客观题自动判分</b><span class="badge ${correct ? 'success' : 'danger'}">${correct ? '回答正确' : '回答错误'}</span></div>
          <div class="review-text">${answerHtml}</div>
        </div>
      </div>`;
    };

    detailHtml = `
      <div class="card-head">
        <div>
          <h2>${esc(active.studentName)} · ${esc((activeHomework && activeHomework.title) || '课后作业')}</h2>
          <div class="sub">提交于 ${esc(active.submittedAt)} · 总分 ${active.total} / ${active.max}</div>
        </div>
        ${readOnly
          ? '<span class="badge">自动判分 · 只读</span>'
          : `<span class="badge ${active.status === 'reviewed' ? 'success' : 'ai'}">${active.status === 'reviewed' ? '教师已复核' : '待复核'}</span>`}
      </div>
      <div class="card-body">
        ${readOnly ? '<div class="privacy-note">本作业全部为客观题，提交后已自动判分，以下为只读详情。</div>' : ''}
        ${questions.map(questionHtml).join('') || '<div class="empty">该作业暂无可展示的题目</div>'}

        ${active.teacherReview ? `
        <div class="review-card teacher" style="margin-top:14px">
          <div class="review-head"><b>✅ 教师复核结果</b><span class="badge success">${active.teacherReview.score} 分</span></div>
          <div class="review-text">${esc(active.teacherReview.comment)}</div>
        </div>` : ''}
      </div>`;
  }

  const filterName = filter === 'pending' ? '待复核' : filter === 'reviewed' ? '已复核' : filter === 'auto' ? '自动判分' : '全部';
  const emptyHtml = filter === 'pending'
    ? (autoCount
      ? `<div class="empty"><b>暂无待复核记录</b>纯客观题作业已自动判分，<button class="chip-btn" data-act="review-filter" data-tab="auto">查看自动判分 ${autoCount} 份</button></div>`
      : '<div class="empty"><b>已全部复核完成</b>可切换到「已复核」或「全部」查看</div>')
    : filter === 'auto'
      ? '<div class="empty"><b>暂无自动判分记录</b>纯客观题作业提交后会出现在这里</div>'
      : filter === 'reviewed'
        ? '<div class="empty"><b>暂无已复核记录</b>完成复核后会出现在这里</div>'
        : '<div class="empty"><b>暂无记录</b>学生提交作业后会出现在这里</div>';

  return `
  <div class="notice">
    <span>🤖</span>
    <div><b>AI 只给建议，教师保留最终决定权。</b>纯客观题作业提交后自动判分，可在「自动判分」中查看只读详情；含大题的提交复核后立即同步学生端并计入班级平均分。</div>
  </div>

  <div class="review-top">
    <div class="tabs">
      <button class="tab ${filter === 'pending' ? 'active' : ''}" data-act="review-filter" data-tab="pending">待复核 ${pendingCount}</button>
      <button class="tab ${filter === 'reviewed' ? 'active' : ''}" data-act="review-filter" data-tab="reviewed">已复核 ${reviewedCount}</button>
      <button class="tab ${filter === 'auto' ? 'active' : ''}" data-act="review-filter" data-tab="auto">自动判分 ${autoCount}</button>
      <button class="tab ${filter === 'all' ? 'active' : ''}" data-act="review-filter" data-tab="all">全部 ${submissions.length}</button>
    </div>
    ${pendingCount ? `<button class="btn btn-sm btn-primary" data-act="batch-adopt-reviews">一键采纳 AI 并复核 ${pendingCount} 份</button>` : ''}
  </div>

  <div class="master-detail">
    <div class="card">
      <div class="card-head"><h2>${filterName}作业</h2><span class="badge">${visible.length} 份</span></div>
      <div class="card-body">
        ${listHtml ? `<div class="msg-list">${listHtml}</div>` : emptyHtml}
      </div>
    </div>
    <div class="card">${detailHtml}</div>
  </div>`;
}

function qaTabsHtml(active) {
  const courseId = db.courseId;
  const classId = teacherClassId();
  const aiCount = (db.aiQuestions || []).filter(q => q.courseId === courseId && q.classId === classId).length;
  const privateCount = db.messages.filter(m => m.courseId === courseId && m.classId === classId && m.visibility === 'private').length;
  const publicCount = db.messages.filter(m => m.courseId === courseId && m.classId === classId && m.visibility === 'public').length;
  const summaryCount = aiCount + privateCount + publicCount;
  const tab = (key, label, count) => `<button class="tab ${active === key ? 'active' : ''}" data-act="qa-tab" data-tab="${key}">${label}${count != null ? ` ${count}` : ''}</button>`;
  return `<div class="tabs" style="max-width:560px;margin-bottom:16px">
    ${tab('summary', '汇总', summaryCount)}
    ${tab('private', '学生私信', privateCount)}
    ${tab('public', '问答广场', publicCount)}
    ${tab('ai', 'AI 提问', aiCount)}
  </div>`;
}

function qaSummaryView() {
  const data = qaSummaryData();
  const rows = data.rows;

  const rowsHtml = rows.map((row, index) => {
    const hot = (row.askStudentCount + row.wrongStudents) >= 3 || index < 3;
    return `
    <div class="ws-row ${hot ? 'priority' : ''}">
      <span class="ws-rank">${index + 1}</span>
      <div class="ws-main">
        <div class="ws-title">
          <b>${esc(row.point.title)}</b>
          <span>课件第 ${row.point.page} 页</span>
          ${row.askStudentCount > 0 ? `<span class="badge ai">${row.askStudentCount} 人问 · ${row.askCount} 次</span>` : ''}
          ${row.wrongStudents > 0 ? `<span class="badge danger">${row.wrongStudents} 人错 · ${row.wrong} 次</span>` : ''}
          ${row.rate > 0 ? `<span class="badge">错误率 ${row.rate}%</span>` : ''}
        </div>
        ${row.stems && row.stems.length ? `<div class="ws-stems">${row.stems.map(stem => `<span>${esc(stem.length > 40 ? stem.slice(0, 40) + '…' : stem)}</span>`).join('')}</div>` : ''}
      </div>
      <div class="ws-actions">
        <button class="btn btn-sm ${inReviewList(row.id) ? 'btn-primary' : 'btn-ghost'}" data-act="toggle-review-point" data-id="${row.id}">${inReviewList(row.id) ? '已加入讲评' : '加入讲评'}</button>
        <button class="btn btn-sm btn-ghost" data-act="open-point" data-id="${row.id}">查看知识点</button>
      </div>
    </div>`;
  }).join('');

  const footHint = [];
  if (data.pendingMessages > 0) footHint.push(`${data.pendingMessages} 条提问待回答`);
  if (data.pendingAi > 0) footHint.push(`${data.pendingAi} 条 AI 提问待讲评`);
  if (data.unlinked > 0) footHint.push(`${data.unlinked} 条提问未关联知识点`);

  return `
  <div class="notice">
    <span>📊</span>
    <div><b>知识点提问与错题汇总</b>：把学生私信、问答广场、AI 提问按知识点合并，同时关联本班错题人数，快速定位「问得多、错得多」的共性难点，优先安排课堂讲评。</div>
  </div>
  ${qaTabsHtml('summary')}

  <div class="grid-4" style="margin-bottom:16px">
    <div class="metric"><div class="label">总提问数</div><div class="value">${data.totalAsks}</div></div>
    <div class="metric"><div class="label">提问学生</div><div class="value">${data.askStudents}</div></div>
    <div class="metric"><div class="label">涉及知识点</div><div class="value">${rows.length}</div></div>
    <div class="metric"><div class="label">错题知识点</div><div class="value">${data.wrongPointCount}</div></div>
  </div>
  ${footHint.length ? `<div class="sub" style="margin:-8px 0 16px">${footHint.join(' · ')}</div>` : ''}

  <div class="card">
    <div class="card-head"><h2>按知识点汇总</h2><span class="badge">${rows.length} 个知识点</span></div>
    <div class="card-body">
      ${rowsHtml || '<div class="empty">暂无提问与错题数据，学生作答或提问后这里会自动汇总</div>'}
    </div>
  </div>`;
}

function aiQuestionsView() {
  const list = (db.aiQuestions || []).filter(q => q.courseId === db.courseId && q.classId === teacherClassId());
  const active = ui.activeAiQuestionId ? list.find(q => q.id === ui.activeAiQuestionId) : null;
  const reviewedCount = list.filter(q => q.reviewed).length;
  const students = new Set(list.map(q => q.studentId)).size;

  const counts = {};
  list.forEach(q => {
    if (q.knowledgeId) counts[q.knowledgeId] = (counts[q.knowledgeId] || 0) + 1;
  });
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4);

  const listHtml = list.map(q => {
    const point = q.knowledgeId ? P(q.knowledgeId) : null;
    return `
    <div class="msg clickable ${active && active.id === q.id ? 'active' : ''}" data-act="open-ai-question" data-id="${q.id}">
      <div class="msg-head">
        <span class="avatar anon">匿</span>
        <span class="msg-author">匿名同学</span>
        <span class="badge ${q.reviewed ? 'success' : 'ai'}">${q.reviewed ? '已讲评' : '待讲评'}</span>
        <span class="msg-time">${esc(q.createdAt)}</span>
      </div>
      <div class="msg-body">${esc(q.question)}</div>
      <div class="msg-foot">
        ${point ? `<div class="msg-link">知识点 · ${esc(point.title)} · 第 ${point.page} 页</div>` : '<span></span>'}
        <button class="btn btn-sm ${q.reviewed ? 'btn-ghost' : 'btn-primary'}" data-act="toggle-ai-reviewed" data-id="${q.id}">
          ${q.reviewed ? '改回待讲评' : '一键已讲评'}
        </button>
      </div>
    </div>`;
  }).join('');

  let detailHtml;
  if (!active) {
    detailHtml = `<div class="empty"><b>选择一条 AI 提问</b>查看学生问了什么、AI 如何依据课件回答</div>`;
  } else {
    const point = active.knowledgeId ? P(active.knowledgeId) : null;
    detailHtml = `
    <div class="card-head">
      <div>
        <h2>学生向 AI 的提问</h2>
        <div class="sub">匿名同学 · ${esc(active.createdAt)}</div>
      </div>
      <span class="badge ${active.reviewed ? 'success' : 'ai'}">${active.reviewed ? '已讲评' : '待讲评'}</span>
    </div>
    <div class="card-body">
      <div class="review-text" style="font-weight:500">${esc(active.question)}</div>
      <div class="answer" style="margin-top:12px"><b>AI 回答</b>${esc(active.answer)}</div>
      ${point ? `
        <div class="q-actions">
          <button class="btn btn-sm" data-act="open-point" data-id="${active.knowledgeId}">查看课件第 ${point.page} 页</button>
        </div>` : ''}
      <div class="q-actions">
        <button class="btn btn-sm ${active.reviewed ? 'btn-ghost' : 'btn-primary'}" data-act="toggle-ai-reviewed" data-id="${active.id}">
          ${active.reviewed ? '标记为待讲评' : '一键已讲评'}
        </button>
      </div>
    </div>`;
  }

  return `
  <div class="notice">
    <span>🤖</span>
    <div><b>这里汇总学生向 AI 助教提出的问题</b>，用于发现共性难点、安排课堂讲评。为保护学生隐私，提问均以匿名展示。</div>
  </div>
  ${qaTabsHtml('ai')}

  <div class="grid-4" style="margin-bottom:16px">
    <div class="metric"><div class="label">AI 提问总数</div><div class="value">${list.length}</div></div>
    <div class="metric"><div class="label">涉及学生</div><div class="value">${students}</div></div>
    <div class="metric"><div class="label">已讲评</div><div class="value">${reviewedCount}</div></div>
    <div class="metric"><div class="label">待讲评</div><div class="value">${list.length - reviewedCount}</div></div>
  </div>

  <div class="card" style="margin-bottom:16px">
    <div class="card-head"><h2>高频提问知识点</h2><span class="badge">Top ${ranked.length}</span></div>
    <div class="card-body">
      ${ranked.length
        ? `<div class="tag-row">${ranked.map(([pid, count]) => P(pid)
            ? `<button class="chip-btn" data-act="open-point" data-id="${pid}">${esc(P(pid).title)} · ${count} 次</button>`
            : '').join('')}</div>`
        : '<div class="empty">还没有提问数据</div>'}
    </div>
  </div>

  <div class="master-detail">
    <div class="card">
      <div class="card-head"><h2>提问列表</h2><span class="badge">${list.length} 条</span></div>
      <div class="card-body">
        ${listHtml ? `<div class="msg-list">${listHtml}</div>` : '<div class="empty"><b>暂无提问</b>学生在 AI 问答页提问后会汇总到这里</div>'}
      </div>
    </div>
    <div class="card">${detailHtml}</div>
  </div>`;
}

function qaView() {
  if (ui.qaTab === 'summary') return qaSummaryView();
  if (ui.qaTab === 'ai') return aiQuestionsView();

  const isPrivate = ui.qaTab === 'private';
  const aiCount = (db.aiQuestions || []).filter(q => q.courseId === db.courseId && q.classId === teacherClassId()).length;
  const list = db.messages.filter(m => m.courseId === db.courseId && m.classId === teacherClassId() && (isPrivate ? m.visibility === 'private' : m.visibility === 'public'));
  const active = ui.activeMessageId ? list.find(m => m.id === ui.activeMessageId) : null;

  const listHtml = list.map(m => {
    const answerCount = messageAnswers(m).length;
    const pending = !answerCount;
    return `
    <div class="msg clickable ${active && active.id === m.id ? 'active' : ''}" data-act="open-message" data-id="${m.id}">      <div class="msg-head">
        <span class="avatar ${m.visibility === 'public' ? 'anon' : ''}">${m.visibility === 'public' ? '匿' : esc(m.authorName.slice(0, 1))}</span>
        <span class="msg-author">${m.visibility === 'public' ? '匿名同学' : esc(m.authorName)}</span>
        ${m.addressedToName ? `<span class="badge">请教 ${esc(m.addressedToName)}</span>` : ''}
        <span class="badge ${pending ? 'warning' : 'success'}">${pending ? '待回答' : (isPrivate ? '已回答' : `${answerCount} 条回答`)}</span>
        <span class="msg-time">${esc(m.createdAt)}</span>
      </div>
      <div class="msg-body">${esc(m.body)}</div>
      ${m.questionId ? `<div class="msg-link">关联题目 · Q${db.questions.findIndex(q => q.id === m.questionId) + 1}</div>` : ''}
    </div>`;
  }).join('');

  let detailHtml;
  if (!active) {
    detailHtml = `<div class="empty"><b>选择一条提问</b>查看详情并参与回答</div>`;
  } else {
    const activeAnswers = messageAnswers(active);
    const isPublic = active.visibility === 'public';
    const answersHtml = activeAnswers.map(a => {
      const isTeacher = a.authorRole === 'teacher';
      const name = isTeacher ? (a.authorName || '老师') : '匿名同学';
      return `<div class="answer" style="margin-top:14px">
        <b>${esc(name)}<span class="badge ${isTeacher ? 'brand' : ''}">${isTeacher ? '教师' : '同学'}</span>${a.createdAt ? `<span>· ${esc(a.createdAt)}</span>` : ''}</b>
        ${esc(a.body)}
      </div>`;
    }).join('');
    detailHtml = `
      <div class="card-head">
        <div>
          <h2>${isPublic ? '匿名公开提问' : '学生私信'}</h2>
          <div class="sub">${esc(active.createdAt)}${active.anonymous ? ' · 已获学生授权公开' : ' · 仅双方可见'}${active.addressedToName ? ` · 请教 ${esc(active.addressedToName)}` : ''}</div>
        </div>
        <span class="badge ${isPublic ? 'ai' : 'brand'}">${isPublic ? '问答广场' : '私信'}</span>
      </div>
      <div class="card-body">
        <div class="msg-body" style="font-size:13.5px">${esc(active.body)}</div>
        ${active.questionId ? `
          <div class="privacy-note" style="margin-top:10px">
            <span>🔗</span><div>关联题目：${esc(Q(active.questionId)?.stem || '')}</div>
          </div>` : ''}

        ${answersHtml || `<div class="answer pending" style="margin-top:14px"><b>暂无回答</b>${isPublic ? '老师和同学都可以参与解答' : '回复后仅提问学生可见'}</div>`}
        ${isPublic || !active.answer ? `
          <div class="field" style="margin-top:16px">
            <label>${isPublic ? '参与回答' : '回复学生'}</label>
            <textarea class="textarea reply-input" id="reply-input-${active.id}" data-message-id="${active.id}" placeholder="${isPublic ? '结合课件补充解法或回答思路，内容将对全班可见' : '结合课件内容回答，回答后学生端会立即同步'}"></textarea>
            <div class="form-hint">${isPublic ? '你将以教师身份实名回答；学生参与回答时保持匿名，请避免提及提问学生的身份信息。' : '私信内容仅学生本人可见，不会出现在问答广场。'}</div>
          </div>
          <button class="btn btn-primary" data-act="send-reply" data-id="${active.id}">${isPublic ? '发布回答' : '发送回答'}</button>` : ''}

        ${!isPublic && active.answer ? `<div class="q-actions"><button class="btn btn-sm" data-act="reopen-reply" data-id="${active.id}">修改回答</button></div>` : ''}
      </div>`;
  }

  return `
  <div class="notice">
    <span>🔒</span>
    <div><b>隐私与协作：</b>学生可勾选「匿名公开」把问题分享到课程问答广场。公开问题由师生共同回答，教师实名、学生匿名；姓名、头像和学号不会出现在学生公共发言中。</div>
  </div>
  ${qaTabsHtml(isPrivate ? 'private' : 'public')}
  <div class="master-detail">
    <div class="card">
      <div class="card-head"><h2>${isPrivate ? '私信收件箱' : '公开问答'}</h2><span class="badge">${list.length} 条</span></div>
      <div class="card-body">
        ${listHtml ? `<div class="msg-list">${listHtml}</div>` : `<div class="empty"><b>暂无内容</b>${isPrivate ? '学生私信后会显示在这里' : '学生公开提问后，师生都可以参与回答'}</div>`}
      </div>
    </div>
    <div class="card">${detailHtml}</div>
  </div>`;
}

function liveView() {
  const quizzes = db.assignments.filter(a => a.mode === 'quiz').slice().reverse();
  const subsAll = db.submissions.filter(s => s.courseId === db.courseId && s.classId === teacherClassId());
  const time = new Date().toLocaleTimeString('zh-CN', { hour12: false });

  const cards = quizzes.map(a => {
    const subs = subsAll.filter(s => s.assignmentId === a.id);
    const rows = a.questionIds.map((qid, index) => {
      const q = Q(qid);
      const values = subs.map(s => s.answers[qid]).filter(v => answerHasContent(v));
      const total = values.length;
      const withPhoto = values.filter(v => answerImages(v).length).length;
      const objective = q.type === 'single' || q.type === 'judge';
      const optionList = q.options && q.options.length ? q.options : JUDGE_OPTIONS;
      const letter = q.type === 'single' ? String.fromCharCode(65 + q.answer)
        : q.type === 'judge' ? optionList[q.answer]
          : q.type === 'fill' ? String(q.answer) : '—';
      const correct = objective
        ? values.filter(v => Number(answerText(v)) === q.answer).length
        : q.type === 'fill' ? values.filter(v => fillAnswerCorrect(q, v)).length : 0;
      const rate = total ? Math.round((correct / total) * 100) : 0;
      const dist = objective ? optionList.map((opt, i) => {
        const n = values.filter(v => Number(answerText(v)) === i).length;
        const pct = total ? Math.round((n / total) * 100) : 0;
        return `<div class="dist-row">
          <span class="dist-key ${i === q.answer ? 'ok' : ''}">${q.type === 'judge' ? (i === 0 ? '✓' : '✗') : String.fromCharCode(65 + i)}</span>
          <div class="dist-bar"><i class="${i === q.answer ? 'ok' : ''}" style="width:${pct}%"></i></div>
          <span class="dist-val">${n} 人</span>
        </div>`;
      }).join('') : '';

      return `
      <div class="live-q">
        <div class="live-q-head">
          <div style="min-width:0">
            <div class="q-stem">Q${index + 1} ${esc(q.stem)}</div>
            <div class="q-meta">
              <span>${total} 人作答</span><span>·</span>
              <span>答对 ${correct} 人</span><span>·</span>
              <span>正确答案 ${letter}</span><span>·</span>
              <span>${P(q.knowledgeId) ? `课件第 ${P(q.knowledgeId).page} 页` : '课堂新建'}</span>${withPhoto ? `<span>·</span><span>📷 附照片 ${withPhoto} 人</span>` : ''}
            </div>
          </div>
          <div class="live-rate ${rate >= 60 ? 'ok' : 'low'}"><b>${rate}%</b><small>正答率</small></div>
        </div>
        ${dist ? `<div class="dist">${dist}</div>` : ''}
      </div>`;
    }).join('');

    return `
    <div class="card">
      <div class="card-head">
        <div><h2>${esc(a.title)}</h2><div class="sub">${esc(a.publishedAt || '未记录时间')} 发布 · ${a.questionIds.length} 题 · 满分 ${totalScore(a.questionIds)} 分</div></div>
        <span class="badge brand">${subs.length} 人已提交</span>
      </div>
      <div class="card-body">${rows}</div>
    </div>`;
  }).join('');

  return `
  <div class="page-head">
    <div>
      <h1>课上问答 · 实时正答率</h1>
      <p>按老师每次发布分场展示；学生提交后，正答率与选项分布会随页面刷新同步更新</p>
    </div>
    <span class="badge success">🔄 每 4 秒自动刷新</span>
  </div>
  ${cards || '<div class="empty"><b>还没有课堂题目</b>去课件工坊把题目发布为课堂问答</div>'}
  <div class="privacy-note" style="margin-top:12px"><span>⏱</span><div>页面更新于 ${time}，数据来自本课程学生提交记录。</div></div>`;
}

function analyticsView() {
  const data = analyticsData();
  const qaData = qaSummaryData();

  const radarItems = data.radarItems || [];
  const masteryBarsHtml = radarItems.map(row => {
    if (row.tested === false) {
      return `
      <div class="bar-row untested">
        <span>${esc(row.title)}</span>
        <span class="bar-track"><span class="bar-fill untested" style="width:0%"></span></span>
        <span class="val">未测</span>
      </div>`;
    }
    const cls = row.rate < 50 ? 'verylow' : row.rate < 75 ? 'low' : '';
    return `
      <div class="bar-row">
        <span>${esc(row.title)}</span>
        <span class="bar-track"><span class="bar-fill ${cls}" style="width:${row.rate}%"></span></span>
        <span class="val">${row.rate}%</span>
      </div>`;
  }).join('');

  const weakCount = radarItems.filter(r => r.tested && r.rate < 50).length;
  const midCount = radarItems.filter(r => r.tested && r.rate >= 50 && r.rate < 75).length;
  const strongCount = radarItems.filter(r => r.tested && r.rate >= 75).length;
  const untestedCount = radarItems.filter(r => r.tested === false).length;
  const testedCount = radarItems.length - untestedCount;
  let masteryCardBody;
  if (!radarItems.length) {
    masteryCardBody = '<div class="empty">暂无知识点数据</div>';
  } else if (radarItems.length >= 3) {
    masteryCardBody = `
      <div class="radar-wrap">${radarChartSvg(radarItems)}</div>
      <div class="radar-legend">
        <span class="lg weak"><i></i>薄弱 ${weakCount}</span>
        <span class="lg mid"><i></i>待巩固 ${midCount}</span>
        <span class="lg strong"><i></i>扎实 ${strongCount}</span>
        <span class="lg untested"><i></i>未测 ${untestedCount}</span>
      </div>
      <div class="divider"></div>
      <div class="radar-bars-title">各知识点掌握率明细（共 ${radarItems.length} 个，已测 ${testedCount} 个）</div>
      ${masteryBarsHtml}`;
  } else {
    masteryCardBody = masteryBarsHtml || '<div class="empty">暂无作答数据</div>';
  }

  const errorHtml = data.errors.map(e => `
    <div class="error-row">
      <div>
        <b>${esc(e.title)}</b>
        <span>${esc(e.pointTitle)} · 第 ${e.page} 页</span>
      </div>
      <span class="badge danger">${e.count} 人错</span>
    </div>`).join('');

  const questionRows = qaData.rows
    .filter(row => row.askCount > 0)
    .sort((a, b) => b.askStudentCount - a.askStudentCount || b.askCount - a.askCount);
  const questionRowsHtml = questionRows.map((row, index) => `
    <div class="ws-row ${index < 3 ? 'priority' : ''}">
      <span class="ws-rank">${index + 1}</span>
      <div class="ws-main">
        <div class="ws-title">
          <b>${esc(row.point.title)}</b>
          <span>课件第 ${row.point.page} 页</span>
          <span class="badge ai">${row.askStudentCount} 人问 · ${row.askCount} 次</span>
          ${index < 3 ? '<span class="badge ai">高频提问</span>' : ''}
        </div>
        <div class="ws-source">私信 ${row.privateCount} · 问答广场 ${row.publicCount} · AI 提问 ${row.aiCount}</div>
        ${row.askStems.length ? `<div class="ws-stems">${row.askStems.map(stem => `<span>提问：${esc(stem.length > 44 ? stem.slice(0, 44) + '…' : stem)}</span>`).join('')}</div>` : ''}
      </div>
      <div class="ws-actions">
        <button class="btn btn-sm btn-ghost" data-act="open-point" data-id="${row.id}">查看知识点</button>
      </div>
    </div>`).join('');

  const wrongPointsHtml = data.wrongPoints.map((row, index) => `
    <div class="ws-row ${index < 3 ? 'priority' : ''}">
      <span class="ws-rank">${index + 1}</span>
      <div class="ws-main">
        <div class="ws-title">
          <b>${esc(row.title)}</b>
          <span>课件第 ${row.page} 页</span>
          <span class="badge danger">${row.students} 人 · ${row.wrong} 次错</span>
          <span class="badge">错误率 ${row.rate}%</span>
          ${index < 3 ? '<span class="badge warning">建议优先讲评</span>' : ''}
        </div>
        <div class="ws-stems">${row.stems.map(stem => `<span>错题：${esc(stem.length > 44 ? stem.slice(0, 44) + '…' : stem)}</span>`).join('')}</div>
      </div>
      <div class="ws-actions">
        <button class="btn btn-sm ${inReviewList(row.id) ? 'btn-primary' : 'btn-ghost'}" data-act="toggle-review-point" data-id="${row.id}">${inReviewList(row.id) ? '已加入讲评' : '加入讲评'}</button>
        <button class="btn btn-sm btn-ghost" data-act="open-point" data-id="${row.id}">查看知识点</button>
      </div>
    </div>`).join('');

  const unlinkedHtml = qaData.unlinkedItems.length ? `
    <div class="analytics-unlinked">
      <div class="analytics-unlinked-head"><b>未关联知识点的提问</b><span class="badge">${qaData.unlinkedItems.length} 条</span></div>
      ${qaData.unlinkedItems.slice(0, 6).map(item => `
        <div class="analytics-unlinked-row">
          <span class="badge">${esc(item.source)}</span>
          <span>${esc(item.text.length > 72 ? item.text.slice(0, 72) + '…' : item.text)}</span>
          <small>${esc(item.createdAt || '')}</small>
        </div>`).join('')}
      ${qaData.unlinkedItems.length > 6 ? `<div class="form-hint">另有 ${qaData.unlinkedItems.length - 6} 条，可在「私信与广场」中查看</div>` : ''}
    </div>` : '';

  const reviewItems = currentReviewList();
  const reviewHtml = reviewItems.map((item, index) => `
    <div class="ws-row">
      <span class="ws-rank">${index + 1}</span>
      <div class="ws-main">
        <div class="ws-title">
          <b>${esc(item.title)}</b>
          <span>课件第 ${item.page} 页</span>
          <span class="badge danger">${item.students} 人 · ${item.wrong} 次错</span>
          <span class="badge">错误率 ${item.rate}%</span>
        </div>
        <div class="ws-stems">
          ${(item.stems || []).map(stem => `<span>${esc(stem.length > 40 ? stem.slice(0, 40) + '…' : stem)}</span>`).join('')}
        </div>
      </div>
      <div class="ws-actions">
        <button class="btn btn-sm btn-primary" data-act="open-review-point" data-id="${item.pointId}">课堂展示</button>
        <button class="btn btn-sm btn-ghost" data-act="remove-review-point" data-id="${item.pointId}">移出</button>
      </div>
    </div>`).join('');

  const activeReview = reviewItems.find(item => item.pointId === ui.reviewPointId);
  const reviewOverlay = activeReview ? `
    <div class="modal-mask">
      <div class="modal review-modal">
        <div class="card-head">
          <div>
            <h2>课堂讲评 · ${esc(activeReview.title)}</h2>
            <div class="sub">课件第 ${activeReview.page} 页 · ${activeReview.students} 人错 · ${activeReview.wrong} 次错 · 错误率 ${activeReview.rate}%</div>
          </div>
          <button class="btn btn-sm btn-ghost" data-act="close-review-point">关闭</button>
        </div>
        <div class="card-body">
          <div class="review-hint">建议：先带学生回到课件第 ${activeReview.page} 页回顾定义与适用条件，再请做错的同学上台重做下面这些题。</div>
          <div class="review-stems">
            ${(activeReview.stems || []).map((stem, index) => `<div class="review-stem"><span>Q${index + 1}</span><b>${esc(stem)}</b></div>`).join('')}
          </div>
          <div class="q-actions">
            <button class="btn btn-primary" data-act="open-point" data-id="${activeReview.pointId}">打开课件知识点</button>
            <button class="btn btn-ghost" data-act="remove-review-point" data-id="${activeReview.pointId}">移出讲评清单</button>
          </div>
        </div>
      </div>
    </div>` : '';

  const recentHtml = data.recent.map(s => `
    <tr class="clickable" data-act="open-review" data-id="${esc(s.id)}" title="查看该学生的作答详情">
      <td>${esc(s.studentName)}</td>
      <td>${esc(A(s.assignmentId)?.title || '')}</td>
      <td class="num">${s.total} / ${s.max}</td>
      <td>${s.status === 'reviewed' ? '<span class="badge success">已复核</span>' : s.status === 'ai_reviewed' ? '<span class="badge ai">AI 初评</span>' : '<span class="badge">自动判分</span>'}</td>
      <td class="num">${esc(s.submittedAt)}</td>
      <td class="num">查看 ›</td>
    </tr>`).join('');

  return `
  <div class="grid-4" style="margin-bottom:16px">
    <div class="metric">
      <div class="label">班级提交率</div>
      <div class="value">${data.submitRate}<small>%</small></div>
      <div class="delta">${data.submitted} / ${data.classSize} 人已提交</div>
    </div>
    <div class="metric">
      <div class="label">平均得分率</div>
      <div class="value">${data.avgRate}<small>%</small></div>
      <div class="delta">仅统计学生实际提交</div>
    </div>
    <div class="metric">
      <div class="label">客观题正确率</div>
      <div class="value">${data.correctRate}<small>%</small></div>
      <div class="delta">${data.correctCount} / ${data.objectiveCount} 次作答正确</div>
    </div>
    <div class="metric">
      <div class="label">待复核份数</div>
      <div class="value">${data.pendingReview}</div>
      <div class="delta">AI 已初评，等待教师确认</div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head">
        <div><h2>知识点掌握度</h2><div class="sub">雷达图覆盖课程全部知识点，灰色为暂无作答数据</div></div>
        <span class="badge">${radarItems.length} 个知识点（已测 ${testedCount}）</span>
      </div>
      <div class="card-body">${masteryCardBody}</div>
    </div>

    <div class="card">
      <div class="card-head">
        <div><h2>共性问题</h2><div class="sub">错误人数最多的题目</div></div>
        <span class="badge warning">建议课堂讲评</span>
      </div>
      <div class="card-body">${errorHtml || '<div class="empty">暂无错题</div>'}</div>
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head">
      <div><h2>提问与错题汇总 · 下节课讲评</h2><div class="sub">同一板块分区展示：提问区看学生问什么，错题区看哪些知识点错得多</div></div>
      <div class="tag-row">
        <span class="badge ai">${qaData.totalAsks} 条提问</span>
        <span class="badge ${data.wrongPoints.length ? 'danger' : 'success'}">${data.wrongPoints.length} 个错题知识点</span>
      </div>
    </div>
    <div class="card-body">
      <div class="analytics-split">
        <section class="analytics-pane analytics-questions">
          <div class="analytics-pane-head">
            <div><h3>提问汇总</h3><p>私信、问答广场和 AI 提问按提问热度独立排序</p></div>
            <span class="badge ai">${questionRows.length} 个知识点</span>
          </div>
          <div class="tag-row analytics-qa-summary">
            <span class="badge">学生私信 ${qaData.privateTotal}</span>
            <span class="badge">问答广场 ${qaData.publicTotal}</span>
            <span class="badge">AI 提问 ${qaData.aiTotal}</span>
            ${qaData.pendingMessages ? `<span class="badge warning">${qaData.pendingMessages} 条待回答</span>` : ''}
            ${qaData.pendingAi ? `<span class="badge warning">${qaData.pendingAi} 条 AI 提问待讲评</span>` : ''}
          </div>
          ${questionRowsHtml || unlinkedHtml ? questionRowsHtml + unlinkedHtml : '<div class="empty">暂无提问，学生提问后会在这里汇总</div>'}
        </section>
        <section class="analytics-pane analytics-wrongs">
          <div class="analytics-pane-head">
            <div><h3>错题汇总</h3><p>按错题人数、次数和错误率独立排序</p></div>
            <span class="badge danger">${data.wrongPoints.length} 个知识点</span>
          </div>
          ${wrongPointsHtml || '<div class="empty">暂无错题数据，学生作答后在这里汇总</div>'}
        </section>
      </div>
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head">
      <div><h2>下节课讲评清单</h2><div class="sub">从错题汇总加入，课堂上一键展示题目与错误率</div></div>
      <div class="tag-row">
        <span class="badge ${reviewItems.length ? 'warning' : 'success'}">${reviewItems.length} 个知识点</span>
        ${reviewItems.length ? '<button class="btn btn-sm btn-ghost" data-act="clear-review-list">清空</button>' : ''}
      </div>
    </div>
    <div class="card-body">
      ${reviewHtml || '<div class="empty">还没有加入讲评清单，在下方错题汇总点「加入讲评」</div>'}
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h2>最近提交</h2><span class="badge">${data.recent.length} 条</span></div>
    <div class="card-body" style="padding:0 18px">
      <table class="table">
        <thead><tr><th>学生</th><th>任务</th><th>得分</th><th>状态</th><th>提交时间</th><th></th></tr></thead>
        <tbody>${recentHtml}</tbody>
      </table>
    </div>
  </div>
  ${reviewOverlay}`;
}

/* ---------------- 试卷批注 ---------------- */

function examView() {
  const papers = (db.examPapers || []).filter(p => p.classId === teacherClassId());
  const active = ui.activeExamId ? papers.find(p => p.id === ui.activeExamId) : null;
  const gen = ui.examGen;

  const stepsHtml = EXAM_STEPS.map((label, i) => {
    let cls = '';
    let mark = '';
    if (gen) {
      if (i < gen.step) { cls = 'done'; mark = '✓'; }
      else if (i === gen.step) { cls = 'active'; mark = '·'; }
    } else {
      cls = 'done';
      mark = '✓';
    }
    return `<div class="gen-step ${cls}"><span class="dot">${mark}</span>${esc(label)}</div>`;
  }).join('');

  const cardsHtml = papers.map(paper => {
    const score = paper.items.reduce((sum, item) => sum + item.score, 0);
    const max = paper.items.reduce((sum, item) => sum + item.max, 0);
    const rate = max ? Math.round((score / max) * 100) : 0;
    return `
    <div class="card exam-paper ${active && active.id === paper.id ? 'active' : ''}" data-act="open-exam" data-id="${paper.id}">
      <div class="card-head">
        <div>
          <h2>${esc(paper.title)}</h2>
          <div class="sub">${esc(paper.fileName)} · ${esc(paper.uploadedAt)}</div>
        </div>
        <span class="badge ${paper.status === 'confirmed' ? 'success' : 'warning'}">${paper.status === 'confirmed' ? '已确认' : '待批注'}</span>
      </div>
      <div class="card-body">
        <div class="q-meta"><span>${esc(paper.studentName)}</span><span>·</span><span>${paper.items.length} 题</span><span>·</span><span>满分 ${max}</span></div>
        <div class="exam-score-line"><b>${score}</b><small>/ ${max}</small><span>得分率 ${rate}%</span></div>
        <div class="exam-hint">${paper.status === 'confirmed' ? '教师已确认批注，可投屏讲评' : 'AI 已逐题批注，等待教师核对'}</div>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="notice">
    <span>🗂</span>
    <div><b>老师可上传整份试卷，AI 自动切题并逐题批注。</b>批注保留课件页码与原文，教师核对确认后才发布讲评。</div>
  </div>

  <div class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div><h2>上传整套试卷</h2><div class="sub">支持 PDF、图片、Word，AI 自动识别题号与知识点</div></div>
      ${gen ? '<span class="badge ai">AI 批注中</span>' : '<span class="badge">AI 生成</span>'}
    </div>
    <div class="card-body">
      <div class="upload-zone" data-act="open-exam-upload">
        <div class="upload-ico">PDF</div>
        <div class="upload-text">
          <b>点击上传整份试卷</b>
          <span>系统将自动识别版面、切分题目，并对照课件生成分数与批注</span>
        </div>
      </div>
      <input type="file" id="exam-input" accept=".pdf,.png,.jpg,.jpeg,.docx" style="display:none">
      <div class="gen-steps" style="margin-top:14px">${stepsHtml}</div>
    </div>
  </div>

  ${papers.length ? `<div class="grid-2" style="margin-bottom:16px">${cardsHtml}</div>` : '<div class="empty" style="margin-bottom:16px"><b>还没有上传试卷</b>上传后 AI 会给出一份逐题批注</div>'}

  ${examWrongSummary()}

  ${active ? examDetail(active) : `
  <div class="card">
    <div class="empty"><b>选择一份试卷</b>查看 AI 逐题批注，核对分数后发布讲评</div>
  </div>`}`;
}

function examDetail(paper) {
  const score = paper.items.reduce((sum, item) => sum + item.score, 0);
  const max = paper.items.reduce((sum, item) => sum + item.max, 0);
  const rate = max ? Math.round((score / max) * 100) : 0;
  const pending = paper.status !== 'confirmed';
  const wrongCount = paper.items.filter(item => item.score < item.max).length;

  const itemsHtml = paper.items.map(item => {
    const point = P(item.knowledgeId);
    const cls = item.score === item.max ? 'success' : item.score === 0 ? 'danger' : 'warning';
    const typeLabel = item.type === 'single' ? '选择题' : item.type === 'fill' ? '填空题' : (item.comprehensive ? '综合题' : '简答题');
    const autoLabel = item.type === 'single' ? '自动判分' : item.type === 'fill' ? '采分点判分' : 'AI 初评';
    const optionsHtml = item.type === 'single' && item.options
      ? `<div class="exam-options">${item.options.map((opt, i) => {
          const key = String.fromCharCode(65 + i);
          const ok = key === item.correctAnswer;
          const picked = key === item.studentAnswer;
          return `<span class="exam-opt ${ok ? 'ok' : ''} ${picked ? 'picked' : ''}">${key}. ${esc(opt)}</span>`;
        }).join('')}</div>`
      : '';

    return `
    <div class="exam-item">
      <div class="exam-item-head">
        <span class="q-no">第 ${item.no} 题</span>
        <span class="exam-type">${typeLabel}</span>
        <span class="badge ${cls}">${item.score} / ${item.max} 分</span>
        <span class="exam-auto">${autoLabel}</span>
        <span class="exam-point">「${esc(point?.title || '')}」· 第 ${item.page} 页</span>
      </div>
      <div class="exam-stem">${esc(item.stem)}</div>
      ${optionsHtml}
      <div class="exam-answers">
        <div class="exam-ans"><b>学生作答</b><span class="${item.score === item.max ? 'ok' : 'bad'} ${item.type === 'fill' ? 'fill' : ''}">${esc(item.studentAnswer)}</span></div>
        <div class="exam-ans"><b>参考答案</b><span class="${item.type === 'fill' ? 'fill ok' : ''}">${esc(item.correctAnswer)}</span></div>
      </div>
      <div class="review-card ai">
        <div class="review-head"><b>🤖 AI 批注</b><span class="badge ai">建议 ${item.score} 分</span></div>
        <div class="review-text">${esc(item.aiComment)}</div>
        <div class="exam-cite">课件原文 · 第 ${item.page} 页：“${esc(point?.excerpt || '')}”</div>
        ${item.type === 'fill' ? `<div class="exam-points">采分点：公式主体 3 分 · 适用条件与符号 3 分</div>` : ''}
      </div>
      ${pending ? `
        <div class="exam-edit">
          <div class="field" style="margin-bottom:0;max-width:150px">
            <label>教师核定分数</label>
            <input class="input" type="number" min="0" max="${item.max}" value="${item.score}" data-exam-score="${item.no}">
          </div>
          <div class="field" style="margin-bottom:0;flex:1">
            <label>教师补充批注</label>
            <input class="input" value="${esc(item.teacherComment || '')}" placeholder="可留空，沿用 AI 批注" data-exam-comment="${item.no}">
          </div>
        </div>` : (item.teacherComment ? `
        <div class="review-card teacher">
          <div class="review-head"><b>教师补充批注</b></div>
          <div class="review-text">${esc(item.teacherComment)}</div>
        </div>` : '')}
    </div>`;
  }).join('');

  return `
  <div class="card" id="exam-detail">
    <div class="card-head">
      <div>
        <h2>${esc(paper.title)} · 逐题批注</h2>
        <div class="sub">${esc(paper.studentName)} · ${paper.items.length} 题 · 上传于 ${esc(paper.uploadedAt)}</div>
      </div>
      <span class="badge ${pending ? 'warning' : 'success'}">${pending ? '待教师核对' : '已确认 · ' + esc(paper.confirmedAt || '')}</span>
    </div>
    <div class="card-body">
      <div class="exam-summary">
        <div class="metric"><div class="label">整卷得分</div><div class="value">${score}<small>/ ${max}</small></div><div class="delta">得分率 ${rate}%</div></div>
        <div class="metric"><div class="label">失分题数</div><div class="value">${wrongCount}</div><div class="delta">共 ${paper.items.length} 题</div></div>
        <div class="metric"><div class="label">AI 批注</div><div class="value">${paper.items.length}<small> 条</small></div><div class="delta">每条均带课件页码</div></div>
      </div>

      ${pending ? `
      <div class="batch-bar">
        <div class="batch-title">
          <b>批量批改客观题</b>
          <span>选择题 ${paper.items.filter(i => i.type === 'single').length} 题 · 填空题 ${paper.items.filter(i => i.type === 'fill').length} 题，可先统一处理再逐题微调</span>
        </div>
        <div class="batch-actions">
          <button class="btn btn-sm" data-act="batch-objective" data-mode="adopt">采纳 AI 判分</button>
          <span class="batch-add">
            <input class="input" id="batch-delta" type="number" value="1" step="1" style="width:72px">
            <button class="btn btn-sm" data-act="batch-objective" data-mode="add">统一加减分</button>
          </span>
          <button class="btn btn-sm" data-act="batch-objective" data-mode="full">客观题全部满分</button>
        </div>
      </div>` : ''}

      ${itemsHtml}

      ${pending ? `
      <div class="exam-foot">
        <span>核对后可修改分数与批注，确认后即为最终讲评稿。</span>
        <button class="btn btn-primary" data-act="confirm-exam">确认批注并发布讲评</button>
      </div>` : `
      <div class="exam-foot">
        <span>本卷批注已确认，可作为课堂讲评与个别辅导依据。</span>
        <span class="badge success">已确认</span>
      </div>`}
    </div>
  </div>`;
}

function examWrongSummary() {
  const papers = (db.examPapers || []).filter(p => p.classId === teacherClassId());
  const wrongs = [];
  papers.forEach(paper => {
    paper.items.forEach(item => {
      if (item.type === 'short' || item.score >= item.max) return;
      wrongs.push({ paper, item });
    });
  });

  if (!wrongs.length) {
    return `
    <div class="card" style="margin-bottom:16px">
      <div class="card-head">
        <div><h2>客观题错题汇总</h2><div class="sub">跨试卷汇总选择题与填空题的失分点</div></div>
        <span class="badge success">暂无失分</span>
      </div>
      <div class="card-body"><div class="empty">目前所有客观题均为满分</div></div>
    </div>`;
  }

  const groupMap = {};
  wrongs.forEach(({ paper, item }) => {
    if (!groupMap[item.knowledgeId]) {
      groupMap[item.knowledgeId] = {
        id: item.knowledgeId,
        title: P(item.knowledgeId)?.title || item.knowledgeId,
        page: item.page,
        count: 0,
        items: []
      };
    }
    groupMap[item.knowledgeId].count++;
    groupMap[item.knowledgeId].items.push({ paper, item });
  });
  const groups = Object.values(groupMap).sort((a, b) => b.count - a.count);
  const paperCount = new Set(wrongs.map(w => w.paper.id)).size;

  return `
  <div class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div><h2>客观题错题汇总</h2><div class="sub">跨试卷汇总选择题与填空题的失分点，可直接跳回知识点</div></div>
      <span class="badge danger">${wrongs.length} 道错题</span>
    </div>
    <div class="card-body">
      <div class="grid-3" style="margin-bottom:14px">
        <div class="metric"><div class="label">错题总数</div><div class="value">${wrongs.length}</div><div class="delta">选择题与填空题</div></div>
        <div class="metric"><div class="label">涉及知识点</div><div class="value">${groups.length}</div><div class="delta">按知识点聚合</div></div>
        <div class="metric"><div class="label">涉及试卷</div><div class="value">${paperCount}</div><div class="delta">共 ${papers.length} 份</div></div>
      </div>
      <div class="wrong-groups">
        ${groups.map(group => `
          <div class="wrong-group">
            <div class="wrong-group-head">
              <b>${esc(group.title)}</b>
              <span>第 ${group.page} 页 · ${group.count} 次失分</span>
              <button class="btn btn-sm btn-ghost" data-act="open-point" data-id="${group.id}">查看知识点</button>
            </div>
            <div class="wrong-tags">
              ${group.items.map(({ paper, item }) => `<span class="wrong-tag">${esc(paper.studentName)} · 第 ${item.no} 题</span>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <div class="wrong-detail-list">
        ${wrongs.map(({ paper, item }) => `
          <div class="wrong-item">
            <span class="wrong-no">第 ${item.no} 题</span>
            <span class="wrong-stem">${esc(item.stem)}</span>
            <span class="wrong-ans">学生 ${esc(item.studentAnswer)} <i>→</i> 正确 ${esc(item.correctAnswer)}</span>
            <span class="wrong-student">${esc(paper.studentName)}</span>
          </div>`).join('')}
      </div>
    </div>
  </div>`;
}

/* ---------------- 教材例题与课后习题 ---------------- */

function textbookView() {
  const tab = ui.tbTab === 'exercises' ? 'exercises' : 'examples';
  const textbook = db.textbook;
  const examples = textbook.examples;
  const exercises = textbook.exercises;
  const selected = ui.exSelected || [];
  const exDueVal = toLocalInputValue(
    ui.exDueAt && ui.exDueAt > Date.now() ? ui.exDueAt : Date.now() + 3 * 24 * 3600 * 1000
  );

  /* 习题按知识点分组，便于整组挑题 */
  const groups = [];
  const groupIndex = {};
  exercises.forEach(item => {
    if (!groupIndex[item.knowledgeId]) {
      groupIndex[item.knowledgeId] = { knowledgeId: item.knowledgeId, items: [] };
      groups.push(groupIndex[item.knowledgeId]);
    }
    groupIndex[item.knowledgeId].items.push(item);
  });
  const levels = ['基础', '提高', '综合'];
  const exTargets = ui.exTargets === null ? (teacherClassId() ? [teacherClassId()] : []) : ui.exTargets;
  const exClasses = classesOfCourse();

  const tabs = `
  <div class="tabs" style="max-width:320px;margin-bottom:16px">
    <button class="tab ${tab === 'examples' ? 'active' : ''}" data-act="tb-tab" data-tab="examples">教材例题</button>
    <button class="tab ${tab === 'exercises' ? 'active' : ''}" data-act="tb-tab" data-tab="exercises">课后习题</button>
  </div>`;

  if (tab === 'examples') {
    return tabs + `
    <div class="notice">
      <span>🔒</span>
      <div><b>教材例题只在教师端展示。</b>学生端不会出现例题与解析；你勾选下发的课后习题会与作业统一出现在学生端「课后作业」列表里，不标注来源。</div>
    </div>
    <div class="card">
      <div class="card-head">
        <div><h2>教材例题 · 含完整解析</h2><div class="sub">可用于备课、课堂讲评与个别辅导</div></div>
        <span class="badge">${examples.length} 道</span>
      </div>
      <div class="card-body">
        ${examples.map(item => `
          <div class="tb-item">
            <div class="tb-item-head">
              <b>${esc(item.title)}</b>
              <span class="badge outline">${esc(item.source)}</span>
            </div>
            <div class="tb-stem">${esc(item.stem)}</div>
            <details class="tb-solution">
              <summary>查看解析（仅教师可见）</summary>
              <div class="tb-solution-body">${esc(item.solution)}</div>
            </details>
          </div>`).join('')}
      </div>
    </div>`;
  }

  const distHtml = (db.distributed || []).filter(d => d.classId === teacherClassId()).map(dist => {
    const count = (db.exerciseSubmissions || []).filter(s => s.distId === dist.id).length;
    return `
    <div class="tb-dist">
      <div>
        <b>${esc(dist.title)}</b>
        <div class="q-meta">
          <span>${dist.exerciseIds.length} 道题</span><span>·</span>
          <span>下发 ${esc(dist.distributedAt)}</span><span>·</span>
          <span>截止 ${formatDue(dist.dueAt)}</span>
        </div>
      </div>
      <span class="badge ${count ? 'success' : 'warning'}">已提交 ${count} 人</span>
    </div>`;
  }).join('');

  return tabs + `
  <div class="notice">
    <span>📮</span>
    <div><b>学生端只显示习题本身，不展示教材例题与参考解析。</b>习题下发后会并入学生端「课后作业」列表，与 AI 出题、自拟题统一展示，不区分来源。可以按薄弱知识点智能推荐、按知识点整组勾选，或按难度批量选择后下发。</div>
  </div>

  <div class="card">
    <div class="card-head">
      <div><h2>课后习题</h2><div class="sub">${exercises.length} 道 · 已选 ${selected.length} 道</div></div>
      <div class="tag-row">
        <button class="btn btn-sm" data-act="smart-recommend-ex">🤖 智能推荐</button>
        <button class="btn btn-sm btn-ghost" data-act="select-all-ex">${selected.length === exercises.length && exercises.length ? '取消全选' : '全选'}</button>
        <button class="btn btn-sm btn-primary" data-act="distribute-exercises">下发所选（${selected.length}）</button>
      </div>
    </div>
    <div class="card-body">
      <div class="tb-filter-row">
        <span class="quick-hint">按难度批量选择</span>
        ${levels.map(level => {
          const ids = exercises.filter(e => e.difficulty === level).map(e => e.id);
          const on = ids.length > 0 && ids.every(id => selected.includes(id));
          return `<button class="chip-btn ${on ? 'on' : ''}" data-act="ex-difficulty" data-level="${level}">${level} · ${ids.length}</button>`;
        }).join('')}
        <button class="chip-btn" data-act="clear-ex">清空已选</button>
        ${ui.exRecommendReason ? `<span class="tb-reason">🤖 ${esc(ui.exRecommendReason)}</span>` : ''}
      </div>
      <div class="tb-filter-row" style="margin-top:8px">
        <span class="quick-hint">选择性发放到</span>
        ${exClasses.map(cls => `<button class="chip-btn ${exTargets.includes(cls.id) ? 'on' : ''}" data-act="toggle-ex-target" data-id="${cls.id}">${esc(cls.name)}</button>`).join('')}
        <span class="tb-reason">已选 ${exTargets.length} 个班级</span>
      </div>
      <div class="tb-filter-row" style="margin-top:8px;flex-wrap:wrap">
        <span class="quick-hint">截止时间</span>
        <input class="input" type="datetime-local" id="ex-due" data-act="ex-due-change" value="${exDueVal}" style="max-width:230px">
        <button class="chip-btn" data-act="ex-due-shift" data-hours="24">+1 天</button>
        <button class="chip-btn" data-act="ex-due-shift" data-hours="72">+3 天</button>
        <button class="chip-btn" data-act="ex-due-shift" data-hours="168">+7 天</button>
        <span class="tb-reason">到期后学生端无法提交</span>
      </div>

      ${groups.map(group => {
        const point = P(group.knowledgeId);
        const allIn = group.items.every(item => selected.includes(item.id));
        const inGroup = group.items.filter(item => selected.includes(item.id)).length;
        return `
        <div class="tb-group">
          <div class="tb-group-head">
            <div>
              <b>${esc(point?.title || '未关联知识点')}</b>
              <span>教材第 ${point?.page || '—'} 页 · ${group.items.length} 道 · 已选 ${inGroup}</span>
            </div>
            <button class="btn btn-sm btn-ghost" data-act="ex-group" data-id="${group.knowledgeId}">${allIn ? '取消本组' : '选本组'}</button>
          </div>
          ${group.items.map(item => `
            <div class="tb-hw ${selected.includes(item.id) ? 'selected' : ''}">
              <label class="tb-check">
                <input type="checkbox" ${selected.includes(item.id) ? 'checked' : ''} data-act="toggle-ex-select" data-id="${item.id}">
                <span class="tb-hw-body">
                  <span class="tb-hw-title">${esc(item.title)}</span>
                  <span class="tb-hw-meta">${esc(item.difficulty)} · 教材第 ${item.page} 页</span>
                  <span class="tb-hw-stem">${esc(item.stem)}</span>
                </span>
              </label>
              <details class="tb-solution">
                <summary>参考解答（不下发）</summary>
                <div class="tb-solution-body">${esc(item.reference)}</div>
              </details>
            </div>`).join('')}
        </div>`;
      }).join('')}
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h2>已下发的习题</h2><span class="badge">${(db.distributed || []).filter(d => d.classId === teacherClassId()).length} 组</span></div>
    <div class="card-body">${distHtml || '<div class="empty">还没有下发习题</div>'}</div>
  </div>`;
}

/* ---------------- 班级管理 ---------------- */

function classesView() {
  const classes = classesOfCourse();
  const joinBase = `${location.origin}${location.pathname}?join=`;
  const activeClass = currentClass();
  const roster = classRoster(teacherClassId());

  return `
  <div class="notice">
    <span>🏫</span>
    <div><b>班级是行政班，一个班级号对应一个班。</b>学生入班后自动获得本班开设的全部课程；老师在本页创建行政班，并在「新建课程」里选择该课程要开设到哪些班，可跨专业。</div>
  </div>

  <div class="grid-2" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><h2>创建行政班</h2><span class="badge">${classes.length} 个班级</span></div>
      <div class="card-body">
        <div class="field">
          <label for="class-name">班级名称</label>
          <input class="input" id="class-name" placeholder="例如 人工智能 2403 班">
        </div>
        <div class="field">
          <label for="class-major">所属专业</label>
          <input class="input" id="class-major" placeholder="例如 人工智能 / 电子信息">
        </div>
        <button class="btn btn-primary" data-act="create-class">创建班级</button>
        <div class="form-hint">创建后自动生成班级号与加入二维码，并开设到当前课程。</div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h2>学生如何入班</h2></div>
      <div class="card-body">
        <div class="step-list">
          <div><b>1</b><span>把班级号或二维码发给学生</span></div>
          <div><b>2</b><span>学生登录后输入班级号，或扫码自动跳转</span></div>
          <div><b>3</b><span>入班后自动获得本班所有课程，无需逐门加入</span></div>
        </div>
      </div>
    </div>
  </div>

  <div class="class-grid">
    ${classes.map(cls => {
      const courseTags = Object.keys(db.courses || {})
        .filter(id => courseClassIds(id).includes(cls.id))
        .map(id => `<span class="badge outline">${esc(db.courses[id].course.name)}</span>`)
        .join('');
      return `
      <div class="card class-card ${cls.id === teacherClassId() ? 'active' : ''}">
        <div class="card-head">
          <div>
            <h2>${esc(cls.name)}</h2>
            <div class="sub">${esc(cls.major || '未分专业')} · 已加入 ${classStudentCount(cls)} 人 · 创建于 ${esc(cls.createdAt)}</div>
          </div>
          ${cls.id === teacherClassId()
            ? '<span class="badge success">当前班级</span>'
            : `<button class="btn btn-sm" data-act="switch-class" data-id="${cls.id}">切换</button>`}
        </div>
        <div class="card-body">
          <div class="class-code">
            <div>
              <span>班级号</span>
              <b>${esc(cls.code)}</b>
            </div>
            <img class="qr-img"
              src="https://api.qrserver.com/v1/create-qr-code/?size=132x132&data=${encodeURIComponent(joinBase + cls.code)}"
              alt="班级二维码 ${esc(cls.code)}"
              onerror="this.style.display='none'">
          </div>
          <div class="form-hint">扫码链接：${esc(joinBase + cls.code)}</div>
          <div class="wrong-tags" style="margin-top:8px">
            ${courseTags || '<span class="form-hint" style="margin:0">暂无课程开设到本班</span>'}
          </div>
        </div>
      </div>`;
    }).join('')}
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head">
      <div><h2>本班学生</h2><div class="sub">只显示真实加入当前班级的学生账号，可分别登录、数据各自独立</div></div>
      <span class="badge">${roster.length} 人</span>
    </div>
    <div class="card-body">
      ${roster.length ? `<div class="answer-table-wrap"><table class="table">
        <thead><tr><th>姓名</th><th>登录账号</th><th class="num">提交</th><th class="num">提问</th><th>操作</th></tr></thead>
        <tbody>${roster.map(sid => {
          const stu = STUDENTS.find(s => s.id === sid);
          if (!stu) return '';
          const subs = db.submissions.filter(s => s.studentId === sid).length;
          const asks = (db.aiQuestions || []).filter(q => q.studentId === sid).length
            + db.messages.filter(m => m.authorId === sid).length;
          return `<tr>
            <td>${esc(stu.name)}</td>
            <td><code>${esc(stu.username)}</code></td>
            <td class="num">${subs}</td>
            <td class="num">${asks}</td>
            <td><div class="roster-actions">
              <button class="btn btn-sm btn-ghost" data-act="reset-student-pass" data-id="${esc(sid)}">重置密码</button>
              <button class="btn btn-sm btn-ghost" data-act="remove-student" data-id="${esc(sid)}">移出班级</button>
            </div></td>
          </tr>`;
        }).join('')}</tbody>
      </table></div>` : `<div class="empty">还没有学生加入。把班级号${activeClass ? ` <b>${esc(activeClass.code)}</b> ` : ''}或二维码发给学生即可。</div>`}
    </div>
  </div>`;
}

function analyticsData() {
  const objectiveIds = db.questions.filter(q => q.type === 'single').map(q => q.id);
  const relevantObjectives = objectiveIds.filter(id => db.assignments.some(a => a.questionIds.includes(id)));
  /* 加载时已统一剔除种子提交，此处与其他页面共用同一批真实记录。 */
  const subs = db.submissions.filter(s => s.courseId === db.courseId && s.classId === teacherClassId());
  const students = new Set(subs.map(s => s.studentId));

  /* 班级人数取真实已加入的学生账号，而不是写死的 30 人 */
  const classSize = classStudentCount(currentClass());
  const submitRate = classSize ? Math.round((students.size / classSize) * 100) : 0;

  const rates = subs.map(s => s.total / s.max);
  const avgRate = rates.length ? Math.round((rates.reduce((a, b) => a + b, 0) / rates.length) * 100) : 0;

  let correctCount = 0;
  let objectiveCount = 0;
  const masteryMap = {};
  const errorMap = {};

  subs.forEach(sub => {
    relevantObjectives.forEach(qid => {
      if (sub.scores[qid] === undefined) return;
      const q = Q(qid);
      const correct = sub.scores[qid] === q.score;
      objectiveCount++;
      if (correct) correctCount++;
      if (!masteryMap[q.knowledgeId]) masteryMap[q.knowledgeId] = { total: 0, correct: 0 };
      masteryMap[q.knowledgeId].total++;
      if (correct) masteryMap[q.knowledgeId].correct++;
      if (!correct) errorMap[qid] = (errorMap[qid] || 0) + 1;
    });
  });

  const mastery = Object.entries(masteryMap).map(([kid, v]) => ({
    title: P(kid)?.title || kid,
    rate: Math.round((v.correct / v.total) * 100)
  })).sort((a, b) => a.rate - b.rate);

  /* 雷达图覆盖课程全部知识点：有作答的取实测掌握率，未测的标记 tested:false（不臆造 0%） */
  const pointIds = [...new Set((db.questions || []).map(q => q.knowledgeId).filter(Boolean))];
  const radarItems = pointIds.map(kid => {
    const m = masteryMap[kid];
    const title = P(kid)?.title || kid;
    return m
      ? { title, rate: Math.round((m.correct / m.total) * 100), tested: true }
      : { title, rate: 0, tested: false };
  }).sort((a, b) => {
    if (a.tested !== b.tested) return a.tested ? -1 : 1;
    return a.rate - b.rate;
  });

  const errors = Object.entries(errorMap)
    .map(([qid, count]) => {
      const q = Q(qid);
      const point = P(q.knowledgeId);
      return {
        title: q.stem.length > 26 ? q.stem.slice(0, 26) + '…' : q.stem,
        pointTitle: point?.title || '',
        page: point?.page || 0,
        count
      };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  /* 按知识点聚合本班错题，供下节课讲评 */
  const wrongPointMap = {};
  subs.forEach(sub => {
    relevantObjectives.forEach(qid => {
      if (sub.scores[qid] === undefined) return;
      const q = Q(qid);
      if (sub.scores[qid] === q.score) return;
      const pid = q.knowledgeId;
      if (!wrongPointMap[pid]) {
        wrongPointMap[pid] = {
          id: pid,
          title: P(pid)?.title || pid,
          page: P(pid)?.page || 0,
          wrong: 0,
          stems: [],
          students: {}
        };
      }
      const group = wrongPointMap[pid];
      group.wrong++;
      if (group.stems.length < 2 && !group.stems.includes(q.stem)) group.stems.push(q.stem);
      group.students[sub.studentId] = true;
    });
  });
  const wrongPoints = Object.values(wrongPointMap).map(group => {
    const answered = masteryMap[group.id] ? masteryMap[group.id].total : group.wrong;
    return {
      id: group.id,
      title: group.title,
      page: group.page,
      wrong: group.wrong,
      students: Object.keys(group.students).length,
      rate: answered ? Math.round((group.wrong / answered) * 100) : 0,
      stems: group.stems
    };
  }).sort((a, b) => b.wrong - a.wrong || b.rate - a.rate);

  const recent = [...subs]
    .sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : -1))
    .slice(0, 6);

  const pendingReview = subs.filter(s => s.status === 'ai_reviewed').length;

  return {
    submitRate,
    submitted: students.size,
    classSize,
    avgRate,
    correctRate: objectiveCount ? Math.round((correctCount / objectiveCount) * 100) : 0,
    correctCount,
    objectiveCount,
    pendingReview,
    mastery,
    radarItems,
    errors,
    wrongPoints,
    recent
  };
}

/* 汇总本班所有提问（AI提问 + 公开问答 + 私信），按知识点聚合，并关联错题人数 */
function qaSummaryData() {
  const courseId = db.courseId;
  const classId = teacherClassId();
  const aiQs = (db.aiQuestions || []).filter(q => q.courseId === courseId && q.classId === classId);
  const msgs = db.messages.filter(m => m.courseId === courseId && m.classId === classId);

  const map = {};
  const ensure = kid => {
    if (!kid) return null;
    if (!map[kid]) {
      const p = P(kid);
      map[kid] = {
        id: kid, point: p, askCount: 0, askStudents: new Set(),
        privateCount: 0, publicCount: 0, aiCount: 0, askStems: [],
        wrong: 0, wrongStudents: 0, rate: 0, stems: []
      };
    }
    return map[kid];
  };
  const addAskStem = (group, text) => {
    const value = String(text || '').trim();
    if (value && group.askStems.length < 2 && !group.askStems.includes(value)) group.askStems.push(value);
  };

  let unlinked = 0;
  const unlinkedItems = [];
  const addUnlinked = (source, text, createdAt) => {
    const value = String(text || '').trim();
    if (value) unlinkedItems.push({ source, text: value, createdAt: createdAt || '' });
  };
  aiQs.forEach(q => {
    const g = ensure(q.knowledgeId);
    if (g) {
      g.askCount++;
      g.aiCount++;
      g.askStudents.add(q.studentId);
      addAskStem(g, q.question);
    } else {
      unlinked++;
      addUnlinked('AI 提问', q.question, q.createdAt);
    }
  });
  msgs.forEach(m => {
    const q = m.questionId ? Q(m.questionId) : null;
    const g = ensure(q ? q.knowledgeId : null);
    const isPrivate = m.visibility === 'private';
    const source = isPrivate ? '学生私信' : '问答广场';
    if (g) {
      g.askCount++;
      if (isPrivate) g.privateCount++; else g.publicCount++;
      g.askStudents.add(m.authorId);
      addAskStem(g, m.body);
    } else {
      unlinked++;
      addUnlinked(source, m.body, m.createdAt);
    }
  });

  const wrongPoints = analyticsData().wrongPoints || [];
  wrongPoints.forEach(w => {
    const g = ensure(w.id);
    if (g) { g.wrong = w.wrong; g.wrongStudents = w.students; g.rate = w.rate; g.stems = w.stems || []; }
  });

  const allStudents = new Set();
  aiQs.forEach(q => allStudents.add(q.studentId));
  msgs.forEach(m => allStudents.add(m.authorId));

  const rows = Object.values(map)
    .filter(g => g.point)
    .map(g => ({ ...g, askStudentCount: g.askStudents.size }))
    .sort((a, b) => (b.askStudentCount + b.wrongStudents) - (a.askStudentCount + a.wrongStudents) || b.askCount - a.askCount);

  const pendingMessages = msgs.filter(m => messageAnswers(m).length === 0).length;
  const pendingAi = aiQs.filter(q => !q.reviewed).length;

  return {
    rows,
    totalAsks: aiQs.length + msgs.length,
    askStudents: allStudents.size,
    pendingMessages,
    pendingAi,
    unlinked,
    unlinkedItems,
    privateTotal: msgs.filter(m => m.visibility === 'private').length,
    publicTotal: msgs.filter(m => m.visibility === 'public').length,
    aiTotal: aiQs.length,
    wrongPointCount: wrongPoints.length,
    wrongStudents: wrongPoints.reduce((s, w) => s + w.students, 0)
  };
}
