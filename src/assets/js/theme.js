/**
 * Dark Mode Toggle Script
 * Handles theme switching with localStorage persistence and system preference fallback
 */

(function() {
  'use strict';

  const STORAGE_KEY = 'photoblog-theme';
  const DARK_CLASS = 'dark-mode';
  const LIGHT_CLASS = 'light-mode';

  /**
   * Get the user's preferred theme
   * Priority: localStorage > system preference > light (default)
   * @returns {'dark' | 'light'}
   */
  function getPreferredTheme() {
    // Check localStorage first
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }

    // Fall back to system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    // Default to light
    return 'light';
  }

  /**
   * Apply theme to the document
   * @param {'dark' | 'light'} theme
   */
  function applyTheme(theme) {
    const root = document.documentElement;

    if (theme === 'dark') {
      root.classList.add(DARK_CLASS);
      root.classList.remove(LIGHT_CLASS);
    } else {
      root.classList.add(LIGHT_CLASS);
      root.classList.remove(DARK_CLASS);
    }

    // Update button aria-label
    const button = document.getElementById('theme-toggle');
    if (button) {
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    }
  }

  /**
   * Toggle between dark and light themes
   */
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.contains(DARK_CLASS);
    const newTheme = isDark ? 'light' : 'dark';

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, newTheme);

    // Apply the new theme
    applyTheme(newTheme);
  }

  /**
   * Initialize theme on page load
   */
  function init() {
    // Apply stored/preferred theme immediately
    const theme = getPreferredTheme();
    applyTheme(theme);

    // Set up toggle button listener
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.addEventListener('click', toggleTheme);
    }

    // Listen for system preference changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', function(e) {
        // Only update if user hasn't set a manual preference
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  // Run init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
