/* NOCTONE v2 — Theme Engine, Accessible Widgets, Lazy Video & Progressive GSAP */
(function () {
  'use strict';

  var reducedMq = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false, addEventListener: function () {} };
  var isReduced = function () { return Boolean(reducedMq.matches); };
  var rubFmt = new Intl.NumberFormat('ru-RU');
  var formatRub = function (n) { return rubFmt.format(Math.round(n)) + '\u00A0₽'; };

  /* 1. DUAL THEME SWITCHER (View Transitions API with instant accessible fallback) */
  var root = document.documentElement;
  var themeMeta = document.getElementById('meta-theme-color');
  var themeButtons = document.querySelectorAll('[data-set-theme]');

  function syncThemeUI(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#08090A' : '#FBFBFD');
    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === theme));
    });
  }

  function applyTheme(nextTheme) {
    var current = root.getAttribute('data-theme') || 'light';
    if (current === nextTheme) return;
    try { localStorage.setItem('noctone-theme', nextTheme); } catch (e) {}

    if (!isReduced() && typeof document.startViewTransition === 'function') {
      document.startViewTransition(function () { syncThemeUI(nextTheme); });
    } else {
      syncThemeUI(nextTheme);
    }
  }

  syncThemeUI(root.getAttribute('data-theme') || 'light');
  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { applyTheme(btn.dataset.setTheme); });
  });

  /* 2. MOBILE NAVIGATION DRAWER (Escape, outside click, focusout, label sync) */
  var siteHeader = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function closeDrawer(restoreFocus) {
    if (!menuToggle || !mobileDrawer || mobileDrawer.hidden) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
    mobileDrawer.hidden = true;
    if (restoreFocus) menuToggle.focus();
  }

  if (menuToggle && mobileDrawer && siteHeader) {
    menuToggle.addEventListener('click', function () {
      var willOpen = mobileDrawer.hidden;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      menuToggle.setAttribute('aria-label', willOpen ? 'Закрыть меню' : 'Открыть меню');
      mobileDrawer.hidden = !willOpen;
    });
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeDrawer(false); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !mobileDrawer.hidden) closeDrawer(true);
    });
    document.addEventListener('click', function (ev) {
      if (!mobileDrawer.hidden && !siteHeader.contains(ev.target)) closeDrawer(false);
    });
    siteHeader.addEventListener('focusout', function (ev) {
      if (!mobileDrawer.hidden && ev.relatedTarget && !siteHeader.contains(ev.relatedTarget)) {
        closeDrawer(false);
      }
    });
  }

  /* 3. LAZY-HYDRATED VIDEO PLAYBACK + ACCESSIBLE PLAY/PAUSE + LIVE REDUCED MOTION */
  var videos = document.querySelectorAll('video');

  function updateToggleBtn(video, isPaused) {
    var btn = document.querySelector('[data-video-toggle="' + video.id + '"]');
    if (!btn) return;
    var title = btn.dataset.videoTitle || 'кейса';
    btn.dataset.paused = String(isPaused);
    btn.setAttribute('aria-label', (isPaused ? 'Воспроизвести видео: ' : 'Поставить на паузу видео: ') + title);
  }

  function hydrateVideo(v) {
    if (v.dataset.src && !v.getAttribute('src')) {
      v.setAttribute('src', v.dataset.src);
      v.load();
    }
  }

  videos.forEach(function (video) {
    updateToggleBtn(video, true);
    var btn = document.querySelector('[data-video-toggle="' + video.id + '"]');
    if (btn) {
      btn.addEventListener('click', function () {
        hydrateVideo(video);
        if (video.paused) {
          video.dataset.userPaused = 'false';
          video.play().then(function () { updateToggleBtn(video, false); }).catch(function () {});
        } else {
          video.dataset.userPaused = 'true';
          video.pause();
          updateToggleBtn(video, true);
        }
      });
    }
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          hydrateVideo(v);
          if (!isReduced() && v.dataset.userPaused !== 'true') {
            v.play().then(function () { updateToggleBtn(v, false); }).catch(function () {});
          }
        } else if (!v.paused) {
          v.pause();
          updateToggleBtn(v, true);
        }
      });
    }, { rootMargin: '250px 0px', threshold: 0.15 });
    videos.forEach(function (v) { io.observe(v); });
  }

  if (typeof reducedMq.addEventListener === 'function') {
    reducedMq.addEventListener('change', function () {
      if (isReduced()) {
        videos.forEach(function (v) {
          v.pause();
          updateToggleBtn(v, true);
        });
      }
    });
  }

  /* 4. BEFORE / AFTER SPLIT COMPARISON (GPU translate3d + direct clipPath, zero parent custom-prop churn) */
  var compareStage = document.getElementById('compare-stage');
  var compareAfter = document.getElementById('compare-after');
  var compareDivider = document.getElementById('compare-divider');
  var compareRange = document.getElementById('compare-range');
  var presetBtns = document.querySelectorAll('[data-split]');
  var splitState = { pct: 50 };
  var stageWidth = compareStage ? compareStage.clientWidth : 400;

  function renderSplit(pct) {
    splitState.pct = pct;
    var x = (stageWidth * pct) / 100;
    if (compareAfter) compareAfter.style.clipPath = 'inset(0 ' + (100 - pct).toFixed(2) + '% 0 0)';
    if (compareDivider) compareDivider.style.transform = 'translate3d(' + x.toFixed(1) + 'px, 0, 0)';
  }

  function setSplit(val, animate) {
    var clamped = Math.max(8, Math.min(92, Number(val)));
    stageWidth = compareStage ? compareStage.clientWidth : stageWidth;
    if (compareRange) {
      compareRange.value = String(Math.round(clamped));
      compareRange.setAttribute('aria-valuetext', 'Показано ' + Math.round(clamped) + ' процентов видео-обложки');
    }
    presetBtns.forEach(function (b) {
      var active = Math.abs(Number(b.dataset.split) - clamped) < 6;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (animate && window.gsap && !isReduced()) {
      window.gsap.killTweensOf(splitState);
      window.gsap.to(splitState, {
        pct: clamped,
        duration: 0.42,
        ease: 'power3.out',
        onUpdate: function () { renderSplit(splitState.pct); }
      });
    } else {
      if (window.gsap) window.gsap.killTweensOf(splitState);
      renderSplit(clamped);
    }
  }

  if (compareStage) {
    renderSplit(50);
    window.addEventListener('resize', function () {
      stageWidth = compareStage.clientWidth;
      renderSplit(splitState.pct);
    });
  }
  if (compareRange) {
    compareRange.addEventListener('pointerdown', function () {
      stageWidth = compareStage ? compareStage.clientWidth : stageWidth;
    });
    compareRange.addEventListener('input', function () { setSplit(compareRange.value, false); });
  }
  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { setSplit(btn.dataset.split, true); });
  });

  /* 5. INTERACTIVE WEB + TELEGRAM BOT NICHE TABS (Full APG Keyboard Contract) */
  var NICHES = {
    detailing: {
      url: 'apex-detailing.ru',
      brand: 'APEX DETAILING',
      title: 'Полировка, керамика и бронеплёнка с гарантией 3\u00A0года',
      sub: 'Рассчитайте стоимость защиты по классу авто за 20\u00A0секунд и забронируйте бокс без звонков.',
      m1: 'от 14\u00A0000\u00A0₽', l1: 'Полировка + керамика',
      m2: '1\u00A0день', l2: 'Выдача автомобиля',
      tgNiche: 'Детейлинг · Керамика 2 слоя',
      tgBudget: '18\u00A0500\u00A0₽',
      tgContact: '@client_vrn · готов на завтра'
    },
    beauty: {
      url: 'atelier-skin.ru',
      brand: 'ATELIER SKIN',
      title: 'Эстетическая косметология и уход без навязывания',
      sub: 'Выберите процедуру и удобное окно — подтверждение и напоминание придут сразу в Telegram.',
      m1: 'от 2\u00A0800\u00A0₽', l1: 'Первый визит и диагностика',
      m2: '45\u00A0мин', l2: 'Среднее время сеанса',
      tgNiche: 'Уход · Чистка + пилинг',
      tgBudget: '4\u00A0900\u00A0₽',
      tgContact: '@anna_m · суббота 14:00'
    },
    brand: {
      url: 'monolith-wear.ru',
      brand: 'MONOLITH LAB',
      title: 'Базовая капсула из плотного хлопка 320\u00A0г/м²',
      sub: 'Каталог с подбором размера, оплатой и моментальным треком заказа прямо в Telegram-боте.',
      m1: '6\u00A0400\u00A0₽', l1: 'Худи Heavyweight',
      m2: '24\u00A0ч', l2: 'Отправка СДЭК по РФ',
      tgNiche: 'Заказ · Худи Graphite M',
      tgBudget: '6\u00A0400\u00A0₽',
      tgContact: '@dmitry_k · оплата при получении'
    }
  };

  var nicheList = document.querySelector('.niche-switcher');
  var nicheTabs = Array.from(document.querySelectorAll('[data-niche]'));
  var nichePanel = document.getElementById('niche-panel');
  var tgCard = document.querySelector('.tg-preview-card');
  var demoPingBtn = document.getElementById('demo-ping-btn');
  var tgPingStatus = document.getElementById('tg-ping-status');

  function setNiche(key, focusTab) {
    var d = NICHES[key];
    if (!d) return;
    nicheTabs.forEach(function (t) {
      var active = t.dataset.niche === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
      if (active && nichePanel) nichePanel.setAttribute('aria-labelledby', t.id);
      if (active && focusTab) t.focus();
    });
    document.getElementById('demo-url').textContent = d.url;
    document.getElementById('demo-brand').textContent = d.brand;
    document.getElementById('demo-title').textContent = d.title;
    document.getElementById('demo-sub').textContent = d.sub;
    document.getElementById('demo-m1').textContent = d.m1;
    document.getElementById('demo-l1').textContent = d.l1;
    document.getElementById('demo-m2').textContent = d.m2;
    document.getElementById('demo-l2').textContent = d.l2;
    document.getElementById('tg-lead-title').textContent = 'Новая заявка с сайта';
    document.getElementById('tg-niche').textContent = d.tgNiche;
    document.getElementById('tg-budget').textContent = d.tgBudget;
    document.getElementById('tg-contact').textContent = d.tgContact;
    document.getElementById('tg-time').textContent = 'только что';
  }

  nicheTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { setNiche(tab.dataset.niche, false); });
  });

  if (nicheList) {
    nicheList.addEventListener('keydown', function (ev) {
      var idx = nicheTabs.indexOf(document.activeElement);
      if (idx === -1) return;
      var next = idx;
      if (ev.key === 'ArrowRight') next = (idx + 1) % nicheTabs.length;
      else if (ev.key === 'ArrowLeft') next = (idx - 1 + nicheTabs.length) % nicheTabs.length;
      else if (ev.key === 'Home') next = 0;
      else if (ev.key === 'End') next = nicheTabs.length - 1;
      else return;
      ev.preventDefault();
      setNiche(nicheTabs[next].dataset.niche, true);
    });
  }

  if (demoPingBtn && tgCard) {
    demoPingBtn.addEventListener('click', function () {
      var now = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
      document.getElementById('tg-time').textContent = 'доставлено в ' + now;
      document.getElementById('tg-lead-title').textContent = 'Заявка доставлена за 0,3\u00A0сек';
      if (tgPingStatus) tgPingStatus.textContent = 'Тестовая заявка доставлена в Telegram в ' + now;
      tgCard.classList.add('is-pinged');
      window.setTimeout(function () { tgCard.classList.remove('is-pinged'); }, 320);
    });
  }

  /* 6. INTERACTIVE ODOMETER CALCULATOR (Full APG Radiogroups + Debounced SR Live Status) */
  var state = {
    service: 'wb',
    qty: 1,
    siteTier: 'visit',
    addonFormats: false,
    addonRush: false,
    note: ''
  };
  var displayedPrice = 500;
  var priceAnim = { val: 500 };
  var liveTimer = null;

  var serviceBtns = Array.from(document.querySelectorAll('[data-service]'));
  var tierBtns = Array.from(document.querySelectorAll('[data-tier]'));
  var sliderGroup = document.getElementById('slider-group');
  var siteTierGroup = document.getElementById('site-tier-group');
  var qtySlider = document.getElementById('qty-slider');
  var qtyLabel = document.getElementById('qty-label');
  var qtyBadge = document.getElementById('qty-badge');
  var addonFormatsWrap = document.getElementById('addon-formats-wrap');
  var addonFormats = document.getElementById('addon-formats');
  var addonRush = document.getElementById('addon-rush');
  var clientNote = document.getElementById('client-note');
  var calcPriceEl = document.getElementById('calc-price');
  var calcMarketEl = document.getElementById('calc-market');
  var calcSavingsEl = document.getElementById('calc-savings');
  var calcEtaEl = document.getElementById('calc-eta');
  var calcLiveEl = document.getElementById('calc-live');
  var calcTgLink = document.getElementById('calc-tg-link');
  var copyBriefBtn = document.getElementById('copy-brief-btn');
  var copyStatus = document.getElementById('copy-status');

  function plural(n, one, few, many) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return n + '\u00A0' + one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return n + '\u00A0' + few;
    return n + '\u00A0' + many;
  }

  function computeQuote() {
    var price = 0;
    var market = 0;
    var eta = '';
    var title = '';

    if (state.service === 'wb') {
      var q = state.qty;
      if (q === 1) { price = 500; market = 1500; eta = 'Срок сдачи: 24\u00A0часа · 5-сек превью бесплатно за 2\u00A0часа'; }
      else if (q <= 3) { price = q === 2 ? 950 : 1250; market = q * 1500; eta = 'Срок сдачи: 24–48\u00A0часов · превью первого товара за 2\u00A0часа'; }
      else if (q < 10) { price = 1250 + (q - 3) * 380; market = q * 1500; eta = 'Срок сдачи: 2–3\u00A0дня · единый стиль на всю линейку'; }
      else { price = 3900; market = 14000; eta = 'Срок сдачи: 3–4\u00A0дня · полный пакет 10 товаров + 9:16'; }
      title = 'Видео-обложки WB / Ozon (' + plural(q, 'товар', 'товара', 'товаров') + ')';
    } else if (state.service === 'site') {
      if (state.siteTier === 'visit') {
        price = 4900; market = 15000; eta = 'Срок сдачи: 48\u00A0часов · живой прототип бесплатно за 2\u00A0часа';
        title = 'Сайт-визитка + Telegram-бот заявок';
      } else if (state.siteTier === 'landing') {
        price = 8900; market = 22000; eta = 'Срок сдачи: 72\u00A0часа · живой прототип бесплатно за 2\u00A0часа';
        title = 'Лендинг + калькулятор + Telegram-бот';
      } else {
        price = 16900; market = 39000; eta = 'Срок сдачи: 5\u00A0дней · многостраничный сайт + бот + БД';
        title = 'Сайт под ключ + Telegram-бот + база заявок';
      }
    } else {
      var rq = state.qty;
      price = rq >= 10 ? 4200 : (rq >= 5 ? rq * 450 : rq * 500);
      market = rq * 1200;
      eta = rq <= 3 ? 'Срок сдачи: 24\u00A0часа · 4K60 + субтитры + SFX' : 'Срок сдачи: 2–3\u00A0дня · пакет роликов в едином стиле';
      title = 'Монтаж Reels / Shorts 4K60 (' + plural(rq, 'ролик', 'ролика', 'роликов') + ')';
    }

    var addons = [];
    if (state.addonFormats && state.service !== 'site') {
      price += 350;
      market += 800;
      addons.push('адаптация 1:1 и 9:16');
    }
    if (state.addonRush) {
      price += 500;
      market += 1000;
      addons.push('приоритет 12\u00A0ч');
    }

    var briefLines = [
      'Здравствуйте! Хочу бесплатное превью / прототип от NOCTONE.',
      'Задача: ' + title,
      addons.length ? 'Дополнительно: ' + addons.join(', ') : null,
      state.note.trim() ? 'Детали / артикул: ' + state.note.trim() : null,
      'Ориентир по стартовой цене −50%: ' + formatRub(price)
    ].filter(Boolean).join('\n');

    return { price: price, market: market, savings: Math.max(0, market - price), eta: eta, brief: briefLines };
  }

  function updateBriefLinks(brief) {
    calcTgLink.href = 'https://t.me/noctone_studio?text=' + encodeURIComponent(brief);
    calcTgLink.dataset.brief = brief;
  }

  function syncRadios(btns, activeKey, attr) {
    btns.forEach(function (b) {
      var on = b.dataset[attr] === activeKey;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', String(on));
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
  }

  function renderCalc(animate, announce) {
    var isSite = state.service === 'site';
    sliderGroup.hidden = isSite;
    siteTierGroup.hidden = !isSite;
    addonFormatsWrap.hidden = isSite;

    if (state.service === 'wb') {
      qtyLabel.textContent = 'Количество товаров';
      qtyBadge.textContent = plural(state.qty, 'товар', 'товара', 'товаров');
      qtySlider.setAttribute('aria-valuetext', qtyBadge.textContent);
    } else if (state.service === 'reels') {
      qtyLabel.textContent = 'Количество роликов Reels / Shorts';
      qtyBadge.textContent = plural(state.qty, 'ролик', 'ролика', 'роликов');
      qtySlider.setAttribute('aria-valuetext', qtyBadge.textContent);
    }

    var q = computeQuote();
    calcMarketEl.textContent = formatRub(q.market);
    calcSavingsEl.textContent = 'Экономия ' + formatRub(q.savings);
    calcEtaEl.textContent = q.eta;
    updateBriefLinks(q.brief);

    if (window.gsap) window.gsap.killTweensOf(priceAnim);
    if (animate && window.gsap && !isReduced() && displayedPrice !== q.price) {
      priceAnim.val = displayedPrice;
      window.gsap.to(priceAnim, {
        val: q.price,
        duration: 0.34,
        ease: 'power2.out',
        onUpdate: function () { calcPriceEl.textContent = formatRub(priceAnim.val); }
      });
    } else {
      calcPriceEl.textContent = formatRub(q.price);
    }
    displayedPrice = q.price;

    if (announce && calcLiveEl) {
      window.clearTimeout(liveTimer);
      liveTimer = window.setTimeout(function () {
        calcLiveEl.textContent = 'Итого ' + formatRub(q.price) + ', экономия ' + formatRub(q.savings);
      }, 240);
    }
  }

  function bindRadioGroup(btns, attr, onSelect) {
    btns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { onSelect(btn.dataset[attr], false); });
      btn.addEventListener('keydown', function (ev) {
        var next = idx;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = (idx + 1) % btns.length;
        else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = (idx - 1 + btns.length) % btns.length;
        else return;
        ev.preventDefault();
        onSelect(btns[next].dataset[attr], true);
      });
    });
  }

  bindRadioGroup(serviceBtns, 'service', function (val, focus) {
    state.service = val;
    syncRadios(serviceBtns, val, 'service');
    if (focus) serviceBtns.find(function (b) { return b.dataset.service === val; }).focus();
    renderCalc(true, true);
  });

  bindRadioGroup(tierBtns, 'tier', function (val, focus) {
    state.siteTier = val;
    syncRadios(tierBtns, val, 'tier');
    if (focus) tierBtns.find(function (b) { return b.dataset.tier === val; }).focus();
    renderCalc(true, true);
  });

  if (qtySlider) {
    qtySlider.addEventListener('input', function () {
      state.qty = Number(qtySlider.value);
      renderCalc(false, true);
    });
  }
  if (addonFormats) {
    addonFormats.addEventListener('change', function () {
      state.addonFormats = addonFormats.checked;
      renderCalc(true, true);
    });
  }
  if (addonRush) {
    addonRush.addEventListener('change', function () {
      state.addonRush = addonRush.checked;
      renderCalc(true, true);
    });
  }
  if (clientNote) {
    clientNote.addEventListener('input', function () {
      state.note = clientNote.value;
      updateBriefLinks(computeQuote().brief);
    });
  }

  document.querySelectorAll('[data-preset]').forEach(function (el) {
    el.addEventListener('click', function () {
      var p = el.dataset.preset;
      if (p === 'wb_1' || p === 'wb_3' || p === 'wb_10') {
        state.service = 'wb';
        state.qty = p === 'wb_1' ? 1 : (p === 'wb_3' ? 3 : 10);
        if (qtySlider) qtySlider.value = String(state.qty);
      } else if (p === 'site_pro') {
        state.service = 'site';
        state.siteTier = 'landing';
      } else if (p === 'reels_1') {
        state.service = 'reels';
        state.qty = 1;
        if (qtySlider) qtySlider.value = '1';
      }
      syncRadios(serviceBtns, state.service, 'service');
      syncRadios(tierBtns, state.siteTier, 'tier');
      renderCalc(true, true);
    });
  });

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', function () {
      var text = calcTgLink.dataset.brief || '';
      if (!navigator.clipboard) {
        copyStatus.textContent = 'Откройте кнопку Telegram выше — текст уже вставлен.';
        return;
      }
      navigator.clipboard.writeText(text).then(function () {
        copyStatus.textContent = 'Бриф скопирован — можно сразу вставить в чат.';
        window.setTimeout(function () { copyStatus.textContent = ''; }, 3200);
      }).catch(function () {
        copyStatus.textContent = 'Нажмите кнопку Telegram выше — текст уже заполнен.';
      });
    });
  }

  renderCalc(false, false);

  /* 7. PROGRESSIVE GSAP + SCROLLTRIGGER (Never hides LCP hero, quickTo tilt, full reduced-motion cleanup) */
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);

    var mm = window.gsap.matchMedia();
    mm.add(
      {
        desktop: '(min-width: 981px)',
        finePointer: '(pointer: fine)',
        reduceMotion: '(prefers-reduced-motion: reduce)'
      },
      function (context) {
        var cond = context.conditions;
        if (cond.reduceMotion) return;

        // Subtle scrub depth on desktop hero stage (LCP elements stay opacity: 1 from frame 0)
        if (cond.desktop) {
          window.gsap.to('#hero-stage', {
            y: -24,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.75
            }
          });
        }

        // Batched crisp reveal for below-fold case & pricing cards
        window.ScrollTrigger.batch('.case-card, .price-card', {
          start: 'top 88%',
          once: true,
          onEnter: function (batch) {
            window.gsap.from(batch, {
              y: 22,
              opacity: 0,
              duration: 0.58,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity'
            });
          }
        });

        // Allocation-free pointer tilt via gsap.quickTo + cached bounds on pointerenter
        var cleanups = [];
        if (cond.finePointer) {
          document.querySelectorAll('[data-tilt]').forEach(function (card) {
            window.gsap.set(card, { transformPerspective: 900 });
            var qx = window.gsap.quickTo(card, 'rotateX', { duration: 0.35, ease: 'power2.out' });
            var qy = window.gsap.quickTo(card, 'rotateY', { duration: 0.35, ease: 'power2.out' });
            var rect = null;
            var onEnter = function () { rect = card.getBoundingClientRect(); };
            var onMove = function (ev) {
              if (!rect) rect = card.getBoundingClientRect();
              qx(((ev.clientY - rect.top) / rect.height - 0.5) * -4.2);
              qy(((ev.clientX - rect.left) / rect.width - 0.5) * 4.2);
            };
            var onLeave = function () { rect = null; qx(0); qy(0); };
            card.addEventListener('pointerenter', onEnter);
            card.addEventListener('pointermove', onMove);
            card.addEventListener('pointerleave', onLeave);
            cleanups.push(function () {
              card.removeEventListener('pointerenter', onEnter);
              card.removeEventListener('pointermove', onMove);
              card.removeEventListener('pointerleave', onLeave);
            });
          });
        }

        return function () { cleanups.forEach(function (fn) { fn(); }); };
      }
    );

    window.ScrollTrigger.refresh();
  }

  if (window.gsap && window.ScrollTrigger) initMotion();
  else window.addEventListener('load', initMotion, { once: true });
})();
