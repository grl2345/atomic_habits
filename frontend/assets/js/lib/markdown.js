// ============================================================
// markdown.js — marked.js 的极简封装
//   - MD.render(text)        → HTML 字符串
//   - MD.renderInto(el, md)  → 渲染并注入到 DOM
//   - MD.excerpt(text, n)    → 截取纯文本摘要（去掉 frontmatter 与 MD 语法）
// ============================================================
(function (global) {
  if (!global.marked) {
    console.warn('[markdown] marked.js 未加载，渲染将返回原文');
  } else {
    marked.setOptions({
      gfm: true,
      breaks: true,
      headerIds: false,
      mangle: false,
      highlight: function (code, lang) {
        if (global.hljs && lang && hljs.getLanguage(lang)) {
          try { return hljs.highlight(code, { language: lang }).value; } catch (_) {}
        }
        return code;
      }
    });
  }

  function stripFrontmatter(text) {
    if (typeof text !== 'string') return '';
    if (text.startsWith('---')) {
      const end = text.indexOf('\n---', 3);
      if (end !== -1) return text.slice(end + 4).replace(/^\s+/, '');
    }
    return text;
  }

  function render(text) {
    const body = stripFrontmatter(text || '');
    if (!global.marked) return body;
    return marked.parse(body);
  }

  function renderInto(el, text) {
    if (!el) return;
    el.innerHTML = render(text);
    el.classList.add('md');
  }

  // 粗略摘要：去掉 Markdown 标记后取前 N 个字
  function excerpt(text, n) {
    n = n || 80;
    const body = stripFrontmatter(text || '');
    const plain = body
      .replace(/`{1,3}[^`]*`{1,3}/g, '')       // 内联/块代码
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')    // 图片
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // 链接
      .replace(/[#>*_~\-]+/g, '')              // 标记字符
      .replace(/\s+/g, ' ')
      .trim();
    return plain.length > n ? plain.slice(0, n) + '…' : plain;
  }

  global.MD = { render, renderInto, excerpt, stripFrontmatter };
})(window);
