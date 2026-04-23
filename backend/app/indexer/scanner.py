"""扫描 content/ 下所有 MD，建一个内存中的元数据索引。

规模小（< 500 文件）时纯扫描足够快；若将来文件数量膨胀，
可以在这一层前接一层 SQLite / mtime 缓存而不影响 API。
"""
from __future__ import annotations

from pathlib import Path
from typing import Any

import frontmatter

from app.config import CONTENT_DIR, CONTENT_TYPES
from app.services.md_reader import slug_from_path


def _iter_md_files(content_type: str):
    base = CONTENT_DIR / content_type
    if not base.exists():
        return
    yield from sorted(base.rglob("*.md"))


def _excerpt(body: str, n: int = 80) -> str:
    text = " ".join((body or "").split())
    return text if len(text) <= n else text[:n] + "…"


def list_items(
    content_type: str,
    *,
    tag: str | None = None,
    limit: int | None = None,
) -> list[dict[str, Any]]:
    """列出某类型下所有文档的元数据（不含正文）。按 frontmatter.date 倒序，缺失降到末尾。"""
    if content_type not in CONTENT_TYPES:
        return []
    items: list[dict[str, Any]] = []
    for path in _iter_md_files(content_type):
        try:
            post = frontmatter.load(path)
        except Exception:
            continue
        meta = dict(post.metadata or {})
        if tag:
            tags = meta.get("tags") or []
            if tag not in tags:
                continue
        items.append({
            "slug": slug_from_path(path, content_type),
            "type": content_type,
            "path": str(path.relative_to(CONTENT_DIR)),
            "frontmatter": meta,
            "excerpt": _excerpt(post.content),
        })
    items.sort(key=lambda it: str(it["frontmatter"].get("date", "")), reverse=True)
    if limit is not None:
        items = items[: max(0, int(limit))]
    return items


def counts() -> dict[str, int]:
    return {t: sum(1 for _ in _iter_md_files(t)) for t in CONTENT_TYPES}


def search(query: str) -> list[dict[str, Any]]:
    """朴素子串搜索：标题 + 正文，返回命中 + 片段。"""
    q = (query or "").strip()
    hits: list[dict[str, Any]] = []
    if not q:
        return hits
    q_low = q.lower()
    for content_type in CONTENT_TYPES:
        for path in _iter_md_files(content_type):
            try:
                post = frontmatter.load(path)
            except Exception:
                continue
            body = post.content or ""
            meta = dict(post.metadata or {})
            title = str(meta.get("title") or path.stem)
            hay = (title + "\n" + body).lower()
            if q_low not in hay:
                continue
            idx = hay.find(q_low)
            start = max(0, idx - 30)
            snippet = (title + "\n" + body)[start:start + 120]
            # 粗略打分：标题命中权重高
            score = 2.0 if q_low in title.lower() else 1.0
            hits.append({
                "slug": slug_from_path(path, content_type),
                "type": content_type,
                "path": str(path.relative_to(CONTENT_DIR)),
                "title": title,
                "snippet": snippet.replace("\n", " "),
                "score": score,
            })
    hits.sort(key=lambda h: h["score"], reverse=True)
    return hits
