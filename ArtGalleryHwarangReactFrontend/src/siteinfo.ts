import { useEffect } from 'react';
import { useLocale } from './locale/localeoptions';

/*
 * The displayed site name. It is set per deployment, not in the locale files:
 *     VITE_SITE_NAME            the name, e.g. "Hwarang"
 *     VITE_SITE_NAME_LOCALIZED  optional names per locale, e.g. "ko=화랑;ja=花廊;zh=花廊"
 * Keys are locale IDs ("zh-Hant") or languages ("zh"). Defaults: vite.config.js.
 * Locale texts refer to the name as {{site_name}}.
 */

declare const __SITE_NAME__: string;
declare const __SITE_NAME_LOCALIZED__: string;

const localizedNames = new Map<string, string>(
    __SITE_NAME_LOCALIZED__
        .split(';')
        .map((entry) => entry.split('=').map((part) => part.trim()))
        .filter((pair): pair is [string, string] => pair.length === 2 && pair[0] !== '' && pair[1] !== '')
        .map(([key, name]) => [key.toLowerCase(), name])
);

/** Site name for a locale: locale ID ("ko-Hanj") → language ("ko") → the main name. */
export function getSiteName(localeId: string, languageCode: string): string {
    return localizedNames.get(localeId.toLowerCase()) ?? localizedNames.get(languageCode.toLowerCase()) ?? __SITE_NAME__;
}

/** Replaces {{site_name}} in a locale text. */
export function withSiteName(text: string, siteName: string): string {
    return text.replaceAll('{{site_name}}', siteName);
}

/** The site name in the current language. */
export function useSiteName(): string {
    const { currentLocale } = useLocale();
    return getSiteName(currentLocale.id, currentLocale.LocaleInfo.code);
}

/** Keeps the browser tab title on the site name in the current language. */
export function useSiteNameAsDocumentTitle(): void {
    const siteName = useSiteName();
    useEffect(() => {
        document.title = siteName;
    }, [siteName]);
}
