/**
 * ============================================================================
 * SBW Neue Medien – Weihnachtskarten 2026
 * Complete Responsive Memory & Flip-Card Application (Vanilla ES6+)
 * ============================================================================
 */

(() => {
  'use strict';

  /* ==========================================================================
     1. CONSTANTS & COMPLETE 24-CARD DATASET
     ========================================================================== */

  /**
   * Key used to store and retrieve user game progress in localStorage.
   * @type {string}
   */
  const STORAGE_KEY = 'weihnachtskalender_fortschritt';

  /**
   * Media query matching the mobile breakpoint specification (<= 768px).
   * @type {MediaQueryList}
   */
  const MOBILE_MEDIA_QUERY = window.matchMedia('(max-width: 768px)');

  /**
   * Complete dataset of all 24 Christmas cards, mapping ID, song title,
   * artist, frontImage (Sujet) and backImage (Typography back card).
   * Note: 5 songs appear twice across the 24 cards.
   * @type {Array<{id: number, title: string, artist: string, frontImage: string, backImage: string, songKey: string}>}
   */
  const CARDS_DATA = [
    {
      id: 1,
      title: 'Red Water',
      artist: 'Type O Negative',
      frontImage: 'assets/img/front/01-red-water-front.jpg',
      backImage: 'assets/img/back/01-red-water-back.jpg'
    },
    {
      id: 2,
      title: "It's Beginning to Look Like Christmas",
      artist: 'Michael Bublé',
      frontImage: 'assets/img/front/02-its-beginning-to-look-like-christmas-front.jpg',
      backImage: 'assets/img/back/02-its-beginning-to-look-like-christmas-back.jpg'
    },
    {
      id: 3,
      title: 'Merry Christmas',
      artist: 'Ed Sheeran, Elton John',
      frontImage: 'assets/img/front/03-merry-christmas-front.jpg',
      backImage: 'assets/img/back/03-merry-christmas-back.jpg'
    },
    {
      id: 4,
      title: 'Driving Home for Christmas',
      artist: 'Chris Rea',
      frontImage: 'assets/img/front/04-driving-home-for-christmas-front.jpg',
      backImage: 'assets/img/back/04-driving-home-for-christmas-back.jpg'
    },
    {
      id: 5,
      title: 'Wonderful Christmastime',
      artist: 'Paul McCartney',
      frontImage: 'assets/img/front/05-wonderful-christmastime-front.jpg',
      backImage: 'assets/img/back/05-wonderful-christmastime-back.jpg'
    },
    {
      id: 6,
      title: "Don't Shoot Me Santa",
      artist: 'The Killers',
      frontImage: 'assets/img/front/06-dont-shoot-me-santa-front.jpg',
      backImage: 'assets/img/back/06-dont-shoot-me-santa-back.jpg'
    },
    {
      id: 7,
      title: 'Santa Tell Me',
      artist: 'Ariana Grande',
      frontImage: 'assets/img/front/07-santa-tell-me-front.jpg',
      backImage: 'assets/img/back/07-santa-tell-me-back.jpg'
    },
    {
      id: 8,
      title: 'Merry Christmas Everyone',
      artist: "Shakin' Stevens",
      frontImage: 'assets/img/front/08-merry-christmas-everyone-front.jpg',
      backImage: 'assets/img/back/08-merry-christmas-everyone-back.jpg'
    },
    {
      id: 9,
      title: 'Run Rudolph Run',
      artist: 'Chuck Berry',
      frontImage: 'assets/img/front/09-run-rudolph-run-front.jpg',
      backImage: 'assets/img/back/09-run-rudolph-run-back.jpg'
    },
    {
      id: 10,
      title: 'Love Me Like You (Christmas Mix)',
      artist: 'Little Mix',
      frontImage: 'assets/img/front/10-love-me-like-you-front.jpg',
      backImage: 'assets/img/back/10-love-me-like-you-back.jpg'
    },
    {
      id: 11,
      title: 'Frosty The Snowman',
      artist: '1950',
      frontImage: 'assets/img/front/11-frosty-the-snowman-front.jpg',
      backImage: 'assets/img/back/11-frosty-the-snowman-back.jpg'
    },
    {
      id: 12,
      title: 'Mistletoe',
      artist: 'Justin Bieber',
      frontImage: 'assets/img/front/12-mistletoe-front.jpg',
      backImage: 'assets/img/back/12-mistletoe-back.jpg'
    },
    {
      id: 13,
      title: 'Santa Tell Me',
      artist: 'Ariana Grande',
      frontImage: 'assets/img/front/13-santa-tell-me-front.jpg',
      backImage: 'assets/img/back/13-santa-tell-me-back.jpg'
    },
    {
      id: 14,
      title: 'Snowman',
      artist: 'Sia',
      frontImage: 'assets/img/front/14-snowman-front.jpg',
      backImage: 'assets/img/back/14-snowman-back.jpg'
    },
    {
      id: 15,
      title: 'Merry Christmas Everyone',
      artist: "Shakin' Stevens",
      frontImage: 'assets/img/front/15-merry-christmas-everyone-front.jpg',
      backImage: 'assets/img/back/15-merry-christmas-everyone-back.jpg'
    },
    {
      id: 16,
      title: 'Let It Snow! Let It Snow! Let It Snow!',
      artist: 'Dean Martin',
      frontImage: 'assets/img/front/16-let-it-snow-front.jpg',
      backImage: 'assets/img/back/16-let-it-snow-back.jpg'
    },
    {
      id: 17,
      title: 'Happy Xmas (War Is Over)',
      artist: 'John Lennon',
      frontImage: 'assets/img/front/17-happy-xmas-front.jpg',
      backImage: 'assets/img/back/17-happy-xmas-back.jpg'
    },
    {
      id: 18,
      title: 'O Holy Night',
      artist: 'Traditional',
      frontImage: 'assets/img/front/18-o-holy-night-front.jpg',
      backImage: 'assets/img/back/18-o-holy-night-back.jpg'
    },
    {
      id: 19,
      title: 'All I Want for Christmas Is You',
      artist: 'Mariah Carey',
      frontImage: 'assets/img/front/19-all-i-want-for-christmas-is-you-front.jpg',
      backImage: 'assets/img/back/19-all-i-want-for-christmas-is-you-back.jpg'
    },
    {
      id: 20,
      title: 'Snowman',
      artist: 'Sia',
      frontImage: 'assets/img/front/20-snowman-front.jpg',
      backImage: 'assets/img/back/20-snowman-back.jpg'
    },
    {
      id: 21,
      title: 'Happy Xmas (War Is Over)',
      artist: 'John Lennon',
      frontImage: 'assets/img/front/21-happy-xmas-front.jpg',
      backImage: 'assets/img/back/21-happy-xmas-back.jpg'
    },
    {
      id: 22,
      title: 'Blue Christmas',
      artist: 'Elvis Presley',
      frontImage: 'assets/img/front/22-blue-christmas-front.jpg',
      backImage: 'assets/img/back/22-blue-christmas-back.jpg'
    },
    {
      id: 23,
      title: 'Blue Christmas',
      artist: 'Elvis Presley',
      frontImage: 'assets/img/front/23-blue-christmas-front.jpg',
      backImage: 'assets/img/back/23-blue-christmas-back.jpg'
    },
    {
      id: 24,
      title: 'Frohes Fest',
      artist: 'Die Fantastischen Vier',
      frontImage: 'assets/img/front/24-frohes-fest-front.jpg',
      backImage: 'assets/img/back/24-frohes-fest-back.jpg'
    }
  ].map((card) => ({
    ...card,
    songKey: `${card.title.toLowerCase()}__${card.artist.toLowerCase()}`
  }));

  /* ==========================================================================
     2. APPLICATION STATE & DOM REFERENCES
     ========================================================================== */

  const dom = {
    songList: document.getElementById('songList'),
    songSidebar: document.querySelector('.song-sidebar'),
    cardGrid: document.getElementById('cardGrid'),
    resetButton: document.getElementById('resetButton'),
    revealAllButton: document.getElementById('revealAllButton'),
    boardMessage: document.getElementById('boardMessage'),
    gameStatus: document.getElementById('gameStatus'),
    lightbox: document.getElementById('imageLightbox'),
    lightboxCard: document.getElementById('lightboxCard'),
    lightboxFrontImage: document.getElementById('lightboxFrontImage'),
    lightboxBackImage: document.getElementById('lightboxBackImage'),
    lightboxFrontFallback: document.getElementById('lightboxFrontFallback'),
    lightboxBackFallback: document.getElementById('lightboxBackFallback'),
    lightboxClose: document.getElementById('lightboxClose')
  };

  /**
   * Central state store for both Desktop and Mobile modes.
   */
  const state = {
    // Currently highlighted songKey in the desktop left sidebar (or null)
    selectedSongKey: null,
    // Array of matched card IDs persisted in localStorage
    matchedCardIds: [],
    // Randomized order of card IDs for the desktop board
    desktopCardOrder: [],
    // Randomized order of card IDs for the mobile view (shuffled on each load)
    mobileCardOrder: [],
    // Prevents overlapping mismatch animations on a card
    isAnimatingMismatch: false,
    mismatchTimeoutId: null
  };

  let lightboxCloseTimeoutId = null;
  let lightboxOpenFrameId = null;
  let lightboxTriggerElement = null;
  let lightboxCardId = null;
  let boardMessageTimeoutId = null;
  let boardMessageHideTimeoutId = null;

  function hideBoardMessage() {
    if (boardMessageTimeoutId !== null) {
      window.clearTimeout(boardMessageTimeoutId);
      boardMessageTimeoutId = null;
    }
    if (boardMessageHideTimeoutId !== null) {
      window.clearTimeout(boardMessageHideTimeoutId);
      boardMessageHideTimeoutId = null;
    }
    if (dom.boardMessage) {
      dom.boardMessage.classList.remove('is-visible');
      dom.boardMessage.textContent = '';
      dom.boardMessage.hidden = true;
    }
  }

  function showBoardMessage(message) {
    if (!dom.boardMessage) return;

    hideBoardMessage();
    dom.boardMessage.textContent = message;
    dom.boardMessage.hidden = false;
    void dom.boardMessage.offsetWidth;
    dom.boardMessage.classList.add('is-visible');

    boardMessageTimeoutId = window.setTimeout(() => {
      dom.boardMessage.classList.remove('is-visible');
      boardMessageTimeoutId = null;
      boardMessageHideTimeoutId = window.setTimeout(() => {
        dom.boardMessage.hidden = true;
        dom.boardMessage.textContent = '';
        boardMessageHideTimeoutId = null;
      }, 220);
    }, 1300);
  }

  /* ==========================================================================
     3. UTILITY FUNCTIONS (Shuffling, Deduplication, LocalStorage)
     ========================================================================== */

  /**
   * Performs an unbiased Fisher-Yates shuffle on a cloned array.
   * @param {Array} array - Source array to shuffle.
   * @returns {Array} New shuffled array.
   */
  function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Extracts the ordered list of unique songs from CARDS_DATA in order of
   * first appearance, tracking all card IDs that belong to each unique song.
   * @returns {Array<{songKey: string, title: string, artist: string, cardIds: number[]}>}
   */
  function getUniqueSongsList() {
    const songMap = new Map();

    CARDS_DATA.forEach((card) => {
      if (!songMap.has(card.songKey)) {
        songMap.set(card.songKey, {
          songKey: card.songKey,
          title: card.title,
          artist: card.artist,
          cardIds: [card.id]
        });
      } else {
        songMap.get(card.songKey).cardIds.push(card.id);
      }
    });

    return Array.from(songMap.values());
  }

  /**
   * Checks whether every card instance associated with a given songKey
   * has been matched by the user.
   * @param {string} songKey - Unique song identifier.
   * @returns {boolean} True if all instances (1 or 2) are matched.
   */
  function isSongCompletelyMatched(songKey) {
    const matchingCards = CARDS_DATA.filter((card) => card.songKey === songKey);
    return matchingCards.every((card) => state.matchedCardIds.includes(card.id));
  }

  /**
   * Loads saved game progress (`matchedCardIds` and `desktopCardOrder`) from
   * `localStorage` under `weihnachtskalender_fortschritt`.
   */
  function loadProgressFromStorage() {
    try {
      const rawData = window.localStorage.getItem(STORAGE_KEY);
      if (!rawData) {
        initializeFreshDesktopState();
        return;
      }

      const parsed = JSON.parse(rawData);
      const validIds = new Set(CARDS_DATA.map((c) => c.id));

      // Validate matchedCardIds array and remove duplicates from corrupted storage
      if (Array.isArray(parsed.matchedCardIds)) {
        state.matchedCardIds = [...new Set(parsed.matchedCardIds.filter((id) => validIds.has(id)))];
      } else {
        state.matchedCardIds = [];
      }

      // Validate desktopCardOrder array so the 6x4 grid stays consistent across reloads
      if (
        Array.isArray(parsed.desktopCardOrder) &&
        parsed.desktopCardOrder.length === CARDS_DATA.length &&
        new Set(parsed.desktopCardOrder).size === CARDS_DATA.length &&
        parsed.desktopCardOrder.every((id) => validIds.has(id))
      ) {
        state.desktopCardOrder = parsed.desktopCardOrder;
      } else {
        state.desktopCardOrder = shuffleArray(CARDS_DATA.map((c) => c.id));
      }

      saveProgressToStorage();
    } catch (error) {
      console.warn('Could not read progress from localStorage:', error);
      initializeFreshDesktopState();
    }
  }

  /**
   * Initializes a clean, newly shuffled desktop game state and saves it.
   */
  function initializeFreshDesktopState() {
    if (state.mismatchTimeoutId !== null) {
      window.clearTimeout(state.mismatchTimeoutId);
      state.mismatchTimeoutId = null;
    }

    state.isAnimatingMismatch = false;
    state.matchedCardIds = [];
    state.selectedSongKey = null;
    state.desktopCardOrder = shuffleArray(CARDS_DATA.map((c) => c.id));
    saveProgressToStorage();
  }

  /**
   * Persists the current desktop progress to `localStorage`.
   */
  function saveProgressToStorage() {
    try {
      const payload = {
        matchedCardIds: state.matchedCardIds,
        desktopCardOrder: state.desktopCardOrder,
        updatedAt: new Date().toISOString()
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      console.warn('Could not save progress to localStorage:', error);
    }
  }

  /**
   * Updates the ARIA live status region for assistive technologies.
   * @param {string} message - Status message to announce.
   */
  function announceStatus(message) {
    if (dom.gameStatus) {
      dom.gameStatus.textContent = message;
    }
  }

  /* ==========================================================================
     4. CARDS & IMAGE FALLBACK HELPER
     ========================================================================== */

  /**
   * Attaches an error listener to a card `<img>` element so missing files
   * degrade gracefully to `.card__image-fallback`.
   * @param {HTMLImageElement|null} imgEl
   */
  function attachImageLifecycle(imgEl) {
    if (!imgEl) return;

    const markLoaded = () => {
      imgEl.classList.add('is-loaded');
    };

    if (imgEl.complete && imgEl.naturalWidth > 0) {
      markLoaded();
    } else {
      imgEl.addEventListener('load', markLoaded, { once: true });
    }

    imgEl.addEventListener('error', () => {
      const fallbackDiv = document.createElement('div');
      const face = imgEl.classList.contains('card__image--back') ? 'back' : 'front';
      fallbackDiv.className = `card__image-fallback card__image-fallback--${face}`;
      fallbackDiv.textContent = imgEl.alt && imgEl.alt !== 'Weihnachtssujet'
        ? imgEl.alt
        : 'Bild nicht verfügbar';
      imgEl.replaceWith(fallbackDiv);
    }, { once: true });
  }

  /* ==========================================================================
     5. RENDERING FUNCTIONS (Song Sidebar & Card Grid)
     ========================================================================== */

  /**
   * Renders the vertical list of unique songs in the left column (Desktop).
   * Applies `.is-selected` to the active song and `.is-matched` once all
   * instances of that song are uncovered.
   */
  function renderSongList() {
    const uniqueSongs = getUniqueSongsList();
    dom.songList.innerHTML = '';

    uniqueSongs.forEach((song) => {
      const li = document.createElement('li');
      li.className = 'song-list__item';
      li.dataset.songKey = song.songKey;
      li.setAttribute('role', 'option');

      li.innerHTML = `
        <span class="song-list__text">${song.title}</span>
        <div class="song-tooltip" aria-hidden="true">
          <span class="song-tooltip__title">${song.title}</span>
          <span class="song-tooltip__artist">${song.artist}</span>
        </div>
      `;

      const matched = isSongCompletelyMatched(song.songKey);
      const selected = state.selectedSongKey === song.songKey && !matched;

      if (matched) {
        li.classList.add('is-matched');
        li.setAttribute('aria-disabled', 'true');
        li.setAttribute('aria-selected', 'false');
        li.tabIndex = -1;
      } else {
        li.tabIndex = 0;
        li.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected) {
          li.classList.add('is-selected');
        }
      }

      // Click handler to select a song on desktop
      li.addEventListener('click', () => handleSongSelect(song.songKey));

      // Keyboard accessibility (Enter / Space)
      li.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleSongSelect(song.songKey);
        }
      });

      dom.songList.appendChild(li);
    });
  }

  /**
   * Renders the 24 cards inside `#cardGrid` according to the active viewport
   * mode (Desktop memory game vs. Mobile 2-column flip cards).
   * Both modes start with `frontImage` (0deg) visible and flip to `backImage` (180deg).
   */
  function renderCardGrid() {
    const isMobile = MOBILE_MEDIA_QUERY.matches;
    const activeOrder = isMobile ? state.mobileCardOrder : state.desktopCardOrder;

    dom.cardGrid.innerHTML = '';

    activeOrder.forEach((cardId) => {
      const cardData = CARDS_DATA.find((c) => c.id === cardId);
      if (!cardData) return;

      const isMatchedOnDesktop = state.matchedCardIds.includes(cardData.id);

      // Create accessible button container for the card
      const cardEl = document.createElement('div');
      cardEl.className = 'card';
      cardEl.setAttribute('role', 'button');
      cardEl.tabIndex = 0;
      cardEl.dataset.cardId = String(cardData.id);

      const cardWrapper = document.createElement('div');
      cardWrapper.className = 'card-wrapper';
      cardWrapper.addEventListener('pointerleave', () => {
        if (
          !cardEl.classList.contains('is-mismatch') &&
          !cardWrapper.classList.contains('is-revealing')
        ) {
          cardWrapper.classList.remove('is-hover-dismissed');
        }
      });

      if (!isMobile && isMatchedOnDesktop) {
        cardEl.classList.add('is-revealed');
      }

      // Keep desktop label neutral before a card is matched so screen readers don't spoil the answer
      const isIdentified = isMobile || isMatchedOnDesktop;
      cardEl.setAttribute(
        'aria-label',
        isIdentified
          ? `${cardData.title} (${cardData.artist})`
          : 'Weihnachtssujet – noch nicht zugeordnet'
      );

      const frontAlt = isIdentified
        ? `Weihnachtssujet zu ${cardData.title} (${cardData.artist})`
        : 'Weihnachtssujet';
      const backAlt = `${cardData.title} – ${cardData.artist}`;

      // Build inner 3D structure containing Front Face (frontImage) and Back Face (backImage)
      cardEl.innerHTML = `
        <div class="card__inner">
          <!-- 1. Front Face (0deg): Artwork Sujet -->
          <div class="card__face card__face--front">
            <img
              class="card__image card__image--front"
              src="${cardData.frontImage}"
              alt="${frontAlt}"
              decoding="async"
            />
          </div>

          <!-- 2. Back Face (180deg): Designed Info Card -->
          <div class="card__face card__face--back">
            <img
              class="card__image card__image--back"
              src="${cardData.backImage}"
              alt="${backAlt}"
              decoding="async"
            />
          </div>
        </div>
      `;

      const cardInner = cardEl.querySelector('.card__inner');
      cardInner.addEventListener('transitionend', (event) => {
        if (
          event.target !== cardInner ||
          event.propertyName !== 'transform' ||
          !cardWrapper.classList.contains('is-revealing')
        ) {
          return;
        }

        cardWrapper.classList.remove('is-revealing');
        if (!cardWrapper.matches(':hover')) {
          cardWrapper.classList.remove('is-hover-dismissed');
        }
      });

      // Graceful visual fallback if either frontImage or backImage is not yet present on disk
      attachImageLifecycle(cardEl.querySelector('.card__image--front'));
      attachImageLifecycle(cardEl.querySelector('.card__image--back'));

      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'card__expand-btn';
      expandBtn.setAttribute('aria-label', `${isIdentified ? `${cardData.title} vergrössert ansehen` : 'Weihnachtssujet vergrössert ansehen'}`);
      expandBtn.setAttribute('aria-controls', 'imageLightbox');
      expandBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="15 4 20 4 20 9"></polyline>
          <line x1="20" y1="4" x2="14" y2="10"></line>
          <polyline points="9 20 4 20 4 15"></polyline>
          <line x1="4" y1="20" x2="10" y2="14"></line>
        </svg>
      `;
      expandBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        openLightbox(cardData, cardEl);
      });

      // 400ms Long-Press für Touch-Geräte (ab Tablet-Breite > 768px)
      let longPressTimerId = null;
      let longPressTriggered = false;
      let startX = 0;
      let startY = 0;

      const cancelLongPress = () => {
        if (longPressTimerId !== null) {
          window.clearTimeout(longPressTimerId);
          longPressTimerId = null;
        }
      };

      cardEl.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'touch' || MOBILE_MEDIA_QUERY.matches) return;
        longPressTriggered = false;
        startX = event.clientX;
        startY = event.clientY;

        longPressTimerId = window.setTimeout(() => {
          longPressTriggered = true;
          longPressTimerId = null;
          if (window.getSelection) {                  
            window.getSelection().removeAllRanges();  
          }
          openLightbox(cardData, cardEl);
        }, 200);
      });

      cardEl.addEventListener('pointermove', (event) => {
        if (longPressTimerId === null) return;
        if (Math.abs(event.clientX - startX) > 10 || Math.abs(event.clientY - startY) > 10) {
          cancelLongPress();
        }
      });

      cardEl.addEventListener('pointerup', cancelLongPress);
      cardEl.addEventListener('pointerleave', cancelLongPress);
      cardEl.addEventListener('pointercancel', cancelLongPress);

      cardEl.addEventListener('contextmenu', (event) => {
        if (!MOBILE_MEDIA_QUERY.matches) {
          event.preventDefault();
        }
      });

      // Attach interaction listener
      cardEl.addEventListener('click', () => {
        if (longPressTriggered) {
          longPressTriggered = false;
          return;
        }
        handleCardInteraction(cardData, cardEl);
      });

      cardEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleCardInteraction(cardData, cardEl);
        }
      });

      cardWrapper.append(cardEl, expandBtn);
      dom.cardGrid.appendChild(cardWrapper);
    });
  }

  /* ==========================================================================
     6. INTERACTION HANDLERS (Desktop Memory Logic & Mobile Flip Logic)
     ========================================================================== */

  /**
   * Handles selecting a song from the left column on Desktop.
   * Blocks changing the selection while a mismatch shake animation is running.
   * @param {string} songKey Unique key of the clicked song.
   */
  function handleSongSelect(songKey) {
    if (state.isAnimatingMismatch || isSongCompletelyMatched(songKey)) return;

    // Toggle or activate the clicked song
    state.selectedSongKey = state.selectedSongKey === songKey ? null : songKey;
    renderSongList();

    const selectedSong = CARDS_DATA.find((c) => c.songKey === songKey);
    if (selectedSong && state.selectedSongKey) {
      announceStatus(`Song ausgewählt: ${selectedSong.title}. Wähle nun das passende Weihnachtssujet.`);
    }
  }

  /**
   * Routes card clicks depending on whether the user is on Mobile or Desktop.
   * @param {Object} cardData Data object for the clicked card.
   * @param {HTMLElement} cardEl DOM button element of the clicked card.
   */
  function handleCardInteraction(cardData, cardEl) {
    if (MOBILE_MEDIA_QUERY.matches) {
      // Mobile View (<= 768px): Toggle 3D flip between frontImage and backImage on tap
      cardEl.classList.toggle('is-flipped');
      return;
    }

    // Desktop View (> 768px): Memory Game Matching Logic
    handleDesktopCardAttempt(cardData, cardEl);
  }

  /**
   * Reveals a card and updates its accessible name and front-image description.
   * @param {Object} cardData
   * @param {HTMLElement} cardEl
   */
  function revealCard(cardData, cardEl) {
    const cardWrapper = cardEl.parentElement;
    if (cardWrapper && !cardEl.classList.contains('is-revealed')) {
      cardWrapper.classList.add('is-hover-dismissed', 'is-revealing');
    }

    cardEl.classList.add('is-revealed');
    cardEl.setAttribute('aria-label', `${cardData.title} (${cardData.artist})`);

    const frontImg = cardEl.querySelector('.card__image--front');
    if (frontImg) {
      frontImg.alt = `Weihnachtssujet zu ${cardData.title} (${cardData.artist})`;
    }
  }

  /**
   * Evaluates a user's attempt to match the currently selected song with a
   * frontImage card in the desktop 6x4 grid.
   * @param {Object} cardData Data object for the clicked card.
   * @param {HTMLElement} cardEl DOM button element of the clicked card.
   */
  function handleDesktopCardAttempt(cardData, cardEl) {
    // 1. Ignore clicks if card is already solved (remains permanently on backImage) or animating
    if (state.matchedCardIds.includes(cardData.id) || state.isAnimatingMismatch) {
      return;
    }

    // 2. If no song is selected yet in the left column, gently nudge the song list
    if (!state.selectedSongKey) {
      if (dom.songSidebar) {
        dom.songSidebar.classList.remove('is-nudged');
        // Force reflow to restart animation
        void dom.songSidebar.offsetWidth;
        dom.songSidebar.classList.add('is-nudged');
      }
      showBoardMessage('Wähle zuerst einen Songtitel aus.');
      announceStatus('Wähle zuerst einen Songtitel aus.');
      return;
    }

    const isMatch = cardData.songKey === state.selectedSongKey;

    if (isMatch) {
      // 3A. CORRECT MATCH: Flip card permanently to backImage
      state.matchedCardIds.push(cardData.id);
      revealCard(cardData, cardEl);

      // If all instances of the selected song are now matched, clear selection
      if (isSongCompletelyMatched(cardData.songKey)) {
        state.selectedSongKey = null;
      }

      // Persist state and refresh the song sidebar
      saveProgressToStorage();
      renderSongList();

      announceStatus(`Richtig zugeordnet! ${cardData.title} von ${cardData.artist}.`);
    } else {
      // 3B. INCORRECT MATCH: Keep card on frontImage and play shake animation
      state.isAnimatingMismatch = true;
      cardEl.classList.add('is-mismatch');
      const cardWrapper = cardEl.parentElement;
      if (cardWrapper) {
        cardWrapper.classList.add('is-hover-dismissed');
      }
      announceStatus('Leider falsch. Versuche es mit einem anderen Weihnachtssujet.');

      state.mismatchTimeoutId = window.setTimeout(() => {
        cardEl.classList.remove('is-mismatch');
        if (cardWrapper && !cardWrapper.matches(':hover')) {
          cardWrapper.classList.remove('is-hover-dismissed');
        }
        state.isAnimatingMismatch = false;
        state.mismatchTimeoutId = null;
      }, 500);
    }
  }

  /**
   * Clears `localStorage` (`weihnachtskalender_fortschritt`) and resets
   * the entire desktop game state and board back to the frontImage side.
   */
  function handleResetGame() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Could not clear localStorage:', error);
    }

    initializeFreshDesktopState();
    renderSongList();
    renderCardGrid();
    hideBoardMessage();
    announceStatus('Das Spiel wurde zurückgesetzt und die Karten wurden neu gemischt.');
  }

  /**
   * Reveals every card and saves the completed game state.
   */
  function handleRevealAll() {
    if (CARDS_DATA.every((card) => state.matchedCardIds.includes(card.id))) {
      const message = 'Alle Karten sind bereits aufgedeckt.';
      showBoardMessage(message);
      announceStatus(message);
      return;
    }

    const cardsToReveal = CARDS_DATA.map((cardData) => {
      const cardEl = dom.cardGrid.querySelector(`.card[data-card-id="${cardData.id}"]`);
      if (!cardEl) {
        throw new Error(`Could not find card ${cardData.id} while revealing the solution.`);
      }

      return { cardData, cardEl };
    });

    if (state.mismatchTimeoutId !== null) {
      window.clearTimeout(state.mismatchTimeoutId);
      state.mismatchTimeoutId = null;
    }

    state.isAnimatingMismatch = false;
    state.selectedSongKey = null;
    state.matchedCardIds = CARDS_DATA.map((card) => card.id);

    cardsToReveal.forEach(({ cardData, cardEl }) => {
      cardEl.classList.remove('is-mismatch');
      revealCard(cardData, cardEl);
    });

    saveProgressToStorage();
    renderSongList();
    announceStatus('Alle Karten wurden aufgedeckt. Die Lösung wird angezeigt.');
  }

  /**
   * Öffnet die Lightbox mit dem aktuell sichtbaren Bild der Karte (frontImage oder backImage).
   * @param {Object} cardData
   */
  function openLightbox(cardData, triggerElement) {
    if (!dom.lightbox || !dom.lightboxCard || MOBILE_MEDIA_QUERY.matches) return;

    if (lightboxCloseTimeoutId !== null) {
      window.clearTimeout(lightboxCloseTimeoutId);
      lightboxCloseTimeoutId = null;
    }
    if (lightboxOpenFrameId !== null) {
      window.cancelAnimationFrame(lightboxOpenFrameId);
    }

    lightboxTriggerElement = triggerElement;
    lightboxCardId = cardData.id;
    const isMatched = state.matchedCardIds.includes(cardData.id);
    dom.lightboxCard.classList.toggle('is-flipped', isMatched);
    dom.lightboxCard.classList.toggle('is-flippable', isMatched);
    dom.lightboxCard.tabIndex = isMatched ? 0 : -1;
    dom.lightboxCard.setAttribute('role', isMatched ? 'button' : 'img');
    dom.lightboxCard.setAttribute('aria-label', isMatched
      ? `${cardData.title} – ${cardData.artist}. Karte umdrehen, um das Sujet zu sehen.`
      : 'Weihnachtssujet Grossansicht');
    if (isMatched) {
      dom.lightboxCard.setAttribute('aria-pressed', 'true');
    } else {
      dom.lightboxCard.removeAttribute('aria-pressed');
    }

    const setLightboxFace = (image, fallback, src, alt) => {
      image.alt = alt;
      image.src = src;
      image.hidden = false;
      fallback.hidden = true;
      fallback.textContent = alt;
    };
    setLightboxFace(
      dom.lightboxFrontImage,
      dom.lightboxFrontFallback,
      cardData.frontImage,
      isMatched ? `Weihnachtssujet zu ${cardData.title} – ${cardData.artist}` : 'Weihnachtssujet Grossansicht'
    );
    setLightboxFace(
      dom.lightboxBackImage,
      dom.lightboxBackFallback,
      cardData.backImage,
      `${cardData.title} – ${cardData.artist}`
    );

    dom.lightbox.hidden = false;
    lightboxOpenFrameId = window.requestAnimationFrame(() => {
      lightboxOpenFrameId = null;
      dom.lightbox.classList.add('is-open');
    });

    if (dom.lightboxClose) {
      dom.lightboxClose.focus();
    }
  }

  /**
   * Schliesst die Lightbox.
   */
  function closeLightbox() {
    if (!dom.lightbox || dom.lightbox.hidden) return;

    if (lightboxOpenFrameId !== null) {
      window.cancelAnimationFrame(lightboxOpenFrameId);
      lightboxOpenFrameId = null;
    }
    dom.lightbox.classList.remove('is-open');
    if (lightboxCloseTimeoutId !== null) return;

    lightboxCloseTimeoutId = window.setTimeout(() => {
      dom.lightbox.hidden = true;
      [dom.lightboxFrontImage, dom.lightboxBackImage].forEach((image) => {
        image.removeAttribute('src');
        image.hidden = false;
      });
      [dom.lightboxFrontFallback, dom.lightboxBackFallback].forEach((fallback) => {
        fallback.hidden = true;
      });
      dom.lightboxCard.classList.remove('is-flipped', 'is-flippable');
      dom.lightboxCard.removeAttribute('role');
      dom.lightboxCard.removeAttribute('aria-pressed');
      dom.lightboxCard.tabIndex = -1;
      lightboxCloseTimeoutId = null;
      if (lightboxTriggerElement && lightboxTriggerElement.isConnected) {
        lightboxTriggerElement.focus();
      }
      lightboxTriggerElement = null;
      lightboxCardId = null;
    }, 240);
  }

  /* ==========================================================================
     7. APPLICATION INITIALIZATION & EVENT LISTENERS
     ========================================================================== */

  /**
   * Initializes the application on page load and binds responsive and UI listeners.
   */
  function initApp() {
    createSnowflakes();
    // Randomize mobile card order on every page load per specification
    state.mobileCardOrder = shuffleArray(CARDS_DATA.map((c) => c.id));

    // Load or initialize desktop game progress from localStorage
    loadProgressFromStorage();

    // Perform initial render
    renderSongList();
    renderCardGrid();

    // Bind desktop reset button
    if (dom.resetButton) {
      dom.resetButton.addEventListener('click', handleResetGame);
    }

    if (dom.revealAllButton) {
      dom.revealAllButton.addEventListener('click', handleRevealAll);
    }

    if (dom.lightboxClose) {
      dom.lightboxClose.addEventListener('click', closeLightbox);
    }

    if (dom.lightbox) {
      dom.lightbox.addEventListener('click', (event) => {
        if (event.target === dom.lightbox) {
          closeLightbox();
        }
      });
    }

    [
      [dom.lightboxFrontImage, dom.lightboxFrontFallback],
      [dom.lightboxBackImage, dom.lightboxBackFallback]
    ].forEach(([image, fallback]) => {
      image.addEventListener('error', () => {
        image.hidden = true;
        fallback.textContent = image.alt || 'Bild nicht verfügbar';
        fallback.hidden = false;
      });
    });

    if (dom.lightboxCard) {
      const flipLightboxCard = () => {
        if (
          dom.lightbox.hidden ||
          lightboxCardId === null ||
          !state.matchedCardIds.includes(lightboxCardId)
        ) {
          return;
        }

        const isShowingFront = dom.lightboxCard.classList.toggle('is-flipped') === false;
        dom.lightboxCard.setAttribute('aria-pressed', String(!isShowingFront));
        dom.lightboxCard.setAttribute(
          'aria-label',
          `${isShowingFront ? 'Sujet' : 'Songtitel'} angezeigt. Karte umdrehen, um die ${isShowingFront ? 'Songtitel' : 'Sujet'}-Seite zu sehen.`
        );
      };
      dom.lightboxCard.addEventListener('click', flipLightboxCard);
      dom.lightboxCard.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          flipLightboxCard();
        }
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'Tab' && dom.lightbox && !dom.lightbox.hidden && dom.lightboxClose) {
        const canFlipCard = dom.lightboxCard.classList.contains('is-flippable');
        const cardHasFocus = document.activeElement === dom.lightboxCard;

        if (!event.shiftKey && !cardHasFocus && canFlipCard) {
          event.preventDefault();
          dom.lightboxCard.focus();
          return;
        }

        event.preventDefault();
        dom.lightboxClose.focus();
      }
    });

    // Re-render card grid seamlessly when crossing the 768px breakpoint
    MOBILE_MEDIA_QUERY.addEventListener('change', () => {
      renderCardGrid();
    });
  }

  // Launch when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  /* ==========================================================================
     8. SNOW-FLAKES ANIMATION
     ========================================================================== */

  function createSnowflakes() {
    const container = document.getElementById('snowContainer');
    if (!container) return;

    const images = ['assets/img/snowflake-silver.svg', 'assets/img/snowflake-gold.svg'];

    for (let i = 0; i < 30; i += 1) {
      const flake = document.createElement('img');
      flake.src = images[Math.floor(Math.random() * images.length)];
      flake.alt = '';
      flake.className = 'falling-snowflake';

      // Zufällige Position (0-100%), Grösse (16-38px), Geschwindigkeit (10-22 Sek.) & Startzeit
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.width = `${16 + Math.random() * 22}px`;
      flake.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
      flake.style.animationDuration = `${10 + Math.random() * 12}s`;
      flake.style.animationDelay = `-${Math.random() * 20}s`;

      container.appendChild(flake);
    }
  }
})();