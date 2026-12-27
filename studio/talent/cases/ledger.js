'use strict';

// One local record per direction. The previous edition used the same storage key
// and {pins, local, logs}; read both formats and keep only recognized fields.
const casebook = (() => {
  const cats = ['全部', '创意设计', '办公提效', '技能服务'];
  const modes = ['定制服务', '数字商品', '实物定制', '免费工具'];
  const proofs = ['商家标价', '平台销量', '完成工单', '媒体访谈', '团队自述', '个人线索'];
  const fields = [
    ['askCount', '报价人数', 1], ['orders', '付款人数', 1], ['cash', '实收（元）', .01],
    ['cost', '直接成本（元）', .01], ['hours', '耗时（小时）', .01]
  ];
  const trialKeys = [
    'buyer','offer','quote','terms','plan','via','result','check','updated','next',
    ...fields.map(([name]) => name)
  ];
  const empty = () => ({pins: [], local: [], logs: {}});
  function urlOkay(url) {
    try {
      const v = new URL(url);
      return typeof url === 'string' && ['https:', 'http:'].includes(v.protocol)
        && !!v.hostname && !v.username && !v.password;
    } catch {
      return false;
    }
  }
  function cleanString(x, max = 8000) {
    if (x == null) return '';
    if (!['string','number'].includes(typeof x) || String(x).length > max) throw Error('无效的文本');
    return String(x).trim();
  }
  function normalizeLead(o) {
    if (typeof o.id !== 'string' || !/^local-\d{1,20}$/.test(o.id) || !cats.slice(1).includes(o.cat) ||
        !Number.isInteger(+o.hours) || +o.hours < 1 || +o.hours > 999) throw Error('无效的线索');
    const rawURL = cleanString(o.links?.[0]?.[1], 4000);
    const entry = {
      id: o.id, cat: o.cat, mode: modes.includes(o.mode) ? o.mode : '', hours: +o.hours,
      title: cleanString(o.title, 60), pitch: cleanString(o.pitch, 500),
      skill: cleanString(o.skill, 40) || '待确认', channel: cleanString(o.channel),
      test: cleanString(o.test), evidence: cleanString(o.evidence),
      links: urlOkay(rawURL) ? [['原始线索',rawURL]] : [], user: true,
      marker: '待核实', kind: '个人线索', model: '待验证'
    };
    if (!entry.title || !entry.pitch) throw Error('缺少线索标题或描述');
    return entry;
  }
  function checkNumbers(log) {
    for (const [key,label,step] of fields) {
      if (log[key] == null || log[key] === '') continue;
      const n = Number(log[key]);
      if (!Number.isFinite(n) || n < 0 || n > 99999999 ||
          (step === 1 && !Number.isInteger(n)) || Math.abs(n * 100 - Math.round(n * 100)) > .00001) {
        return key + '|' + label + '超出范围，请重新检查。';
      }
    }
    return '';
  }
  function normalize(data) {
    if (!Array.isArray(data?.local) || !Array.isArray(data.pins) ||
        !data.logs || Array.isArray(data.logs) || typeof data.logs !== 'object') throw Error('文件格式错误');
    const local = data.local.map(normalizeLead);
    const ids = new Set([...edition, ...local].map(x => x.id));
    if (ids.size !== edition.length + local.length) throw Error('线索重复');
    const pins = [...new Set(data.pins.filter(id => ids.has(id)))];
    const logs = {};
    for (const [id,raw] of Object.entries(data.logs)) {
      if (!ids.has(id)) continue;
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw Error('笔记错误');
      const log = {};
      for (const key of trialKeys) {
        if (Object.hasOwn(raw, key)) log[key] = cleanString(raw[key]);
      }
      if (checkNumbers(log)) throw Error('无效的金额或数量');
      for (const k of ['check', 'updated']) {
        if (log[k] && !/^\d{4}-\d{2}-\d{2}$/.test(log[k])) throw Error('无效的日期');
      }
      logs[id] = log;
    }
    return {pins,local,logs};
  }
  function experiment(a) {
    const [buyer,offer,via,quote,risk] = experiments[a.id] ||
      [a.pitch, a.title, a.channel, '', '先核对信息来源和交付范围'];
    return {buyer,offer,via,quote,risk};
  }
  function seed(a) {
    const {buyer,offer,quote} = experiment(a);
    return {buyer,offer,quote, terms:'', via:a.channel || '', plan:a.test || '', next:'', result:''};
  }
  function find(list, filter, group = true) {
    const {q,mode,hours,kind,cat,channel} = filter;
    const words = q.trim().toLowerCase().split(/\s+/);
    return list.filter(a => {
      if ((group && cat !== cats[0] && cat !== a.cat) || (mode && a.mode !== mode) ||
          (hours && a.hours > +hours) || (kind && kind !== a.kind) ||
          (channel && channel !== outreach[a.id])) return false;
      const index = [a.title,a.skill,a.cat,a.pitch,a.kind,a.marker,a.mode,a.who,a.test,
        a.channel,a.evidence,a.how,a.model,a.ask,a.risk,a.metric,...a.links.map(x => x[0]),
        ...Object.values(experiment(a))].join(' ').toLowerCase();
      return words.every(term => index.includes(term));
    });
  }
  // Work in cents. Missing values are unknown, never implicitly zero.
  function tally(v) {
    if (checkNumbers(v)) return '请核对金额和数量';
    if ([v.cash,v.cost].some(x => x == null || x === '')) return '实收与成本待补全';
    const cents = Math.round(+v.cash * 100) - Math.round(+v.cost * 100);
    const yen = (cents / 100).toFixed(2);
    const hundredths = Math.round(+v.hours * 100);
    const net = '扣除直接成本后 ¥' + yen;
    if (!(hundredths > 0)) return net;
    // Integer hundredths of an hour and cents. Round a half cent away
    // from zero. The input limits keep the intermediate below 2^53.
    const magnitude = Math.floor((Math.abs(cents) * 200 + hundredths) / (2 * hundredths));
    const rate = (Math.sign(cents) * magnitude / 100).toFixed(2);
    return net + ' · 每小时 ¥' + rate;
  }
  // This text can go to a customer. Do not include any private trial notes or benchmarks.
  function offerText(v) {
    return [v.offer?.trim(), v.quote?.trim(), v.terms?.trim()].filter(Boolean).join('\n');
  }
  function report(a,v) {
    const rows = [['服务说明',offerText(v)],['目标客户',v.buyer],['寻找客户',v.via],
      ['样品计划',v.plan],['复盘日期',v.check],...fields.map(([k,s])=>[s,v[k]]),
      ['核算',tally(v)],['客户反馈',v.result],['下一步',v.next]];
    return ['有门生意 · 个人试单笔记', a.title, '更新于 ' + v.updated, '',
      ...rows.map(([k,s])=> k + '\n' + (s === '' || s == null ? '未填写' : s) + '\n'),
      '报价与实际回款分开记录。核算未扣固定开支、税费与本人工资。'].join('\n');
  }
  return {cats,modes,proofs,fields,empty,urlOkay,normalizeLead,normalize,experiment,seed,find,
    tally,offerText,report,checkNumbers};
})();
