/**
 * Photo Navigation Script
 * Enables keyboard navigation for photo pages
 *
 * Keys:
 * - Left Arrow: Previous photo
 * - Right Arrow: Next photo
 * - Escape: Back to album
 */

(function() {
  'use strict';

  /**
   * Navigate to a URL if the link exists
   * @param {string} selector - CSS selector for the nav link
   */
  function navigateTo(selector) {
    const link = document.querySelector(selector);
    if (link && !link.classList.contains('photo-nav-disabled')) {
      window.location.href = link.href;
    }
  }

  /**
   * Handle keyboard navigation
   * @param {KeyboardEvent} event
   */
  function handleKeyDown(event) {
    // Ignore if user is typing in an input field
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
      return;
    }

    // Ignore if modifier keys are pressed (allows browser shortcuts)
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        navigateTo('[data-nav="prev"]');
        break;
      case 'ArrowRight':
        event.preventDefault();
        navigateTo('[data-nav="next"]');
        break;
      case 'Escape':
        event.preventDefault();
        navigateTo('[data-nav="album"]');
        break;
    }
  }

  /**
   * Initialize keyboard navigation
   */
  function init() {
    // Only enable on photo pages (check if photo-nav exists)
    if (document.querySelector('.photo-nav')) {
      document.addEventListener('keydown', handleKeyDown);
    }
  }

  // Run init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
