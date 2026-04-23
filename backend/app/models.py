"""API 层的 Pydantic 数据模型。字段与 docs/API.md 保持一致。"""
from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class ContentItem(BaseModel):
    """单篇 MD 的完整视图。"""
    slug: str
    type: str
    path: str                      # 相对于 CONTENT_DIR 的路径，便于前端展示
    frontmatter: dict[str, Any]
    body_md: str
    html: str


class ContentListItem(BaseModel):
    """列表视图：不含正文，附简短摘要。"""
    slug: str
    type: str
    path: str
    frontmatter: dict[str, Any]
    excerpt: str


class ContentSavePayload(BaseModel):
    """写入/更新入参。"""
    frontmatter: dict[str, Any] = Field(default_factory=dict)
    body_md: str = ""


class ContentSaveResult(BaseModel):
    slug: str
    type: str
    path: str
    created: bool                  # True = 新建，False = 覆盖


class SearchHit(BaseModel):
    slug: str
    type: str
    path: str
    title: str
    snippet: str
    score: float


class DashboardSummary(BaseModel):
    """驾驶舱聚合。字段按当前前端 DOM 需要逐步扩展。"""
    date: str
    one_thing: str | None = None
    health_score: int = 0
    counts: dict[str, int] = Field(default_factory=dict)  # {"daily": 23, "knowledge": 9, ...}
