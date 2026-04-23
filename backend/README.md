# Backend — Atomic Habits Cockpit API

FastAPI + `python-frontmatter`，把 `content/` 目录下的 Markdown 文件当作唯一数据源。

## 启动

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt

uvicorn app.main:app --reload --port 8000
```

打开 http://127.0.0.1:8000/docs 看自动生成的 OpenAPI 文档。

## 内容目录位置

默认：仓库根目录下的 `content/`。可通过环境变量覆盖：

```bash
CONTENT_DIR=/path/to/notes uvicorn app.main:app --reload
```

## 目录结构

```
backend/
├── app/
│   ├── main.py            # FastAPI 入口 + CORS + 路由挂载
│   ├── config.py          # CONTENT_DIR / CONTENT_TYPES / CORS_ORIGINS
│   ├── models.py          # Pydantic 数据模型
│   ├── api/               # REST 端点
│   │   ├── content.py       # /api/content/*
│   │   ├── dashboard.py     # /api/dashboard/summary
│   │   └── search.py        # /api/search
│   ├── services/          # 文件读写
│   │   ├── md_reader.py
│   │   └── md_writer.py
│   └── indexer/           # 扫描 content/ 建内存索引
│       └── scanner.py
└── requirements.txt
```

## 契约

完整 API 契约见 [`../docs/API.md`](../docs/API.md)。
