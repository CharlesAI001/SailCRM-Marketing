export type ContactType = 'email' | 'phone' | 'wechat';
export type ContactSource = 'hero' | 'header' | 'config' | 'data' | 'footer' | 'direct';

export const PRIVACY_VERSION: string;
export const CONTACT_TYPES: readonly ContactType[];
export const CONTACT_SOURCES: readonly ContactSource[];
export const TEAM_SIZE_OPTIONS: readonly string[];
export const DEMO_TOPICS: readonly string[];
export const CAMPAIGN_KEYS: readonly string[];
export const FIELD_LIMITS: {
  readonly contactValue: number;
  readonly wechat: number;
  readonly name: number;
  readonly company: number;
  readonly teamSize: number;
  readonly topic: number;
  readonly textareaMessage: number;
  readonly message: number;
  readonly campaignValue: number;
};

export function cleanText(value: unknown, max: number): string | null;
export function isValidEmail(value: unknown): boolean;
export function validateContactValue(contactType: string, rawValue: unknown): string;
export function normalizeContactSource(source: string | null | undefined): ContactSource;
export function extractCampaignParams(params: URLSearchParams): Record<string, string>;
export function validateContactPayload(body: unknown): boolean;
