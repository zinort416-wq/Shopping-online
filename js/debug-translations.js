// ===== LANGUAGE SWITCHER DEBUG & TEST =====
// Copy and paste this into Chrome DevTools Console to test

console.log('=== Language Switcher Status ===');

// Check if translations.js is loaded
console.log('Translations loaded:', typeof translations !== 'undefined');
console.log('applyTranslations function:', typeof applyTranslations !== 'undefined');
console.log('t function (translator):', typeof t !== 'undefined');

// Check current language
console.log('Current Language:', localStorage.getItem('language') || 'en');

// Check language selector
const langSelect = document.getElementById('languageSelect');
console.log('Language selector found:', langSelect !== null);
if (langSelect) {
  console.log('Current selector value:', langSelect.value);
}

// List all elements with data-i18n attribute
const i18nElements = document.querySelectorAll('[data-i18n]');
console.log('Elements with data-i18n:', i18nElements.length);

// Test translation function
console.log('Test translations:');
console.log('  English "welcome-title":', t('welcome-title', 'en'));
console.log('  Khmer "welcome-title":', t('welcome-title', 'km'));

// ===== MANUAL LANGUAGE SWITCHING =====
// Copy and paste one of these to test:

// Switch to Khmer
// localStorage.setItem('language', 'km'); applyTranslations('km'); location.reload();

// Switch to English
// localStorage.setItem('language', 'en'); applyTranslations('en'); location.reload();

// ===== TROUBLESHOOTING =====
console.log('\n=== Troubleshooting Steps ===');
console.log('If language selector is not found:');
console.log('  1. Check that header.js loaded after translations.js');
console.log('  2. Open DevTools > Elements, search for <select id="languageSelect">');
console.log('  3. If not found, header.js may not have created navbar yet');
console.log('\nIf translations not applying:');
console.log('  1. Check browser console for errors');
console.log('  2. Verify data-i18n attributes exist on elements');
console.log('  3. Check that translations object has the keys');
console.log('  4. Reload page with Ctrl+Shift+Delete to clear cache');
