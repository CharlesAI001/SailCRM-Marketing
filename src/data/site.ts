const rawOperatorName = import.meta.env.PUBLIC_OPERATOR_NAME?.trim() ?? '';
const rawContactEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() ?? '';
const operatorNameEn = import.meta.env.PUBLIC_OPERATOR_NAME_EN?.trim() ?? '';
const contactEmail = rawContactEmail || 'support@sailcrm.cn';
const legalEmail = import.meta.env.PUBLIC_LEGAL_EMAIL?.trim() || 'privacy@sailcrm.cn';
const wechatId = import.meta.env.PUBLIC_WECHAT_ID?.trim() || 'sailcrm';
const wechatQr = import.meta.env.PUBLIC_WECHAT_QR?.trim() || '/images/wechat-qr.png';
const rawDemoUrl = import.meta.env.PUBLIC_DEMO_URL;
const demoUrl =
  rawDemoUrl === undefined
    ? 'https://www.sailcrm.top'
    : /^(false|off|none|0)$/i.test(rawDemoUrl.trim())
      ? ''
      : rawDemoUrl.trim() || 'https://www.sailcrm.top';
const dataLocation = import.meta.env.PUBLIC_DATA_LOCATION?.trim() ?? '';
const retentionDays = Number(import.meta.env.PUBLIC_RETENTION_DAYS ?? 0);
const icpNumber = import.meta.env.PUBLIC_ICP_NUMBER?.trim() || '鄂ICP备2026072753号';
const icpUrl = import.meta.env.PUBLIC_ICP_URL?.trim() || 'https://beian.miit.gov.cn/';
const googleSiteVerification = import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ?? '';
const rawClarityId = import.meta.env.PUBLIC_CLARITY_ID;
const clarityId =
  rawClarityId === undefined
    ? '100jetxvs0b'
    : /^(false|off|none|0)$/i.test(rawClarityId.trim())
      ? ''
      : rawClarityId.trim();
const configuredSameAs = (import.meta.env.PUBLIC_SAME_AS ?? '')
  .split(',')
  .map((item: string) => item.trim())
  .filter((item: string) => /^https?:\/\//i.test(item));
const sameAs = Array.from(
  new Set([
    ...(/^https?:\/\//i.test(demoUrl) ? [demoUrl] : []),
    ...configuredSameAs,
  ]),
);
const companyNameZh = rawOperatorName || '武汉远帆数创科技有限公司';
const companyNameEn = operatorNameEn || 'Wuhan Yuanfan Shuchuang Technology Co., Ltd.';
const publicDetailsReady =
  Boolean(rawOperatorName && rawContactEmail && dataLocation) &&
  Number.isInteger(retentionDays) &&
  retentionDays > 0;
const rawContactApiEnabled = import.meta.env.PUBLIC_CONTACT_API_ENABLED?.trim().toLowerCase();
const contactApiEnabled = publicDetailsReady && rawContactApiEnabled !== 'false';

export const site = {
  companyNameZh,
  companyNameEn,
  contactEmail,
  legalEmail,
  wechatId,
  wechatQr,
  demoUrl,
  dataLocation,
  retentionDays,
  icpNumber,
  icpUrl,
  googleSiteVerification,
  clarityId,
  sameAs,
  publicDetailsReady,
  contactApiEnabled,
  indexable: publicDetailsReady && import.meta.env.PUBLIC_INDEXABLE === 'true',
};
