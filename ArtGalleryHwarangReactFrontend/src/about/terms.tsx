import { useLang } from '../locale/localetextgetter';
import LegalDocument from './legaldocument';
import './terms.css';

function TermsOfUse() {
    const t = useLang('legal');
    return <LegalDocument kind="terms" title={t.terms_title} />;
}

export default TermsOfUse;
