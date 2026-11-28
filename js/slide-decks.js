/* ============================================================
 * 幻灯片原图浏览：静态课件图集注册表
 * 不写入 localStorage，因此即便本地是旧演示数据也能看到新课件。
 * dir  ：幻灯片图片相对站点根的目录（开发/多文件版）
 * count：总页数
 * file ：下载用的原始 PPT 文件名（放在站点根目录）
 * 单文件版（dist）会注入 window.__SD_INLINE 以 data URI 内联图片，
 * 此时 slideImgSrc 优先使用内联数据，保证离线可独立打开。
 * ============================================================ */

const SLIDE_DECKS = {
  math: {
    title: '高等数学 · 知识地图',
    sub: '十章梳理 · 全课程知识脉络总览',
    dir: 'slides/gaoshu-map',
    count: 16,
    file: '高等数学-知识地图.pptx'
  },
  physics: {
    title: '静电场 · 课堂展示',
    sub: '大学物理 · 第六章 · 课堂讲解',
    dir: 'slides/jingdianchang',
    count: 20,
    file: '静电场-课堂展示.pptx'
  }
};

/** 当前（或指定）课程是否配有幻灯片原图 */
function slideDeckOf(courseId) {
  const id = courseId || (typeof db !== 'undefined' && db ? db.courseId : null);
  return id && SLIDE_DECKS[id] ? SLIDE_DECKS[id] : null;
}

/** 取某一页图片地址；单文件版内联时优先用 data URI */
function slideImgSrc(deck, page) {
  const n = Math.max(1, Math.min(deck.count, Number(page) || 1));
  const inline = (typeof window !== 'undefined' && window.__SD_INLINE) ? window.__SD_INLINE : null;
  if (inline && inline[deck.dir] && inline[deck.dir][n - 1]) return inline[deck.dir][n - 1];
  if (deck.images && deck.images[n - 1]) return deck.images[n - 1];
  return `${deck.dir}/slide_${String(n).padStart(2, '0')}.png`;
}

let slideDeckLoadToken = 0;

/** 释放真实解析课件产生的图片 Object URL */
function releaseSlideDeckAssets() {
  const state = typeof ui !== 'undefined' && ui ? ui.slideDeck : null;
  const urls = state && state.deck && state.deck._urls;
  if (urls) Object.values(urls).forEach(url => URL.revokeObjectURL(url));
  if (state && state.deck) state.deck._urls = {};
}

function slideDeckAssetUrl(deck, assetId) {
  if (!deck || !deck.assets || !deck.assets[assetId]) return '';
  if (!deck._urls) deck._urls = {};
  if (!deck._urls[assetId]) deck._urls[assetId] = URL.createObjectURL(deck.assets[assetId]);
  return deck._urls[assetId];
}

/** 打开一条发放记录；真实 PPTX 从 IndexedDB 异步读取，旧静态记录保持兼容 */
async function openDeckReleaseViewer(release) {
  releaseSlideDeckAssets();
  const token = ++slideDeckLoadToken;
  const isParsed = release.kind === 'pptx';
  ui.slideDeck = {
    id: isParsed ? release.deckKey : (release.deckId || db.courseId),
    releaseId: release.id,
    kind: isParsed ? 'pptx' : 'static',
    page: isParsed ? 1 : (Number(release.pageStart) || 1),
    pageStart: isParsed ? undefined : release.pageStart,
    pageEnd: isParsed ? undefined : release.pageEnd,
    title: release.title,
    loading: isParsed,
    error: '',
    deck: null
  };
  render();
  if (!isParsed) return;
  try {
    const deck = await deckStoreGet(release.deckKey);
    if (token !== slideDeckLoadToken || !ui.slideDeck || ui.slideDeck.releaseId !== release.id) return;
    if (!deck || !Array.isArray(deck.slides) || !deck.slides.length) throw new Error('本地课件内容不存在，请教师重新上传');
    ui.slideDeck.deck = deck;
    ui.slideDeck.loading = false;
    render();
  } catch (err) {
    if (token !== slideDeckLoadToken || !ui.slideDeck || ui.slideDeck.releaseId !== release.id) return;
    ui.slideDeck.loading = false;
    ui.slideDeck.error = err && err.message ? err.message : '课件读取失败';
    render();
  }
}

function closeSlideDeckViewer() {
  ++slideDeckLoadToken;
  releaseSlideDeckAssets();
  ui.slideDeck = null;
  render();
}

/** 当前幻灯片浏览的有效页码上下界（支持静态发放范围与真实解析课件） */
function slideDeckBounds() {
  if (typeof ui === 'undefined' || !ui || !ui.slideDeck) return null;
  const state = ui.slideDeck;
  const total = state.kind === 'pptx'
    ? (state.deck && Array.isArray(state.deck.slides) ? state.deck.slides.length : 0)
    : (SLIDE_DECKS[state.id] ? SLIDE_DECKS[state.id].count : 0);
  if (!total) return null;
  const a = Math.max(1, Number(state.pageStart) || 1);
  const b = Math.min(total, Number(state.pageEnd) || total);
  return { total, lo: Math.min(a, b), hi: Math.max(a, b) };
}

/* 键盘控制：← → 翻页、Esc 关闭、空格下一页 */
document.addEventListener('keydown', e => {
  if (typeof ui === 'undefined' || !ui || !ui.slideDeck) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  const b = slideDeckBounds();
  if (!b) return;
  if (e.key === 'Escape') {
    closeSlideDeckViewer();
  } else if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    ui.slideDeck.page = Math.min(b.hi, (ui.slideDeck.page || b.lo) + 1);
    render();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    ui.slideDeck.page = Math.max(b.lo, (ui.slideDeck.page || b.lo) - 1);
    render();
  } else if (e.key === 'Home') {
    ui.slideDeck.page = b.lo; render();
  } else if (e.key === 'End') {
    ui.slideDeck.page = b.hi; render();
  }
});
