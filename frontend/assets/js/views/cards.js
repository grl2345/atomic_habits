// ============================================================
// cards.js — 知识卡片网格
//   当前使用示例数据；接入后端后：
//     API.listContent('knowledge') → 返回每篇 MD 的 frontmatter + excerpt
//     卡片正文支持 Markdown：MD.render(body_md)
// ============================================================
(function (global) {
  const cards = [
    { d: '04-23', q: '热帖正文和评论区，哪个藏着更有价值的需求信号？',
      a: '评论区第 2-3 条回复是 P1 信号密度最高的位置。',
      b: '正文是“想被看到”的表达，往往夸大或戏剧化；评论区是“真的被问题卡住”的人补充的上下文。',
      tags: [['需求挖掘','blue'],['方法论','purple']], v: false },
    { d: '04-23', q: '原子习惯稳定后，为什么还会出现新的失控？',
      a: '习惯进入稳态后必须引入“停止信号”，否则会演变为隐性过载。',
      b: '“多做一点”看起来是勤奋，实则是对边界的试探，长期会吞噬第二日的专注预算。',
      tags: [['原子习惯','teal'],['自我管理','pink']], v: true },
    { d: '04-22', q: '为什么有人努力一辈子也没富？',
      a: '变富是阶段问题：时间→系统→资产→认知，每一步换的是收入方式，不是努力程度。',
      b: '大多数人终身困在阶段 1，原因是没意识到“离开这个阶段”才是关键问题。',
      tags: [['财富模型','orange'],['思维框架','gray']], v: false },
    { d: '04-22', q: '为什么拿到第一桶金的人，往往还是回到阶段 1？',
      a: '他们把“资产”当成了“高价消费品”。',
      b: '车、表、包都不是资产。真正的资产能产生持续现金流或增值。判断标准：它在你不工作时是否为你工作。',
      tags: [['财富模型','orange']], v: false },
    { d: '04-21', q: '意图分类 I/N/C/T 在实战中怎么判断优先级？',
      a: '商业调查型和交易型是 P1 优先级，其他要看是否存在反复出现的痛点。',
      b: '关键是“愿不愿意付费或迁移”——这个信号比文字表达的强度更可靠。',
      tags: [['需求挖掘','blue']], v: false },
    { d: '04-21', q: '为什么深度源一定要留 20 分钟而不是刷更多行业源？',
      a: '深度源是方法论底座，行业源是流量的变种，没底座看再多也只是噪音。',
      b: '每天 20 分钟深度源等于每季度读完 2-3 本核心书籍，长期看会形成不可替代的判断力。',
      tags: [['学习方法','indigo']], v: false },
    { d: '04-20', q: '独立开发者怎么找赛道？',
      a: '不从“我想做什么”开始，而从“已经存在的重复抱怨”开始。',
      b: '一个赛道值不值得做，看同一抱怨是否在不同平台被独立提及 3 次以上。少于 3 次的都是噪音。',
      tags: [['独立开发','mint'],['赛道','orange']], v: false },
    { d: '04-19', q: '原子习惯如何不靠自控力维持？',
      a: '必须把新习惯锚定在已有习惯的固定触发点上（到公司坐下等于打开手册）。',
      b: '意志力是有限资源。用场景触发替代心理判断，是原子习惯能跑过第 30 天的关键。',
      tags: [['原子习惯','teal'],['行为设计','purple']], v: false },
    { d: '04-18', q: '每日卡片到周度内容之间如何复利？',
      a: '周更不是“把 7 张卡片串起来”，而是“找出 3 张卡片背后共同的那个更大问题”。',
      b: '卡片是原子化的观点，周更是结构化的提问。串联逻辑比内容本身更重要。',
      tags: [['写作方法','pink']], v: false }
  ];

  function render() {
    const g = document.getElementById('kcGrid');
    if (!g) return;
    g.innerHTML = cards.map(c => {
      const tags = c.tags.map(t => `<span class="tag tag-${t[1]}">${t[0]}</span>`).join('');
      return `<div class="kcard">
        <div class="kcard-top">
          <span class="kcard-date">${c.d}</span>
          ${c.v ? '<span class="tag tag-red">待验证</span>' : '<span class="tag tag-green">已入库</span>'}
        </div>
        <div class="kcard-sec-label">问题</div>
        <div class="kcard-q">${c.q}</div>
        <div class="kcard-sec-label">结论</div>
        <div class="kcard-a">${c.a}</div>
        <div class="kcard-sec-label">证据</div>
        <div class="kcard-body">${c.b}</div>
        <div class="kcard-tags">${tags}</div>
      </div>`;
    }).join('');
  }

  global.Cards = { data: cards, render };
})(window);
