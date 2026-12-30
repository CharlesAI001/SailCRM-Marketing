export interface HeroHighlightVideo {
  src: string;
  poster: string;
  title: string;
  chapters: readonly (readonly [number, string])[];
}

export interface HeroHighlightItem {
  id: string;
  title: string;
  desc: string;
  kicker: string;
  summary: string;
  accent: string;
  tint: string;
  icon:
    | 'avatar'
    | 'layers'
    | 'summary'
    | 'chart'
    | 'mic'
    | 'pi'
    | 'coach'
    | 'report'
    | 'radar'
    | 'shield-doc'
    | 'camera'
    | 'audio'
    | 'table';
  bullets: readonly [string, string, string];
  href: string;
  ctaLabel: string;
  video?: HeroHighlightVideo;
}

export const heroHighlights: readonly HeroHighlightItem[] = [
  {
    id: 'digital-twin',
    title: 'AI 数字分身',
    desc: '模仿本人聊天语气自动接询盘',
    kicker: '核心亮点 01 · AI 拟人接待',
    summary: '学习业务员本人真实聊天语气自动接待询盘，顺势问清需求要素并严守报价红线。',
    accent: '#165bec',
    tint: '#eaf2ff',
    icon: 'avatar',
    bullets: [
      '学习本人历史真实对话的称呼、节奏与说话习惯，告别生硬机械客服腔',
      '自动顺势问清产品规格、采购数量与目的港等关键要素，次日生成交接简报',
      '遇到大幅砍价、索要收款账号或客诉立即停手，业务员一发话秒级接管',
    ],
    href: '/ai/',
    ctaLabel: '进入「AI 智能提效」专页',
    video: {
      src: '/media/showcase/V001.mp4',
      poster: '/media/showcase/posters/1.jpg',
      title: 'AI 数字分身：模仿本人语气自动接询盘并生成交接简报',
      chapters: [
        [0, '开场'],
        [8, '分身接待'],
        [29, '追问数量'],
        [47, '交接简报'],
      ],
    },
  },
  {
    id: 'auto-tiering',
    title: '客户自动分层',
    desc: '按成交与沟通自动识别高意向客',
    kicker: '核心亮点 02 · 智能客户分级',
    summary: '告别靠业务员凭感觉手填客户等级，系统结合真实订单与沟通热度自动分层打标。',
    accent: '#2563eb',
    tint: '#ecf3ff',
    icon: 'layers',
    bullets: [
      '结合复购、首单、寄样事实与沟通意向度，自动分层标记重点大客与高潜买家',
      '支持按企业管理规矩配置自定义 AI 标签，客户往来一有新进展自动更新打标',
      '主管或业务员手工调整过的客户等级自动加锁保护，避免被系统误覆盖',
    ],
    href: '/product/customers/',
    ctaLabel: '进入「客户与跟进」专页',
  },
  {
    id: 'customer-summary',
    title: 'AI 客情总结',
    desc: '自动提炼往来重点与跟进建议',
    kicker: '核心亮点 03 · 客情深度洞察',
    summary: '不用翻阅几十封跨国长邮件和零散聊天，点开客户即可看清来龙去脉与下一步动作。',
    accent: '#4f46e5',
    tint: '#eef0ff',
    icon: 'summary',
    bullets: [
      '自动汇总邮件、WhatsApp 等多渠道近期往来，提炼买家核心诉求与当前卡点',
      '顶部直观呈现历史成交单数、距上次下单天数与逾期未收款等关键客情事实',
      '智能巡检待回复时长与漏答风险，主动给出下一步跟进方向与回复建议',
    ],
    href: '/product/customers/',
    ctaLabel: '进入「客户与跟进」专页',
    video: {
      src: '/media/showcase/V012.mp4',
      poster: '/media/showcase/posters/12.jpg',
      title: '全渠道客户沟通汇总与客情上下文速览',
      chapters: [
        [0, '开场'],
        [25, '翻译消息'],
        [42, '切换渠道'],
        [56, '历史记录'],
      ],
    },
  },
  {
    id: 'ask-chart',
    title: '一句话统计出图',
    desc: '打字提问秒出经营数据与图表',
    kicker: '核心亮点 04 · 对话式数据呈现',
    summary: '不用等财务月底加班拼凑 Excel，想看什么经营数据直接打字提问即出可视化图表。',
    accent: '#1d4ed8',
    tint: '#eaf2ff',
    icon: 'chart',
    bullets: [
      '用大白话提问业绩、回款、毛利或逾期账龄，直接按真实账本生成可视化图表',
      '点击报表涨跌数字一键归因，秒查拉动变化的重点客户并穿透查看原始单据',
      '严格遵循岗位数据权限，无权限员工提问也绝不会算出或泄露工厂采购底价',
    ],
    href: '/product/insights/',
    ctaLabel: '进入「财务与利润核算」专页',
    video: {
      src: '/media/showcase/V002.mp4',
      poster: '/media/showcase/posters/2.jpg',
      title: '一句话统计分析：大白话查经营数据并穿透原始水单',
      chapters: [
        [0, '开场'],
        [27, '欠款排名'],
        [38, '查看订单'],
        [53, '核对水单'],
      ],
    },
  },
  {
    id: 'voice-ops',
    title: 'AI 语音筛客建群',
    desc: '动嘴说话即可筛数据与建客群',
    kicker: '核心亮点 05 · 原生语音操控',
    summary: '把繁琐的多层条件勾选变成开口说句话，新员工零培训也能快速查数据与建客群。',
    accent: '#0284c7',
    tint: '#e8f5fe',
    icon: 'mic',
    bullets: [
      '列表筛选栏直接说话描述条件（如“逾期未收尾款的美金订单”），自动填入精准筛选',
      '开口说业务条件即可自动生成动态规则客群与公海自动回收规则',
      '跑工厂或拜访客户路上直接语音口述，自动转写录入跟进记录、协作任务与周报补充',
    ],
    href: '/ai/',
    ctaLabel: '进入「AI 智能提效」专页',
  },
  {
    id: 'pretty-pi',
    title: 'AI 精美英文 PI',
    desc: '按公司版式自动生成专业报价单',
    kicker: '核心亮点 06 · AI 智能制单',
    summary: '告别手工逐格抄表和反复调排版，AI 原样还原贵司版式并直出精美英文报价单与 PI。',
    accent: '#165bec',
    tint: '#eaf2ff',
    icon: 'pi',
    bullets: [
      '上传公司常用报价表或样单，AI 自动还原专属英文抬头、精美排版与印章样式',
      '自动提取客户聊天记录、语音和附件中的型号数量，免手敲生成结构化单据草稿',
      '导出对外英文 PDF 自动剔除内部底价与中文残留，并可一键挂载为邮件附件',
    ],
    href: '/product/quotation/',
    ctaLabel: '进入「比价与报价」专页',
    video: {
      src: '/media/showcase/V007.mp4',
      poster: '/media/showcase/posters/7.jpg',
      title: 'AI 智能制单：提取零散询盘资料直出专业英文报价单',
      chapters: [
        [0, '开场'],
        [13, '提取信息'],
        [37, '补目的港'],
        [51, '确认单价'],
      ],
    },
  },
  {
    id: 'deal-coach',
    title: 'AI 谈单应对指导',
    desc: '客户压价实时给出回复策略',
    kicker: '核心亮点 07 · 实战谈单辅助',
    summary: '遇到海外买家比价砍价或报完价不回复，在沟通当下直接给出应对思路与英文回复。',
    accent: '#1d4ed8',
    tint: '#ecf2ff',
    icon: 'coach',
    bullets: [
      '客户拿同行低价压价时，实时提醒避开盲目降价，改用阶梯订量或付款条件换折扣',
      '写邮件与回消息时按当前谈单卡点生成地道商务英文话术，帮新人守住订单利润',
      '基于真实往来记录自动诊断谈单薄弱环节并支持模拟对练，加速团队谈单成长',
    ],
    href: '/marketing-system/',
    ctaLabel: '进入「营销获客体系」专页',
    video: {
      src: '/media/showcase/V018.mp4',
      poster: '/media/showcase/posters/18.jpg',
      title: 'AI 谈单应对指导：买家比价砍价如何守住订单毛利',
      chapters: [
        [0, '开场'],
        [25, '核对规格'],
        [43, '阶梯报价'],
        [52, '模拟陪练'],
      ],
    },
  },
  {
    id: 'auto-report',
    title: 'AI 自动工作报告',
    desc: '自动汇总业务轨迹生成周月报',
    kicker: '核心亮点 08 · 免凑数自动复盘',
    summary: '不用让业务员每到周末花一两个小时编周报，系统按真实工作轨迹自动汇总生成复盘。',
    accent: '#4338ca',
    tint: '#eef0ff',
    icon: 'report',
    bullets: [
      '自动采集跟进、邮件、报价、签单与回款等真实工作轨迹及环比变化，定时生成周月报',
      '客观业务数据、AI 复盘总结与员工语音补充的线下工作分层清晰展示，拒绝注水凑字',
      '主管与老板享部门汇总看板与一键 AI 团队经营复盘，随时在线查阅批注',
    ],
    href: '/product/collaboration/',
    ctaLabel: '进入「权限保密与自定义」专页',
  },
  {
    id: 'buyer-research',
    title: 'AI 买家深挖背调',
    desc: '穿透买家官网核验真实采购邮箱',
    kicker: '核心亮点 09 · 海外主动获客',
    summary: '不靠过期的静态买家名录，实时检索目标市场并穿透买家官网核验真实负责人邮箱。',
    accent: '#0e7490',
    tint: '#e6f7fa',
    icon: 'radar',
    bullets: [
      '输入产品与目标国家实时挖掘潜在海外买家，自动剔除黄页平台与国内同行',
      '深度穿透买家官网核心页面与主流社媒主页，只保留网页原文真实出现的核验邮箱',
      '实时比对公司库防止同事撞单，一键建档回填资料并定制针对性英文破冰开发信',
    ],
    href: '/marketing-system/',
    ctaLabel: '进入「营销获客体系」专页',
    video: {
      src: '/media/showcase/V010.mp4',
      poster: '/media/showcase/posters/10.jpg',
      title: 'AI 买家深挖背调：穿透买家官网找准采购负责人',
      chapters: [
        [0, '开场'],
        [12, '筛选买家'],
        [30, '核对品类'],
        [43, '查采购邮箱'],
      ],
    },
  },
  {
    id: 'lc-audit',
    title: 'AI 信用证审单',
    desc: '六份出口单证自动交叉查错',
    kicker: '核心亮点 10 · 单证风控核验',
    summary: '告别人工逐字肉眼核对单证的提心吊胆，自动揪出装船期、金额与毛净重不符点。',
    accent: '#1e50b5',
    tint: '#eaf2ff',
    icon: 'shield-doc',
    bullets: [
      '支持一次性上传信用证 L/C、销售合同、PI、商业发票、箱单与提单草稿（含扫描件）',
      '自动交叉比对币种、总金额、贸易术语、港口、箱数、毛净重与唛头是否一致',
      '遇到超信用证金额、超最迟装船期或超有效期自动亮红灯预警，规避拒付扣费风险',
    ],
    href: '/product/delivery/',
    ctaLabel: '进入「生产、验货与出运」专页',
    video: {
      src: '/media/showcase/V006.mp4',
      poster: '/media/showcase/posters/6.jpg',
      title: 'AI 信用证与出口单证核验：自动标出不符点风险',
      chapters: [
        [0, '开场'],
        [14, '导入单证'],
        [41, '核对毛重'],
        [55, '装船期限'],
      ],
    },
  },
  {
    id: 'visual-search',
    title: 'AI 以图秒找产品',
    desc: '贴张买家实拍图秒查同款货号',
    kicker: '核心亮点 11 · 视觉找货与换景',
    summary: '海外客户只发来一张没写型号的手机照片，粘贴进搜索框即可秒级锁定公司同款货号。',
    accent: '#2563eb',
    tint: '#eaf2ff',
    icon: 'camera',
    bullets: [
      '在产品搜索框直接粘贴或拖入买家实拍图，视觉识别外观材质匹配公司相似款 SKU',
      '同步查出指导售价、起订量、现存库存与该客户历史报价，当场即可准确回复',
      '内置产品换景修图工作室，车间随手拍白底图无需切 PS 秒变欧美高清场景主图',
    ],
    href: '/ai/',
    ctaLabel: '进入「AI 智能提效」专页',
    video: {
      src: '/media/showcase/V009.mp4',
      poster: '/media/showcase/posters/9.jpg',
      title: 'AI 以图秒找产品：贴一张买家照片快速锁定公司货号',
      chapters: [
        [0, '开场'],
        [23, '上传原图'],
        [30, '比对相似款'],
        [53, '确认容量'],
      ],
    },
  },
  {
    id: 'morning-brief',
    title: '手机语音早报',
    desc: '每日语音播报回款与风险订单',
    kicker: '核心亮点 12 · 掌上经营播报',
    summary: '老板无需每天挨个翻看多张报表，早上通勤一分钟即可听完公司核心回款与风险动态。',
    accent: '#1e50b5',
    tint: '#ebf2fe',
    icon: 'audio',
    bullets: [
      '每日自动聚合近 7 天银行到账水单、新签订单、逾期应收与临期交货预警',
      '生成 90 秒简明语音早报支持倍速播报，开车或通勤路上轻松掌握公司健康指标',
      '早报提到的任意异常订单或待催收款项，点一下即可直达对应原始单据明细',
    ],
    href: '/product/insights/',
    ctaLabel: '进入「财务与利润核算」专页',
    video: {
      src: '/media/showcase/V008.mp4',
      poster: '/media/showcase/posters/8.jpg',
      title: '老板经营全局与未来 90 天资金收支预测',
      chapters: [
        [0, '开场'],
        [15, '查收支'],
        [36, '看缺口'],
        [61, '看 90 天'],
      ],
    },
  },
  {
    id: 'smart-import',
    title: '杂乱表格 AI 导入',
    desc: '非标表格不用改模板直接导入',
    kicker: '核心亮点 13 · 免搬表智能清洗',
    summary: '客户询盘表、工厂报价表或旧系统导出表格式再杂乱，无需手工搬表对齐模板即可导入。',
    accent: '#2563eb',
    tint: '#eaf2ff',
    icon: 'table',
    bullets: [
      '覆盖客户、产品、询报价、采购与出运等 9 类表格，自动剖析多工作表与非标表头',
      '打字或说话交代清洗规则即可自动对齐转换，导入前实时预览样本确保准确无误',
      '内置主流老 CRM 无损迁移预设，历史客户、订单与跟进记录一键平滑迁入',
    ],
    href: '/ai/',
    ctaLabel: '进入「AI 智能提效」专页',
  },
];
