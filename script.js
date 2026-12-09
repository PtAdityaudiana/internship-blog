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
      const cardText = card.querySelector('.post-content')?.textContent.toLowerCase() || '';

      const isMatch = !term || cardTitle.includes(term) || cardText.includes(term);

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
      const val = e.target.value;
      if (currentSection === 'logbook') {
        if (logbookSearchInput) logbookSearchInput.value = val;
        applyLogbookFilters();
      } else if (currentSection === 'all') {
        filterPosts(val);
        if (logbookSearchInput) logbookSearchInput.value = val;
        applyLogbookFilters();
      } else {
        filterPosts(val);
      }
    });
  }

  // Click on search hint tags
  searchHints.forEach((hint) => {
    hint.addEventListener('click', () => {
      const query = hint.getAttribute('data-query');
      if (query && searchInput) {
        searchInput.value = query;
        if (currentSection === 'logbook') {
          if (logbookSearchInput) logbookSearchInput.value = query;
          applyLogbookFilters();
        } else if (currentSection === 'all') {
          filterPosts(query);
          if (logbookSearchInput) logbookSearchInput.value = query;
          applyLogbookFilters();
        } else {
          filterPosts(query);
        }
        closeSearch();
      }
    });
  });

  const resetAllFilters = () => {
    if (searchInput) searchInput.value = '';
    filterPosts('');
  };

  if (resetSearchBtn) resetSearchBtn.addEventListener('click', resetAllFilters);
  if (clearFilterBtn) clearFilterBtn.addEventListener('click', resetAllFilters);


  /* ==========================================================================
     3. SECTION SWITCHER (PROJECTS / WEEKLY LOGBOOK / ALL)
     ========================================================================== */
  const sectionTabs = document.querySelectorAll('.section-tab');
  const projectsSection = document.getElementById('projectsSection');
  const logbookSection = document.getElementById('logbookSection');
  let currentSection = 'projects';

  const setActiveSection = (sectionName, updateHash = false) => {
    if (!projectsSection || !logbookSection) return;
    const validSections = ['projects', 'logbook', 'all'];
    const target = validSections.includes(sectionName) ? sectionName : 'projects';
    currentSection = target;

    sectionTabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-section') === target;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    projectsSection.classList.toggle('section-hidden', target === 'logbook');
    logbookSection.classList.toggle('section-hidden', target === 'projects');

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${target}`);
    }
  };

  sectionTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-section');
      setActiveSection(target, true);
    });
  });

  // Sync section with initial URL hash if present (#projects, #logbook, #all)
  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (['projects', 'logbook', 'all'].includes(initialHash)) {
    setActiveSection(initialHash, false);
  }


  /* ==========================================================================
     3B. WEEKLY LOGBOOK (ACCORDION, SORT & QUICK SEARCH)
     ========================================================================== */
  const logbookList = document.getElementById('logbookList');
  const logbookCards = Array.from(document.querySelectorAll('.logbook-card'));
  const logbookSearchInput = document.getElementById('logbookSearchInput');
  const logbookSearchClear = document.getElementById('logbookSearchClear');
  const logbookSortBtn = document.getElementById('logbookSortBtn');
  const logbookSortLabel = document.getElementById('logbookSortLabel');
  const logbookToggleAllBtn = document.getElementById('logbookToggleAllBtn');
  const logbookToggleAllLabel = document.getElementById('logbookToggleAllLabel');
  const logbookCountDisplay = document.getElementById('logbookCountDisplay');
  const noLogbookFound = document.getElementById('noLogbookFound');
  const resetLogbookBtn = document.getElementById('resetLogbookBtn');

  let logbookSortOrder = 'desc'; // 'desc' = Terbaru ke Terlama (13 -> 1), 'asc' = Minggu 1 -> 13

  const setCardOpenState = (card, isOpen) => {
    card.classList.toggle('is-open', isOpen);
    const trigger = card.querySelector('.logbook-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
  };

  const syncToggleAllButton = () => {
    if (!logbookToggleAllBtn || !logbookToggleAllLabel) return;
    const visibleCards = logbookCards.filter((card) => card.style.display !== 'none');
    const allOpen = visibleCards.length > 0 && visibleCards.every((card) => card.classList.contains('is-open'));
    logbookToggleAllBtn.setAttribute('data-expanded', String(allOpen));
    logbookToggleAllLabel.textContent = allOpen ? 'Tutup Semua' : 'Buka Semua';
  };

  // Individual accordion click
  logbookCards.forEach((card) => {
    const trigger = card.querySelector('.logbook-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const willOpen = !card.classList.contains('is-open');
        setCardOpenState(card, willOpen);
        syncToggleAllButton();
      });
    }
  });

  // Apply keyword search on Weekly Logbook
  const applyLogbookFilters = () => {
    if (!logbookCards.length) return;
    const query = (logbookSearchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    if (logbookSearchClear) {
      logbookSearchClear.style.display = query ? 'inline-flex' : 'none';
    }

    logbookCards.forEach((card) => {
      const cardText = card.textContent.toLowerCase();
      const matchesQuery = !query || cardText.includes(query);

      if (matchesQuery) {
        card.style.display = '';
        visibleCount++;
        // Auto-expand matching items during active keyword search for quick reading
        if (query) {
          setCardOpenState(card, true);
        }
      } else {
        card.style.display = 'none';
      }
    });

    if (logbookCountDisplay) {
      logbookCountDisplay.textContent =
        visibleCount === logbookCards.length
          ? `${logbookCards.length} minggu`
          : `${visibleCount} dari ${logbookCards.length} minggu`;
    }

    if (noLogbookFound) {
      noLogbookFound.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (logbookList) {
      logbookList.style.display = visibleCount === 0 ? 'none' : '';
    }

    syncToggleAllButton();
  };

  // Search input listeners
  if (logbookSearchInput) {
    logbookSearchInput.addEventListener('input', applyLogbookFilters);
  }

  if (logbookSearchClear) {
    logbookSearchClear.addEventListener('click', () => {
      if (logbookSearchInput) {
        logbookSearchInput.value = '';
        logbookSearchInput.focus();
      }
      applyLogbookFilters();
    });
  }

  // Sort order toggle (Terbaru ke Terlama <-> Minggu 1 ke Minggu N)
  if (logbookSortBtn && logbookList) {
    logbookSortBtn.addEventListener('click', () => {
      logbookSortOrder = logbookSortOrder === 'desc' ? 'asc' : 'desc';
      logbookSortBtn.setAttribute('data-order', logbookSortOrder);
      if (logbookSortLabel) {
        logbookSortLabel.textContent =
          logbookSortOrder === 'desc' ? 'Terbaru ke Terlama' : `Minggu 1 ke Minggu ${logbookCards.length}`;
      }

      const sorted = [...logbookCards].sort((a, b) => {
        const weekA = Number(a.getAttribute('data-week')) || 0;
        const weekB = Number(b.getAttribute('data-week')) || 0;
        return logbookSortOrder === 'desc' ? weekB - weekA : weekA - weekB;
      });

      const fragment = document.createDocumentFragment();
      sorted.forEach((card) => fragment.appendChild(card));
      logbookList.appendChild(fragment);
    });
  }

  // Expand All / Collapse All toggle
  if (logbookToggleAllBtn) {
    logbookToggleAllBtn.addEventListener('click', () => {
      const isAllExpanded = logbookToggleAllBtn.getAttribute('data-expanded') === 'true';
      const nextState = !isAllExpanded;
      logbookCards.forEach((card) => {
        if (card.style.display !== 'none') {
          setCardOpenState(card, nextState);
        }
      });
      syncToggleAllButton();
    });
  }

  if (resetLogbookBtn) {
    resetLogbookBtn.addEventListener('click', () => {
      if (logbookSearchInput) logbookSearchInput.value = '';
      applyLogbookFilters();
    });
  }

  syncToggleAllButton();


  /* ==========================================================================
     4. ARCHIVE ACCORDION
     ========================================================================== */
  const archiveToggle = document.getElementById('archiveToggle');
  const archiveList = document.getElementById('archiveList');

  if (archiveToggle && archiveList) {
    archiveToggle.addEventListener('click', () => {
      const isCollapsed = archiveList.classList.toggle('collapsed');
      archiveToggle.classList.toggle('collapsed', isCollapsed);
      archiveToggle.setAttribute('aria-expanded', !isCollapsed);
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
