import { useEffect, useState } from 'react';
import LANGUAGES, { languageByCode } from './languages';
import EN_UI from './notices/en/ui.json';
import EN_PITCH_US from './notices/en/pitch-us.json';
import EN_CAREERS from './notices/en/careers.json';
import EN_FAN_CONTEST from './notices/en/fan-contest.json';

/** The privacy notices on the site: id (used in /privacy-notice/<id> and the file names) -> English text. */
export const NOTICES = { 'pitch-us': EN_PITCH_US, careers: EN_CAREERS, 'fan-contest': EN_FAN_CONTEST };

const STORAGE_KEY = 'rg-privacy-lang';
const isLanguage = (code) => Boolean(code && languageByCode(code));

/** The visitor's language: ?lang= in the address, then their last choice, then their browser's language. */
function initialLanguage() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLanguage(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch (error) { /* storage blocked: fall through */ }
  const browser = (navigator.languages || [navigator.language || ''])
    .map((tag) => String(tag).toLowerCase().split('-')[0])
    .find((code) => code !== 'en' && isLanguage(code));
  return browser || 'en';
}

/** The chosen language, shared by every notice on the page and remembered for the next visit. */
export function useNoticeLanguage() {
  const [lang, setLang] = useState(initialLanguage);
  const choose = (code) => {
    if (!isLanguage(code)) return;
    setLang(code);
    try { window.localStorage.setItem(STORAGE_KEY, code); } catch (error) { /* not remembered */ }
  };
  // Santali is written in Ol Chiki, which some phones have no font for.
  useEffect(() => {
    if (lang !== 'sat' || document.getElementById('font-ol-chiki')) return;
    const link = document.createElement('link');
    link.id = 'font-ol-chiki';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Ol+Chiki&display=swap';
    document.head.appendChild(link);
  }, [lang]);
  return [lang, choose];
}

/**
 * One notice (and the shared button texts) in one language. English is built in; other languages load on demand
 * (one small file each). While a translation loads, or if it cannot be loaded, the English text is shown.
 */
export function useNotice(id, lang) {
  const english = { lang: 'en', notice: NOTICES[id], ui: EN_UI };
  const [loaded, setLoaded] = useState(english);
  useEffect(() => {
    let alive = true;
    if (lang === 'en' || !NOTICES[id]) { setLoaded(english); return undefined; }
    Promise.all([import(`./notices/${lang}/${id}.json`), import(`./notices/${lang}/ui.json`)])
      .then(([notice, ui]) => { if (alive) setLoaded({ lang, notice: notice.default || notice, ui: ui.default || ui }); })
      .catch((error) => { console.error(`Privacy notice ${id} (${lang}) could not be loaded`, error); if (alive) setLoaded(english); });
    return () => { alive = false; };
  }, [id, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const language = languageByCode(loaded.lang) || LANGUAGES[0];
  return { ...loaded, dir: language.dir || 'ltr', loading: loaded.lang !== lang };
}
