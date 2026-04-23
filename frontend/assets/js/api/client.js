// ============================================================
// client.js — 与 backend FastAPI 通信的极简客户端
//   - 所有端点契约见 docs/API.md
//   - 通过全局 window.API_BASE 覆盖默认地址
// ============================================================
(function (global) {
  const API_BASE = global.API_BASE || 'http://127.0.0.1:8000';

  async function request(method, path, body) {
    const opts = { method, headers: { 'Content-Type': 'application/json' } };
    if (body !== undefined) opts.body = JSON.stringify(body);
    const res = await fetch(API_BASE + path, opts);
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`[API ${method} ${path}] ${res.status} ${text}`);
    }
    return res.status === 204 ? null : res.json();
  }

  const api = {
    // 单篇 MD：{ slug, type, frontmatter, body_md, html }
    getContent(type, slug) {
      return request('GET', `/api/content/${type}/${encodeURIComponent(slug)}`);
    },
    // 列表：[{ slug, type, frontmatter, excerpt }]
    listContent(type, params) {
      const q = new URLSearchParams({ type, ...(params || {}) }).toString();
      return request('GET', `/api/content/list?${q}`);
    },
    // 写入/更新（frontmatter + body_md）
    saveContent(type, slug, payload) {
      return request('POST', `/api/content/${type}/${encodeURIComponent(slug)}`, payload);
    },
    // 驾驶舱聚合数据
    dashboardSummary(date) {
      const q = date ? `?date=${encodeURIComponent(date)}` : '';
      return request('GET', `/api/dashboard/summary${q}`);
    },
    // 跨 MD 搜索
    search(q) {
      return request('GET', `/api/search?q=${encodeURIComponent(q)}`);
    }
  };

  global.API = api;
})(window);
