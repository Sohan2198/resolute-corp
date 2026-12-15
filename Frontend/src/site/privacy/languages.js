/**
 * Languages the privacy notices are offered in: English and the 22 languages of the Eighth Schedule to the
 * Constitution of India (DPDP Rules). Each has a folder in ./notices with the same files as ./notices/en.
 * `name` is the language's own name, so visitors can find theirs; `dir` is the writing direction.
 */
const LANGUAGES = [
  { code: 'en', name: 'English', english: 'English' },
  { code: 'as', name: 'অসমীয়া', english: 'Assamese' },
  { code: 'bn', name: 'বাংলা', english: 'Bengali' },
  { code: 'brx', name: 'बड़ो', english: 'Bodo' },
  { code: 'doi', name: 'डोगरी', english: 'Dogri' },
  { code: 'gu', name: 'ગુજરાતી', english: 'Gujarati' },
  { code: 'hi', name: 'हिन्दी', english: 'Hindi' },
  { code: 'kn', name: 'ಕನ್ನಡ', english: 'Kannada' },
  { code: 'ks', name: 'کٲشُر', english: 'Kashmiri', dir: 'rtl' },
  { code: 'kok', name: 'कोंकणी', english: 'Konkani' },
  { code: 'mai', name: 'मैथिली', english: 'Maithili' },
  { code: 'ml', name: 'മലയാളം', english: 'Malayalam' },
  { code: 'mni', name: 'মৈতৈলোন্', english: 'Manipuri' },
  { code: 'mr', name: 'मराठी', english: 'Marathi' },
  { code: 'ne', name: 'नेपाली', english: 'Nepali' },
  { code: 'or', name: 'ଓଡ଼ିଆ', english: 'Odia' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', english: 'Punjabi' },
  { code: 'sa', name: 'संस्कृतम्', english: 'Sanskrit' },
  { code: 'sat', name: 'ᱥᱟᱱᱛᱟᱲᱤ', english: 'Santali' },
  { code: 'sd', name: 'سنڌي', english: 'Sindhi', dir: 'rtl' },
  { code: 'ta', name: 'தமிழ்', english: 'Tamil' },
  { code: 'te', name: 'తెలుగు', english: 'Telugu' },
  { code: 'ur', name: 'اردو', english: 'Urdu', dir: 'rtl' },
];

export default LANGUAGES;
export const languageByCode = (code) => LANGUAGES.find((l) => l.code === code);
