# API 契约

**版本**：`0.1.0` · **Base URL**：`http://127.0.0.1:8000`

所有响应为 JSON，字符编码 UTF-8。错误使用标准 HTTP 状态码 + `{"detail": "..."}`。

自动生成的交互式文档：<http://127.0.0.1:8000/docs>

---

## 1 · 数据模型

### 1.1 内容类型（`type`）

| 值 | 对应目录 | 说明 |
|---|---|---|
| `daily` | `content/daily/` | 每日复盘 |
| `knowledge` | `content/knowledge/` | 知识卡片 |
| `articles` | `content/articles/` | 文章（公众号 / X 等） |
| `plans` | `content/plans/` | 每日计划 |

### 1.2 Frontmatter 约定

所有 MD 文件以 YAML frontmatter 开头，`---` 为分隔。以下字段为**推荐**，但不强制：

```yaml
---
date: 2026-04-23          # ISO 日期，用于排序
type: knowledge           # 同所在目录
title: 习惯回路的四个阶段  # 列表显示
tags: [habit, loop]       # 过滤用
verified: true            # 业务字段：是否已核验
source: "Atomic Habits Ch.3"
---
```

### 1.3 Slug

`slug` = 相对于 `content/<type>/` 的路径（不含 `.md` 后缀）。
支持子目录：`2026/04/23-habit-loop`。

---

## 2 · 端点

### 2.1 `GET /api/content/list`

列出某类型下所有文档的元数据（不含正文）。

**查询参数**

| 参数 | 必填 | 说明 |
|---|---|---|
| `type` | ✅ | `daily` / `knowledge` / `articles` / `plans` |
| `tag` | ❌ | 仅返回 `frontmatter.tags` 包含该值的文档 |
| `limit` | ❌ | 1–1000，截断 |

**响应 200**

```json
[
  {
    "slug": "2026-04-23-habit-loop",
    "type": "knowledge",
    "path": "knowledge/2026-04-23-habit-loop.md",
    "frontmatter": { "date": "2026-04-23", "title": "习惯回路的四个阶段", "tags": ["habit","loop"], "verified": true },
    "excerpt": "所有习惯都经过同一条回路：提示 → 渴求 → 反应 → 奖励…"
  }
]
```

排序：按 `frontmatter.date` 倒序；缺失 `date` 降到末尾。

---

### 2.2 `GET /api/content/{type}/{slug}`

取单篇 MD 全文。

**响应 200**

```json
{
  "slug": "2026-04-23-habit-loop",
  "type": "knowledge",
  "path": "knowledge/2026-04-23-habit-loop.md",
  "frontmatter": { "...": "..." },
  "body_md": "# 习惯回路的四个阶段\n\n> 所有习惯都经过同一条回路：...",
  "html": "<h1>习惯回路的四个阶段</h1>..."
}
```

- `body_md` 是原始正文（**不含** frontmatter 块）。
- `html` 由后端用 `python-markdown` 渲染好，**前端也可以** 用 marked.js 自己渲染 `body_md`（两者二选一）。

**错误**

- `400` · slug 非法或 `type` 未知
- `404` · 文件不存在

---

### 2.3 `POST /api/content/{type}/{slug}`

新建或覆盖一篇 MD。

**请求体**

```json
{
  "frontmatter": {
    "date": "2026-04-23",
    "title": "习惯回路的四个阶段",
    "tags": ["habit", "loop"],
    "verified": true
  },
  "body_md": "# 习惯回路的四个阶段\n\n..."
}
```

**响应 200**

```json
{
  "slug": "2026-04-23-habit-loop",
  "type": "knowledge",
  "path": "knowledge/2026-04-23-habit-loop.md",
  "created": true
}
```

`created=false` 表示覆盖了已有文件。文件由 git 追踪，历史可在仓库中回溯。

---

### 2.4 `GET /api/dashboard/summary`

驾驶舱首屏聚合数据。

**查询参数**

| 参数 | 必填 | 说明 |
|---|---|---|
| `date` | ❌ | `YYYY-MM-DD`，默认今天 |

**响应 200**

```json
{
  "date": "2026-04-23",
  "one_thing": "第 3 章需求挖掘实战：拆解评论区 P1 信号",
  "health_score": 86,
  "counts": { "daily": 23, "knowledge": 42, "articles": 5, "plans": 23 }
}
```

`one_thing` 取自 `plans/<date>.md` 的 `frontmatter.one_thing`，缺失回退到 `title`。

---

### 2.5 `GET /api/search`

跨 MD 全文搜索（当前为朴素子串匹配，后续可换 MiniSearch/Meilisearch）。

**查询参数**

| 参数 | 必填 | 说明 |
|---|---|---|
| `q` | ✅ | 搜索词 |

**响应 200**

```json
[
  {
    "slug": "2026-04-23-habit-loop",
    "type": "knowledge",
    "path": "knowledge/2026-04-23-habit-loop.md",
    "title": "习惯回路的四个阶段",
    "snippet": "…提示 → 渴求 → 反应 → 奖励…",
    "score": 2.0
  }
]
```

标题命中权重 2.0，正文命中权重 1.0。结果按 `score` 倒序。

---

### 2.6 `GET /api/health`

健康检查，顺带返回 `content_dir` 路径供排查。

```json
{ "status": "ok", "content_dir": "/abs/path/content", "content_dir_exists": true }
```

---

## 3 · 前端使用

所有端点都在 `frontend/assets/js/api/client.js` 里封装好了：

```js
const cards = await API.listContent('knowledge');
const card  = await API.getContent('knowledge', '2026-04-23-habit-loop');
document.querySelector('#viewer').innerHTML = MD.render(card.body_md);
```

默认 `API_BASE = http://127.0.0.1:8000`。部署时在 `index.html` 开头：

```html
<script>window.API_BASE = 'https://your-host';</script>
```

---

## 4 · 后续扩展

| 触发条件 | 升级动作 |
|---|---|
| 文件数 > 500 · 列表变慢 | `scanner` 前加一层 SQLite / mtime 缓存 |
| 需要模糊搜索 · 中文分词 | 切到 Meilisearch，`/api/search` 接口不变 |
| 多人编辑 | 加认证中间件（`X-API-Key` 或 JWT），本文档 `## 5 · Auth` 再开 |
