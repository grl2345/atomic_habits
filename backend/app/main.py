"""FastAPI 入口。

启动：
    cd backend && uvicorn app.main:app --reload
"""
from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import content, dashboard, search
from app.config import CONTENT_DIR, CORS_ORIGINS

app = FastAPI(
    title="Atomic Habits Cockpit API",
    version="0.1.0",
    description="文件型 Markdown 系统：所有内容存于 content/，以 frontmatter 保存元数据。",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(content.router)
app.include_router(dashboard.router)
app.include_router(search.router)


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "content_dir": str(CONTENT_DIR),
        "content_dir_exists": CONTENT_DIR.exists(),
    }
