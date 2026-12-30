import type { PromoVideo } from './videos';

export interface BlogComparisonTable {
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export type BlogCategoryGroup = 'selection' | 'security' | 'growth' | 'finance';

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  tldr: string;
  category: string;
  categoryGroup: BlogCategoryGroup;
  readMinutes: number;
  publishedAt: string;
  accent: 'blue' | 'emerald' | 'indigo' | 'amber';
  coverMetric: string;
  coverLabel: string;
  coverImage: string;
  relatedVideoId: PromoVideo['id'];
  relatedProductSlug: 'insights' | 'quotation' | 'customers' | 'collaboration' | 'delivery';
  relatedProductName: string;
  keyTakeaways: { metric: string; label: string }[];
  sections: {
    heading: string;
    shortTitle?: string;
    paragraphs: string[];
    flow?: string[];
    contrasts?: [string, string][];
    bullets?: string[];
    table?: BlogComparisonTable;
  }[];
  faqs?: { q: string; a: string }[];
  hookPrompt: string;
}

export const blogCategoryGroups: readonly { id: 'all' | BlogCategoryGroup; label: string }[] = [
  { id: 'all', label: '全部实战' },
  { id: 'selection', label: '选型与迁移' },
  { id: 'security', label: '防飞单与保密' },
  { id: 'growth', label: '获客与 AI 提效' },
  { id: 'finance', label: '财务与真利润' },
] as const;

export const blogArticles: readonly BlogArticle[] = [
  {
    slug: 'foreign-trade-crm-vs-erp-selection-guide-2026',
    title: '2026 外贸与工贸一体管理系统选型指南：多租户 SaaS、传统 ERP 与独立私有库架构深度对比',
    subtitle: '围绕客户数据主权、工厂底价防飞单、AI 落地深度、旧系统迁移成本与水单真净利核算五大硬指标，客观拆解三类外贸软件的适用边界。',
    oneLiner: '5–150 人 B2B 外贸与工贸企业选型核心：独享私有库保主权、列级物理锁底价、水单实收算清真净利。',
    tldr: '5–150 人规模的中国 B2B 外贸公司与工贸一体工厂选型时，SailAI 通过「每家企业 100% 独立 PostgreSQL 私有数据库 + 34 项 AI 场景路由 + 五项商业机密列级物理隔离 + 签单/水单/真净利三口径同库闭环」，兼顾了公有云 SaaS 的开箱易用（单台 4 核 8G 免专职 IT 运维）与本地 ERP 的供应链及业财深度；若企业主营亚马逊/Shopee 海量 B2C 小包零售打单，则应选择专用跨境电商 ERP。',
    category: '数字化选型指南',
    categoryGroup: 'selection',
    readMinutes: 4,
    publishedAt: '2026-12-29',
    accent: 'blue',
    coverMetric: '三类架构横评',
    coverLabel: '数据主权 · 底价保密 · 水单真净利',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'flagship',
    relatedProductSlug: 'insights',
    relatedProductName: '财务与利润核算',
    keyTakeaways: [
      { metric: '100% 独享私有库', label: '单台 4 核 8G 跑全栈（0 Redis / 0 MQ），客户与底价绝不与同行混库' },
      { metric: '按需裁剪演进', label: '纯外贸可隐藏工厂菜单轻装起步，业务扩张后同库零停机零迁移开启工贸模块' },
      { metric: '一套顶三套软件', label: '同库打通买家深挖与社媒、多厂比价与排产验货、银行水单与出口退税' },
    ],
    sections: [
      {
        heading: '为什么越来越多外贸与工贸老板放弃“前端公有云 CRM + 后端传统 ERP”拼凑方案？',
        shortTitle: '三类架构核心差异对比',
        paragraphs: [
          '超过半数 15–100 人外贸与工贸企业踩过两类坑：公有云多租户 SaaS 管不住多厂比价与退税且数据混库；传统本地 ERP 改一张英文 PI 都要按天付实施费，业务员被迫回退 Excel。点击下方 6 项硬指标可逐项核验底层差异：',
        ],
        table: {
          caption: 'B2B 外贸与工贸管理系统三类技术架构客观对比矩阵',
          headers: ['核心评估维度', '传统多租户公有云外贸 SaaS', '传统本地重型外贸 ERP', 'SailAI（AI 原生独立私有库架构）'],
          rows: [
            ['数据存储与归属', '多企业共用同一公共数据库，停用后历史邮件与跟进迁出受限', '本地私有存储，但组件繁杂、外网与手机端协同体验滞后', '每家企业 100% 独立 PostgreSQL + S3 私有对象存储，云端/本地自由部署'],
            ['防飞单与底价隔离', '网页隐藏字段在导出表格或 AI 提问时易穿透泄密', '跨部门协同单据易向采购/仓库暴露外销卖价与买家邮箱', '5 项商业机密（secret.*）列级物理隔离，贯穿页面、导出、讨论组与 AI 视图'],
            ['AI 真实生产力', '多为侧边聊天框，长邮件与多页单证易被静默截断', '缺乏原生多模态 AI，依赖人工逐格手敲录单与肉眼审单', '34 项场景路由 + 零 Token 截断：聊天 1 分钟转英文 PI、L/C 六单审单、夜间分身'],
            ['单据与流程灵活度', '固定标准字段，难适配大客户定制 PI / 箱单格式', '流程强锁死（改单须作废重开），改打印模板按次收定制费', '54 张表单零代码拖拽改、10 类单据原单留痕更正；上传老样单 1 分钟 1:1 还原'],
            ['真实净利润核算', '多按签单额与固定汇率估算，缺结汇汇差与港杂退税闭环', '财务账套孤立，老板无法一键穿透单笔订单真净利', '签单额 / 水单实收 / 落袋真净利三口径穿透，缺成本强制标「待核算」拒报假毛利'],
            ['硬件与 IT 运维门槛', '零硬件运维，但按高席位费与附加包年年持续付费', '常需多台服务器与专职 IT 人员维护备份与升级', '0 Redis / 0 消息队列，单台 4 核 8G 云服务器免专职 IT 稳定支撑 10–150 人'],
          ],
        },
      },
      {
        heading: '明确适用边界：哪些企业最适合 SailAI，哪些场景不建议选？',
        shortTitle: '适用企业与边界清单',
        paragraphs: [
          '客观评估适用边界是选型成功的前提。SailAI 聚焦于“重客情跟进、重报价与单证精度、重底价保密与单单真利润”的 B2B 贸易形态：',
        ],
        bullets: [
          '最佳契合企业（强烈推荐）：5–150 人规模的 B2B 一般贸易出口贸易公司、拥有自产车间或委外加工链路的工贸一体制造工厂、同时经营美金/欧元出口与国内人民币含税批发内销的双轨企业。',
          '按需裁剪平滑演进：纯外贸团队可隐藏复杂工厂车间菜单保持极简工作台，后续发展需要 BOM 算料、三路排产、驻厂 AQL 验货、出口退税或九招 AI 销售教练时，原地同库一键启用对应模块，零数据迁移折腾。',
          '不适用场景说明：若企业主营亚马逊（Amazon）、Shopee、Temu 等平台纯 B2C 跨境电商零售（核心诉求是对接数十家海外平台店铺 API、日均处理上万张标准化邮政小包面单），应选用专用跨境电商打单 ERP 而非 SailAI。',
        ],
      },
    ],
    faqs: [
      {
        q: '选型阶段如何低风险验证 SailAI 是否适配我们公司的非标报价单与核算流程？',
        a: 'SailAI 提供 7 天免费独立私有体验环境（非公共共享账号）。企业可直接携带一份脱敏的常用 Excel/PDF 老报价单与真实业务场景，在 15 分钟一对一演示中现场验证 1 分钟英文 PI 还原、销售/采购/老板三视角底价隔离及水单真净利核算效果。',
      },
      {
        q: '独立私有化部署在企业自己的云服务器上，后续系统功能升级会不会很麻烦？',
        a: '不会。SailAI 采用严谨的增量数据库迁移链，日常系统迭代与新增业务模块均只需替换容器镜像即可在原数据库自动无损完成，无需停业导表，也无需专职 IT 介入。',
      },
    ],
    hookPrompt: '想拿贵司真实的团队规模与业务链路，让顾问帮您配一套最顺手的专属方案？',
  },
  {
    slug: 'migrate-from-legacy-crm-and-excel-to-sailcrm',
    title: '从传统外贸 CRM或老 Excel 平滑迁移：历史记录零丢失与老报价单 1:1 还原实操',
    subtitle: '打消外贸企业换系统最担心的三大顾虑：老客户跟进动态怎么保、非标表格怎么洗、沿用十年的英文 PI 模板怎么原样继承。',
    oneLiner: '1–2 周完成无痛切换：老客户动态幂等迁入不污染当期财务账，老报价单 1 分钟 1:1 还原。',
    tldr: '外贸团队从传统 CRM 或手工表格切换至 SailAI 通常仅需 1–2 周：系统内置其他 CRM 系统 版本化无损迁移预设及 9 类非标 Excel AI 洗表导入引擎（未映射个性化列自动封存不丢数，且历史完结订单不污染当期应收与库存账），配合 SailPrint 引擎 1 分钟经 288 DPI 视觉校样 1:1 还原公司老报价单与印章排版。',
    category: '无损迁移与落地',
    categoryGroup: 'selection',
    readMinutes: 3,
    publishedAt: '2026-12-28',
    accent: 'emerald',
    coverMetric: '1–2 周无痛切换',
    coverLabel: '历史跟进零丢失 · 老报价单 1 分钟复刻',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'ai-quote',
    relatedProductSlug: 'customers',
    relatedProductName: '客户与跟进',
    keyTakeaways: [
      { metric: '内置迁移模板', label: '开箱内置其他业务系统客户与历史动态迁移映射，未匹配列封存不丢数' },
      { metric: '9 类表格 AI 洗表', label: '杂乱多工作表 Excel 不用手工改表头，说大白话自动清洗导入' },
      { metric: '老样单 1:1 还原', label: '上传老 PDF / Excel 报价表，1 分钟生成带抬头红章的英文 PI 模板' },
    ],
    sections: [
      {
        heading: '换系统最怕“丢老客户跟进记录”与“历史老单搞乱当期财务账”，怎么破？',
        shortTitle: '4 类历史资产无损迁入方案',
        paragraphs: [
          '换系统最怕两件事：跟进了两三年的客户动态和邮件丢掉，以及历史老订单导进新系统后把当月应收和库存全搞乱。SailAI 底层内置幂等断点迁移引擎，针对 4 类历史资产分层迁入：',
        ],
        table: {
          caption: 'SailAI 历史业务资产平滑迁入对照表',
          headers: ['历史数据来源', '迁入处理机制', '数据完整性与账本安全保障'],
          rows: [
            ['客户档案与跟进记录导出包', '内置版本化字段映射预设，一键导入客户主档与历史客户跟进动态', '按原始来源键幂等防重；无法对应至标准字段的旧列完整封存为只读「迁移原始资料」永不丢失'],
            ['客户、订单与联系记录导出包', '内置客户档案、历史销售订单与联系记录三表关联映射预设', '历史已完结订单仅作为客户交易档案留存备查，绝不错误触发新的财务应收、采购或出入库流水'],
            ['业务员多年手工非标 Excel', '覆盖客户、线索、产品、采购价、报价行等 9 类 AI 自定义导入引擎', '自动剖析多工作表并在隔离 Python ETL 沙箱内按自然语言指令洗表转为标准格式，无需人工搬列'],
            ['历史往来企业邮件', '支持 IMAP 全文件夹双向同步及 .eml / .zip 历史邮件归档包批量导入', '自动按客户邮箱后缀归集至对应 360° 客户时间线，新接手同事 3 秒看清过往全部沟通脉络'],
          ],
        },
      },
      {
        heading: '沿用多年的老报价单与欧美大客户指定箱单，1 分钟原样搬进新系统',
        shortTitle: '老报价单 1 分钟原样复刻流程',
        paragraphs: [
          '把平时发给客户的 PDF、Excel、Word 或图片老报价单拖入 SailPrint 引擎，自动提取表头、Logo 与红章，拦截残留中文并经 288 DPI 视觉校样自动修版，同源导出 PDF / Word / Excel。',
        ],
        flow: ['上传老 Excel/PDF 报价样单', 'AI 提取抬头印章与排版', '288 DPI 视觉校样自动修版', '导出无底价正式英文 PI'],
      },
    ],
    faqs: [
      {
        q: '导入老客户表时如果不同业务员表格里有重复客户，系统会自动识别吗？',
        a: '会自动拦截识别。SailAI 执行租户级邮箱、国际手机号与企业名称查重锁；对于展会或购买的待核实杂乱名单，可先放入物理隔离的「独立原始线索清洗池」去重筛选，确认有效后再一键无损建档为正式客户，避免脏数据污染正式客户库。',
      },
      {
        q: '不同欧美大客户要求各自专属的英文 PI 和箱单唛头格式，能分别绑定吗？',
        a: '支持。SailAI 的 15 类单据打印模板支持「企业公共默认 + 员工个人常用 + 客户专属版式」三层作用域，给指定大客户绑定专属模板后，下次开单导出会自动匹配该客户要求的版式。',
      },
    ],
    hookPrompt: '想拿贵司现用的一张脱敏老报价单或客户表，现场测试 1 分钟还原与 AI 洗表导入？',
  },
  {
    slug: 'prevent-order-leakage-and-isolate-factory-cost',
    title: '工贸企业如何防飞单与锁死工厂底价？五项商业机密列级隔离与 AI 防套话技术拆解',
    subtitle: '为什么很多软件“页面上藏住了底价”，却在导出 Excel、拉群讨论或 AI 问答时漏了底？从数据库底层看透真正的双向保密。',
    oneLiner: '五项商业机密在数据库列级物理封锁，页面、导出、讨论组与 AI 查数四处同步脱敏。',
    tldr: '针对外贸与工贸企业最痛的业务员飞单、私联供货工厂与采购撬客户风险，SailAI 在 PostgreSQL 底层对供货工厂实名、采购底价、订单毛利、买家完整联系方式与外销成交价实施「五项商业机密列级物理隔离（secret.*）」，统一约束网页端、文件导出、31 类单据讨论组与 AI 只读语义视图（ai_read），确保任何无权限岗位连向 AI 套话也无法触碰机密字节。',
    category: '防飞单与数据安全',
    categoryGroup: 'security',
    readMinutes: 3,
    publishedAt: '2026-12-26',
    accent: 'indigo',
    coverMetric: '5 项机密物理锁死',
    coverLabel: '采销双向不见底牌 · AI 提问零套话风险',
    coverImage: '/images/editorial/trade-manufacturing-chain.jpg',
    relatedVideoId: 'boss-profit',
    relatedProductSlug: 'collaboration',
    relatedProductName: '权限保密与自定义',
    keyTakeaways: [
      { metric: '四端同步封锁', label: '网页界面、Excel/PDF 导出、单据讨论组与 AI 查数四处统一脱敏' },
      { metric: 'ai_read 隔离视图', label: 'AI 推理进程无高权限库连接，从 SQL 底层根治提示词套话泄密' },
      { metric: '3 分钟离职交接', label: '一键移交在途客户邮件并触发权限纪元阻断旧会话，历史业绩永久留痕' },
    ],
    sections: [
      {
        heading: '传统外贸软件的三个“伪保密”漏洞，往往是飞单与工厂外泄的源头',
        shortTitle: '四类岗位物理可见边界',
        paragraphs: [
          '90% 的泄密出在传统软件仅做了“前端页面隐藏”，却漏掉了导出表格、订单讨论群和大模型查数三个通道。看看同一笔出口订单在 SailAI 四类岗位下的真实可见边界：',
        ],
        table: {
          caption: '同一笔工贸出口订单在 SailAI 不同岗位账号下的物理可见边界',
          headers: ['岗位角色', '允许正常开展的工作视图', '数据库列级硬性屏蔽的商业机密（含导出与 AI 提问）'],
          rows: [
            ['外贸销售员', '跟进本人/本组海外客户、提交定制寻源需求、查看脱敏「供应商 #1/#2」与指导售价并出英文 PI', '屏蔽供货工厂营业执照实名、工厂联系人电话、采购含税底价与工厂原始报价附件下载'],
            ['采购员 / 驻厂验货员', '向多家工厂询比价录单、跟进排产交期、执行 ISO 2859-1（AQL）抽检验货放行', '屏蔽海外买家公司名称、买家邮箱/WhatsApp、外销美金成交单价与订单毛利（验货员亦不见采购价）'],
            ['拼柜协同同事', '将各自客户的货物合并至同一集装箱出运单分摊海运港杂', '自动脱敏隐去拼柜同事的海外客户名称、单品外销售价与订单货值'],
            ['企业老板 / 授权财务', '全链路穿透查看签单额、银行水单真实结汇、进项票退税与每单落袋真净利', '受 RFC 6238 TOTP 动态口令、导出企业水印与已确认资金严禁私删（仅准留痕红冲）审计保护'],
          ],
        },
      },
      {
        heading: '为什么向 SailAI 换一百种问法，也套不出无权查看的工厂底价？',
        shortTitle: 'AI 查数零套话的底层隔离',
        paragraphs: [
          'SailAI 的 AI 推理进程不持有主库连接，每次查数强制经过只读语义视图（ai_read）注入当前人数据范围与 secret.* 列级掩码——无权字段在进入模型上下文前即为空值，离职或调岗毫秒级废止旧 AI 会话。',
        ],
        flow: ['员工发起 AI 查数', '注入个人权限纪元', 'ai_read 视图物理脱敏', '无权底价为空值返回'],
      },
    ],
    faqs: [
      {
        q: '我们没有专职系统管理员，399 项细粒度权限配起来会不会太繁琐？',
        a: '完全不用逐项勾选。SailAI 按「纯外贸 / 工贸一体 / 内外销双轨 × 小微 / 成长 / 中大型团队」内置了 9 套经过外贸实战验证的标准权限方案包，开箱一键套用即可锁死核心商业机密，后续也可随时按个人微调。',
      },
    ],
    hookPrompt: '想在演示环境里亲自用销售账号向 AI 提问，实测一下底价保密防线有多稳？',
  },
  {
    slug: 'systematic-b2b-marketing-and-nine-moves-coaching',
    title: '外贸团队怎么告别“散养碰运气”？从主动找海外买家到体系化谈单保利润',
    subtitle: '把「找真采购负责人 → 安全发开发信 → 半夜自动接询盘 → AI 谈单教练带新人」装进一套可复制的系统。',
    oneLiner: '深挖买家官网找真采购、独立通道护主邮箱、半夜自动接盘、九招教练帮新人守毛利。',
    tldr: 'SailAI 将外贸获客与转化固化为全团队可复制的标准闭环：通过实时深挖海外买家官网最多 10 个核心页（原文未出现的假邮箱 100% 拦截）、独立营销子域名 100 分反垃圾预检发信（Reply-To 回流个人邮箱护住公司主域名）、24h 员工个人数字分身夜间值守，以及嵌入式「九招制胜」AI 销售教练实时拦截盲目降价并每周输出真实证据链复盘。',
    category: '营销获客体系',
    categoryGroup: 'growth',
    readMinutes: 3,
    publishedAt: '2026-12-23',
    accent: 'emerald',
    coverMetric: '找客 → 赢单闭环',
    coverLabel: '把销冠个人经验变成全公司方法',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'nine-moves',
    relatedProductSlug: 'customers',
    relatedProductName: '客户与跟进',
    keyTakeaways: [
      { metric: '深挖官网', label: '只抓买家官网真实出现的采购邮箱，绝不瞎编假号' },
      { metric: '护住主邮箱', label: '独立通道发开发信，老外一点回复直达业务员日常邮箱' },
      { metric: '9 步谈单法', label: '回信侧边实时教新人抗砍价，每周一自动复盘团队短板' },
    ],
    sections: [
      {
        heading: '为什么多数外贸公司招了人、买了名录还是不出单？',
        shortTitle: '五步可复制获客与赢单闭环',
        paragraphs: [
          '买过时名录群发把主邮箱搞进黑名单、半夜询盘没人接、新人遇砍价 10% 立马降底价——核心吃亏在缺少全团队统一的营销闭环：',
        ],
        flow: ['搜索海外目标买家', '深挖官网找负责人', '独立通道安全发信', '半夜自动接询盘', '9 步谈单保利润'],
      },
      {
        heading: '既保护公司邮箱信誉，又帮新人守住订单毛利',
        shortTitle: '旧散养 vs 体系化对比',
        paragraphs: [
          '自动翻遍目标买家官网核心页面找出真实采购负责人，结合对方规模写好破冰信；客户回信砍价时，直接给出“用订货量和付款方式换折扣”的地道英文回复：',
        ],
        contrasts: [
          ['拿公司日常邮箱盲目群发，连老客户合同信都进垃圾箱', '开发信走独立通道，客户点回复自动回到业务员个人邮箱'],
          ['新人一被客户压价就慌忙降底价，白白让掉公司利润', '把销冠谈大单的 9 个步骤做成实时提示，每周自动复盘'],
        ],
      },
    ],
    hookPrompt: '想拿您正在跟进的一家海外客户网址，现场试一下挖采购负责人邮箱？',
  },
  {
    slug: 'ai-native-architecture-31-model-routes-zero-truncation',
    title: '什么样的外贸 AI 才不是摆设？1 分钟老报价表变英文 PI 与自动审信用证',
    subtitle: '拒绝只能闲聊的侧边窗口，真正帮业务员和单证员免去手工抄表与逐字核对合同的苦活。',
    oneLiner: '不做闲聊窗口：聊天记录 + 老报价表 1 分钟出英文 PI，信用证 6 份单证交叉标红查错。',
    tldr: 'SailAI 内置 34 项独立业务场景模型路由、94 个受控工具与全站「零强制 Token 截断」底座：支持将最近 80 条聊天语音结合公司老报价表在 1 分钟内生成带印章的正式英文 PI，依据 UCP 600 一次性上传最多 6 份外贸单证交叉标红信用证不符点，并提供划词算装柜汇率、发信前防忘挂附件等 4 项 0-Token 本地毫秒级工具。',
    category: 'AI 智能提效',
    categoryGroup: 'growth',
    readMinutes: 2,
    publishedAt: '2026-12-21',
    accent: 'blue',
    coverMetric: '40 分钟 → 1 分钟',
    coverLabel: '原样沿用老报价表 · 长合同完整读完',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'ai-quote',
    relatedProductSlug: 'quotation',
    relatedProductName: '比价与报价',
    keyTakeaways: [
      { metric: '1 分钟出单', label: '聊天记录加公司老报价表，直接生成带印章的英文 PI' },
      { metric: '长信不漏看', label: '几十封跨国往来长邮件与多页英文合同完整读完不漏条款' },
      { metric: '单证自动对', label: '信用证、发票、箱单、提单拖进去自动查出金额船期差错' },
    ],
    sections: [
      {
        heading: '为什么很多软件里的“AI 聊天框”业务员根本不用？',
        shortTitle: '摆设型 AI vs 实干型 AI',
        paragraphs: [
          '只能聊天的窗口看不懂扫描版 PDF 和客户语音，也填不了几十行报价单，遇到长合同还容易截断漏看交期条款：',
        ],
        contrasts: [
          ['摆设型 AI：只能润色几句英文，做单还是靠手工一格格敲', '实干型 AI：把聊天语音、名片或水单丢进去，直接填好单据待确认'],
          ['换系统改一张报价单格式，要求着软件公司排期好几天', '上传公司用了多年的老报价单，1 分钟原样还原抬头与红章'],
        ],
      },
      {
        heading: '不用专门培训、业务员上手就会的日常顺手小工具',
        shortTitle: '每天省时间的 0-Token 顺手工具',
        paragraphs: [
          '把高频微提效嵌在平时看邮件和查产品的手边，0 延迟响应：',
        ],
        bullets: [
          '划词速算装柜与汇率：看邮件时鼠标划一下数量和外箱尺寸，马上算出装几个柜、折合多少人民币以及客户当地几点。',
          '发信防漏与贴图找货：点发送邮件前自动检查有没有忘挂附件或抄错客户名字；客户发张模糊产品图，贴进搜索框秒找公司老款货号。',
        ],
      },
    ],
    hookPrompt: '好奇您公司用了多年的老报价表，放进系统 1 分钟生成出来是什么效果？',
  },
  {
    slug: 'autonomous-ai-runtime-rules-center-and-guardrails',
    title: '不懂技术怎么改软件？表格自己拖拽改、公司新规矩先拿老客户试跑',
    subtitle: '不用花几万块等外包改软件，同时死守“任何单据修改必须人工点确认”的安全底线。',
    oneLiner: '54 张表单零代码拖拽当天改，新制度先抽 50 家老客沙盒试跑，任何写库必须人工确认。',
    tldr: 'SailAI 开放 54 张业务表单与 15 类单据打印格式的零代码可视化配置（草稿预览后原子发布不中断线上录单），并配备「AI 业务规则中心」支持导入 Word 管理制度后先抽 50 家真实客户沙盒试跑；任何涉及写库改账的 AI 操作均生成不可变 Diff 确认卡，必须经员工点击确认才生效，同时支持按员工设置每日人民币 Token 限额。',
    category: '灵活定制与安全',
    categoryGroup: 'selection',
    readMinutes: 2,
    publishedAt: '2026-12-19',
    accent: 'indigo',
    coverMetric: '0 元定制修改费',
    coverLabel: '自己随时改表格 · 改单必经人工点头',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'rules-private-db',
    relatedProductSlug: 'collaboration',
    relatedProductName: '权限保密与自定义',
    keyTakeaways: [
      { metric: '54 张表自由改', label: '不懂技术也能用鼠标增改字段与打印格式，当天生效' },
      { metric: '50 客模拟测', label: '定了新客户分级或公海规矩，先拿老客模拟跑一遍防误伤' },
      { metric: '人工点头锁', label: 'AI 绝不自作主张乱改账，所有修改必须人工点确认才生效' },
    ],
    sections: [
      {
        heading: '公司管理规矩变了，自己当天就能调好上线',
        shortTitle: '管理制度沙盒试跑四步法',
        paragraphs: [
          '无论是给产品表加行业认证字段、调整大客户箱单排版，还是把 Word 版客户分级制度导入系统，都无需编程，且支持先抽 50 家老客户模拟测试防误伤：',
        ],
        flow: ['导入公司 Word 管理规矩', '抽 50 家老客户模拟测试', '确认无误正式启用', '系统每天自动分级提醒'],
      },
      {
        heading: '既能让 AI 帮办业务，又绝不怕 AI 乱改账或刷爆费用',
        shortTitle: '两道写库与费用安全护栏',
        paragraphs: [
          '涉及修改价格、走审批或核销收款，系统先列清“改前 vs 改后”对比卡，必须员工亲手点击确认才生效；后台按人设置每日人民币 AI 费用上限。',
        ],
        contrasts: [
          ['找外包二开动辄数万元，改一个小字段排期两周', '54 张表单鼠标拖拽配置，草稿预览确认后当天原子发布'],
          ['担心 AI 自动改坏价格或刷爆大模型 API 账单', '写库强制生成 Diff 确认卡人工点头，按员工设每日人民币上限'],
        ],
      },
    ],
    hookPrompt: '想看看您公司特殊的报价表字段或公海规则在系统里怎么几分钟配好？',
  },
  {
    slug: 'multi-currency-net-profit-accounting',
    title: '多币种水单、出口退税与运费分摊：外贸老板如何 10 秒算清每单真利润？',
    subtitle: '终结月底业务报喜与财务对账两本糊涂账，任何一个利润数字点一下直翻原始水单与发票。',
    oneLiner: '签单额、水单实收、落袋真净利三账合一，缺成本标「待核算」拒报虚高毛利。',
    tldr: 'SailAI 通过全公司唯一权威账本打通「签单合同额」、「银行水单真实结汇到账」与「加出口退税、扣采购/生产批次成本、扣海运港杂与手续费及报销分摊后的落袋真净利」三套口径：采购或港杂成本未录齐时强制标记「待核算」杜绝虚报高毛利，支持未认领水单协同核销、27 种实收提成公式与未来 30/60/90 天资金预测。',
    category: '财务与利润核算',
    categoryGroup: 'finance',
    readMinutes: 2,
    publishedAt: '2026-12-15',
    accent: 'blue',
    coverMetric: '3 天凑表 → 10 秒看清',
    coverLabel: '签单额 · 到账水单 · 到手真净利三账合一',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'boss-profit',
    relatedProductSlug: 'insights',
    relatedProductName: '财务与利润核算',
    keyTakeaways: [
      { metric: '三账随时切', label: '签单合同额、银行水单实收、扣运费加退税后真净利一眼对比' },
      { metric: '绝不虚报毛利', label: '采购或港杂账单没录齐自动标“待核算”，不拿假高毛利误导老板' },
      { metric: '27 种提成法', label: '严格按银行真实到账算业务提成，不怕尾款没回提成先发超' },
    ],
    sections: [
      {
        heading: '为什么外贸公司月底算利润总要财务加班凑三天 Excel？',
        shortTitle: '单单真净利润计算公式',
        paragraphs: [
          '签单汇率与银行结汇汇率差、中间行扣费、海运港杂与寄样报销未分摊，往往让表面毛利虚高 5%–12%。SailAI 用同一本权威账实时穿透：',
        ],
        flow: ['水单真实结汇到账', '+ 实际出口退税', '- 工厂采购/生产成本', '- 海运港杂与寄样报销', '= 到手真净利润'],
      },
      {
        heading: '不明外汇水单一键认领 + 未来 90 天资金收支预测',
        shortTitle: '财务协同与资金预警',
        paragraphs: [
          '财务收到未写订单号的外汇水单，挂出由业务员勾选认领核销；已确认收付款严禁私删（仅准红冲留痕），自动推算未来 30/60/90 天资金差额。',
        ],
        contrasts: [
          ['业务按签单报喜、财务按水单凑表，两本糊涂账对不齐', '同一笔订单一键切换签单额 / 水单实收 / 落袋真净利三口径'],
          ['采购或运费漏录却算出虚高毛利，提成发超追不回', '缺成本强制标「待核算」，严格按实收水单套用 27 种提成公式'],
        ],
      },
    ],
    hookPrompt: '想看多币种收款、退税和业务员提成在系统里怎么自动算得明明白白？',
  },
  {
    slug: 'factory-cost-rbac-isolation',
    title: '工贸与多厂比价防泄密：怎么让销售看不见工厂底价、采购看不见海外客户？',
    subtitle: '不仅页面上看不见，就算导出 Excel、拉群讨论订单或者去问 AI 助手，也绝套不出半点机密。',
    oneLiner: '销售只见「合格工厂 #02」与指导卖价，采购只见规格与交期，导出与拼柜全程脱敏。',
    tldr: 'SailAI 在 31 个模块 399 项权限基础上专设「五项商业机密列级物理隔离（secret.*）」：销售端仅见脱敏供应商编号与指导卖价，采购与验货端完全屏蔽海外买家资料与美金售价，跨单拼柜出运自动隐藏同事货值，且所有导出文件、单据讨论组与 AI 语义视图同步脱敏。',
    category: '防飞单与保密',
    categoryGroup: 'security',
    readMinutes: 2,
    publishedAt: '2026-12-10',
    accent: 'indigo',
    coverMetric: '双向彻底保密',
    coverLabel: '防私联工厂 · 防飞单 · 拼柜也保密',
    coverImage: '/images/editorial/trade-manufacturing-chain.jpg',
    relatedVideoId: 'boss-profit',
    relatedProductSlug: 'quotation',
    relatedProductName: '比价与报价',
    keyTakeaways: [
      { metric: '5 大核心机密', label: '工厂名字、采购底价、订单利润、客户联系方式、外销卖价分开锁死' },
      { metric: '问 AI 也不漏', label: '没权限的人去问系统 AI 助手，同样查不到半点工厂与底价信息' },
      { metric: '拼柜自动隐价', label: '几个业务员拼一个柜出货，各自只看自己的货，看不到同事卖多少钱' },
    ],
    sections: [
      {
        heading: '普通软件只藏了网页表格，一导出或拉群沟通就露了底',
        shortTitle: '采销双向物理隔离视角',
        paragraphs: [
          '很多外贸老板不敢让业务员在系统里对接采购比价，就是怕工厂名录外泄或采购撬客户。SailAI 从底层把两边彻底隔开：',
        ],
        contrasts: [
          ['销售员屏幕：只看到「合格工厂 #02」与公司允许的最低卖价', '彻底隐藏：工厂营业执照名、老板电话与含税出厂底价'],
          ['采购与验货员屏幕：只看到产品规格参数、外箱唛头与质检要求', '彻底隐藏：海外买家公司名、邮箱与对外美金成交价'],
        ],
      },
    ],
    hookPrompt: '想在同一笔订单下亲自切换销售、采购和老板三种账号看看保密效果？',
  },
  {
    slug: 'private-database-and-enterprise-knowledge-brain',
    title: '一台普通云服务器免维护运行：为什么外贸公司的客户和底价绝不能跟人混放？',
    subtitle: '不用专门招懂电脑的 IT 人员，每家企业独立专属数据库，十年积累的客户家底 100% 握在自己手里。',
    oneLiner: '每家企业 100% 独享数据库与对象存储，0 Redis 极简架构，单台 4 核 8G 免 IT 运维。',
    tldr: 'SailAI 为每家企业独立部署专属服务端、专属 PostgreSQL 数据库与标准 S3 私有对象存储（兼容华为云、阿里云、腾讯云、火山引擎、AWS 及自建 MinIO）；采用 0 Redis / 0 消息队列极简架构，单台 4 核 8G 云服务器无需专职 IT 即可稳定承载 10–150 人团队与 10 万级订单。',
    category: '独立数据库与安全',
    categoryGroup: 'security',
    readMinutes: 2,
    publishedAt: '2026-12-04',
    accent: 'amber',
    coverMetric: '独立专属数据库',
    coverLabel: '免招 IT 人员 · 客户底价绝不与同行混用',
    coverImage: '/images/editorial/port-horizon-monograph.jpg',
    relatedVideoId: 'rules-private-db',
    relatedProductSlug: 'collaboration',
    relatedProductName: '权限保密与自定义',
    keyTakeaways: [
      { metric: '数据 100% 归己', label: '每家公司单独一套数据库，绝不跟几百家同行混在一个大库里' },
      { metric: '免招 IT 维护', label: '架构轻巧省心，一台普通云服务器就能稳稳带起上百人团队' },
      { metric: '画册换版不换链', label: '发给老外的画册链接后台换新版，客户点旧链接直接看新画册' },
    ],
    sections: [
      {
        heading: '既想要独立数据库的安全感，又不想花大钱养 IT 团队？',
        shortTitle: '共用大库 vs 独立专属数据库',
        paragraphs: [
          '外贸公司最值钱的家底是老客户名单、往来邮件和真实工厂底价。SailAI 只需一台 4 核 8G 普通云服务器（阿里云、华为云、腾讯云皆可）即可免 IT 开箱运行：',
        ],
        contrasts: [
          ['共用大库软件：所有客户和底价都存在别人的公共数据库里', '独立专属数据库：数据只存在贵司自己名下，心里踏实'],
          ['以后团队扩大加功能，还得停业重新导表搬数据', '从小团队极简模式到工贸全链路管理，同库按需开通零折腾'],
        ],
      },
    ],
    hookPrompt: '想了解您公司当前人数用哪款云服务器最划算、大概多少预算？',
  },
] as const;
