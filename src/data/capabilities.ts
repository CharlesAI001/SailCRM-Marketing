interface CapChip {
  name: string;
  tier: 'core' | 'pro';
}

interface CapDomain {
  code: string;
  name: string;
  title: string;
  href: string;
  altHref?: string;
  altLabel?: string;
  chips: CapChip[];
}

export const domains: CapDomain[] = [
  {
    code: '核心方案 · AI 智能提效',
    name: 'AI 智能提效',
    title: 'AI 免手敲做单、单证核验与辅助管理',
    href: '/ai/',
    chips: [
      { name: '打字问经营自动出图表', tier: 'core' },
      { name: '老报价表 1 分钟变英文 PI', tier: 'core' },
      { name: '信用证与报关单证自动查错', tier: 'core' },
      { name: '划词算装柜汇率等 8 项小工具', tier: 'core' },
      { name: '杂乱老 Excel 自动整理导入', tier: 'core' },
      { name: '产品换欧美场景图免切 PS', tier: 'core' },
      { name: 'AI 花费账单与每日额度控制', tier: 'core' },
      { name: '半夜 24 小时自动接待询盘', tier: 'pro' },
      { name: '销冠谈单教练与每周团队复盘', tier: 'pro' },
      { name: '微信/WA 聊天一键转报价与订单', tier: 'pro' },
      { name: '公司管理规矩自动执行与试跑', tier: 'pro' },
    ],
  },
  {
    code: '获客与管客 · 营销与客户跟进',
    name: '营销获客与客户跟进',
    title: '主动开发海外买家、谈单教练与全渠道留底',
    href: '/product/customers/',
    altHref: '/marketing-system/',
    altLabel: '进入「营销获客体系」专页 ↗',
    chips: [
      { name: '深挖海外买家官网找采购负责人', tier: 'core' },
      { name: '展会杂乱名片独立筛选池', tier: 'core' },
      { name: '客户全记录汇总与防撞单', tier: 'core' },
      { name: '长期不跟进自动收回公海', tier: 'core' },
      { name: '在谈商机看板与成单预测', tier: 'core' },
      { name: '外贸企业邮箱 (定时发信/看信提醒)', tier: 'core' },
      { name: '手机 WhatsApp 扫码同步聊天', tier: 'core' },
      { name: '阿里国际站与 WA 防封号同步助手', tier: 'core' },
      { name: '独立通道群发开发信不伤主邮箱', tier: 'pro' },
    ],
  },
  {
    code: '业务模块 02 · 比价与报价',
    name: '比价与报价',
    title: '产品库、多厂比价锁底价与快速出英文 PI',
    href: '/product/quotation/',
    chips: [
      { name: '内置 1.2 万条海关编码与退税率', tier: 'core' },
      { name: '内外箱包装自动算总箱数与装柜', tier: 'core' },
      { name: '按目标毛利反推对外美金报价', tier: 'core' },
      { name: '已发英文报价单自动存档防篡改', tier: 'core' },
      { name: '正式销售订单与分批拆单', tier: 'core' },
      { name: '寄样品单独立跟踪转大货', tier: 'core' },
      { name: '多家工厂比价并对销售锁死底价', tier: 'pro' },
      { name: '配件原料库与车间自产算料成本', tier: 'pro' },
      { name: '国内人民币含税批发内销管理', tier: 'pro' },
    ],
  },
  {
    code: '业务模块 03 · 生产、验货与出运',
    name: '生产、验货与出运',
    title: '三路排产、批次仓储、驻厂验货与报关单证',
    href: '/product/delivery/',
    chips: [
      { name: '合作工厂档案与国内采购合同', tier: 'core' },
      { name: '卡壳与延期订单异常提醒看板', tier: 'core' },
      { name: '多业务员拼柜出货自动隐藏货值', tier: 'core' },
      { name: '全套 8 类外贸报关单证管理', tier: 'core' },
      { name: '现货 / 外采 / 自家车间三路排产', tier: 'pro' },
      { name: '精准分批管库存与不停工盘点', tier: 'pro' },
      { name: '驻厂抽检验货 (不合格拦住不准发)', tier: 'pro' },
      { name: '货代快递档案与美金/人民币运费同记', tier: 'pro' },
      { name: '售后客诉跟进与海外买家打分链接', tier: 'pro' },
    ],
  },
  {
    code: '业务模块 04 · 财务与利润核算',
    name: '财务与利润核算',
    title: '外汇水单对账、出口退税提成与每单真净利',
    href: '/product/insights/',
    chips: [
      { name: '按银行水单当天真实结汇算收入', tier: 'core' },
      { name: '不明外汇水单挂出由业务员认领', tier: 'core' },
      { name: '工厂货款合并请款与预付款抵扣', tier: 'core' },
      { name: '已确认收付款严禁私删防做假账', tier: 'core' },
      { name: '老板经营总览与年度业绩目标', tier: 'core' },
      { name: '工厂进项专票与出口退税全跟踪', tier: 'pro' },
      { name: '27 种外贸常用业务提成自动核算', tier: 'pro' },
      { name: '每笔订单到手真净利润精准核算', tier: 'pro' },
      { name: '未来 90 天资金预测 & 8 张团队考核表', tier: 'pro' },
    ],
  },
  {
    code: '业务模块 05 · 权限保密与自定义',
    name: '权限保密与自定义',
    title: '岗位防泄密、零代码改表与独立专属数据库',
    href: '/product/collaboration/',
    chips: [
      { name: '不懂技术自己鼠标拖拽改 54 张表格', tier: 'core' },
      { name: '订单中途改数量直接在原单留底修改', tier: 'core' },
      { name: '各岗位防飞单防泄密精细权限模板', tier: 'core' },
      { name: '其他系统的客户数据一键迁入', tier: 'core' },
      { name: '公司资料库 (换新版画册不用换旧链接)', tier: 'core' },
      { name: '员工周报与月报自动汇总生成', tier: 'core' },
      { name: '配套安卓手机 App 外出随时办公', tier: 'core' },
      { name: '每家企业独立专属数据库免 IT 维护', tier: 'core' },
      { name: '差旅寄样报销批完直接算进订单成本', tier: 'pro' },
      { name: '订单内部沟通群自动对无权限人隐价', tier: 'pro' },
    ],
  },
];
