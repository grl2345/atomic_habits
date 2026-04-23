# Atomic Habits Cockpit

> 文件型 Markdown 系统 — 每份内容都是一个带 YAML frontmatter 的 `.md` 文件。
> 后端只做读写 + 元数据索引，前端用 marked.js 渲染，所有版本历史走 Git。

## 目录结构

```
atomic_habits/
├── frontend/
│   ├── index.html
│   └── assets/
│       ├── css/app.css
│       └── js/
│           ├── lib/markdown.js     # marked.js 封装
│           ├── api/client.js       # REST 客户端
│           ├── views/
│           │   ├── calendar.js
│           │   ├── cards.js
│           │   └── drawer.js
│           └── main.js
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI 入口
│   │   ├── config.py
│   │   ├── models.py
│   │   ├── api/                    # REST 端点
│   │   ├── services/               # md_reader / md_writer
│   │   └── indexer/                # 扫描 content/ 建索引
│   └── requirements.txt
├── content/                        # ← 所有 MD 数据源
│   ├── daily/       2026-04-23.md
│   ├── knowledge/   2026-04-23-habit-loop.md ...
│   ├── articles/    2026-04-18-weekly-ai-tools.md ...
│   └── plans/       2026-04-23.md
└── docs/
    └── API.md                      # 完整 REST 契约
```

## 启动

### 1. 后端

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- OpenAPI 文档：http://127.0.0.1:8000/docs
- 健康检查：http://127.0.0.1:8000/api/health

### 2. 前端

最简单：直接用 Python 起一个静态服务器。

```bash
cd frontend
python -m http.server 5173
# 打开 http://127.0.0.1:5173
```

默认前端会请求 `http://127.0.0.1:8000`。部署时在 `index.html` 顶部插：

```html
<script>window.API_BASE = 'https://your-host';</script>
```

## 写内容的两种方式

1. **直接用编辑器写**：在 `content/` 下新建 `.md` 文件，commit。前端 reload 即可看到。
2. **通过 API 写**：`POST /api/content/{type}/{slug}`，详见 [`docs/API.md`](docs/API.md)。

两种方式产生的文件完全一致，可以混用。

## Frontmatter 示例

```markdown
---
date: 2026-04-23
type: knowledge
title: 习惯回路的四个阶段
tags: [habit, loop]
verified: true
source: "Atomic Habits Ch.3"
---

# 习惯回路的四个阶段

提示 → 渴求 → 反应 → 奖励…
```

## 扩展路线

- 文件数 > 500 → 在 `indexer/` 前加 SQLite 缓存（接口不变）
- 需要中文分词搜索 → 切 Meilisearch（`/api/search` 响应格式不变）
- 多人协作 → 加认证中间件

更多细节见 [`docs/API.md`](docs/API.md) 与 [`backend/README.md`](backend/README.md)。
