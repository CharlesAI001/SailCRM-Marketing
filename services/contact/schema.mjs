export const PRIVACY_VERSION = '2026-12-23';

export const CONTACT_TYPES = ['email', 'phone', 'wechat'];

export const CONTACT_SOURCES = ['hero', 'header', 'config', 'data', 'footer', 'direct'];

export const TEAM_SIZE_OPTIONS = ['1-5 人', '5-15 人', '15-40 人', '40-100 人', '100 人以上'];

export const DEMO_TOPICS = [
  '主动找海外买家与保利润',
  '半夜询盘自动接待',
  '1 分钟老报价表变英文 PI',
  '锁死工厂底价与算清真利润',
  '跟单验货与独立数据库',
];

export const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

export const FIELD_LIMITS = {
  contactValue: 254,
  wechat: 64,
  name: 50,
  company: 100,
  teamSize: 32,
  topic: 60,
  textareaMessage: 800,
  message: 1000,
  campaignValue: 100,
};

export function cleanText(value, max) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return [...trimmed].length <= max ? trimmed : null;
}

export function isValidEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateContactValue(contactType, rawValue) {
  if (!CONTACT_TYPES.includes(contactType)) return '请选择有效的联系渠道';
  const value = cleanText(rawValue, FIELD_LIMITS.contactValue);
  if (!value) {
    if (rawValue && typeof rawValue === 'string' && rawValue.trim()) return '联系方式过长';
    if (contactType === 'phone') return '请填写手机号码';
    if (contactType === 'email') return '请填写邮箱地址';
    if (contactType === 'wechat') return '请填写微信号';
    return '请填写联系方式';
  }
  if (contactType === 'email' && !isValidEmail(value)) {
    return '请输入有效的邮箱地址';
  }
  if (contactType === 'phone') {
    const digits = value.replace(/\D/g, '');
    if (!/^[+\d\s().-]+$/.test(value) || digits.length < 6 || digits.length > 15) {
      return '请输入包含 6 至 15 位数字的手机号码';
    }
  }
  if (contactType === 'wechat' && [...value].length > FIELD_LIMITS.wechat) {
    return `微信号不能超过 ${FIELD_LIMITS.wechat} 个字符`;
  }
  return '';
}

export function normalizeContactSource(source) {
  return typeof source === 'string' && CONTACT_SOURCES.includes(source) ? source : 'direct';
}

export function extractCampaignParams(params) {
  const entries = [];
  for (const key of CAMPAIGN_KEYS) {
    const raw = params.get(key);
    const cleaned = raw ? cleanText(raw, FIELD_LIMITS.campaignValue) : null;
    if (cleaned) entries.push([key, cleaned]);
  }
  return Object.fromEntries(entries);
}

export function validateContactPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return false;
  if (body.consent !== true || body.privacyVersion !== PRIVACY_VERSION) return false;
  if (validateContactValue(body.contactType, body.contactValue) !== '') return false;
  if (body.email !== undefined) {
    if (typeof body.email !== 'string') return false;
    if (body.email.trim() && validateContactValue('email', body.email) !== '') return false;
  }
  if (body.wechat !== undefined) {
    if (typeof body.wechat !== 'string') return false;
    if (body.wechat.trim() && validateContactValue('wechat', body.wechat) !== '') return false;
  }
  if (cleanText(body.name ?? '', FIELD_LIMITS.name) === null) return false;
  if (cleanText(body.company ?? '', FIELD_LIMITS.company) === null) return false;
  if (body.teamSize !== undefined) {
    if (cleanText(body.teamSize, FIELD_LIMITS.teamSize) === null) return false;
  }
  if (body.topics !== undefined) {
    if (!Array.isArray(body.topics) || body.topics.length > 10) return false;
    for (const topic of body.topics) {
      if (cleanText(topic, FIELD_LIMITS.topic) === null) return false;
    }
  }
  if (cleanText(body.message ?? '', FIELD_LIMITS.message) === null) return false;
  if (!CONTACT_SOURCES.includes(body.source)) return false;
  if (body.website && typeof body.website !== 'string') return false;
  if (body.campaign !== undefined) {
    if (!body.campaign || typeof body.campaign !== 'object' || Array.isArray(body.campaign)) {
      return false;
    }
    for (const [key, value] of Object.entries(body.campaign)) {
      if (!CAMPAIGN_KEYS.includes(key) || cleanText(value, FIELD_LIMITS.campaignValue) === null) {
        return false;
      }
    }
  }
  return true;
}
