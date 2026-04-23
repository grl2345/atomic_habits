"""MD 内容 CRUD 端点。"""
from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.config import CONTENT_DIR, CONTENT_TYPES
from app.indexer import scanner
from app.models import (
    ContentItem,
    ContentListItem,
    ContentSavePayload,
    ContentSaveResult,
)
from app.services import md_reader, md_writer

router = APIRouter(prefix="/api/content", tags=["content"])


@router.get("/list", response_model=list[ContentListItem])
def list_content(
    type: str = Query(..., description="内容类型：daily / knowledge / articles / plans"),
    tag: str | None = Query(None, description="按 tag 过滤（frontmatter.tags 包含该值）"),
    limit: int | None = Query(None, ge=1, le=1000),
):
    if type not in CONTENT_TYPES:
        raise HTTPException(400, f"unknown type: {type}")
    return scanner.list_items(type, tag=tag, limit=limit)


@router.get("/{type}/{slug:path}", response_model=ContentItem)
def get_content(type: str, slug: str):
    if type not in CONTENT_TYPES:
        raise HTTPException(400, f"unknown type: {type}")
    try:
        path = md_reader.resolve_path(type, slug)
    except ValueError as e:
        raise HTTPException(400, str(e))
    if not path.exists():
        raise HTTPException(404, f"not found: {type}/{slug}")
    parsed = md_reader.parse_file(path)
    return ContentItem(
        slug=md_reader.slug_from_path(path, type),
        type=type,
        path=str(path.relative_to(CONTENT_DIR)),
        **parsed,
    )


@router.post("/{type}/{slug:path}", response_model=ContentSaveResult)
def save_content(type: str, slug: str, payload: ContentSavePayload):
    if type not in CONTENT_TYPES:
        raise HTTPException(400, f"unknown type: {type}")
    try:
        path, created = md_writer.write_file(type, slug, payload.frontmatter, payload.body_md)
    except ValueError as e:
        raise HTTPException(400, str(e))
    return ContentSaveResult(
        slug=md_reader.slug_from_path(path, type),
        type=type,
        path=str(path.relative_to(CONTENT_DIR)),
        created=created,
    )
