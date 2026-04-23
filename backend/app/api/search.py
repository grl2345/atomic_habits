"""跨 MD 全文搜索端点。"""
from __future__ import annotations

from fastapi import APIRouter, Query

from app.indexer import scanner
from app.models import SearchHit

router = APIRouter(prefix="/api/search", tags=["search"])


@router.get("", response_model=list[SearchHit])
def search(q: str = Query(..., min_length=1, description="搜索词")):
    return scanner.search(q)
