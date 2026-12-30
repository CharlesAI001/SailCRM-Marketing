export interface PromoVideo {
  id: 'flagship' | 'buyer-edm' | 'nine-moves' | 'ai-quote' | 'boss-profit' | 'rules-private-db';
  title: string;
  shortTitle: string;
  badge: string;
  roleTag: string;
  questionHook: string;
  leadHook: string;
  moments: readonly [readonly [string, string], readonly [string, string], readonly [string, string]];
  bgmSrc: string;
  bgmDuration: string;
  bgmLabel: string;
  voSrc: string;
  voDuration: string;
  voIsoDuration: string;
  voLabel: string;
  poster: string;
  previewStart: number;
  hint: string;
  summary: string;
  uploadDate: string;
  pills: readonly [string, string, string];
}

export const promoVideos: Record<PromoVideo['id'], PromoVideo> = {
  flagship: {
    id: 'flagship',
    title: 'SailAI 全景演示：夜间自动接询盘 × 谈单保利润 × 1 分钟出英文 PI × 算清真利润',
    shortTitle: '品牌全景演示短片',
    badge: '品牌全景 · 71s',
    roleTag: '老板全景必看',
    questionHook: '外贸团队还在靠个人经验散养，怎么用一套系统全管起来？',
    leadHook: '跟随一笔 $48,500 真实出口订单，看完从凌晨自动接询盘到银行水单算清真利润的全过程。',
    moments: [
      ['00:14', '凌晨自动接单并拦住砍价'],
      ['00:39', '1 分钟生成带印章英文 PI'],
      ['00:47', '锁死工厂底价算清真利润'],
    ],
    bgmSrc: '/media/sailcrm-flagship.mp4',
    bgmDuration: '54s',
    bgmLabel: '快看配乐版 · 54s',
    voSrc: '/media/showcase/V1-flagship-light.mp4',
    voDuration: '71s',
    voIsoDuration: 'PT1M11S',
    voLabel: '配音讲解版 · 71s',
    poster: '/media/showcase/flagship.jpg',
    previewStart: 12.5,
    hint: '右上角可随时切换「配音讲解版」与「快看配乐版」',
    summary:
      '完整演示 SailAI 如何帮外贸企业实现 24 小时自动接询盘、AI 谈单教练保住毛利、1 分钟用老报价表生成英文 PI、锁死工厂底价以及按银行水单算清每单真实利润。',
    uploadDate: '2026-12-27',
    pills: ['半夜自动接询盘', '谈单保住高毛利', '锁底价算清真利'],
  },
  'buyer-edm': {
    id: 'buyer-edm',
    title: '主动开发海外客户：深挖买家官网找负责人 × 群发开发信不伤公司主邮箱',
    shortTitle: '海外找客与夜间自动接单短片',
    badge: '获客与接单 · 65s',
    roleTag: '主动获客必看',
    questionHook: '群发开发信总进垃圾箱还把公司邮箱搞封号，半夜来询盘谁来接？',
    leadHook: '深挖海外买家官网找出真实采购负责人，用独立通道安全发信，半夜自动模仿业务员语气秒回留客。',
    moments: [
      ['00:14', '深挖买家官网剔除假邮箱'],
      ['00:29', '独立通道发信保护主邮箱'],
      ['00:44', '凌晨 02:40 自动接待询盘'],
    ],
    bgmSrc: '/media/sailcrm-buyer-edm.mp4',
    bgmDuration: '45s',
    bgmLabel: '快看配乐版 · 45s',
    voSrc: '/media/showcase/V2-buyer-edm-light.mp4',
    voDuration: '65s',
    voIsoDuration: 'PT1M5S',
    voLabel: '配音讲解版 · 65s',
    poster: '/media/showcase/buyer-edm.jpg',
    previewStart: 21.2,
    hint: '买家官网深挖 · 群发不伤公司主邮箱 · 半夜自动接询盘',
    summary:
      '深挖海外买家官网提取真实采购负责人，独立发信通道保护企业主邮箱不被封禁，配合 24 小时接单助手夜间秒回海外询盘。',
    uploadDate: '2026-12-27',
    pills: ['深挖买家官网', '群发不伤主邮箱', '半夜自动接询盘'],
  },
  'nine-moves': {
    id: 'nine-moves',
    title: '体系化 AI 谈单教练：拦住业务员盲目降价 × 每周自动复盘团队谈单短板',
    shortTitle: '抗砍价与团队谈单复盘短片',
    badge: '谈单保利润 · 72s',
    roleTag: '销售管理必看',
    questionHook: '客户张口就砍价 10%，新人为什么总把公司辛苦赚的利润白白让掉？',
    leadHook: '面对德国买手 16.8 万欧元订单砍价：看 AI 谈单教练如何帮业务员用“阶梯换量”守住 34.2% 高毛利。',
    moments: [
      ['00:26', '回复前实时给出谈单策略'],
      ['00:35', '拦住盲目降价改为阶梯换量'],
      ['00:51', '每周一自动复盘团队短板'],
    ],
    bgmSrc: '/media/sailcrm-nine-moves.mp4',
    bgmDuration: '53s',
    bgmLabel: '快看配乐版 · 53s',
    voSrc: '/media/showcase/V3-nine-moves-light.mp4',
    voDuration: '72s',
    voIsoDuration: 'PT1M12S',
    voLabel: '配音讲解版 · 72s',
    poster: '/media/showcase/nine-moves.jpg',
    previewStart: 37.6,
    hint: '拦住无条件让价 · 把销冠谈单经验教给新人 · 每周自动复盘',
    summary:
      '面对海外买家张口砍价 10%，SailAI 谈单教练实时提醒业务员别盲目降裸价，一键生成阶梯换量英文回复，并每周根据真实聊天邮件自动复盘团队谈单弱项。',
    uploadDate: '2026-12-27',
    pills: ['拦住盲目降价', '阶梯换量保毛利', '每周谈单复盘'],
  },
  'ai-quote': {
    id: 'ai-quote',
    title: 'AI 免手敲做单：聊天记录加老报价表 1 分钟出英文 PI × 贴图找货 × 信用证审单',
    shortTitle: '1 分钟出报价单与审信用证短片',
    badge: '免手敲做单 · 66s',
    roleTag: '做单与审单提效',
    questionHook: '客户发来几十条杂乱聊天和语音，真能不敲键盘 1 分钟做成正式英文报价单？',
    leadHook: '直接沿用公司多年的老报价表格式，1 分钟生成带抬头红章的英文 PI，还能自动核对信用证与单证差错。',
    moments: [
      ['00:14', '原样还原公司老报价单与印章'],
      ['00:25', '聊天语音自动填单配海关编码'],
      ['00:41', '信用证与 6 份单证自动查错'],
    ],
    bgmSrc: '/media/sailcrm-ai-quote.mp4',
    bgmDuration: '45s',
    bgmLabel: '快看配乐版 · 45s',
    voSrc: '/media/showcase/V4-ai-quote-light.mp4',
    voDuration: '66s',
    voIsoDuration: 'PT1M6S',
    voLabel: '配音讲解版 · 66s',
    poster: '/media/showcase/ai-quote.jpg',
    previewStart: 12.0,
    hint: '原样还原老报价表 · 免手敲填单 · 信用证多单证自动查错',
    summary:
      '把客户聊天记录、语音与公司老报价表丢进系统，1 分钟生成带印章的正式英文 PI，支持贴模糊图秒找老款产品与信用证六单证自动核对。',
    uploadDate: '2026-12-27',
    pills: ['原样还原老报价单', '贴模糊图秒找产品', '信用证自动查错'],
  },
  'boss-profit': {
    id: 'boss-profit',
    title: '工厂底价双向保密 × 老板明白账：销售看不到底价，10 秒算清每单真利润',
    shortTitle: '底价保密与老板算真账短片',
    badge: '老板真利润 · 75s',
    roleTag: '老板与财务必看',
    questionHook: '业务报喜签单 180 万、财务查银行水单只有 92 万，公司到底赚了多少钱？',
    leadHook: '同一笔订单切换销售、采购与老板三种视角：锁死底价防飞单，按真实到账水单扣掉退税港杂算清净利。',
    moments: [
      ['00:22', '销售不见底价 · 采购不见客户'],
      ['00:43', '签单额 / 到账水单 / 真利润对比'],
      ['00:59', '未来 90 天资金预测与语音早报'],
    ],
    bgmSrc: '/media/sailcrm-boss-profit.mp4',
    bgmDuration: '53s',
    bgmLabel: '快看配乐版 · 53s',
    voSrc: '/media/showcase/V5-boss-profit-light.mp4',
    voDuration: '75s',
    voIsoDuration: 'PT1M15S',
    voLabel: '配音讲解版 · 75s',
    poster: '/media/showcase/boss-profit.jpg',
    previewStart: 19.5,
    hint: '销售不见工厂底价 · 采购不见海外客户 · 按银行水单算清真利润',
    summary:
      '彻底隔离工厂名字与采购底价（防飞单、防私联工厂），打通签单合同额、银行水单实收与扣减退税港杂后的到手真利润，附带 90 天资金预测与每日语音早报。',
    uploadDate: '2026-12-27',
    pills: ['工厂底价严格保密', '水单对账算清净利', '90 天资金收支预测'],
  },
  'rules-private-db': {
    id: 'rules-private-db',
    title: '告别高价外包改软件：表格和规矩自己随时改 × 每家公司独立专属数据库',
    shortTitle: '灵活改表格与独立数据库短片',
    badge: '灵活定制 · 72s',
    roleTag: '老板选型必看',
    questionHook: '买通用软件改不动、找外包定制动辄十万还拖几个月，怎么破局？',
    leadHook: '不懂技术也能自己拖拽改表格、调报价单格式；每家公司独立专属数据库，客户和底价 100% 握在自己手里。',
    moments: [
      ['00:28', '表格字段与报价格式当天改好'],
      ['00:43', '公司新规先拿 50 个老客试跑'],
      ['00:52', '每家企业独立数据库不与人混放'],
    ],
    bgmSrc: '/media/sailcrm-rules-private-db.mp4',
    bgmDuration: '57s',
    bgmLabel: '快看配乐版 · 57s',
    voSrc: '/media/showcase/V6-rules-private-db-light.mp4',
    voDuration: '72s',
    voIsoDuration: 'PT1M12S',
    voLabel: '配音讲解版 · 72s',
    poster: '/media/showcase/rules-private-db.jpg',
    previewStart: 31.0,
    hint: '不懂技术随时改表格 · 新规模拟试跑 · 独立专属数据库',
    summary:
      '不用花冤枉钱等外包开发：54 张业务表格与 15 类打印格式自己鼠标拖一拖当天就能改好，公司管理新规可先拿老客户模拟测试，每家企业独立专属数据库绝不与同行混放。',
    uploadDate: '2026-12-27',
    pills: ['不用外包自己改表', '新规上线前模拟测', '独立专属数据库'],
  },
};

export const theaterCaseVideos: readonly PromoVideo[] = [
  promoVideos['buyer-edm'],
  promoVideos['nine-moves'],
  promoVideos['ai-quote'],
  promoVideos['boss-profit'],
  promoVideos['rules-private-db'],
];

export const promoVideoList: readonly PromoVideo[] = [
  promoVideos.flagship,
  ...theaterCaseVideos,
];

export function buildVideoJsonLd(video: PromoVideo, siteOrigin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.summary,
    thumbnailUrl: [new URL(video.poster, siteOrigin).href],
    uploadDate: `${video.uploadDate}T08:00:00+08:00`,
    duration: video.voIsoDuration,
    contentUrl: new URL(video.voSrc, siteOrigin).href,
    inLanguage: 'zh-CN',
  };
}
