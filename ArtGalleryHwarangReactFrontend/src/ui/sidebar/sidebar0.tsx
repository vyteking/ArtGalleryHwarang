import { Link } from 'react-router-dom';
import { useClassNames } from '../../base';
import { useLocale } from '../../locale/localeoptions';
import { hasLegalDocument } from '../../about/legaldocuments';
import './sidebar0.css';

interface Sidebar0Props {
    isVisible: boolean;
}

function Sidebar0({ isVisible }: Sidebar0Props) {
    const getClassNames = useClassNames();
    const { localeTxt } = useLocale();

    const sidebarClasses = `${getClassNames('layout')} ${isVisible ? 'visible' : ''}`;

    return (
        <div id="sidebar0" className={sidebarClasses}>
            <ul id="menulist" className={getClassNames('divide-y')}>
                <Link to="/"><li className={getClassNames('menuitem')}>{localeTxt.sidebar0.mainpage}</li></Link>
                <Link to="/hot"><li className={getClassNames('menuitem')}>{localeTxt.sidebar0.hot}</li></Link>
                <Link to="/u/random"><li className={getClassNames('menuitem')}>{localeTxt.sidebar0.random_user_page}</li></Link>
                <Link to="/p/random"><li className={getClassNames('menuitem')}>{localeTxt.sidebar0.random_submission}</li></Link>
                {/* Shown only when this instance has published the document (src/about/documents). */}
                {hasLegalDocument('terms') && <Link to="/terms"><li className={getClassNames('menuitem')}>{localeTxt.sidebar0.terms_of_use}</li></Link>}
                {hasLegalDocument('privacy') && <Link to="/privacy"><li className={getClassNames('menuitem')}>{localeTxt.sidebar0.privacy_policy}</li></Link>}
            </ul>
        </div>
    );
}

export default Sidebar0;
