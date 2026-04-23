"""写 MD：写入 frontmatter + body。"""
from __future__ import annotations

from pathlib import Path
from typing import Any

import frontmatter

from app.services.md_reader import resolve_path


def write_file(content_type: str, slug: str, metadata: dict[str, Any], body_md: str) -> tuple[Path, bool]:
    """返回 (路径, 是否新建)。会创建中间目录。"""
    path = resolve_path(content_type, slug)
    created = not path.exists()
    path.parent.mkdir(parents=True, exist_ok=True)

    post = frontmatter.Post(body_md or "", **(metadata or {}))
    # frontmatter.dumps 用 YAML 分隔线 --- 包裹元数据
    text = frontmatter.dumps(post) + "\n"
    path.write_text(text, encoding="utf-8")
    return path, created
