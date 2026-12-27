export interface RawInquiryInput {
  name?: unknown;
  email?: unknown;
  brandName?: unknown;
  company?: unknown;
  website?: unknown;
  productCategory?: unknown;
  category?: unknown;
  packageInterest?: unknown;
  package_interest?: unknown;
  projectNeeds?: unknown;
  project_details?: unknown;
  budget?: unknown;
  // Honeypot field for bot protection
  website_hp?: unknown;
  confirm_company_hp?: unknown;
}

export interface SanitizedInquiryData {
  name: string;
  email: string;
  company: string;
  website: string;
  category: string;
  package_interest: string;
  project_details: string;
  budget: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  data?: SanitizedInquiryData;
}

/**
 * Strips HTML tags, trims whitespace, and removes dangerous control characters.
 */
export function sanitizeString(val: unknown, maxLength: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F]/g, '') // remove control chars
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates email format according to standard RFC patterns.
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email);
}

/**
 * Validates phone numbers (allows +, spaces, hyphens, parentheses, 7-20 digits).
 */
export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s()-]{7,24}$/.test(phone);
}

/**
 * Validates and normalizes website / product URL.
 */
export function normalizeAndValidateUrl(rawUrl: string): { isValid: boolean; normalizedUrl: string } {
  let url = rawUrl.trim();
  if (!url) return { isValid: false, normalizedUrl: '' };

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  try {
    const parsed = new URL(url);
    const hasValidHostname = parsed.hostname.includes('.') && parsed.hostname.length >= 4;
    return {
      isValid: hasValidHostname && ['http:', 'https:'].includes(parsed.protocol),
      normalizedUrl: parsed.toString(),
    };
  } catch {
    return { isValid: false, normalizedUrl: rawUrl };
  }
}

function hasHoneypotTriggered(input: Record<string, unknown>): boolean {
  const honeypot1 = input.website_hp;
  const honeypot2 = input.confirm_company_hp;
  return (
    (typeof honeypot1 === 'string' && honeypot1.trim().length > 0) ||
    (typeof honeypot2 === 'string' && honeypot2.trim().length > 0)
  );
}

const ALLOWED_CATEGORIES = new Set([
  'Skincare',
  'Cosmetics',
  'Makeup',
  'Pet Products',
  'Wellness & Lifestyle',
  'Other DTC Product',
]);

/**
 * Performs comprehensive server-side validation and sanitization for /api/contact.
 */
export function validateInquiryInput(input: RawInquiryInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (hasHoneypotTriggered(input as Record<string, unknown>)) {
    errors.spam = 'Spam submission detected.';
    return { isValid: false, errors };
  }

  const name = sanitizeString(input.name, 100);
  if (!name) {
    errors.name = 'Please provide your full name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const email = sanitizeString(input.email, 254).toLowerCase();
  if (!email) {
    errors.email = 'Please provide your work email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please provide a valid work email address.';
  }

  const company = sanitizeString(input.company || input.brandName, 150);
  if (!company) {
    errors.company = 'Please provide your brand or company name.';
  } else if (company.length < 2) {
    errors.company = 'Brand name must be at least 2 characters.';
  }

  const rawWebsite = sanitizeString(input.website, 255);
  let website = '';
  if (!rawWebsite) {
    errors.website = 'Please provide your website or product URL.';
  } else {
    const urlCheck = normalizeAndValidateUrl(rawWebsite);
    if (!urlCheck.isValid) {
      errors.website = 'Please provide a valid website or product link (e.g. https://yourbrand.com).';
    } else {
      website = urlCheck.normalizedUrl;
    }
  }

  const rawCategory = sanitizeString(input.category || input.productCategory, 80);
  const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : 'Other DTC Product';

  const package_interest = sanitizeString(
    input.package_interest || input.packageInterest,
    120
  ) || 'Creative Test Pack ($200)';

  const budget = sanitizeString(input.budget, 80) || 'Unspecified';

  const project_details = sanitizeString(input.project_details || input.projectNeeds, 3000);
  if (!project_details) {
    errors.project_details = 'Please describe your project requirements and target creative goals.';
  } else if (project_details.length < 15) {
    errors.project_details = 'Please provide at least 15 characters describing what creative you need.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    data: {
      name,
      email,
      company,
      website,
      category,
      package_interest,
      project_details,
      budget,
    },
  };
}

export interface SanitizedBookingData {
  name: string;
  email: string;
  mobile: string;
  projectType: string;
  message: string;
}

export function validateBookingInput(input: Record<string, unknown>): {
  isValid: boolean;
  errors: Record<string, string>;
  data?: SanitizedBookingData;
} {
  const errors: Record<string, string> = {};

  if (hasHoneypotTriggered(input)) {
    errors.spam = 'Spam submission detected.';
    return { isValid: false, errors };
  }

  const name = sanitizeString(input.name, 100);
  if (name.length < 2) errors.name = 'Please enter your full name (at least 2 characters).';

  const email = sanitizeString(input.email, 254).toLowerCase();
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';

  const mobile = sanitizeString(input.mobile, 30);
  if (!isValidPhone(mobile)) errors.mobile = 'Please enter a valid phone or WhatsApp number.';

  const projectType = sanitizeString(input.projectType, 120);
  if (projectType.length < 2) errors.projectType = 'Please select a valid project type.';

  const message = sanitizeString(input.message, 3000);
  if (message.length < 10) errors.message = 'Please provide a brief project summary (at least 10 characters).';

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    data: { name, email, mobile, projectType, message },
  };
}

export interface SanitizedSchoolTrialData {
  name: string;
  school: string;
  mobile: string;
  plan: string;
}

export function validateSchoolTrialInput(input: Record<string, unknown>): {
  isValid: boolean;
  errors: Record<string, string>;
  data?: SanitizedSchoolTrialData;
} {
  const errors: Record<string, string> = {};

  if (hasHoneypotTriggered(input)) {
    errors.spam = 'Spam submission detected.';
    return { isValid: false, errors };
  }

  const name = sanitizeString(input.name, 100);
  if (name.length < 2) errors.name = 'Please enter the administrator name.';

  const school = sanitizeString(input.school, 150);
  if (school.length < 2) errors.school = 'Please enter the school or institution name.';

  const mobile = sanitizeString(input.mobile, 30);
  if (!isValidPhone(mobile)) errors.mobile = 'Please enter a valid phone or WhatsApp number.';

  const plan = sanitizeString(input.plan, 100);
  if (plan.length < 2) errors.plan = 'Please select a valid plan.';

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    data: { name, school, mobile, plan },
  };
}

export interface SanitizedUgcBriefData {
  brandName: string;
  contactName: string;
  email: string;
  website: string;
  niche: string;
  packageSelected: string;
  productDetails: string;
  targetAudience: string;
  creativeRequirements: string;
  referenceLinks: string;
  advertisingPreferences: string;
  paymentPreference: string;
}

export function validateUgcBriefInput(input: Record<string, unknown>): {
  isValid: boolean;
  errors: Record<string, string>;
  data?: SanitizedUgcBriefData;
} {
  const errors: Record<string, string> = {};

  if (hasHoneypotTriggered(input)) {
    errors.spam = 'Spam submission detected.';
    return { isValid: false, errors };
  }

  const brandName = sanitizeString(input.brandName, 120);
  if (brandName.length < 2) errors.brandName = 'Please provide your brand name.';

  const contactName = sanitizeString(input.contactName, 100);
  if (contactName.length < 2) errors.contactName = 'Please provide your full name.';

  const email = sanitizeString(input.email, 254).toLowerCase();
  if (!isValidEmail(email)) errors.email = 'Please provide a valid work email address.';

  const rawWebsite = sanitizeString(input.website, 255);
  const urlCheck = normalizeAndValidateUrl(rawWebsite);
  if (!urlCheck.isValid) {
    errors.website = 'Please provide a valid store or product URL.';
  }

  const niche = sanitizeString(input.niche, 80) || 'Skincare';
  const packageSelected = sanitizeString(input.packageSelected, 120) || 'UGC Starter Pack ($200)';

  const productDetails = sanitizeString(input.productDetails, 2000);
  if (productDetails.length < 15) {
    errors.productDetails = 'Please describe your product and key benefits (at least 15 characters).';
  }

  const targetAudience = sanitizeString(input.targetAudience, 1000);
  if (targetAudience.length < 10) {
    errors.targetAudience = 'Please describe your target audience (at least 10 characters).';
  }

  const creativeRequirements = sanitizeString(input.creativeRequirements, 2000);
  if (creativeRequirements.length < 10) {
    errors.creativeRequirements = 'Please specify your creative direction, hooks, or angle requirements.';
  }

  const referenceLinks = sanitizeString(input.referenceLinks, 1000);
  const advertisingPreferences = sanitizeString(input.advertisingPreferences, 500) || 'TikTok & Instagram Reels (9:16)';
  const paymentPreference = sanitizeString(input.paymentPreference, 60) || 'Wise';

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    data: {
      brandName,
      contactName,
      email,
      website: urlCheck.normalizedUrl,
      niche,
      packageSelected,
      productDetails,
      targetAudience,
      creativeRequirements,
      referenceLinks,
      advertisingPreferences,
      paymentPreference,
    },
  };
}
