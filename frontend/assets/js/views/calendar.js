// ============================================================
// calendar.js — 月历渲染
//   当前为本地示例数据；接入后端后改为 API.listContent('daily')
//   返回项映射成 calData 结构：{ 'DD': { s, t, p, slug } }
// ============================================================
(function (global) {
  const calData = {
    '01': { s: 'ok',    t: '拆解第 1 章，意图分类入门',        p: '5 / 5' },
    '02': { s: 'ok',    t: '建立 60 分钟极简节奏',             p: '4 / 5' },
    '03': { s: 'ok',    t: '第一次 Reddit 痛点扫描',           p: '3 / 3' },
    '04': { s: 'ok',    t: '独立开发者赛道分析框架',           p: '4 / 4' },
    '05': { s: 'miss',  t: '计划缺失',                         p: '—'     },
    '06': { s: 'ok',    t: 'V2EX 热门评论区分析',              p: '3 / 3' },
    '07': { s: 'ok',    t: 'Notion AI 中文短板调研',           p: '3 / 3' },
    '08': { s: 'mid',   t: '第 2 章，信号分层方法',            p: '2 / 3' },
    '09': { s: 'ok',    t: '公众号首篇《独立开发者》',         p: '3 / 3' },
    '10': { s: 'ok',    t: 'X 上 Builder 动态观察',            p: '3 / 3' },
    '11': { s: 'ok',    t: '周更，一周 12 张卡片',             p: '4 / 4' },
    '12': { s: 'ok',    t: 'Chrome 扩展需求空隙',              p: '3 / 3' },
    '13': { s: 'mid',   t: '第 3 章精读第一遍',                p: '2 / 3' },
    '14': { s: 'ok',    t: 'MCP 生态早期信号梳理',             p: '3 / 3' },
    '15': { s: 'ok',    t: '赛道评估五问',                     p: '3 / 3' },
    '16': { s: 'ok',    t: '卡片回顾，二次引用',               p: '3 / 3' },
    '17': { s: 'ok',    t: 'ProductHunt 周榜洞察',             p: '3 / 3' },
    '18': { s: 'ok',    t: '周更，AI 工具站路径分叉',          p: '4 / 4' },
    '19': { s: 'ok',    t: '休息日，保持习惯',                 p: '1 / 1' },
    '20': { s: 'ok',    t: '重读 1-3 章连贯性',                p: '3 / 3' },
    '21': { s: 'miss',  t: '计划缺失（服务器迁移）',           p: '—'     },
    '22': { s: 'mid',   t: '《变富四阶段》公众号草稿',         p: '0 / 3' },
    '23': { s: 'today', t: '第 3 章需求挖掘实战',              p: '2 / 3' }
  };

  function render() {
    const g = document.getElementById('calGrid');
    if (!g) return;
    const dows = ['周一','周二','周三','周四','周五','周六','周日'];
    let h = '';
    dows.forEach(d => h += `<div class="cal-dow">${d}</div>`);
    for (let i = 0; i < 2; i++) h += `<div></div>`;  // 4 月 1 日是周三
    for (let d = 1; d <= 30; d++) {
      const k = String(d).padStart(2, '0');
      const data = calData[k];
      if (!data) {
        h += `<div class="cal-cell future">
          <div class="cal-cell-top"><span class="cal-day">${d}</span></div>
        </div>`;
        continue;
      }
      const cls = ['cal-cell'];
      if (data.s === 'today') cls.push('today');
      if (data.s === 'miss')  cls.push('miss');
      let dotCls = 'ok';
      if (data.s === 'mid')   dotCls = 'mid';
      if (data.s === 'miss')  dotCls = 'miss';
      if (data.s === 'today') dotCls = 'mid';
      h += `<div class="${cls.join(' ')}" data-day="${k}">
        <div class="cal-cell-top">
          <span class="cal-day">${d}</span>
          <span class="cal-dot ${dotCls}"></span>
        </div>
        <div class="cal-text">${data.t}</div>
        <div class="cal-foot">${data.s === 'miss' ? '未生成' : data.s === 'today' ? '进行中' : data.p}</div>
      </div>`;
    }
    g.innerHTML = h;
  }

  global.Calendar = { data: calData, render };
})(window);
