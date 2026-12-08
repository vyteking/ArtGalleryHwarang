import { useEffect, useState } from 'react';
import { useClassNames } from '../base';
import { useLocale } from '../locale/localeoptions';
import { findLegalDocument } from './legaldocuments';
import type { LegalBlock, LegalDocumentContent, LegalDocumentKind } from './legaldocuments';
import './about.css';

// Shared page for the Terms of Use and Privacy Policy. Where the texts come from: see legaldocuments.ts.

function formatIsoDate(iso: string, tag: string): string {
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    try {
        return new Intl.DateTimeFormat(tag, { dateStyle: 'long' }).format(new Date(y, m - 1, d));
    } catch {
        return iso;
    }
}

function Blocks({ blocks }: { blocks: LegalBlock[] }) {
    return (
        <>
            {blocks.map((block, i) =>
                typeof block === 'string'
                    ? <p key={i}>{block}</p>
                    : <ul key={i}>{block.list.map((item, j) => <li key={j}>{item}</li>)}</ul>
            )}
        </>
    );
}

interface LegalDocumentProps {
    kind: LegalDocumentKind;
    title: string;
}

function LegalDocument({ kind, title }: LegalDocumentProps) {
    const getClassNames = useClassNames();
    const { currentLocale, localeTxt } = useLocale();
    const t = localeTxt.legal;

    const [content, setContent] = useState<LegalDocumentContent | null>(null);
    const [shownLocaleId, setShownLocaleId] = useState<string | null>(null);
    const [status, setStatus] = useState<'loading' | 'ready' | 'not_published' | 'error'>('loading');

    useEffect(() => {
        const found = findLegalDocument(kind, currentLocale.id, currentLocale.LocaleInfo.code);
        if (!found) {
            setStatus('not_published');
            return;
        }
        let cancelled = false;
        found.load()
            .then((doc) => {
                if (cancelled) return;
                setContent(doc);
                setShownLocaleId(found.id);
                setStatus('ready');
            })
            .catch(() => !cancelled && setStatus('error'));
        return () => { cancelled = true; };
    }, [kind, currentLocale.id, currentLocale.LocaleInfo.code]);

    const isFallback = shownLocaleId !== null
        && shownLocaleId !== currentLocale.id
        && shownLocaleId !== currentLocale.LocaleInfo.code;
    // Mark fallback text with its own language so fonts and screen readers handle it correctly.
    const docLang = isFallback ? shownLocaleId ?? undefined : undefined;
    const sectionId = (i: number) => `${kind}-section-${i + 1}`;

    return (
        <article className={getClassNames(`legal-page legal-page--${kind}`)}>
            <header className="legal-page__header">
                <h1 className="legal-page__title">{title}</h1>
                {status === 'ready' && content && (
                    <p className="legal-page__updated">
                        {t.last_updated.replaceAll('{{date}}', formatIsoDate(content.last_updated, currentLocale.tag))}
                    </p>
                )}
            </header>

            {status === 'not_published' && <p className="legal-page__notice">{t.not_published}</p>}
            {status === 'error' && <p className="legal-page__notice legal-page__notice--error">{localeTxt.systemerror.error}</p>}

            {status === 'ready' && content && (
                <>
                    {isFallback && <p className="legal-page__notice" role="note">{t.fallback_notice}</p>}

                    {content.intro && (
                        <div className="legal-page__intro" lang={docLang}>
                            <Blocks blocks={content.intro} />
                        </div>
                    )}

                    <nav className="legal-page__toc" aria-label={t.contents}>
                        <h2 className="legal-page__toc-title">{t.contents}</h2>
                        <ol lang={docLang}>
                            {content.sections.map((section, i) => (
                                <li key={i}><a href={`#${sectionId(i)}`}>{section.heading}</a></li>
                            ))}
                        </ol>
                    </nav>

                    <div className="legal-page__body" lang={docLang}>
                        {content.sections.map((section, i) => (
                            <section key={i} id={sectionId(i)} className="legal-page__section">
                                <h2 className="legal-page__heading">{section.heading}</h2>
                                <Blocks blocks={section.body} />
                            </section>
                        ))}
                    </div>
                </>
            )}
        </article>
    );
}

export default LegalDocument;
