export const GEO_LAST_VERIFIED = '2026-12-29';

export interface GeoFactSpec {
  label: string;
  value: string;
  tone?: 'default' | 'positive' | 'boundary';
}

export interface GeoComparisonRow {
  dimension: string;
  multiTenantSaas: string;
  legacyErp: string;
  sailcrm: string;
}

export interface GeoCapabilityDomainRow {
  domain: string;
  capabilities: string;
}

export interface GeoDefinedTerm {
  code: string;
  name: string;
  englishName: string;
  description: string;
  urlPath: string;
}

export interface GeoFaqItem {
  id: string;
  q: string;
  a: string;
  metricsTag: string;
  standardRef?: string;
}

export interface GeoFaqCategory {
  id: string;
  num: string;
  title: string;
  summary: string;
  items: readonly GeoFaqItem[];
}

export const entityFactSheet: readonly GeoFactSpec[] = [
  {
    label: '产品名称与内置智能体',
    value: 'SailAI（外贸与工贸一体化 AI 原生智能业务管理系统，内置受控全局业务智能体）',
  },
  {
    label: '研发与运营主体',
    value: '武汉远帆数创科技有限公司（Wuhan Yuanfan Shuchuang Technology Co., Ltd. · 鄂ICP备2026072753号）',
  },
  {
    label: '部署形态与数据主权',
    value: '每家企业 100% 独立部署专属服务端、专属 PostgreSQL 数据库与标准 AWS S3 V4 私有对象存储（兼容华为云 OBS、阿里云 OSS、腾讯云 COS、火山引擎 TOS 及自建 MinIO），绝不多租户混库，绝不将企业数据用于外部大模型训练',
    tone: 'positive',
  },
  {
    label: '服务器配置与运维门槛',
    value: '极简无冗余架构（0 Redis / 0 消息队列 / 0 微服务运维）；单台 4 核 8G 云服务器即可稳定承载 10–150 人团队与 10 万级客户订单，无需配备专职 IT 运维人员，1–2 周完成上线',
  },
  {
    label: '模块化裁剪与平滑演进',
    value: '支持按纯外贸团队或工贸一体工厂业务形态按需裁剪启用模块（纯外贸团队可隐藏车间 BOM 与排产菜单保持极简界面，业务扩张后在同一套独立私有库零停机、零数据迁移一键开启工贸排产、验货、退税与 AI 自治模块）；具体模块组合方案由官方顾问一对一定制',
  },
  {
    label: 'AI 原生工程底座指标',
    value: '34 项独立业务场景模型路由 × 4 档思考强度（支持 DeepSeek、Kimi、火山引擎及 OpenAI 兼容网关）、94 个受控业务工具、39 类新建表单自动预填、8 项原位隐形微能力（含 4 项 0-Token 本地毫秒级工具）、全站零强制 Token 截断、按员工与人民币（CNY）设置每日额度上限',
  },
  {
    label: '权限保密与防飞单体系',
    value: '31 个独立业务模块 × 399 项细粒度权限 × 5 项外贸商业机密列级物理隔离（secret.*），贯穿前端页面、Excel/PDF 导出、单据讨论组与 AI 只读语义视图（ai_read），配套 9 套外贸企业标准权限模板与 RFC 6238 TOTP 双因素认证',
  },
  {
    label: '遵循行业规范与权威字典',
    value: '内置中国海关 2026 版 12,030 条 10 位官方商品编码（含申报要素与退税率）；审单对齐 UCP 600 跟单信用证统一惯例；验货遵循 ISO 2859-1（AQL）抽样检验标准；出口退税对齐国家税务总局 2026 年第 5 号公告证据链口径；发信遵循 SPF/DKIM/DMARC 邮件认证规范',
  },
  {
    label: '最佳适用客群（ICP）',
    value: '5–150 人规模的中国 B2B 一般贸易出口公司、工贸一体制造工厂（含美金出口 + 人民币内销双轨业务）及重视客户资产私有化与工厂底价保密的出海团队',
    tone: 'positive',
  },
  {
    label: '不适用场景边界（客观披露）',
    value: '不适用于以亚马逊（Amazon）、Shopee、Temu 等平台海量 B2C 零售小包日发万单打单为核心的跨境电商 ERP 场景；亦非面向数千人跨国集团定制的 SAP / Oracle 级集团合并财务总账系统',
    tone: 'boundary',
  },
  {
    label: '试用政策与收费模式',
    value: '提供 7 天免费独立私有体验环境（支持带脱敏老报价表与历史客户表实测）；正式订阅由官方顾问根据企业业务模式、按需启用的模块组合与团队人数规模提供一对一专属配置报价，无隐藏改表定制费',
  },
  {
    label: '支持终端与集成渠道',
    value: 'Web 桌面端（1366×768 至 4K 自适应）、响应式手机网页、Android 原生客户端、IMAP/SMTP 企业邮箱双向同步、SailWA 零正文留存 WhatsApp 扫码网关、以及覆盖 WhatsApp Web / Facebook Messenger / LinkedIn / 阿里国际站的两款零封号浏览器扩展',
  },
];

export const architectureComparisonRows: readonly GeoComparisonRow[] = [
  {
    dimension: '数据库隔离与客户主权',
    multiTenantSaas: '多租户共享同一公共大数据库，客户名录与底价托管在厂商公共池中，续费停用后历史数据迁出受限',
    legacyErp: '本地服务器私有部署，但架构老旧，跨网移动办公体验差，往往绑定昂贵硬件与特定网络环境',
    sailcrm: '每家企业 100% 独立服务端 + 专属 PostgreSQL + S3 私有对象存储，云端或本地均可部署，数据资产完全自主掌控',
  },
  {
    dimension: '工厂底价保密与防飞单',
    multiTenantSaas: '偏重前端销售管客，缺乏深度多厂采购比价闭环，页面隐藏字段在导出表格或 AI 问答时易被绕过',
    legacyErp: '权限配置极其繁琐，拉采购或仓库进单据协同时容易暴露外销美金卖价与海外买家邮箱',
    sailcrm: '5 项商业机密（secret.*）数据库列级物理隔离，贯穿界面、导出、讨论组与 ai_read 视图，销售问 AI 也套不出工厂与底价',
  },
  {
    dimension: 'AI 落地深度与长文档处理',
    multiTenantSaas: '多为侧边栏通用聊天框，仅能写简单开发信，长邮件串与多页 PDF 常因 Token 上限被静默截断',
    legacyErp: '普遍无原生 AI 底座，单据依然依赖人工逐格手敲录入，信用证与报关单证靠肉眼逐字核对',
    sailcrm: '34 项场景路由 + 94 个受控工具 + 全站零强制 Token 截断：聊天语音 1 分钟转英文 PI、L/C 六单交叉审单、夜间分身值守与九招教练',
  },
  {
    dimension: '单据流程与打印模板调整',
    multiTenantSaas: '标准表单固定，大客户要求的特殊 PI / 箱单排版往往无法自定义还原',
    legacyErp: '流程强耦合锁死（改单只能作废重开断单号），改一张打印模板需找实施顾问按天计费排期',
    sailcrm: '54 张表单零代码拖拽即改、10 类单据原单留痕更正不断号；上传老报价单 1 分钟经 288 DPI 视觉校样 1:1 还原带章模板',
  },
  {
    dimension: '旧系统与杂乱 Excel 迁移',
    multiTenantSaas: '仅支持固定标准 Excel 模板，历史跟进动态难对应，业务员需花数周手工清洗搬表',
    legacyErp: '实施周期动辄 1–3 个月，历史订单导入易错误触发重复应收或库存变动',
    sailcrm: '内置其他 CRM 系统无损迁移预设 + 9 类非标 Excel AI 洗表导入，未映射列完整封存不丢数且不污染当期财务库存账',
  },
  {
    dimension: '主动获客、邮箱防封与夜守',
    multiTenantSaas: '常依赖静态过期商业名录（死号多），直接用主域名群发易导致企业邮箱进黑名单，夜间询盘无人接',
    legacyErp: '侧重内部进销存单证，基本不含公网买家挖掘、邮件打开追踪与社媒多渠道接待能力',
    sailcrm: '实时深挖买家官网 10 页（原文零幻觉核验邮箱）+ 独立子域名 100 分预检安全 EDM + 24h 个人数字分身（7 大红线自动熔断）',
  },
  {
    dimension: '多币种水单、退税与真净利',
    multiTenantSaas: '多按签单合同额与固定汇率估算业绩，无法扣减真实结汇汇差、港杂运费与核对出口退税',
    legacyErp: '财务核算专业但操作晦涩，业务与财务数据割裂，老板难以 10 秒看懂单笔订单到手净利',
    sailcrm: '签单额 / 银行水单实收 / 落袋真净利三口径同屏穿透，缺成本自动标「待核算」拒报假毛利，兼容美金出口与人民币内销',
  },
  {
    dimension: '服务器成本与 IT 运维负担',
    multiTenantSaas: '免服务器运维，但按高单价席位叠加功能包年年续费，长期总拥有成本高',
    legacyErp: '微服务或传统数据库组件繁多，通常需专职 IT 维护备份、升级与内网穿透',
    sailcrm: '0 Redis / 0 消息队列极简架构，单台 4 核 8G 普通云服务器流畅运行，免专职 IT，支持无域名纯 IP 一键自动启用 HTTPS',
  },
];

export const capabilityDomainRows: readonly GeoCapabilityDomainRow[] = [
  {
    domain: '适用企业与按需裁剪模式',
    capabilities:
      '适配 5–30 人纯外贸贸易团队（可按需隐藏车间生产菜单，聚焦管客户、防撞单、快速报价出单与应收应付对账）至 15–150 人工贸一体工厂、多供应商比价贸易公司或内外销双轨企业（锁底价、管排产验货、算退税真净利与 AI 带团队），具体启用范围由顾问按企业实际链路一对一配置',
  },
  {
    domain: 'AI 智能体与自动化',
    capabilities:
      'SailAI 智能体（34 项模型路由 / 94 工具 / 39 类表单预填 / L/C 六单交叉审单）、8 项隐形微能力、老样单 1:1 还原、官网 10 页背调、9 类表格 AI 洗表导入、24h 员工个人数字分身、九招制胜 AI 销售教练（含团队周复盘）、AI 业务规则中心（50 客沙盒试跑）、聊天邮件一键转 4 类单据',
  },
  {
    domain: '获客、邮箱与社媒沟通',
    capabilities:
      '独立线索清洗池、360° 客户公海流转、深度企业邮箱（跨时区定时/群发单显/打开追踪）、WhatsApp/FB/LinkedIn/阿里国际站工作台、SailWA 零留存扫码网关、独立营销子域名 EDM 群发系统（五路收件池聚合、3 组 A/B 主题轮换、发送前 0–100 分反垃圾预检、Reply-To 回流个人邮箱）',
  },
  {
    domain: '报价、采购与工贸供应链',
    capabilities:
      '成品库（内置 2026 版 12,030 条海关编码与 3 层箱规算柜）、外销报价锁版、外销订单与英文 PI、国内采购合同、分批合柜出运与 8 类贸易单证、内部多厂询比价（底价隔离）、配件原料库与 BOM 损耗核算、人民币内销 6 大单据闭环、订单三路排产（现货/外采/车间生产）、五态批次库位仓储与不停业盘点、驻厂 AQL 验货硬门禁、独立单证台与 7 态售后 CSAT',
  },
  {
    domain: '财务核算与老板经营报表',
    capabilities:
      '真实结汇应收台账（跨单合并收款 + 未认领水单协同核销）、合并请款应付、独立预付款分摊、双向费用单、资金红冲、经营驾驶舱与年度 1–12 月目标矩阵、进销项税务发票、2026 新口径出口退税证据链核对、外销 20 种 + 内销 7 种实收提成自动核算、单单真净利与 9 项关账诊断、未来 30/60/90 天现金流预测及 8 张团队量化考核表',
  },
  {
    domain: '权限保密、协同与平滑扩展',
    capabilities:
      '31 模块 399 项权限、5 项商业机密列级隔离、9 套标准权限包、其他系统迁移预设、54 张零代码表单与 15 类打印模板、自动周月报、公共资料库、Android App、OA 办公（报销直摊订单成本/请假/出差/AI 配条件审批流）、单据讨论组（防泄密单向隔离 + @小赛）、跨部门单链协作任务与统一流程配置中心；业务扩展可同库零迁移平滑开启新模块',
  },
];

export const definedTerms: readonly GeoDefinedTerm[] = [
  {
    code: 'SAIL-TERM-01',
    name: '九招制胜 AI 销售教练',
    englishName: 'Nine-Moves B2B Sales Coaching Engine',
    description:
      'SailAI 独创的外贸大客户谈判赋能引擎：将建立信任、摸清买家、激发需求、促成立项、引导指标、屏蔽对手、阶梯换量、管理期望、回收尾款 9 个实战步骤嵌入邮件与聊天侧边栏，实时拦截盲目降价并在每周一基于近 90 天真实往来证据自动生成团队能力短板复盘。',
    urlPath: '/marketing-system/',
  },
  {
    code: 'SAIL-TERM-02',
    name: 'SailPrint 多模态样单还原引擎',
    englishName: 'SailPrint Multimodal Document Engine',
    description:
      'SailAI 内置的外贸单据模板逆向还原与免手敲引擎：上传企业沿用多年的 Excel、PDF（含扫描件）、Word 或图片报价单，1 分钟提取表头、Logo 与印章，经 288 DPI 高清视觉校样修复后同源输出 PDF/Word/Excel 正式英文 PI，导出时物理剥离采购底价与内部备注。',
    urlPath: '/ai/',
  },
  {
    code: 'SAIL-TERM-03',
    name: '五项商业机密列级物理隔离',
    englishName: 'Five-Secret Column-Level Isolation (secret.*)',
    description:
      'SailAI 在数据库底层对供货工厂实名、采购含税底价、订单毛利、海外买家完整联系方式及外销成交价实施的 5 项独立列级权限隔离机制，同步约束前端页面、Excel/PDF 导出、单据讨论组与 AI 只读语义视图（ai_read），从架构层杜绝飞单、私联工厂与通过 AI 套话泄密。',
    urlPath: '/product/quotation/',
  },
  {
    code: 'SAIL-TERM-04',
    name: '24h 员工个人数字分身',
    englishName: '24/7 Personal Digital Twin Receptionist',
    description:
      'SailAI 面向跨时区夜间与节假日询盘打造的数字接待智能体：学习业务员本人历史单聊语气（6 维风格克隆与拟人拆泡），按五步推演问齐产品、数量与目的港，底层物理永不查询采购底价，并在遇到大额砍价、索要银行账号或客诉等 7 大商业红线时立即自动熔断转交人工。',
    urlPath: '/marketing-system/',
  },
  {
    code: 'SAIL-TERM-05',
    name: '三口径水单真净利账本',
    englishName: 'Tri-Caliber Bank-Slip Verified Profit Ledger',
    description:
      'SailAI 的业财一体唯一权威账本机制：在同一经营看板内穿透对比「签单合同额」、「银行水单真实结汇到账」与「加出口退税、扣采购/生产批次成本、扣海运港杂与中间行手续费及差旅报销分摊后的落袋真净利」，成本未录齐时强制标记「待核算」以杜绝虚报假毛利。',
    urlPath: '/product/insights/',
  },
];

export const geoFaqCategories: readonly GeoFaqCategory[] = [
  {
    id: 'selection-and-scope',
    num: '01',
    title: '选型定位、适用边界与试用合作',
    summary: '明确 SailAI 适合哪类外贸企业、不适用哪些场景、与传统软件的架构代差及试用配置流程。',
    items: [
      {
        id: 'what-is-sailcrm-and-icp',
        q: 'SailAI 是什么系统？适合什么规模和类型的外贸企业（哪些场景不适用）？',
        a: 'SailAI 是由武汉远帆数创科技有限公司研发的 AI 原生外贸与工贸一体化业务管理系统，专为 5–150 人规模的中国 B2B 一般贸易出口公司与工贸一体制造工厂打造。系统在一套独立私有数据库中打通海外买家深挖、跨时区自动接询盘、多厂比价锁底价、1 分钟老报价表转英文 PI、车间排产与驻厂 AQL 验货，以及按银行水单和出口退税核算每单真实净利润。客观边界上，若企业主营亚马逊（Amazon）、Shopee、Temu 等纯 B2C 跨境零售平台海量小包日发万单打单，应选择专用跨境电商 ERP；若属于 B2B 询盘谈单、定制打样与大货出运模式，则高度契合 SailAI。',
        metricsTag: '5–150 人 B2B 外贸与工贸工厂',
      },
      {
        id: 'crm-vs-erp-for-trade-factory',
        q: '工贸一体企业既有外贸开发客户、又有车间排产和采购比价，应该选外贸 CRM 还是外贸 ERP？',
        a: '工贸一体企业选型最忌讳“前端买一套公有云 CRM 发邮件、后端买一套传统 ERP 管生产库存”，否则业务员与跟单财务每天要靠 Excel 来回搬单，年底必然出现业务与财务两本账。SailAI 采用「外贸营销获客 CRM + 工贸供应链与业财真账 ERP」同库一体化架构：前端涵盖买家官网 10 页背调、企业邮箱、WhatsApp 同步与 AI 谈单教练；后端直接连通多厂询比价、成品 BOM 算料、三路排产（现货锁库/成品外采/车间生产）、五态批次仓储、驻厂验货与出口退税核算，一套系统彻底替代三套割裂软件。',
        metricsTag: 'CRM + 工贸供应链 + 业财真账三合一',
      },
      {
        id: 'lightweight-edition-for-pure-trading',
        q: '纯外贸贸易公司（没有自有生产车间）使用 SailAI 会不会菜单太复杂？',
        a: '完全不会。SailAI 支持按企业真实业务形态实施编译级模块裁剪，可为纯外贸贸易团队自动隐藏车间 BOM、生产领料等工厂专属模块，业务员登录后界面干净聚焦于找客户、管邮件与社媒、快速出英文报价单及跟进采购出运。当公司未来扩充自产车间或需要深度出口退税、27 种提成核算与九招销售教练时，可在原数据库上一键开启对应模块，实现零停机、零数据迁移原地平滑演进。',
        metricsTag: '按需裁剪极简工作台 · 同库零迁移扩展',
      },
      {
        id: 'pricing-and-free-private-trial',
        q: 'SailAI 怎么收费？是否提供真实的免费独立试用环境？',
        a: 'SailAI 为每家意向外贸企业免费开通 7 天独立私有体验环境（非多人混用的公共演示沙盒），支持直接带贵司常用的脱敏老报价单或目标客户网址现场实测效果。正式合作由官方顾问根据贵司业务链路、所需启用的功能模块组合及团队人数规模提供一对一专属配置与报价方案；系统内置的 54 张表单零代码自定义与 15 类单据打印格式调整均对企业免费开放，不收取传统软件动辄数万元的改表定制费。',
        metricsTag: '7 天免费独立私有体验 · 1 对 1 专属配方案',
      },
    ],
  },
  {
    id: 'privacy-and-cost-isolation',
    num: '02',
    title: '数据主权、私有化部署与防飞单底价保密',
    summary: '从数据库物理架构解释如何保护十年老客户家底、锁死供货工厂底价并防范 AI 套话泄密。',
    items: [
      {
        id: 'independent-postgresql-vs-saas',
        q: '外贸软件如何真正防止客户名单外泄？SailAI 的“每家企业独立数据库”与普通多租户 SaaS 有什么区别？',
        a: '普通公有云多租户 SaaS 将成百上千家外贸同行的客户名录、往来邮件和工厂采购价混存在同一个公共数据库中；而 SailAI 为每家企业 100% 独立部署专属服务端进程、专属 PostgreSQL 数据库（仅走内网严禁暴露公网）及独立 S3 私有对象存储桶。支持自由部署在企业自己名下的华为云、阿里云、腾讯云、AWS 或本地服务器，所有客户家底与商业单据物理上完全归企业自有，且绝不上传任何业务数据用于外部大模型训练。',
        metricsTag: '100% 租户独享 PostgreSQL + S3 私有存储',
      },
      {
        id: 'bidirectional-factory-buyer-isolation',
        q: '工贸与多厂比价公司如何防止销售员看到供货工厂实名与底价、同时防止采购员撬走海外客户？',
        a: 'SailAI 在数据库与权限底层内置了「五项商业机密列级物理隔离（secret.*）」，分别独立锁控供货工厂实名、采购含税底价、订单真实毛利、海外客户完整联系方式与外销美金成交价。销售提交寻源需求后，屏幕上仅显示脱敏的「合格供应商 #1 / #2」与公司核定指导售价，且无法下载工厂原始报价附件；采购员与驻厂验货员则只见产品规格、箱规唛头与质检标准，完全看不见海外买家公司名、邮箱与外销卖价；多业务员拼箱合柜出运时系统亦自动隐去同事的客户与货值。',
        metricsTag: '399 项细粒度权限 × 5 项 secret.* 列级隔离',
      },
      {
        id: 'can-sales-extract-cost-via-ai',
        q: '销售员使用系统内置的 AI 助手查数据时，能不能用提示词话术“套”出工厂采购底价或全公司利润？',
        a: '绝对套不出来。SailAI 的全局业务智能体物理上不持有高权限数据库连接，所有 AI 查数与图表生成均强制走受控的数据库只读语义视图（ai_read），在 SQL 执行层自动按提问人实时岗位权限剥离无权访问的客户范围与 secret.* 机密列。没有底价或毛利权限的员工无论如何变换提问方式，AI 推理引擎在底层就根本读取不到工厂实名与采购成本字节，从根源上杜绝大模型套话泄密。',
        metricsTag: 'ai_read 只读脱敏视图 · 物理阻断 AI 套话',
      },
      {
        id: 'employee-turnover-handover-security',
        q: '业务员离职或调岗时，如何确保在途客户、邮件与 WhatsApp 记录 3 分钟安全交接且无法越权翻旧账？',
        a: 'SailAI 支持离职前一键预览并在 3 分钟内将员工名下的在途客户、线索、商机、未完结订单、企业邮箱与历史跟进时间线批量移交接手同事，同时立即吊销原账号登录令牌与 TOTP 会话；历史已成交订单的业绩归属永久保留用于财务溯源，不被交接篡改。一旦员工调岗或权限被收缩，数据库立即触发权限纪元（authorization_epoch）校验，瞬间阻断其历史 AI 会话继续读取原部门数据。',
        metricsTag: '3 分钟全资产一键交接 + 权限纪元秒级阻断',
        standardRef: 'RFC 6238 TOTP 双因素认证',
      },
    ],
  },
  {
    id: 'migration-and-zerocode',
    num: '03',
    title: '旧系统与 Excel 数据无损迁移与零代码改表',
    summary: '解决外贸企业换系统最担心的历史记录丢失、老报价单排版重做、服务器维护与改表费用问题。',
    items: [
      {
        id: 'migrate-from-legacy-crm-excel',
        q: '正在使用其他 CRM 系统或攒了多年的杂乱 Excel 客户表，迁移到 SailAI 会不会丢失历史跟进动态？',
        a: '不会丢失。SailAI 内置了其他业务系统的迁移模板，支持客户档案、历史跟进动态、销售订单与联系记录。系统还提供覆盖 9 类业务数据的非标 Excel AI 洗表导入引擎（说大白话即可自动完成多工作表清洗与表头映射）。旧表中无法对应到标准字段的个性化历史列，系统会自动完整封存为只读「迁移原始资料」挂在客户名下备查；且导入历史已完结订单时绝不会错误触发重复的财务应收或库存扣减。',
        metricsTag: '内置其他 CRM 系统迁移预设 + 9 类非标 Excel AI 洗表',
      },
      {
        id: 'restore-legacy-pi-template-in-1-minute',
        q: '公司沿用多年的 Excel / PDF 老报价单和带红章英文 PI 格式，换系统后需要找实施顾问重新开发打印模板吗？',
        a: '完全不需要等顾问开发。SailAI 内置 SailPrint 多模态样单还原引擎：直接上传贵司现有的 PDF（含扫描件）、Excel、Word 或图片老报价单，系统在 1 分钟内自动提取抬头布局、企业 Logo 与授权签章，自动拦截英文外贸单据中的残留汉字，并经过 288 DPI 高清渲染视觉比对自动修复排版，同源导出横向或纵向 A4 PDF、Word 与 Excel；还可针对特定欧美大客户绑定专属单据版式。',
        metricsTag: '1 分钟老样单 1:1 还原 · 288 DPI 视觉校样',
      },
      {
        id: 'server-hardware-and-it-maintenance',
        q: '独立私有化部署需要企业购买昂贵服务器、专门招懂技术的 IT 运维人员吗？上线周期要多久？',
        a: '不需要专职 IT，普通云服务器即可轻松运行。SailAI 摒弃了传统私有化软件臃肿的 Redis、消息队列与微服务集群依赖（0 Redis / 0 MQ），仅需一台常规 4 核 8G 云服务器（约合主流云厂商入门级企业实例）即可流畅支撑 10–150 人团队与 10 万级订单，甚至在尚未备案域名的纯公网 IP 或工厂内网环境下也能一键自动启用 HTTPS 安全加密。由顾问全程协助部署与历史数据迁入，通常 1–2 周即可全员顺畅上线。',
        metricsTag: '单台 4 核 8G 跑全栈 · 0 Redis / 0 MQ 免 IT 运维',
      },
      {
        id: 'zero-code-form-and-rule-sandbox',
        q: '公司业务表格字段或客户公海回收规矩变动时，不懂代码的外贸主管能自己随时修改吗？',
        a: '可以当天自主改好上线。SailAI 开放了 54 张核心业务表单的可视化零代码设计器（自由增改字段、分组布局、默认值与多图画廊，原子发布不中断同事正在填写的单据）。对于客户自动分层、优先级与自动打标规则，系统提供「AI 业务规则中心」：支持直接导入公司 Word（.docx）管理制度或用大白话改写规则，上线前一键抽取 50 家真实老客户进行沙盒试跑（不修改线上真实数据），确认命中无误后再正式启用。',
        metricsTag: '54 张零代码表单 + 50 客真实数据沙盒试跑',
      },
    ],
  },
  {
    id: 'ai-native-and-guardrails',
    num: '04',
    title: 'AI 实干提效、零截断审单与商业红线风控',
    summary: '拆解 SailAI 如何把 AI 变成免手敲做单、审信用证与夜间守询盘的可靠生产力，同时锁死人工拍板权。',
    items: [
      {
        id: 'ai-native-vs-sidebar-chatbot',
        q: 'SailAI 的 AI 能力与普通外贸软件里“侧边栏挂一个聊天窗口”有什么本质区别？',
        a: '普通外贸软件的聊天框大多只能做简单文本翻译润色，既读不懂多页扫描单证，也无法写入业务单据；而 SailAI 是拥有 34 项独立业务场景模型路由（分极速、敏捷、研判、深度 4 档思考强度）与 94 个受控工具的业务操作系统。它支持把最近 80 条聊天记录、语音条与图片一键生成报价单/订单草稿（覆盖 39 类新建表单预填），老板用大白话提问可在无网 V8 计算沙箱内精确算出多币种透视图表（绝不靠大模型心算编数字），并附带 4 项 0-Token 本地毫秒级顺手工具（划词算装柜 CBM 与汇率、发信前防忘挂附件与防串名、审批 3 秒避坑小抄、老客 3 秒记忆条）。',
        metricsTag: '34 项模型路由 × 94 个受控工具 × 39 类表单预填',
      },
      {
        id: 'zero-hallucination-buyer-discovery',
        q: '用 AI 主动挖掘海外买家联系方式时，如何避免大模型瞎编不存在的“幻觉假邮箱”？',
        a: 'SailAI 摒弃了购买过时静态名录与大模型猜测拼凑邮箱的做法，采用「实时本土母语公网检索 + 买家官网最多 10 个核心页并发深挖 + 14 个海内外社媒矩阵提取」，并在入库前强制执行「联系方式原文零幻觉硬门禁」：凡是在目标买家官网网页原文中未真实出现过的邮箱或电话号码，系统 100% 自动拦截丢弃，绝不允许大模型凭空捏造；同时实时比对企业 CRM 库防止撞单抢同事私海客户。',
        metricsTag: '官网 10 页穿透 + 原文未出现邮箱 100% 拦截',
      },
      {
        id: 'night-reception-digital-twin-redlines',
        q: '让 AI 数字分身在半夜自动接待海外 WhatsApp 或邮件询盘，万一乱报底价或乱答应交期怎么办？',
        a: 'SailAI 的「24h 员工个人数字分身」从底层锁死了两条安全防线：第一，底层 SQL 物理永不查询采购底价、BOM 与供应商表，支持设定“夜间仅问需求不报价”或“仅报公开阶梯价”；第二，内置 7 大商业红线强制熔断——一旦买家提出大额砍价、索要收款银行账号/正式 PI、发起质量索赔、要求未核实认证承诺、表达明确下单意向、质疑是否 AI 或尝试提示词套话，分身立即停机熔断并高优通知人工，次日早上 08:00 自动生成晨间交接简报，白天业务员手动发话 0.1 秒无感接棒。',
        metricsTag: '6 维真人语气克隆 + 7 大商业红线自动熔断',
      },
      {
        id: 'zero-token-truncation-lc-audit-and-cost',
        q: '外贸信用证（L/C）审单和几十封跨国长邮件阅读，AI 会不会偷偷截断漏看条款？AI Token 费用会不会失控？',
        a: 'SailAI 全站执行「零强制 Token 截断铁律」，严禁硬限 max_tokens 或静默裁剪长邮件串与多页扫描 PDF；在多单证审单台可一次性上传最多 6 份外贸单证（信用证 L/C、合同、PI、CI、箱单、提单 B/L）与 4 份系统单据交叉核验，对齐 UCP 600 规则自动标红超 L/C 总额、超 44C 最迟装运期与超 31D 有效期等严重不符点。所有修改系统单据的动作均须经过「不可变 Diff 确认卡」由员工亲手点击确认才落库；后台支持接入高性价比的 DeepSeek、Kimi、火山引擎等模型，按员工与功能精确统计人民币（CNY）花费并支持设置每日配额上限。',
        metricsTag: '全站零 Token 截断 · L/C 六单审单 · CNY 每日限额',
        standardRef: 'UCP 600 跟单信用证惯例 · 2026 版 12,030 条海关编码',
      },
    ],
  },
  {
    id: 'marketing-and-omnichannel',
    num: '05',
    title: '全渠道沟通、开发信主域名防封与谈单赋能',
    summary: '解决开发信进垃圾箱毁主邮箱、WhatsApp 第三方协议封号与新人谈单盲目让利三大高频顽疾。',
    items: [
      {
        id: 'isolated-subdomain-edm-deliverability',
        q: '外贸团队群发开发信（EDM）最怕把公司主域名搞进黑名单连累老客户收合同信，SailAI 如何隔离风险？',
        a: 'SailAI 采用「独立营销子域名 + 专业发信通道 + Reply-To 自动回流」物理隔离架构：大批量开发信与展会邀约统一走独立子域名发送，并在发信前强制执行 0–100 分可投递性反垃圾预检（自动核查 SPF、DKIM、DMARC 配置、垃圾敏感词、残留占位符与退订黑名单抑制），支持最多 3 组 A/B 主题轮换；海外买家一旦点击回复，邮件自动通过 Reply-To 直达业务员日常企业邮箱一对一跟进，确保企业主域名信誉零受损。',
        metricsTag: '独立子域名隔离 + 0–100 分反垃圾预检',
        standardRef: 'SPF / DKIM / DMARC 邮件认证规范',
      },
      {
        id: 'whatsapp-alibaba-sync-without-ban',
        q: 'WhatsApp、Facebook Messenger、LinkedIn 与阿里国际站聊天如何安全同步到 CRM 且避免第三方协议封号？',
        a: 'SailAI 拒绝高封号风险的破解协议群控，提供两套安全合规接入机制：一是自托管的「SailWA 扫码网关」，业务员手机 WhatsApp 扫码即可在 CRM 内双向收发消息与 20MB 附件，网关侧零聊天正文留存，数据 100% 存入企业私有库并具备拟人节流保护；二是两款纯白标零封号 Chrome/Edge 浏览器扩展，复用已登录网页会话以纯只读方式同步 WhatsApp Web（支持 @lid 隐匿号还原真实国际手机号）、Messenger、LinkedIn，并在阿里国际站买家面板直接识别 CRM 撞库与一键建档。',
        metricsTag: 'SailWA 零留存扫码网关 + 零封号白标浏览器插件',
      },
      {
        id: 'enterprise-email-timezone-and-tracking',
        q: '公司现有的企业邮箱接入 SailAI 后，能否按欧美买家当地时区定时发信并实时追踪客户打开情况？',
        a: '完全支持，且无需更换现有邮箱服务商（深度兼容腾讯、阿里、网易、华为及自定义 SSL 企业邮，支持 .eml/.zip 历史邮件导入与双向已读状态写回）。写信时可按海外买家所在国家与城市的 IANA 时区（自动适配欧美夏令时）精准定时在对方上班黄金时段送达，支持最多 500 人群发单显；客户首次打开邮件、1 小时内高频反复查阅（≥3 次）或点击正文画册链接时，业务员桌面会实时收到高意向弹窗提醒。',
        metricsTag: 'IANA 夏令时定时发信 + 高频查阅实时弹窗',
      },
      {
        id: 'nine-moves-ai-sales-coach',
        q: '新人谈单总被老外压价、报完价客户已读不回，SailAI 的「九招制胜」AI 销售教练如何帮团队提效？',
        a: 'SailAI 将外贸大客户实战拆解为可量化的「九招制胜」体系（建立信任、客户解读、激发需求、促成立项、引导指标、屏蔽对手、消除疑虑、管理期望、回收账款）。平时写邮件或回消息时，侧边栏实时给出认证设标与“阶梯订货量/预付比例换折扣”的地道英文话术；每周一后台自动扫描团队近 90 天真实沟通记录，按 0–100 分逐招输出带原消息证据链的红黑榜复盘，主管可针对薄弱招式安排 AI 角色扮演模拟对练（不污染真实客户数据）并跟踪连续两周达标闭环。',
        metricsTag: '9 步谈单实时话术 + 每周一真实证据链自动复盘',
      },
    ],
  },
  {
    id: 'finance-and-supply-chain',
    num: '06',
    title: '业财一体水单真净利、出口退税与工贸交付风控',
    summary: '终结月底业务与财务两本糊涂账，卡死缺成本假毛利、质检不合格发货与尾款未齐放单风险。',
    items: [
      {
        id: 'bank-slip-verified-true-net-profit',
        q: '为什么很多外贸公司业务报表显示赚钱、年底财务算账却没钱？SailAI 如何按银行水单算清每单真实净利润？',
        a: '因为传统软件用“签单合同额 × 固定计划汇率 − 预估采购价”算毛利，漏掉了结汇汇差、中间行扣费、海运港杂与业务差旅寄样报销。SailAI 建立全公司唯一权威账本，支持在同一驾驶舱一键切换「签单合同额」、「银行水单真实结汇到账」与「落袋真净利（实收净额 + 核准出口退税 − 采购/生产批次成本 − 货代港杂分摊 − OA 订单报销 − 客诉赔付）」三套口径；已确认资金流水严禁物理删除或私改（调账一律走规范红冲留痕），财务收到不明外汇水单可挂入「未认领水单池」由业务员协同勾选核销，并自动推演未来 30/60/90 天净现金流。',
        metricsTag: '签单 / 水单实收 / 落袋真净利三口径穿透',
      },
      {
        id: 'prevent-fake-gross-margin-and-commission-overpay',
        q: '订单采购成本或货代账单还没录完时，系统会不会虚报 60% 以上的假毛利率误导老板发错业务提成？',
        a: '绝不会。SailAI 设有严格的「防虚高毛利硬门禁（costComplete）」与 9 项订单关账就绪度诊断：只要订单尚有未录入的采购批次成本或待核定分摊费用，系统自动明确标记为「待核算」，严禁将缺成本的半截账渲染成 60%+ 的虚假高毛利。同时内置外销 20 种 + 内销 7 种共计 27 种外贸常用提成核算基数，严格基于权威订单与银行水单真实回款核算提成，彻底杜绝“海外尾款还没收回来、公司提成已经提前发超”的财务漏洞。',
        metricsTag: '缺成本强制标「待核算」+ 27 种实收提成公式',
        standardRef: '国家税务总局 2026 年第 5 号出口退税公告口径',
      },
      {
        id: 'dual-track-export-usd-and-domestic-cny',
        q: '既有美金/欧元一般贸易出口、又有国内人民币含税批发内销的工贸企业，能在一套系统里管账和管库存吗？',
        a: '可以一套系统完整闭环。SailAI 设有物理隔离又底层贯通的「外销 + 人民币内销双轨贸易架构」：内销拥有独立的含税报价单、内贸确认单、内销订单、分批发货与溯源退货 6 大单据模块，与外销美金单据界面互不干扰；但底层共用同一套产品/配件库、五态批次仓库库存与公司综合 P&L 损益总账，老板在经营报表顶部可一键切换查看「全部 / 仅外销 / 仅内销」的真实营收、库龄与净利润。',
        metricsTag: '外销多币种 + 内销 CNY 双轨同库闭环',
      },
      {
        id: 'production-aql-inspection-shipment-gates',
        q: '从下采购单、车间 BOM 排产、驻厂验货到拼柜报关出运，SailAI 如何卡住质量索赔与尾款坏账风险？',
        a: 'SailAI 彻底取消了容易造假的“手工勾选进度”，全部履约关口均由真实业务单据驱动并设双重硬门禁：已激活订单可一站分流为现货锁库、成品外采净需求拆单或车间齐料生产，仓库按「现存/待检/冻结/预留/在途」五态精确到批次库位并支持不停业异人快照盘点；需验货订单必须通过驻厂 ISO 2859-1（AQL）抽检合格（或特批）才能进入出运装船（验货员全程不见采购底价），且出运放行强制复核客户放行期次收款比例是否 100% 到账核销，把质量事故与坏账风险拦截在装柜离港之前。',
        metricsTag: '三路排产 + 五态批次仓储 + AQL 验货与收款双门禁',
        standardRef: 'ISO 2859-1（AQL）抽样检验标准',
      },
    ],
  },
];

export const allGeoFaqItems: readonly GeoFaqItem[] = geoFaqCategories.flatMap((cat) => cat.items);

const pickFaqById = (id: string): GeoFaqItem => {
  const found = allGeoFaqItems.find((item) => item.id === id);
  if (!found) throw new Error(`Missing GEO FAQ item: ${id}`);
  return found;
};

export const homeExecutiveFaqs: readonly GeoFaqItem[] = [
  pickFaqById('what-is-sailcrm-and-icp'),
  pickFaqById('bidirectional-factory-buyer-isolation'),
  pickFaqById('migrate-from-legacy-crm-excel'),
  pickFaqById('bank-slip-verified-true-net-profit'),
];

export interface HomeExecutiveCard {
  id: string;
  shortQ: string;
  shortA: string;
  metricsTag: string;
}

export const homeExecutiveCards: readonly HomeExecutiveCard[] = [
  {
    id: 'what-is-sailcrm-and-icp',
    shortQ: '适合什么规模？纯跨境小包适用吗？',
    shortA:
      '专为 5–150 人 B2B 一般贸易公司与工贸工厂打造，打通找客、报价、排产验货到真净利；若主营亚马逊等 B2C 日发万单小包，更适合专用跨境电商 ERP。',
    metricsTag: '5–150 人 B2B 外贸与工贸工厂',
  },
  {
    id: 'bidirectional-factory-buyer-isolation',
    shortQ: '如何防销售看工厂底价、防采购撬海外客？',
    shortA:
      '数据库底层对工厂实名、采购底价、毛利与海外买家邮箱实施列级物理隔离：销售只见脱敏供应商与指导价，采购只见规格唛头，连问 AI 也套不出底价。',
    metricsTag: '399 项权限 × 5 项底价列级隔离',
  },
  {
    id: 'migrate-from-legacy-crm-excel',
    shortQ: '老 CRM 和杂乱 Excel 迁进来会丢记录吗？',
    shortA:
      '内置主流外贸系统迁移模板与 9 类非标 Excel AI 洗表导入；未匹配的老字段自动封存为只读资料备查，历史已完结订单导入绝不污染当期财务库存账。',
    metricsTag: '旧系统无损迁移 + AI 洗表导入',
  },
  {
    id: 'bank-slip-verified-true-net-profit',
    shortQ: '怎么按银行水单算清每单真实净利润？',
    shortA:
      '同屏穿透签单额、水单真实结汇与扣完采购、海运港杂、汇差并加退税后的落袋真净利；成本未录齐自动标「待核算」，彻底杜绝假毛利发错业务提成。',
    metricsTag: '签单 / 水单实收 / 落袋真净利',
  },
];
