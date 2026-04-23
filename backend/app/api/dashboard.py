"""驾驶舱聚合端点。"""
from __future__ import annotations

from datetime import date as _date

from fastapi import APIRouter, Query

from app.indexer import scanner
from app.models import DashboardSummary
from app.services import md_reader

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def summary(date: str | None = Query(None, description="YYYY-MM-DD，默认今天")):
    d = date or _date.today().isoformat()

    one_thing: str | None = None
    try:
        path = md_reader.resolve_path("plans", d)
        if path.exists():
            parsed = md_reader.parse_file(path)
            fm = parsed["frontmatter"]
            one_thing = fm.get("one_thing") or fm.get("title")
    except ValueError:
        pass  # 非法 slug → 忽略

    return DashboardSummary(
        date=d,
        one_thing=one_thing,
        health_score=86,  # 占位：后续由复盘聚合计算
        counts=scanner.counts(),
    )
