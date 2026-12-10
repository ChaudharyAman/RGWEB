const LOCAL_HOST_PATTERN = /^(localhost|127\.0\.0\.1)$/i;
const LOCAL_API_URL_PATTERN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i;

const normalizeUrl = (value) => {
  const trimmed = String(value || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  return trimmed.replace(/^http:\/\/api\.talentcio\.in$/i, 'https://api.talentcio.in');
};

export const resolvePublicApiBase = () => {
  const configured = normalizeUrl(import.meta.env.VITE_PUBLIC_API_URL);
  const isLocalHost = typeof window !== 'undefined' && LOCAL_HOST_PATTERN.test(window.location.hostname);

  if (configured) {
    if (isLocalHost || !LOCAL_API_URL_PATTERN.test(configured)) {
      return configured;
    }
  }

  if (isLocalHost) {
    return 'http://localhost:5001';
  }

  return 'https://api.talentcio.in';
};
