"""全局配置：内容目录、允许的类型、CORS 源。"""
from __future__ import annotations

import os
from pathlib import Path

# backend/app/config.py → 仓库根目录 /content
_REPO_ROOT = Path(__file__).resolve().parents[2]

CONTENT_DIR: Path = Path(os.environ.get("CONTENT_DIR", _REPO_ROOT / "content"))

# 目前支持的顶层目录 = 内容类型
CONTENT_TYPES: tuple[str, ...] = ("daily", "knowledge", "articles", "plans")

# 开发期前端来源（静态文件 + 本地起 server 的情况）
CORS_ORIGINS: list[str] = [
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "http://127.0.0.1:8080",
    "http://localhost:8080",
    "http://127.0.0.1:8000",
    "http://localhost:8000",
    "null",  # file:// 协议直接打开 index.html
]
