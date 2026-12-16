import type { ImageConfig } from '@/types/websiteContent';

/**
 * Resolves a media URL stored in JSON or uploaded as a data URL so it works
 * identically in Vite dev (`/`), production sub-path builds (`/gnanapeetham/`),
 * and future FastAPI backend responses.
 */
export function resolveMediaUrl(url?: string | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }

  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  if (trimmed.startsWith('/')) {
    // Avoid double-prefixing if already prefixed with base
    if (normalizedBase !== '/' && trimmed.startsWith(normalizedBase)) {
      return trimmed;
    }
    return `${normalizedBase}${trimmed.slice(1)}`;
  }

  return `${normalizedBase}${trimmed}`;
}

/**
 * Checks whether a navigation link (internal route or external HTTP/HTTPS URL)
 * is non-empty and valid for click navigation.
 */
export function isValidNavigableUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return false;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isExternalHttpUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith('http://') || trimmed.startsWith('https://');
}

/**
 * Normalizes a string or partial ImageConfig into a complete ImageConfig object.
 */
export function normalizeImageConfig(
  input?: string | Partial<ImageConfig> | null,
  fallbackAlt = ''
): ImageConfig | undefined {
  if (!input) return undefined;
  if (typeof input === 'string') {
    const src = input.trim();
    if (!src) return undefined;
    return {
      src,
      alt: fallbackAlt,
      showing: true,
      isBlur: false,
      isImageTag: false,
      imageTagText: '',
      isClickable: false,
      link: '',
      imageTagPosition: 'center',
    };
  }
  return {
    src: (input.src ?? '').trim(),
    alt: input.alt ?? fallbackAlt,
    showing: input.showing !== false,
    isBlur: Boolean(input.isBlur),
    isImageTag: Boolean(input.isImageTag),
    imageTagText: input.imageTagText ?? '',
    isClickable: Boolean(input.isClickable),
    link: input.link ?? '',
    imageTagPosition: input.imageTagPosition ?? 'center',
  };
}

export function getImageSrc(input?: string | Partial<ImageConfig> | null): string {
  if (!input) return '';
  if (typeof input === 'string') return input;
  return input.src ?? '';
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read selected file'));
    reader.readAsDataURL(file);
  });
}
