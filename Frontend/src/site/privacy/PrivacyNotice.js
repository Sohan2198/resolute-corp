/*
 * DPDP privacy notices and consent (see languages.js and notices/README.md).
 *   <ConsentGate id="pitch-us">…form…</ConsentGate>  shows the notice's consent checkboxes in the visitor's language,
 *                                                    and the form only once both are ticked
 *   <NoticeBody notice={…} />                         the full notice (also on /privacy-notice/<id>)
 */
import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import LANGUAGES from './languages';
import { useNotice, useNoticeLanguage } from './usePrivacyNotice';

export function LanguageSelect({ lang, onChange, label }) {
  const id = useId();
  return (
    <div className="notice-lang">
      <label htmlFor={id}>
        <svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        <span>{label}{label !== 'Language' ? ' / Language' : ''}</span>
      </label>
      <select id={id} value={lang} onChange={(e) => onChange(e.target.value)}>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>{l.code === 'en' ? l.name : `${l.name} (${l.english})`}</option>
        ))}
      </select>
    </div>
  );
}

function Cell({ value }) {
  return Array.isArray(value)
    ? <ul>{value.map((item, i) => <li key={i}>{item}</li>)}</ul>
    : value;
}

/** The full text of a notice, as in the client's document (without its internal version table). */
export function NoticeBody({ notice, headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <div className="notice-body">
      {notice.intro.map((p, i) => <p key={i}>{p}</p>)}
      {notice.sections.map((section) => (
        <section key={section.heading} className="notice-body__section">
          <H>{section.heading}</H>
          {section.blocks.map((block, i) => {
            if (block.p) return <p key={i}>{block.p}</p>;
            if (block.list) return <ul key={i}>{block.list.map((item, j) => <li key={j}>{item}</li>)}</ul>;
            const { head, rows } = block.table;
            return (
              <div key={i} className="notice-table">
                <table>
                  <thead><tr>{head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{rows.map((row, r) => <tr key={r}>{row.map((c, j) => (j === 0 ? <th key={j} scope="row"><Cell value={c} /></th> : <td key={j}><Cell value={c} /></td>))}</tr>)}</tbody>
                </table>
              </div>
            );
          })}
        </section>
      ))}
      <section className="notice-body__section notice-body__consent">
        <H>{notice.consent.heading}</H>
        <p className="notice-body__sub">{notice.consent.subheading}</p>
        <ul className="notice-body__checks">{notice.consent.checkboxes.map((text, i) => <li key={i}>{text}</li>)}</ul>
        <p>{notice.consent.languageAccess}</p>
        <p className="notice-body__sub">{notice.consent.withdrawalHeading}</p>
        {notice.consent.withdrawal.map((p, i) => <p key={i}>{p}</p>)}
      </section>
    </div>
  );
}

const consentKey = (id) => `rg-consent:${id}`;
function savedConsent(id) {
  try { return JSON.parse(window.sessionStorage.getItem(consentKey(id))); } catch (error) { return null; }
}

/**
 * Asks for consent under the notice before showing `children` (the form). The two checkboxes are the notice's own
 * consent statements; the visitor can read them, and the full notice, in any of the 23 languages. Consent is kept
 * for the browser session, so the form stays open while the visitor moves around the site.
 */
export function ConsentGate({ id, children }) {
  const [lang, setLang] = useNoticeLanguage();
  const { notice, ui, dir, lang: shownLang, loading } = useNotice(id, lang);
  const [given, setGiven] = useState(() => Boolean(savedConsent(id)));
  const [checks, setChecks] = useState(notice.consent.checkboxes.map(() => false));
  const [showFull, setShowFull] = useState(false);
  const [error, setError] = useState(false);
  const boxId = useId();

  if (given) {
    return (
      <>
        <p className="consent-done">
          <svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          <span lang={shownLang} dir={dir}>{ui.consentGiven}</span>{' '}
          <Link to={`/privacy-notice/${id}?lang=${shownLang}`} target="_blank" lang={shownLang} dir={dir}>{ui.openPage}</Link>
        </p>
        {children}
      </>
    );
  }

  const submit = (event) => {
    event.preventDefault();
    if (!checks.every(Boolean)) { setError(true); return; }
    const record = { notice: id, effective: notice.effective, lang: shownLang, at: new Date().toISOString() };
    try { window.sessionStorage.setItem(consentKey(id), JSON.stringify(record)); } catch (e) { /* kept for this page only */ }
    if (typeof window.gtag === 'function') window.gtag('event', 'privacy_consent', { notice_id: id, notice_language: shownLang });
    setGiven(true);
  };

  return (
    <form className={`consent-gate${loading ? ' is-loading' : ''}`} onSubmit={submit} noValidate lang={shownLang} dir={dir} aria-labelledby={`${boxId}-title`}>
      <div className="consent-gate__head">
        <h3 id={`${boxId}-title`}>{ui.gateTitle}</h3>
        <LanguageSelect lang={lang} onChange={(code) => { setLang(code); setError(false); }} label={ui.language} />
      </div>
      <p className="consent-gate__title">{notice.company} · {notice.title}</p>
      <p>{ui.gateIntro}</p>

      <div className="consent-gate__checks">
        {notice.consent.checkboxes.map((text, i) => (
          <label key={i} className="consent-check">
            <input
              type="checkbox"
              checked={checks[i] || false}
              onChange={(e) => { const next = [...checks]; next[i] = e.target.checked; setChecks(next); if (next.every(Boolean)) setError(false); }}
              aria-invalid={error && !checks[i] ? 'true' : undefined}
            />
            <span>{text}</span>
          </label>
        ))}
      </div>
      {error && <p className="consent-gate__error" role="alert">{ui.required}</p>}

      <p className="consent-gate__small">{notice.consent.withdrawal[0]}</p>

      <div className="consent-gate__actions">
        <button type="submit" className="btn">{ui.continue} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></button>
        <button type="button" className="consent-gate__toggle" aria-expanded={showFull} onClick={() => setShowFull(!showFull)}>{showFull ? ui.hideFull : ui.readFull}</button>
      </div>

      {showFull && (
        <div className="consent-gate__full">
          <NoticeBody notice={notice} headingLevel={4} />
          <p className="consent-gate__small"><Link to={`/privacy-notice/${id}?lang=${shownLang}`} target="_blank">{ui.openPage}</Link></p>
        </div>
      )}
      {shownLang !== 'en' && <p className="consent-gate__small consent-gate__note">{ui.translationNote}</p>}
    </form>
  );
}
