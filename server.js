#!/usr/bin/env node
/* 知课AI 后端中转：托管前端 + /api/llm 转发到固定大模型（密钥仅保存在服务端，绝不下发到前端）。
 * 无第三方依赖，仅用 Node 20 内置模块 + 全局 fetch。
 * 密钥来源：优先环境变量 LLM_API_KEY，其次本地 server/llm-secret.json（已被 .gitignore 排除）。
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname; // 静态根：本地=项目根（源码版），部署=dist（单文件版 index.html）
const PORT = Number(process.env.PORT || 8000);
const BASE_URL = 'https://api.agnes-ai.cn/v1';
const MODEL = 'agnes-3.0-flash'; // 固定模型，前端不可选择

function loadApiKey() {
  if (process.env.LLM_API_KEY) return process.env.LLM_API_KEY;
  try {
    const p = path.join(ROOT, 'server', 'llm-secret.json');
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf-8')).apiKey || '';
  } catch (e) { /* ignore */ }
  return '';
}
const API_KEY = loadApiKey();

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.mp4': 'video/mp4', '.pdf': 'application/pdf'
};

function send(res, code, body, headers) {
  res.writeHead(code, headers || { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(body);
}
function sendJson(res, code, obj) {
  send(res, code, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8' });
}

function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch (e) { return send(res, 400, 'Bad Request'); }
  if (rel === '/' || rel === '') rel = '/index.html';
  const filePath = path.normalize(path.join(ROOT, rel));
  if (!filePath.startsWith(ROOT)) return send(res, 403, 'Forbidden'); // 防路径穿越
  if (filePath.indexOf('llm-secret.json') !== -1) return send(res, 403, 'Forbidden'); // 密钥不可经 HTTP 访问
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'Not Found');
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=3600'
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

function handleLlm(req, res) {
  let body = '';
  req.on('data', (c) => { body += c; if (body.length > 8 * 1024 * 1024) req.destroy(); });
  req.on('end', async () => {
    if (!API_KEY) return sendJson(res, 200, { ok: false, error: '服务端未配置模型密钥' });
    let payload;
    try { payload = JSON.parse(body || '{}'); } catch (e) { return sendJson(res, 400, { ok: false, error: '请求格式错误' }); }
    const messages = payload.messages;
    const temperature = typeof payload.temperature === 'number' ? payload.temperature : 0.5;
    const maxTokens = payload.maxTokens || 900;
    if (!Array.isArray(messages)) return sendJson(res, 400, { ok: false, error: 'messages 缺失' });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 55000);
    try {
      const upstream = await fetch(BASE_URL + '/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + API_KEY },
        body: JSON.stringify({ model: MODEL, messages, temperature, max_tokens: maxTokens, stream: false }),
        signal: controller.signal
      });
      clearTimeout(timer);
      const data = await upstream.json().catch(() => null);
      if (!upstream.ok) {
        const msg = data && ((data.error && data.error.message) || data.message);
        return sendJson(res, 200, { ok: false, error: msg || ('上游错误 ' + upstream.status) });
      }
      const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!text) return sendJson(res, 200, { ok: false, error: '模型返回为空' });
      sendJson(res, 200, { ok: true, text });
    } catch (e) {
      clearTimeout(timer);
      sendJson(res, 200, { ok: false, error: e.name === 'AbortError' ? '模型请求超时' : ('请求失败：' + e.message) });
    }
  });
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/api/llm') {
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: '仅支持 POST' });
    return handleLlm(req, res);
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method Not Allowed');
  serveStatic(req, res, u.pathname);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`知课AI server listening on 0.0.0.0:${PORT} (model=${MODEL}, apiKey=${API_KEY ? 'set' : 'MISSING'})`);
});
