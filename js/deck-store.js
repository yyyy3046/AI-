/* 课件 IndexedDB 持久化：Blob 资源随 deck 一起结构化克隆存储。 */
(() => {
  'use strict';

  const DB_NAME = 'zhike-ai-decks';
  const STORE_NAME = 'decks';

  function deckStoreError(action, error) {
    const detail = error && error.message ? `：${error.message}` : '';
    return new Error(`${action}失败${detail}`);
  }

  function deckStoreOpen() {
    return new Promise((resolve, reject) => {
      let request;
      try {
        if (!globalThis.indexedDB) {
          reject(new Error('当前浏览器不支持 IndexedDB，无法保存课件'));
          return;
        }
        request = globalThis.indexedDB.open(DB_NAME, 1);
      } catch (error) {
        reject(deckStoreError('打开课件数据库', error));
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
          reject(deckStoreError('初始化课件数据库', error));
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
        reject(deckStoreError('打开课件数据库', request.error));
      };
      request.onblocked = () => {
        if (settled) return;
        settled = true;
        reject(new Error('课件数据库正被其他页面占用，请关闭相关页面后重试'));
      };
    });
  }

  async function deckStoreOperate(action, mode, operation) {
    let db;
    try {
      db = await deckStoreOpen();
    } catch (error) {
      if (error && error.message && /课件|IndexedDB/.test(error.message)) throw error;
      throw deckStoreError(action, error);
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
        request.onerror = () => finish(deckStoreError(action, request.error));
        transaction.oncomplete = () => finish();
        transaction.onerror = () => finish(deckStoreError(action, transaction.error));
        transaction.onabort = () => finish(deckStoreError(action, transaction.error));
      } catch (error) {
        finish(deckStoreError(action, error));
      }
    });
  }

  globalThis.deckStorePut = async function deckStorePut(key, deck) {
    if (!deck || typeof deck !== 'object') throw new Error('保存课件失败：deck 必须是对象');
    const record = Object.assign({}, deck, { id: key });
    await deckStoreOperate('保存课件', 'readwrite', store => store.put(record));
  };

  globalThis.deckStoreGet = async function deckStoreGet(key) {
    return deckStoreOperate('读取课件', 'readonly', store => store.get(key));
  };

  globalThis.deckStoreDelete = async function deckStoreDelete(key) {
    await deckStoreOperate('删除课件', 'readwrite', store => store.delete(key));
  };

  globalThis.deckStoreClear = async function deckStoreClear() {
    await deckStoreOperate('清空课件', 'readwrite', store => store.clear());
  };
})();
