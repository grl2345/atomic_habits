// ============================================================
// main.js — 入口：导航、通用交互、渲染启动
// ============================================================
(function () {
  const viewNames = {
    dashboard: '总览', plan: '每日计划', think: '每日思考', write: '每日输出',
    review: '每日复盘', control: '学习统筹', knowledge: '知识库', settings: '系统配置'
  };

  function initNav() {
    document.querySelectorAll('.nav-item').forEach(n => {
      n.addEventListener('click', () => {
        const v = n.dataset.view;
        document.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'));
        n.classList.add('active');
        document.querySelectorAll('.view').forEach(x => x.classList.remove('on'));
        const tgt = document.querySelector(`.view[data-view="${v}"]`);
        if (tgt) tgt.classList.add('on');
        document.getElementById('crumb').textContent = viewNames[v] || v;
        window.scrollTo(0, 0);
      });
    });
  }

  function initPlanSeg() {
    const seg = document.getElementById('planSeg');
    if (!seg) return;
    seg.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      const m = b.dataset.mode;
      document.querySelectorAll('[data-mode-target]').forEach(x => {
        x.style.display = x.dataset.modeTarget === m ? '' : 'none';
      });
    });
  }

  function initWriteTabs() {
    const tabs = document.getElementById('wTabs');
    if (!tabs) return;
    tabs.addEventListener('click', e => {
      const t = e.target.closest('.tab');
      if (!t) return;
      t.parentElement.querySelectorAll('.tab').forEach(x => x.classList.remove('on'));
      t.classList.add('on');
      const wrap = t.parentElement.parentElement;
      wrap.querySelectorAll('.pane').forEach(p => p.classList.remove('on'));
      const pane = wrap.querySelector(`.pane[data-pane="${t.dataset.tab}"]`);
      if (pane) pane.classList.add('on');
    });
  }

  function initChips() {
    document.addEventListener('click', e => {
      const c = e.target.closest('.chip');
      if (c) c.classList.toggle('on');
    });
  }

  function initPathCopy() {
    document.addEventListener('click', e => {
      const p = e.target.closest('.path');
      if (!p) return;
      navigator.clipboard?.writeText(p.textContent.trim());
      const orig = p.textContent;
      const origColor = p.style.color;
      p.textContent = '已复制 ✓ ' + orig;
      p.style.color = 'var(--green)';
      setTimeout(() => { p.textContent = orig; p.style.color = origColor; }, 1200);
    });
  }

  function initRings() {
    document.querySelectorAll('.ring-val').forEach(el => {
      const p = parseFloat(el.dataset.p || 0);
      const r = 40;
      const c = 2 * Math.PI * r;
      el.style.strokeDasharray = c;
      el.style.strokeDashoffset = c;
      setTimeout(() => { el.style.strokeDashoffset = c - (p / 100) * c; }, 150);
    });
  }

  // ------- 启动 -------
  initNav();
  initPlanSeg();
  initWriteTabs();
  initChips();
  initPathCopy();
  if (window.Calendar) Calendar.render();
  if (window.Cards) Cards.render();
  if (window.Drawer) Drawer.init();
  window.addEventListener('load', initRings);
})();
