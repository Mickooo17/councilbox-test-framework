const TRIAGE_CATEGORIES = {
  PRODUCT_BUG: '🐞 Product bug',
  LOCATOR_CHANGE: '🎯 UI / locator change',
  FLAKY_TIMING: '⏱️ Flaky / timing',
  TEST_DATA: '🧪 Test data',
  ENVIRONMENT: '🌐 Environment / network / staging',
  TEST_CODE_BUG: '🧩 Test code bug',
  UNKNOWN: '❓ Unknown',
};

/**
 * Redacts PII and secrets (emails, phone numbers, Spanish DNI/NIE, JWT/Bearer tokens,
 * password/secret values, and values in sensitive ARIA snapshot fields) before data is
 * sent to external AI APIs.
 */
function redactSensitiveData(text) {
  if (!text) return '';
  let out = String(text);

  // 1. Authorization Bearer tokens and JWTs
  out = out.replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [REDACTED_TOKEN]');
  out = out.replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, '[REDACTED_JWT]');

  // 2. Explicit secret / password key-value pairs
  out = out.replace(
    /("?(?:password|passwd|pwd|secret|api[_-]?key|refresh(?:User)?Token|x-jwt-token)"?\s*[:=]\s*["']?)([^"',\s}\]]+)(["']?)/gi,
    '$1[REDACTED]$3'
  );

  // 3. Sensitive ARIA snapshot textbox/cell lines (catches unformatted phones, IDs, passwords)
  out = out.replace(
    /(- (?:textbox|spinbutton|combobox)\s+"[^"]*(?:e-?mail|correo|phone|telephone|mobile|tel[eé]fono|m[oó]vil|password|contrase[nñ]a|dni|nie|nif|passport|pasaporte|id\s*card)[^"]*"[^:\n]*:\s*)(\S[^\n]*)/gi,
    '$1[REDACTED]'
  );

  // 4. Email addresses
  out = out.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[REDACTED_EMAIL]');

  // 5. Explicit phone/tel key-value pairs (6+ phone characters)
  out = out.replace(
    /("?(?:phone|telephone|mobile|tel|tel[eé]fono|m[oó]vil)"?\s*[:=]\s*["']?)(\+?[\d][\d\s().-]{5,}[\d])(["']?)/gi,
    '$1[REDACTED_PHONE]$3'
  );

  // 6. International phone numbers starting with '+' (at least 7 digits total)
  out = out.replace(/\+\d[\d\s().-]{6,}\d/g, match => {
    const digits = match.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15 ? '[REDACTED_PHONE]' : match;
  });

  // 7. Formatted local phone numbers (e.g., 612 345 678, 612-345-6789, (91) 123-4567)
  out = out.replace(
    /(?<!\d)(?:\(\d{2,4}\)[\s.-]?\d{3,4}[\s.-]\d{3,4}|\d{3}[\s.-]\d{3}[\s.-]\d{3,4})(?!\d)/g,
    '[REDACTED_PHONE]'
  );

  // 8. Spanish DNI / NIE (8 digits + letter, or X/Y/Z + 7 digits + letter)
  out = out.replace(/(?<![A-Za-z0-9])(?:[XYZ]\d{7}|\d{8})[A-HJ-NP-TV-Z](?![A-Za-z0-9])/gi, '[REDACTED_ID]');

  return out;
}

module.exports = {
  TRIAGE_CATEGORIES,
  redactSensitiveData,
};
