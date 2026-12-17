import { Link, useParams } from 'react-router-dom';
import Seo from '../Seo';
import SEO from '../seo.json';
import { LanguageSelect, NoticeBody } from '../privacy/PrivacyNotice';
import { NOTICES, useNotice, useNoticeLanguage } from '../privacy/usePrivacyNotice';
import NotFound from './NotFound';

const SEO_KEYS = { 'pitch-us': 'privacyNoticePitchUs', careers: 'privacyNoticeCareers', 'fan-contest': 'privacyNoticeFanContest' };

/** /privacy-notice/:id — one DPDP privacy notice in full, in any of the 23 languages (?lang=hi etc.). */
export default function PrivacyNoticePage() {
  const { id } = useParams();
  const [lang, setLang] = useNoticeLanguage();
  const { notice, ui, dir, lang: shownLang, loading } = useNotice(id, lang);
  if (!NOTICES[id]) return <NotFound />;

  const choose = (code) => {
    setLang(code);
    const url = new URL(window.location.href);
    if (code === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', code);
    window.history.replaceState(window.history.state, '', url);
  };

  return (
    <main id="main">
      <Seo {...SEO[SEO_KEYS[id]]} />
      <div className="crumbbar">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/privacy-policy">Privacy</Link></li>
              <li aria-current="page">{NOTICES[id].title}</li>
            </ol>
          </nav>
        </div>
      </div>
      <section className="section notice-page">
        <div className="container notice-page__container">
          <div className="notice-page__bar">
            <span className="eyebrow">Privacy Notice</span>
            <LanguageSelect lang={lang} onChange={choose} label={ui.language} />
          </div>
          <article className={`notice-page__doc${loading ? ' is-loading' : ''}`} lang={shownLang} dir={dir}>
            <header className="notice-page__head">
              <p className="notice-page__company">{notice.company}</p>
              <h1 className="section-title">{notice.title}</h1>
              <p className="notice-page__meta">{notice.applicableTo}<span aria-hidden="true"> · </span>{notice.effective}</p>
            </header>
            {shownLang !== 'en' && <p className="notice-page__note">{ui.translationNote}</p>}
            <NoticeBody notice={notice} />
          </article>
        </div>
      </section>
    </main>
  );
}
