import type { ProductTopic } from './topics';

type View = {
  tab: string;
  id?: string;
  title: string;
  badge: string;
  text: string;
  heading?: [string, string];
  hint?: string;
  values?: string[];
  amount?: number;
  rows?: [string, string, string][];
};
type Scene = {
  label: string;
  heading: [string, string];
  hint: string;
  graphic:
    | 'match'
    | 'activity'
    | 'prices'
    | 'calculator'
    | 'stock'
    | 'release'
    | 'ledger'
    | 'cash'
    | 'access'
    | 'change';
  views: View[];
};

export const scenes: Record<ProductTopic['slug'], [Scene, Scene]> = {
  customers: [
    {
      label: '客户归属',
      heading: ['展会带回的名片，', '谁已经在跟进？'],
      hint: '用邮箱、手机或集团名称查重。找到已有档案，就能看见负责人和跟进记录。',
      graphic: 'match',
      views: [
        {
          tab: '公司邮箱',
          id: 'channel-sync',
          title: '@medpure-dental.com',
          badge: '公司域名匹配 · MedPure',
          text: '先查林晓的跟进记录，避免重复联系。',
        },
        {
          tab: '手机号码',
          title: '+1 312 *** 8492',
          badge: '手机号码匹配 · 已有联系人',
          text: '已找到相同号码，无需再建一份档案。',
        },
        {
          tab: '集团客户',
          title: 'MedPure Dental',
          badge: '同一集团 · 已成交 3 单',
          text: '先核对历史报价，再申请共同跟进。',
        },
      ],
    },
    {
      label: '跟进与转化',
      heading: ['报价发出去后，', '客户看了什么？'],
      hint: '从邮件打开到查看附件，按时间看买家最近的动作，决定下一封邮件跟进什么。',
      graphic: 'activity',
      views: [
        {
          tab: '邮件追踪',
          id: 'mail-track',
          title: 'Rachel Meyer · 邮件动态',
          badge: '报价邮件打开 4 次',
          rows: [
            ['quote', '查看认证附件', '今天 10:26'],
            ['mail', '第 4 次打开报价邮件', '今天 10:23'],
            ['mail', '此前打开邮件 3 次', '昨天'],
          ],
          text: '买家刚查看认证附件，下一封邮件可以跟进认证要求。',
        },
        {
          tab: '公海回收',
          heading: ['长时间没联系，', '哪些客户该回收？'],
          hint: '先核对最近一次往来，再排除正在寄样、报价和排产的客户。',
          title: '公海回收预览',
          badge: '20 家客户',
          rows: [
            ['users', '连续 30 天无往来', '12 家待回收'],
            ['shield', '寄样、报价或排产中', '8 家受保护'],
          ],
          text: '回收前先核对名单，进行中的客户继续保留。',
        },
        {
          tab: '渠道对比',
          heading: ['展会和主动开发，', '哪个渠道成交多？'],
          hint: '按线索来源对比同一时期的成交额，看看两种获客方式相差多少。',
          title: '渠道成交对比',
          badge: '本期成交额',
          values: ['德国展会', '$184,000', '主动开发', '$126,500'],
          amount: 68.75,
          text: '本期德国展会比主动开发多成交 $57,500。',
        },
      ],
    },
  ],
  quotation: [
    {
      label: '多厂比价与权限',
      heading: ['同一张订单，', '谁能看采购底价？'],
      hint: '切换岗位，看看谁能查看厂名、客户和价格。',
      graphic: 'prices',
      views: [
        {
          tab: '销售视角',
          id: 'bidir-secret',
          title: 'SO-1108 · 500 台',
          badge: '销售可见范围',
          values: ['合格工厂 #02', '', 'MedPure', '$58.00'],
          text: '销售只看工厂代号，导出和 AI 查询时也会隐藏采购底价。',
        },
        {
          tab: '采购视角',
          title: 'SO-1108 · 500 台',
          badge: '采购可见范围',
          values: ['工厂 B', '¥244.00', '客户已隐藏', ''],
          text: '采购可见厂名和成本，买家名称与外销价已隐藏。',
        },
        {
          tab: '主管视角',
          title: 'SO-1108 · 500 台',
          badge: '主管可见范围',
          values: ['工厂 B', '¥244.00', 'MedPure', '$58.00'],
          text: '主管可核对两端价格，比较自制成本 ¥226.50 和外采价 ¥244.00。',
        },
      ],
    },
    {
      label: '报价试算',
      heading: ['想留多少毛利，', '每件该报多少钱？'],
      hint: '每件综合成本 $40，共 500 件。拖动毛利率试算，单价向上取整到美分。',
      graphic: 'calculator',
      views: [20, 25, 32].map((amount) => ({
        tab: amount + '% 毛利',
        amount,
        title: '',
        badge: '',
        text: '',
      })),
    },
  ],
  delivery: [
    {
      label: '订单备货',
      heading: ['500 台订单，', '还缺多少货？'],
      hint: '先锁定可用现货，再用车间生产和外采补足缺口。切换备货进度，看看每批货从哪里来。',
      graphic: 'stock',
      views: [
        {
          tab: '锁定现货',
          title: 'SO-202611 · 备货明细',
          badge: '缺口 380 台',
          amount: 120,
          text: '已锁定 120 台现货。待检、在途和其他订单占用的库存不计入可发数量。',
        },
        {
          tab: '车间完工',
          title: 'SO-202611 · 备货明细',
          badge: '还需外采 180 台',
          amount: 320,
          text: '车间完工 200 台，原料成本归入本批产品。剩下的 180 台由工厂供货。',
        },
        {
          tab: '外采入库',
          title: 'SO-202611 · 备货明细',
          badge: '全部备齐',
          amount: 500,
          text: '外采 180 台已入库，下一步核对验货结果和装运条件。',
        },
      ],
    },
    {
      label: '验货与放单',
      heading: ['货已经备齐，', '能不能放行？'],
      hint: '验货通过后安排出运，尾款收齐再放提单。切换节点，查看哪些条件还没满足。',
      graphic: 'release',
      views: [
        {
          tab: '验货未过',
          title: 'SO-202611 · 出运记录',
          badge: '暂停出运',
          amount: 0,
          values: ['等待复验', '距截关还有 3 天'],
          text: '质检员已上传现场照片。先返工复验，验货通过后才能安排出运。',
        },
        {
          tab: '拼柜出运',
          id: 'lcl-secret',
          title: 'SO-202611 · 出运记录',
          badge: '提单锁定',
          amount: 2,
          values: ['待收 $33,950', '1 × 40HQ 已出运'],
          text: '拼柜后业务员只看自己的客户与货值。70% 尾款尚未到账，提单继续锁定。',
        },
        {
          tab: '尾款到账',
          title: 'SO-202611 · 出运记录',
          badge: '满足放单条件',
          amount: 4,
          values: ['已收 $33,950', '尾款水单已核对'],
          text: '核对尾款水单后可以放单，报关资料同步给财务。',
        },
      ],
    },
  ],
  insights: [
    {
      label: '单笔利润试算',
      heading: ['一笔货款到账，', '能赚多少？'],
      hint: '按银行实际结汇金额入账。切换成本和退税状态，看看哪些款项影响这笔订单的利润。',
      graphic: 'ledger',
      views: [
        {
          tab: '缺运费',
          title: '收支明细 · 人民币',
          badge: '待核算',
          values: ['¥100,000', '− ¥72,000', '待补录', '¥0'],
          text: '货代账单还没到，运费不能按零元计算。先保留待核算状态。',
        },
        {
          tab: '补齐费用',
          title: '收支明细 · 人民币',
          badge: '利润 ¥20,000',
          values: ['¥100,000', '− ¥72,000', '− ¥8,000', '¥0'],
          text: '结汇实收扣除采购成本和运费，尚未收到的退税暂不计入。',
        },
        {
          tab: '退税到账',
          id: 'true-profit',
          title: '收支明细 · 人民币',
          badge: '利润 ¥25,000',
          values: ['¥100,000', '− ¥72,000', '− ¥8,000', '+ ¥5,000'],
          text: '报关单与工厂专票匹配后，实际到账的 ¥5,000 退税计入本单。',
        },
      ],
    },
    {
      label: '经营与回款',
      heading: ['签了多少单，', '到账多少？'],
      hint: '核对同一批合同的银行实收，区分未付尾款和已到账金额。提成按实际收款计算。',
      graphic: 'cash',
      views: [
        {
          tab: '到账核对',
          title: '本期新签合同',
          badge: '待收 ¥61.58 万',
          values: ['合同总额', '¥248 万', '银行实收', '¥186.42 万'],
          amount: 75.17,
          text: '这批合同已收到 75.17% 的货款，剩余尾款可按订单追踪。',
        },
        {
          tab: '认领水单',
          id: 'slip-claim',
          heading: ['一笔合并汇款，', '怎么核销两笔定金？'],
          hint: '按订单认领定金，单独记录手续费，核对银行实际到账金额。',
          title: '合并汇款 · 美元',
          badge: '实收 $14,525',
          rows: [
            ['quote', '订单 A · 定金', '$10,000'],
            ['quote', '订单 B · 定金', '$4,550'],
            ['handover', '银行手续费', '− $25'],
          ],
          text: '林晓认领两笔定金，合计 $14,550，扣除手续费后与水单一致。',
        },
        {
          tab: '资金预测',
          heading: ['未来 90 天，', '预计能结余多少？'],
          hint: '汇总到期尾款、退税和工厂应付款，将预测与已入账现金分开查看。',
          title: '未来 90 天 · 资金预测',
          badge: '预计结余 ¥112 万',
          values: ['预计流入', '¥440 万', '预计流出', '¥328 万'],
          amount: 74.55,
          text: '预计流入减去预计流出，得到未来 90 天的净现金流。',
        },
      ],
    },
  ],
  collaboration: [
    {
      label: '订单沟通权限',
      heading: ['在同一个订单群，', '谁能看底价？'],
      hint: '销售、采购和仓库一起协调交期。切换岗位，看看每个人能用哪些信息完成工作。',
      graphic: 'access',
      views: [
        {
          tab: '外贸销售',
          title: 'SO-1108 · 订单群',
          badge: '客户可见',
          rows: [
            ['users', '海外客户', 'Atlas Imports'],
            ['quote', '外销单价', '$58.00'],
            ['lock', '厂名与采购价', '已隐藏'],
          ],
          text: '销售只能查看名下客户。用 AI 查数也沿用本人的权限。',
        },
        {
          tab: '采购人员',
          title: 'SO-1108 · 订单群',
          badge: '工厂可见',
          rows: [
            ['layers', '供货工厂', '工厂 B'],
            ['quote', '采购单价', '¥244.00'],
            ['lock', '客户与外销价', '已隐藏'],
          ],
          text: '采购按规格和交期联系工厂，无需接触买家的联系方式。',
        },
        {
          tab: '仓库同事',
          title: 'SO-1108 · 订单群',
          badge: '发货要求可见',
          rows: [
            ['layers', '装箱数量', '50 箱 × 10 台'],
            ['task', '外箱唛头', 'SO-1108'],
            ['lock', '采购价与外销价', '已隐藏'],
          ],
          text: '仓库按数量和唛头核对出货，两端价格都不显示。调岗后收回旧权限。',
        },
      ],
    },
    {
      label: '表格与团队协作',
      heading: ['业务有变化，', '原记录怎么留？'],
      hint: '对比调整前后的业务记录，看看哪些信息更新了，哪些资料仍能追溯。',
      graphic: 'change',
      views: [
        {
          tab: '调整表格',
          title: '业务表格 · 验货单',
          badge: '保留原单号',
          values: ['原有字段', '包装、数量', '新增字段', '验货照片'],
          text: '54 张业务表格和 15 类打印格式可自行调整，增加字段后原单号不变。',
        },
        {
          tab: '更新画册',
          id: 'live-catalog',
          title: '产品画册.pdf',
          badge: '原链接有效',
          values: ['历史版本', '第 01 版', '当前版本', '第 02 版'],
          text: '在后台替换产品画册，客户再次打开原链接即可查看新版。',
        },
        {
          tab: '离职交接',
          title: '客户、订单与邮件',
          badge: '交接完成',
          values: ['原负责人', '林晓', '接手人', '陈晨'],
          text: '在谈客户和邮件移交给接手人，旧账号会话失效，历史业绩仍归原员工。',
        },
      ],
    },
  ],
};
