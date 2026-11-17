/**
 * BLOGGER MODERN MINIMALIST THEME - JAVASCRIPT LOGIC
 * Author: Putu Aditya Udiana
 * Topic: Internship Journey at PT Laksita Emi Saguna
 * Stack: Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. SLIDE-OVER SIDE MENU (DRAWER / OFFCANVAS)
     ========================================================================== */
  const drawerToggleBtn = document.getElementById('drawerToggleBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const slideDrawer = document.getElementById('slideDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const openDrawer = () => {
    if (slideDrawer && drawerBackdrop) {
      slideDrawer.classList.add('active');
      drawerBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      drawerCloseBtn?.focus();
    }
  };

  const closeDrawer = () => {
    if (slideDrawer && drawerBackdrop) {
      slideDrawer.classList.remove('active');
      drawerBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (drawerToggleBtn) drawerToggleBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  // Close drawer on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeSearch();
    }
  });


  /* ==========================================================================
     2. SEARCH MODAL & REAL-TIME FILTERING
     ========================================================================== */
  const searchOpenBtn = document.getElementById('searchOpenBtn');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = document.getElementById('searchInput');
  const searchHints = document.querySelectorAll('.search-hint-tag');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const postCards = document.querySelectorAll('.post-card');
  const noPostsFound = document.getElementById('noPostsFound');
  const postCountDisplay = document.getElementById('postCountDisplay');
  const activeFilterBar = document.getElementById('activeFilterBar');
  const filterLabelName = document.getElementById('filterLabelName');
  const clearFilterBtn = document.getElementById('clearFilterBtn');

  const openSearch = () => {
    if (searchOverlay) {
      searchOverlay.classList.add('active');
      setTimeout(() => searchInput?.focus(), 150);
    }
  };

  const closeSearch = () => {
    if (searchOverlay) {
      searchOverlay.classList.remove('active');
    }
  };

  if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  // Filter posts on feed (if on index.html)
  const filterPosts = (query) => {
    if (!postCards.length) return;

    const term = query.trim().toLowerCase();
    let visibleCount = 0;

    postCards.forEach((card) => {
      const cardTitle = card.querySelector('.post-title')?.textContent.toLowerCase() || '';
      const cardLabels = card.getAttribute('data-labels')?.toLowerCase() || '';
      const cardText = card.querySelector('.post-content')?.textContent.toLowerCase() || '';

      const isMatch = !term || cardTitle.includes(term) || cardLabels.includes(term) || cardText.includes(term);

      if (isMatch) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (postCountDisplay) {
      postCountDisplay.textContent = `${visibleCount} artikel`;
    }
    if (noPostsFound) {
      noPostsFound.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (term) {
      if (activeFilterBar) {
        activeFilterBar.classList.add('show');
        if (filterLabelName) filterLabelName.textContent = `"${query}"`;
      }
    } else {
      if (activeFilterBar) activeFilterBar.classList.remove('show');
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterPosts(e.target.value);
    });
  }

  // Click on search hint tags
  searchHints.forEach((hint) => {
    hint.addEventListener('click', () => {
      const query = hint.getAttribute('data-query');
      if (query && searchInput) {
        searchInput.value = query;
        filterPosts(query);
        closeSearch();
      }
    });
  });

  const resetAllFilters = () => {
    if (searchInput) searchInput.value = '';
    filterPosts('');
    document.querySelectorAll('.label-pill').forEach(p => p.classList.remove('active'));
    document.querySelector('.label-pill[data-label="all"]')?.classList.add('active');
  };

  if (resetSearchBtn) resetSearchBtn.addEventListener('click', resetAllFilters);
  if (clearFilterBtn) clearFilterBtn.addEventListener('click', resetAllFilters);


  /* ==========================================================================
     3. LABELS FILTERING (FEED)
     ========================================================================== */
  const labelPills = document.querySelectorAll('.label-pill');
  const postInlineTags = document.querySelectorAll('[data-label-filter]');

  const handleLabelFilter = (labelName) => {
    labelPills.forEach(p => p.classList.remove('active'));
    const matchedPill = document.querySelector(`.label-pill[data-label="${labelName}"]`);
    if (matchedPill) matchedPill.classList.add('active');

    if (labelName === 'all') {
      filterPosts('');
    } else {
      filterPosts(labelName);
    }
    closeDrawer();
  };

  labelPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const label = pill.getAttribute('data-label');
      handleLabelFilter(label);
    });
  });

  postInlineTags.forEach((tag) => {
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      const label = tag.getAttribute('data-label-filter');
      handleLabelFilter(label);
    });
  });


  /* ==========================================================================
     4. ARCHIVE ACCORDION
     ========================================================================== */
  const archiveToggle = document.getElementById('archiveToggle');
  const archiveList = document.getElementById('archiveList');
  const labelsToggle = document.getElementById('labelsToggle');
  const labelsCloud = document.getElementById('labelsCloud');

  if (archiveToggle && archiveList) {
    archiveToggle.addEventListener('click', () => {
      const isCollapsed = archiveList.classList.toggle('collapsed');
      archiveToggle.classList.toggle('collapsed', isCollapsed);
      archiveToggle.setAttribute('aria-expanded', !isCollapsed);
    });
  }

  if (labelsToggle && labelsCloud) {
    labelsToggle.addEventListener('click', () => {
      const isCollapsed = labelsCloud.classList.toggle('collapsed');
      labelsToggle.classList.toggle('collapsed', isCollapsed);
      labelsToggle.setAttribute('aria-expanded', !isCollapsed);
    });
  }


  /* ==========================================================================
     5. SHARE POST & TOAST NOTIFICATION
     ========================================================================== */
  const shareButtons = document.querySelectorAll('.post-share-btn');
  const toastContainer = document.getElementById('toastContainer');

  const showToast = (message) => {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  };

  shareButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const shareUrlAttr = btn.getAttribute('data-share-url');
      const shareId = btn.getAttribute('data-share-id');
      let shareUrl = window.location.href;

      if (shareUrlAttr) {
        shareUrl = new URL(shareUrlAttr, window.location.href).href;
      } else if (shareId) {
        shareUrl = `${window.location.origin}${window.location.pathname}#${shareId}`;
      }

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast('Link artikel berhasil disalin!');
          return;
        } catch (err) {
          console.warn('Clipboard write failed, using fallback:', err);
        }
      }

      // Fallback
      const tempInput = document.createElement('textarea');
      tempInput.value = shareUrl;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.focus();
      tempInput.select();
      try {
        document.execCommand('copy');
        showToast('Link artikel berhasil disalin!');
      } catch (err) {
        showToast('Gagal menyalin tautan.');
      }
      document.body.removeChild(tempInput);
    });
  });


  /* ==========================================================================
     6. FLOATING BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (backToTopBtn) {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
