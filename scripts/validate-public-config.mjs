import { isValidEmail } from '../services/contact/schema.mjs';

if (typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile('.env');
  } catch {}
}

const required = [
  'PUBLIC_SITE_URL',
  'PUBLIC_OPERATOR_NAME',
  'PUBLIC_CONTACT_EMAIL',
  'PUBLIC_DATA_LOCATION',
  'PUBLIC_RETENTION_DAYS',
];
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length) throw new Error(`Missing public site configuration: ${missing.join(', ')}`);
const url = new URL(process.env.PUBLIC_SITE_URL);
if (url.protocol !== 'https:' || !url.hostname.includes('.'))
  throw new Error('PUBLIC_SITE_URL must be a public HTTPS URL');
if (!isValidEmail(process.env.PUBLIC_CONTACT_EMAIL))
  throw new Error('PUBLIC_CONTACT_EMAIL must be an email address');
const days = Number(process.env.PUBLIC_RETENTION_DAYS);
if (!Number.isInteger(days) || days <= 0)
  throw new Error('PUBLIC_RETENTION_DAYS must be a positive integer');
const indexable = process.env.PUBLIC_INDEXABLE || 'false';
if (!['true', 'false'].includes(indexable))
  throw new Error('PUBLIC_INDEXABLE must be true or false');
const contactApiEnabled = process.env.PUBLIC_CONTACT_API_ENABLED?.trim().toLowerCase();
if (contactApiEnabled && !['true', 'false'].includes(contactApiEnabled))
  throw new Error('PUBLIC_CONTACT_API_ENABLED must be true or false');
if (indexable === 'true') {
  const placeholderDomain = (hostname) =>
    ['example.com', 'example.net', 'example.org'].some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    ) || /\.(example|test|invalid|localhost)$/.test(hostname);
  const emailDomain = process.env.PUBLIC_CONTACT_EMAIL.split('@')[1].toLowerCase();
  if (placeholderDomain(url.hostname) || placeholderDomain(emailDomain))
    throw new Error('Indexable production builds require real site and email domains');
  if (
    /^(your |example |示例|测试)/i.test(process.env.PUBLIC_OPERATOR_NAME.trim()) ||
    /^(country or region|example |示例|测试)/i.test(process.env.PUBLIC_DATA_LOCATION.trim())
  )
    throw new Error('Indexable production builds require real operator and storage details');
}
console.log('Public site configuration is complete');
