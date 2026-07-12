import { getPathname } from '../i18n/routing';

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

type LocalizedHref = Parameters<typeof getPathname>[0]['href'];

export function getLocalizedUrl(locale: string, href: LocalizedHref): string {
  return `${BASE_URL}${getPathname({ locale, href })}`;
}
