# TODO: Add Internationalization to Home Page

## Tasks
- [x] Update i18n.js to add translations for Home page text in English, Hindi, and Telugu
- [x] Update Home.js to import useTranslation and replace hardcoded strings with translation keys
- [x] Test language switching functionality on the Home page

## Details
- Extract all user-facing text from Home.js
- Add corresponding translation keys to i18n.js resources for en, hi, te
- Modify Home.js to use t() function for all translatable strings
- Ensure dynamic content like user names and dates are handled properly
- Verify that LanguageSelector component works with the updated translations
