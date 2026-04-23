"""读 MD：解析 frontmatter，渲染 HTML。"""
from __future__ import annotations

import re
from pathlib import Path
from typing import Any

import frontmatter
import markdown as md_lib

from app.config import CONTENT_DIR, CONTENT_TYPES

_MD = md_lib.Markdown(
    extensions=["fenced_code", "tables", "sane_lists", "toc", "nl2br"],
    output_format="html",
)


def _safe_slug(slug: str) -> str:
    """防路径穿越：只允许 [A-Za-z0-9_\\-./]，且不允许 .. 段。"""
    if not slug or not re.fullmatch(r"[A-Za-z0-9_\-./]+", slug):
        raise ValueError(f"invalid slug: {slug!r}")
    if ".." in slug.split("/"):
        raise ValueError(f"invalid slug (traversal): {slug!r}")
    return slug.lstrip("/")


def resolve_path(content_type: str, slug: str) -> Path:
    if content_type not in CONTENT_TYPES:
        raise ValueError(f"unknown type: {content_type!r}")
    slug = _safe_slug(slug)
    if not slug.endswith(".md"):
        slug = slug + ".md"
    p = (CONTENT_DIR / content_type / slug).resolve()
    base = (CONTENT_DIR / content_type).resolve()
    if not str(p).startswith(str(base) + "/") and p != base:
        raise ValueError("path escapes content dir")
    return p


def render_html(body_md: str) -> str:
    _MD.reset()
    return _MD.convert(body_md or "")


def parse_file(path: Path) -> dict[str, Any]:
    """读取并拆出 frontmatter / body / html。"""
    post = frontmatter.load(path)
    body = post.content or ""
    return {
        "frontmatter": dict(post.metadata or {}),
        "body_md": body,
        "html": render_html(body),
    }


def slug_from_path(path: Path, content_type: str) -> str:
    base = (CONTENT_DIR / content_type).resolve()
    rel = path.resolve().relative_to(base).with_suffix("")
    return str(rel).replace("\\", "/")
