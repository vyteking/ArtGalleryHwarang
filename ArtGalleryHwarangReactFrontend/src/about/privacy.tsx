import { useLang } from '../locale/localetextgetter';
import LegalDocument from './legaldocument';
import './privacy.css';

function PrivacyPolicy() {
    const t = useLang('legal');
    return <LegalDocument kind="privacy" title={t.privacy_title} />;
}

export default PrivacyPolicy;
