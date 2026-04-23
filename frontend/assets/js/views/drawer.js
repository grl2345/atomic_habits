// ============================================================
// drawer.js — 侧边抽屉：点击日历格打开当日详情
//   目前用 Calendar.data 的示例；接入后端后：
//     API.getContent('daily', slug) → 把 body_md 渲染为 HTML
// ============================================================
(function (global) {
  let mask, drawer;

  function open(day) {
    const d = Calendar.data[day];
    if (!d) return;
    document.getElementById('dTitle').textContent = `4 月 ${parseInt(day, 10)} 日`;

    const statusLabel = d.s === 'ok' ? '已完成' : d.s === 'mid' ? '部分完成' : d.s === 'miss' ? '未生成' : '进行中';
    const statusColor = d.s === 'ok' ? 'var(--green)' : d.s === 'mid' ? 'var(--orange)' : d.s === 'miss' ? 'var(--red)' : 'var(--blue)';
    const heroBg = d.s === 'miss' ? 'var(--red-soft)' : d.s === 'today' ? 'var(--blue-soft)' : 'var(--green-soft)';
    const reviewKB = d.s === 'ok' ? '4.2 KB' : '等待中';
    const reviewCls = d.s === 'ok' ? 'tag-green' : 'tag-gray';

    document.getElementById('dBody').innerHTML = `
      <div style="padding: 18px; background: ${heroBg}; border-radius: var(--radius-lg); margin-bottom: 18px;">
        <div style="font-size: 11.5px; color: ${statusColor}; font-weight: 600; margin-bottom: 8px;">今日要事</div>
        <div style="font-family: var(--serif); font-size: 16px; font-weight: 600; line-height: 1.55; color: var(--label);">${d.t}</div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 18px;">
        <div style="padding: 14px; background: var(--bg-soft); border-radius: var(--radius); text-align: center;">
          <div style="font-size: 11px; color: var(--label-3); margin-bottom: 6px;">完成度</div>
          <div style="font-family: var(--serif); font-size: 22px; font-weight: 700;">${d.p}</div>
        </div>
        <div style="padding: 14px; background: var(--bg-soft); border-radius: var(--radius); text-align: center;">
          <div style="font-size: 11px; color: var(--label-3); margin-bottom: 6px;">状态</div>
          <div style="font-family: var(--serif); font-size: 18px; font-weight: 700; color: ${statusColor};">${statusLabel}</div>
        </div>
      </div>

      <div style="font-size: 11.5px; color: var(--label-3); font-weight: 600; margin-bottom: 10px;">当日产出清单</div>
      <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px;">
        <div style="padding: 12px 14px; background: var(--bg-soft); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
          <span style="font-family: var(--serif); font-size: 13px; font-weight: 500;">每日计划</span>
          <span class="tag tag-blue">3.2 KB</span>
        </div>
        <div style="padding: 12px 14px; background: var(--bg-soft); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
          <span style="font-family: var(--serif); font-size: 13px; font-weight: 500;">思考分析</span>
          <span class="tag tag-purple">5.8 KB</span>
        </div>
        <div style="padding: 12px 14px; background: var(--bg-soft); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
          <span style="font-family: var(--serif); font-size: 13px; font-weight: 500;">知识卡片</span>
          <span class="tag tag-mint">2.1 KB</span>
        </div>
        <div style="padding: 12px 14px; background: var(--bg-soft); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
          <span style="font-family: var(--serif); font-size: 13px; font-weight: 500;">每日复盘</span>
          <span class="tag ${reviewCls}">${reviewKB}</span>
        </div>
      </div>

      <div style="display: flex; gap: 10px;">
        <button class="btn btn-primary" style="flex: 1;">在终端打开</button>
        <button class="btn">复制路径</button>
      </div>
    `;

    mask.classList.add('on');
    drawer.classList.add('on');
  }

  function close() {
    mask.classList.remove('on');
    drawer.classList.remove('on');
  }

  function init() {
    mask = document.getElementById('mask');
    drawer = document.getElementById('drawer');
    document.getElementById('dClose').addEventListener('click', close);
    mask.addEventListener('click', close);
    document.addEventListener('click', e => {
      const cell = e.target.closest('.cal-cell');
      if (cell && !cell.classList.contains('future')) {
        const day = cell.dataset.day;
        if (day) open(day);
      }
    });
  }

  global.Drawer = { init, open, close };
})(window);
