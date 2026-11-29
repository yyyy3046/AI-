/* 作答图片 IndexedDB 持久化：图片 Blob 存 IndexedDB，答案里只保留引用 key。
   与 deck-store.js 采用同一策略，避免 dataURL 写入本地键值存储撑爆容量。 */
(() => {
  'use strict';

  const DB_NAME = 'zhike-ai-answer-images';
  const STORE_NAME = 'images';
  const PREFIX = 'idb-img:';
  const PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  /* key → objectURL，避免同一图片重复解码 */
  const urlCache = new Map();

  function storeError(action, error) {
    const detail = error && error.message ? `：${error.message}` : '';
    return new Error(`${action}失败${detail}`);
  }

  function openStore() {
    return new Promise((resolve, reject) => {
      let request;
      try {
        if (!globalThis.indexedDB) {
          reject(new Error('当前浏览器不支持 IndexedDB，无法保存作答图片'));
          return;
        }
        request = globalThis.indexedDB.open(DB_NAME, 1);
      } catch (error) {
        reject(storeError('打开作答图片库', error));
        return;
      }

      let settled = false;
      request.onupgradeneeded = () => {
        try {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        } catch (error) {
          settled = true;
          reject(storeError('初始化作答图片库', error));
        }
      };
      request.onsuccess = () => {
        if (settled) {
          request.result.close();
          return;
        }
        settled = true;
        resolve(request.result);
      };
      request.onerror = () => {
        if (settled) return;
        settled = true;
        reject(storeError('打开作答图片库', request.error));
      };
      request.onblocked = () => {
        if (settled) return;
        settled = true;
        reject(new Error('作答图片库正被其他页面占用，请关闭相关页面后重试'));
      };
    });
  }

  async function operate(action, mode, operation) {
    let db;
    try {
      db = await openStore();
    } catch (error) {
      if (error && error.message && /作答图片|IndexedDB/.test(error.message)) throw error;
      throw storeError(action, error);
    }

    return new Promise((resolve, reject) => {
      let result;
      let settled = false;
      const finish = (error) => {
        if (settled) return;
        settled = true;
        db.close();
        if (error) reject(error);
        else resolve(result);
      };

      try {
        const transaction = db.transaction(STORE_NAME, mode);
        const request = operation(transaction.objectStore(STORE_NAME));
        request.onsuccess = () => { result = request.result; };
        request.onerror = () => finish(storeError(action, request.error));
        transaction.oncomplete = () => finish();
        transaction.onerror = () => finish(storeError(action, transaction.error));
        transaction.onabort = () => finish(storeError(action, transaction.error));
      } catch (error) {
        finish(storeError(action, error));
      }
    });
  }

  function dataUrlToBlob(dataUrl) {
    const match = /^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(dataUrl);
    if (!match) return null;
    const type = match[1] || 'image/jpeg';
    const raw = match[2] ? atob(match[3]) : decodeURIComponent(match[3]);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return new Blob([bytes], { type });
  }

  /** 判断答案图片字段是否为 IndexedDB 引用 key */
  globalThis.answerImageKey = function answerImageKey(value) {
    return typeof value === 'string' && value.indexOf(PREFIX) === 0 ? value : null;
  };

  /** 同步取渲染用 src：引用 key 命中缓存则返回 objectURL，否则返回占位图等待 hydrate */
  globalThis.answerImageSrc = function answerImageSrc(value) {
    const key = answerImageKey(value);
    if (!key) return value || PLACEHOLDER;
    return urlCache.get(key) || PLACEHOLDER;
  };

  /** 保存图片（dataURL 或 Blob），返回引用 key */
  globalThis.answerImagePut = async function answerImagePut(source) {
    const blob = typeof source === 'string' ? dataUrlToBlob(source) : source;
    if (!blob) throw new Error('保存作答图片失败：图片数据格式不正确');
    const key = `${PREFIX}${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    await operate('保存作答图片', 'readwrite', store => store.put({
      id: key,
      blob,
      type: blob.type || 'image/jpeg',
      createdAt: Date.now()
    }));
    urlCache.set(key, URL.createObjectURL(blob));
    return key;
  };

  /** 读取引用 key 对应的 objectURL */
  globalThis.answerImageUrl = async function answerImageUrl(key) {
    if (!key) return '';
    if (urlCache.has(key)) return urlCache.get(key);
    const record = await operate('读取作答图片', 'readonly', store => store.get(key));
    if (!record || !record.blob) return '';
    const url = URL.createObjectURL(record.blob);
    urlCache.set(key, url);
    return url;
  };

  globalThis.answerImageClear = async function answerImageClear() {
    urlCache.forEach(url => URL.revokeObjectURL(url));
    urlCache.clear();
    await operate('清空作答图片', 'readwrite', store => store.clear());
  };

  /** 渲染后把 [data-answer-image] 占位图替换为 IndexedDB 中的真实图片 */
  globalThis.hydrateAnswerImages = async function hydrateAnswerImages(rootNode) {
    const scope = rootNode || document;
    const nodes = Array.from(scope.querySelectorAll('[data-answer-image]'));
    for (const node of nodes) {
      if (node.dataset.answerImageReady === '1') continue;
      const key = node.getAttribute('data-answer-image');
      try {
        const url = await answerImageUrl(key);
        if (url) {
          node.src = url;
          node.dataset.answerImageReady = '1';
        } else {
          node.alt = '图片已失效';
          node.classList.add('ans-img-missing');
        }
      } catch (error) {
        node.alt = '图片读取失败';
        node.classList.add('ans-img-missing');
      }
    }
  };
})();
