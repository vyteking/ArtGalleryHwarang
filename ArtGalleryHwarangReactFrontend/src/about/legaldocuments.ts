/*
 * The Terms of Use / Privacy Policy texts of this instance.
 *
 * They are NOT in the locale text files and NOT in git: whoever runs the site puts one JSON file per locale in
 *     ./documents/<kind>/<locale id>.json      e.g. ./documents/terms/ko.json
 * Templates: docs/legal-templates. Adding a translation = adding a file; no import needed.
 * Only the file for the current language is downloaded.
 */

export type LegalDocumentKind = 'terms' | 'privacy';

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: string[] };

export interface LegalSection {
    heading: string;
    body: LegalBlock[];
}

/** Shape of a document file (see docs/legal-templates). */
export interface LegalDocumentContent {
    /** ISO date, yyyy-MM-dd. */
    last_updated: string;
    intro?: LegalBlock[];
    sections: LegalSection[];
}

const documentFiles = import.meta.glob<LegalDocumentContent>('./documents/*/*.json', { import: 'default' });

const FALLBACK_LOCALE_ID = 'en';

const pathOf = (kind: LegalDocumentKind, id: string) => `./documents/${kind}/${id}.json`;

/** Locale IDs this document is available in. */
function availableIds(kind: LegalDocumentKind): string[] {
    const prefix = `./documents/${kind}/`;
    return Object.keys(documentFiles)
        .filter((path) => path.startsWith(prefix))
        .map((path) => path.slice(prefix.length, -'.json'.length));
}

/** Whether the operator has published this document in any language. */
export function hasLegalDocument(kind: LegalDocumentKind): boolean {
    return availableIds(kind).length > 0;
}

/**
 * Finds the best file for a locale: locale ID ("ko-Hanj") → language ("ko") → English → any language there is.
 * Returns undefined when the document has not been published.
 */
export function findLegalDocument(kind: LegalDocumentKind, localeId: string, languageCode: string) {
    const ids = availableIds(kind);
    const id = [localeId, languageCode, FALLBACK_LOCALE_ID].find((candidate) => ids.includes(candidate)) ?? ids[0];
    return id === undefined ? undefined : { id, load: documentFiles[pathOf(kind, id)] };
}
