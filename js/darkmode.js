// ===== DARK MODE IMPLEMENTATION =====
// This file provides dark mode functionality with localStorage persistence
// The dark mode toggle is automatically initialized in header.js

/**
 * Initialize dark mode on page load
 * Checks localStorage for saved preference
 */
function initializeDarkMode() {
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  if (isDarkMode) {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateDarkModeToggle(true);
  }
}

/**
 * Toggle between light and dark mode
 * @param {boolean} forceDark - Optional: force dark mode on/off
 */
function toggleDarkMode(forceDark = null) {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = forceDark !== null 
    ? (forceDark ? 'dark' : 'light')
    : (currentTheme === 'dark' ? 'light' : 'dark');
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('darkMode', newTheme === 'dark');
  updateDarkModeToggle(newTheme === 'dark');
  
  // Dispatch event for other scripts to listen to
  window.dispatchEvent(new CustomEvent('darkModeToggled', { 
    detail: { isDark: newTheme === 'dark' } 
  }));
}

/**
 * Update the toggle button appearance
 * @param {boolean} isDark - Whether dark mode is enabled
 */
function updateDarkModeToggle(isDark) {
  const toggle = document.getElementById('darkModeToggle');
  if (toggle) {
    toggle.textContent = isDark ? '☀️' : '🌙';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

/**
 * Check if dark mode is currently enabled
 * @returns {boolean}
 */
function isDarkModeEnabled() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

/**
 * Get current theme preference
 * @returns {string} 'dark' or 'light'
 */
function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}

// Initialize dark mode when DOM is ready
document.addEventListener('DOMContentLoaded', initializeDarkMode);

// Listen for system preference changes (if browser supports prefers-color-scheme)
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').media !== 'not all') {
  window.matchMedia('(prefers-color-scheme: dark)').addListener((e) => {
    if (localStorage.getItem('darkMode') === null) {
      toggleDarkMode(e.matches);
    }
  });
}
