import{r as T,s as X,g as R}from"./index-CuM3jr9u.js";import{observeAutoVideos as ae,activateVideoIfReady as Y,findVideoToggleButton as se,syncVideoPauseBtn as re}from"./video-Cf8v95bM.js";import{e as t,c as J,d as Z,f as ie,g as de,h as ne,j as oe,b as le,k as ce,l as U,m as pe,n as be,o as ue,p as xe,q as ve,r as me,i as ge,s as ee,t as fe,u as he,v as ye,w as we}from"./icons-CcJMbLmo.js";import{captureOverlayOpener as $e,acquireModalLock as ke,registerActiveOverlay as Be,trapDialogFocus as Ee}from"./modalLock-BgVZb2zk.js";import{m as z,B as V}from"./site-7kqUsW53.js";const Se=[{id:"premium-sites",shortTitle:"Сайты",eyebrow:"Сайты под ключ",title:"Сайту верят с первой секунды",subtitle:"Открывается мгновенно, сразу ведёт к заявке и принадлежит целиком вам.",priceFrom:1990,eta:"24–48 ч",freeHook:"Покажем первый экран сайта до оплаты",summary:"Быстрые сайты для специалистов, мастеров и бизнеса под ключ. Сами выложим на ваш домен и подключим заявки в Telegram.",deliverables:["Мгновенная загрузка на телефоне","Цена и заказ на первом экране","Заявки с сайта сразу в Telegram","Ваш домен и полный контроль"],tiers:[{name:"Сайт-визитка",price:1990,eta:"24–36 ч",note:"Быстрый старт для одного продукта или услуги"},{name:"Полный сайт услуг",price:2990,eta:"48 ч",note:"Полная структура бизнеса с примерами, ценами и вопросами"}]},{id:"wb-cover",shortTitle:"Карточки",eyebrow:"Для маркетплейсов",title:"Товар выделяется в любой выдаче",subtitle:"Главный кадр и живое видео, которые выделяют товар в общей выдаче.",priceFrom:490,eta:"24 ч",freeHook:"Пробный кадр по вашему фото до оплаты",summary:"Главные обложки, живые видеообложки и серии слайдов характеристик для маркетплейсов по вашим фото на телефон.",deliverables:["Обложка и живое видео (3:4 и 1:1)","По фото на телефон или фото поставщика","Чистая модерация площадок","2 круга правок и все исходники"],tiers:[{name:"1 товар (обложка + видео)",price:490,eta:"24 ч",note:"Главный кадр и живое видео для ленты"},{name:"3 товара или полная карточка",price:1290,eta:"24–36 ч",note:"3 видеообложки в одном стиле или серия 5–7 слайдов + видео",highlight:"Включает серию 5–7 слайдов с видео либо 3 видеообложки в одном стиле"},{name:"10 товаров",price:3490,eta:"48 ч",note:"349 ₽ за товар · единый стиль магазина"}]},{id:"reels-4k60",shortTitle:"Видео",eyebrow:"Вертикальные ролики",title:"Ролик досмотрят до финала",subtitle:"Живые субтитры в такт речи, чистый студийный звук и выверенный цвет.",priceFrom:490,eta:"24–48 ч",freeHook:"Пробный фрагмент монтажа до оплаты",summary:"Монтаж, который держит взгляд от первой секунды до финала: живое дыхание кадра, субтитры в такт голосу и спокойный кинематографичный свет.",deliverables:["Плавный ритм и чёткая картинка на экране","Пословные субтитры в такт голосу","Чистый голос без шума и точные акценты","2 круга правок и пакеты для блога"],tiers:[{name:"1 вертикальный ролик",price:490,eta:"24 ч",note:"Монтаж, субтитры и цвет до 60 с"},{name:"Пакет 5 роликов",price:1990,eta:"48 ч",note:"398 ₽ за ролик · единый стиль блога"},{name:"Ролик запуска",price:2490,eta:"48 ч",note:"15–30 с · графика, цвет и звук",highlight:"Презентационный ролик 15–30 с: сценарий, графика, цвет и звук"}]},{id:"tg-bots",shortTitle:"Боты",eyebrow:"Приём заявок и запись",title:"Бот отвечает даже ночью",subtitle:"Показывает цены, записывает клиентов и сразу присылает вам заявку.",priceFrom:1490,eta:"24–48 ч",freeHook:"Пробная ветка бота в Telegram до оплаты",summary:"Понятные Telegram-боты и мини-каталоги внутри мессенджера: клиент видит цены и записывается сам, а вам за секунду приходит карточка заказа.",deliverables:["Крупные понятные кнопки на любом экране","Мгновенная заявка вам в Telegram","Встроенный мини-каталог и учёт заявок","Запуск на сервере и простая инструкция"],tiers:[{name:"Бот заявок и цен",price:1490,eta:"24 ч",note:"Меню, расчёт, вопросы и уведомления"},{name:"Бот и мини-каталог",price:2990,eta:"48 ч",note:"Каталог в Telegram, статусы и таблицы",highlight:"Включает встроенный мини-каталог в Telegram, статусы и таблицы заявок"}]},{id:"site-plus-bot",shortTitle:"Система",eyebrow:"Флагман · Сайт + Бот",title:"Сайт и Telegram-бот в одной системе",subtitle:"Клик клиента на сайте мгновенно приходит заявкой в Telegram. При желании добавим ролик запуска.",priceFrom:3190,eta:"48–72 ч",freeHook:"Пробный экран сайта и сценарий бота до оплаты",summary:"Быстрый сайт и подключённый Telegram-бот заявок в одних руках без посредников. Для полного запуска можно добавить презентационный ролик.",deliverables:["Быстрый сайт в светлой и тёмной теме","Telegram-бот с передачей заявки с сайта","Единый визуальный язык и защита форм","Запуск на домене + 7 дней поддержки"],tiers:[{name:"Сайт + Telegram-бот",price:3190,eta:"48–72 ч",note:"Готовая система приёма заявок (выгода 290 ₽)"},{name:"Полный запуск (Сайт + Бот + Видео)",price:5190,eta:"72 ч",note:"Сайт, бот и 15–30 с ролик запуска",highlight:"Включает презентационный ролик запуска 15–30 с в стиле сайта"}]}];function H(e){return`${e.toLocaleString("ru-RU")} ₽`}const _e={videoLight:"./media/card_headphones_light_v110.mp4",videoDark:"./media/card_headphones_dark_v110.mp4",posterLight:"./media/card_headphones_light_v110_poster.webp",posterDark:"./media/card_headphones_dark_v110_poster.webp",title:"Весь мир стихает.",sub:"Тишина и чистый звук.",specs:"До 48 ч тишины",ratio:"3/4",videoId:"video-hero-card"};function Fe(e=!1,n=_e){const s=n.ratio??"3/4",r=n.initialTheme==="dark"?n.posterDark:n.posterLight,f=n.videoId??(e?"video-hero-card":"video-sheet-card"),w=e?"w-full max-w-[228px] sm:max-w-[254px]":s==="1/1"?"w-[236px] sm:w-[252px]":"w-[172px] sm:w-[182px]",c=s==="1/1"?"aspect-square":"aspect-[3/4]",o="object-cover",p=n.deferPoster?'loading="lazy" decoding="async"':n.eager?'loading="eager" decoding="async"':'loading="lazy" decoding="async"',b=n.deferPoster?"":`src="${t(r)}"`;return`
    <div data-video-stage class="w-full flex flex-col items-center gap-2.5">
      <div data-card-frame class="product-card-frame mx-auto g2-card-sm overflow-hidden ${w}">
        <div data-card-aspect class="video-clip-shell relative ${c} w-full overflow-hidden select-none">
          <img
            data-theme-poster
            data-card-poster
            data-src-light="${t(n.posterLight)}"
            data-src-dark="${t(n.posterDark)}"
            ${b}
            alt=""
            aria-hidden="true"
            width="960"
            height="1280"
            ${p}
            class="absolute inset-0 w-full h-full ${o} object-center block transition-transform duration-300"
          />
          <video
            id="${t(f)}"
            data-auto-video
            data-theme-video
            data-card-video
            data-ready="false"
            data-src-light="${t(n.videoLight)}"
            data-src-dark="${t(n.videoDark)}"
            aria-hidden="true"
            muted
            loop
            playsinline
            preload="none"
            disablepictureinpicture
            disableremoteplayback
            class="absolute inset-0 z-[1] w-full h-full ${o} object-center block transition-transform duration-300"
          ></video>
          <div aria-hidden="true" class="product-card-halo absolute inset-0 z-[2] pointer-events-none"></div>
          <div class="relative z-10 h-full flex flex-col items-center justify-between p-3.5 sm:px-4 sm:py-3.5 text-center pointer-events-none">
            <div>
              <div data-card-title class="film-title ${e?"text-[15px] min-[375px]:text-[16.5px] sm:text-[18.5px]":"text-[14px] sm:text-[15.5px]"} font-semibold tracking-[-0.03em] leading-[1.08] [text-wrap:balance]">
                ${t(n.title)}
              </div>
              <div data-card-sub class="film-sub ${e?"text-[11.5px] sm:text-[12.5px]":"text-[10.5px] sm:text-[11px]"} mt-1 leading-snug [text-wrap:balance]">
                ${t(n.sub)}
              </div>
            </div>
            <div class="w-full flex justify-center">
              <div data-card-specs class="card-specs-pill text-[12px] font-medium px-3 py-1 rounded-full leading-tight whitespace-nowrap">
                ${t(n.specs)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        data-video-toggle
        aria-controls="${t(f)}"
        aria-label="Воспроизвести видео"
        class="video-control-pill"
      >
        <span data-v-pause hidden class="inline-flex">${J("w-3 h-3",!0)}</span>
        <span data-v-play class="inline-flex">${Z("w-3 h-3",!0)}</span>
        <span data-v-label>Старт</span>
      </button>
    </div>
  `}const W=[{id:"booking",label:"Запись на приём",client:"Анна К.",speed:"0.4 с"},{id:"order",label:"Заказ товара",client:"Дмитрий В.",speed:"0.3 с"},{id:"calc",label:"Запрос расчёта",client:"Елена М.",speed:"0.4 с"}];function Ae(){const e=W[0];return`
    <div data-bridge-demo class="w-full max-w-[440px] mx-auto space-y-3 text-left">
      <div class="g2-inner-sm bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.14)]">
        <div class="flex items-center justify-between text-[12px] font-semibold text-[var(--ink-secondary)] mb-2">
          <span>1. Действие клиента на вашем сайте</span>
        </div>
        <div class="flex flex-wrap gap-1.5">${W.map(s=>{const i=s.id===e.id;return`<button
      type="button"
      data-bridge-btn="${s.id}"
      data-active="${i}"
      data-task="${t(s.label)}"
      data-budget="${t(s.client)}"
      data-term="${t(s.speed)}"
      aria-pressed="${i}"
      class="ui-bridge-chip touch-44 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-[transform,background-color,color] duration-200 active:scale-[0.95] cursor-pointer"
    >${t(s.label)}</button>`}).join("")}</div>
      </div>

      <div class="flex items-center justify-center gap-2 text-[12px] font-semibold text-[var(--accent-text)]">
        <span class="h-[1px] flex-1 bg-[var(--border-subtle)]"></span>
        <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          ${ie("w-3 h-3 rotate-90")}
          <span>2. Мгновенная заявка в Telegram</span>
        </span>
        <span class="h-[1px] flex-1 bg-[var(--border-subtle)]"></span>
      </div>

      <div data-bridge-card aria-live="polite" aria-atomic="true" class="g2-inner-sm bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.16)]">
        <div class="flex items-center justify-between gap-2 mb-2">
          <div class="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--ink-primary)]">
            ${de("w-3.5 h-3.5 text-[var(--accent-text)]")}
            <span>Новая заявка · Telegram-бот</span>
          </div>
          <span class="inline-flex items-center gap-1 text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--success-bg)] text-[var(--success-ink)]">
            ${ne("w-3 h-3")}
            <span>Доставлено</span>
          </span>
        </div>
        <div class="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 text-[12px] bg-[var(--bg-tile)] rounded-[10px] p-2.5">
          <div>
            <div class="text-[var(--ink-muted)] text-[11.5px]">Событие</div>
            <div data-bridge-task class="font-semibold text-[var(--ink-primary)] mt-0.5">${t(e.label)}</div>
          </div>
          <div>
            <div class="text-[var(--ink-muted)] text-[11.5px]">Клиент</div>
            <div data-bridge-budget class="font-semibold text-[var(--ink-primary)] mt-0.5">${t(e.client)}</div>
          </div>
          <div>
            <div class="text-[var(--ink-muted)] text-[11.5px]">Доставка</div>
            <div data-bridge-term class="font-semibold text-[var(--ink-primary)] tabular-nums mt-0.5">${t(e.speed)}</div>
          </div>
        </div>
      </div>
    </div>
  `}function M(e,n,s){return`<div class="flex flex-wrap gap-1.5" role="group">${e.map(i=>{const r=i.id===n;return`<button type="button" ${s}="${t(i.id)}" aria-pressed="${r}" class="touch-44 shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-[transform,background-color,color] duration-150 active:scale-[0.96] cursor-pointer ${r?"modal-pill-active":"text-[var(--ink-primary)] bg-[var(--bg-tile)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"}"><span class="inline-flex items-center gap-1.5">${t(i.label)}</span></button>`}).join("")}</div>`}function De(e,n,s,i){const r=s.includes("object-contain")?"object-contain":"object-cover";return`
    <div data-video-stage class="video-clip-shell relative w-full h-full">
      <img src="${t(n)}" alt="" aria-hidden="true" loading="eager" decoding="async" class="absolute inset-0 w-full h-full ${r} block" />
      <video id="${t(i)}" data-auto-video data-ready="false" data-src="${t(e)}" aria-hidden="true" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback class="relative z-[1] ${s}"></video>
    </div>
  `}function te(e){const n=R()==="dark";return e.querySelectorAll("img[data-theme-poster]").forEach(s=>{const i=n?s.dataset.srcDark:s.dataset.srcLight;i&&s.setAttribute("src",i)}),ae(e)}function je(e){const n=[{id:"tutor",label:"Эксперт · Обучение",domain:"elena-math.ru",tag:"Редакционный стиль · Программа и запись"},{id:"clinic",label:"Клиника · Эстетика",domain:"auramed.ru",tag:"Скандинавская архитектура · Онлайн-запись"},{id:"ai-saas",label:"AI-платформа · B2B",domain:"kinetic-ai.ru",tag:"Инженерный SaaS · Живой расчёт выгоды"},{id:"d2c",label:"Флагманский бренд",domain:"nordicsound.ru",tag:"Витрина D2C · Бесшовная смена отделки"}],s=[{name:"ЕГЭ Профиль",shortPrice:"1 800 ₽",price:"1 800 ₽ / 60 мин",focus:"Параметры, стереометрия и экономические задачи с разбором ошибок",step:"План на 16 недель"},{name:"ОГЭ · 9 класс",shortPrice:"1 500 ₽",price:"1 500 ₽ / 60 мин",focus:"Закрываем пробелы с 7 класса и выводим на уверенную пятёрку",step:"План на 10 недель"},{name:"Диагностика",shortPrice:"Бесплатно",price:"Бесплатно · 30 мин",focus:"Проверяем текущий уровень и составляем личный маршрут подготовки",step:"Результат сразу"}],i=[{id:"checkup",short:"Чекап",name:"Чекап организма",meta:"2 часа · 18 маркеров",price:"14 900 ₽",doctor:"Д-р Соколова М.А."},{id:"skin3d",short:"Кожа 3D",name:"Диагностика кожи 3D",meta:"45 мин · план ухода",price:"4 500 ₽",doctor:"Д-р Ветрова Е.С."},{id:"consult",short:"Терапевт",name:"Приём терапевта",meta:"60 мин · без спешки",price:"3 900 ₽",doctor:"Д-р Крылов А.В."}],r=[{id:"leads",label:"Заявки",hrsPerPerson:28,rubPerPerson:24500,sla:"1.4 с",load:86},{id:"support",label:"Поддержка",hrsPerPerson:34,rubPerPerson:29e3,sla:"0.9 с",load:92},{id:"booking",label:"Запись",hrsPerPerson:22,rubPerPerson:19500,sla:"1.1 с",load:78}];let f="tutor",w="desktop",c=0,o=!1,p=0,b="14:30",$=!1,v=0,d=12,h=!1,E="dark",m=0;const l=()=>{const F=n.find(a=>a.id===f)??n[0],u=w==="mobile",D=s[c]??s[0],A=i[p]??i[0],S=r[v]??r[0];let j="",g="bg-[#FBF9F4]";if(f==="tutor")g="bg-[#FBF9F4]",j=`
        <div class="bg-[#FBF9F4] text-[#1B1D19]">
          <div class="px-4 py-1.5 border-b border-[#173B2E]/12 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded-[6px] bg-[#173B2E] text-[#FBF9F4] text-[9.5px] font-semibold tracking-[0.04em] inline-flex items-center justify-center">ЕП</span>
              <span class="font-semibold text-[12px] tracking-[-0.02em]">Елена Петрова</span>
              ${u?"":'<span class="text-[11px] text-[#5B635D]">· Математика · 14 лет</span>'}
            </div>
            <div class="flex items-center gap-2.5 text-[10.5px] text-[#5B635D]">
              ${u?"":'<span class="text-[#173B2E] font-semibold">Программа</span><span>Результаты</span>'}
              <span class="font-semibold text-[#173B2E]">4.9 ★</span>
            </div>
          </div>

          ${u?`<div class="p-3 space-y-2">
                  <div class="border-l-2 border-[#173B2E] pl-2.5">
                    <div class="text-[9.5px] font-semibold uppercase tracking-[0.09em] text-[#173B2E]">Академическая подготовка</div>
                    <h3 class="text-[16px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#161916] mt-0.5">
                      Математика без зубрёжки и паники
                    </h3>
                  </div>
                  <div class="grid grid-cols-3 gap-1.5">
                    ${s.map((a,y)=>`<button type="button" data-tutor-idx="${y}" aria-pressed="${c===y}" class="hit-44 px-2 py-1.5 rounded-[8px] text-[10.5px] font-medium text-center transition-colors cursor-pointer ${c===y?"bg-[#173B2E] text-[#FBF9F4]":"bg-[#F0ECE2] text-[#2B332E] hover:bg-[#E7E2D6]"}">${t(a.name)}</button>`).join("")}
                  </div>
                  <div class="rounded-[10px] bg-white border border-[#173B2E]/12 px-2.5 py-2 space-y-1">
                    <div class="flex items-center justify-between text-[10px] text-[#173B2E] font-semibold">
                      <span>${t(D.step)}</span>
                      <span class="tabular-nums">84 ЕГЭ · 96% бюджет</span>
                    </div>
                    <p class="text-[11px] text-[#353C37] leading-snug">${t(D.focus)}</p>
                  </div>
                  <div class="flex items-center justify-between gap-2 pt-0.5">
                    <div>
                      <div class="text-[14px] font-semibold tabular-nums text-[#1B1D19] leading-none">${t(D.price)}</div>
                      <div class="text-[10px] text-[#5B635D] mt-0.5">Окно: завтра 17:00</div>
                    </div>
                    <button type="button" data-tutor-book class="touch-44 px-3.5 py-1.5 rounded-[9px] bg-[#173B2E] hover:bg-[#1E4B3B] text-[#FBF9F4] text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap">${o?"✓ В Telegram":"На пробный"}</button>
                  </div>
                </div>`:`<div class="px-4 py-3 space-y-2.5">
                  <div class="flex items-end justify-between gap-4 pb-2 border-b border-[#173B2E]/12">
                    <div class="border-l-2 border-[#173B2E] pl-2.5">
                      <div class="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#173B2E]">Персональная академическая подготовка</div>
                      <h3 class="text-[19px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#161916] mt-0.5">
                        Системная математика без зубрёжки и паники
                      </h3>
                    </div>
                    <div class="flex items-center gap-4 shrink-0 text-right">
                      <div>
                        <div class="text-[17px] font-semibold tabular-nums text-[#173B2E] leading-none">84</div>
                        <div class="text-[10px] text-[#5B635D] mt-0.5">средний ЕГЭ</div>
                      </div>
                      <div class="border-l border-[#173B2E]/14 pl-4">
                        <div class="text-[17px] font-semibold tabular-nums text-[#173B2E] leading-none">96%</div>
                        <div class="text-[10px] text-[#5B635D] mt-0.5">на бюджет</div>
                      </div>
                    </div>
                  </div>

                  <div class="grid grid-cols-3 gap-2">
                    ${s.map((a,y)=>{const B=c===y;return`<button type="button" data-tutor-idx="${y}" aria-pressed="${B}" class="text-left rounded-[11px] p-2.5 border transition-colors cursor-pointer ${B?"bg-[#173B2E] text-[#FBF9F4] border-[#173B2E]":"bg-white text-[#1B1D19] border-[#173B2E]/14 hover:border-[#173B2E]/30"}">
                        <span class="flex items-center justify-between gap-1">
                          <span class="text-[12px] font-semibold">${t(a.name)}</span>
                          <span class="text-[10.5px] font-medium tabular-nums ${B?"text-[#CBE5D8]":"text-[#173B2E]"}">${t(a.shortPrice)}</span>
                        </span>
                        <span class="block text-[10.5px] leading-snug mt-1 ${B?"text-white/85":"text-[#5B635D]"}">${t(a.step)}</span>
                      </button>`}).join("")}
                  </div>

                  <div class="rounded-[11px] bg-white border border-[#173B2E]/14 px-3.5 py-2 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                      <div class="text-[12.5px] font-semibold text-[#1B1D19] tabular-nums">${t(D.price)} <span class="font-normal text-[#5B635D]">· Завтра 17:00</span></div>
                      <div class="text-[11px] text-[#5B635D] truncate">${t(D.focus)}</div>
                    </div>
                    <button type="button" data-tutor-book class="touch-44 px-3.5 py-1.5 rounded-[9px] bg-[#173B2E] hover:bg-[#1E4B3B] text-[#FBF9F4] text-[11.5px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap">${o?"✓ Заявка в Telegram":"Записаться на пробный"}</button>
                  </div>
                </div>`}
        </div>
      `;else if(f==="clinic")g="bg-[#F5F1EB]",j=`
        <div class="bg-[#F5F1EB] text-[#221E1A]">
          <div class="px-4 py-1.5 border-b border-[#DDD5C9] flex items-center justify-between gap-2">
            <div class="font-semibold text-[11.5px] tracking-[0.18em] uppercase text-[#221E1A]">AURA MED</div>
            <div class="flex items-center gap-2.5 text-[10.5px] text-[#665E54]">
              ${u?"":"<span>Превентивная медицина</span><span>·</span>"}
              <span class="text-[#455B4B] font-semibold">Без очередей</span>
            </div>
          </div>

          ${u?`<div class="p-3 space-y-2">
                  <h3 class="text-[15px] font-medium tracking-[-0.025em] leading-[1.12] text-[#221E1A]">
                    Спокойная диагностика и бережный уход
                  </h3>
                  <div class="grid grid-cols-3 gap-1">
                    ${i.map((a,y)=>{const B=p===y;return`<button type="button" data-clinic-idx="${y}" aria-pressed="${B}" class="hit-44 py-1.5 px-1.5 rounded-[8px] text-[10.5px] font-semibold text-center border transition-colors cursor-pointer ${B?"bg-[#455B4B] border-[#455B4B] text-white":"bg-[#FCFBF8] border-[#DDD5C9] text-[#221E1A] hover:bg-[#EFEAE1]"}">${t(a.short)}</button>`}).join("")}
                  </div>
                  <div class="rounded-[10px] bg-[#FCFBF8] border border-[#DDD5C9] p-2.5 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <div class="min-w-0">
                        <div class="text-[11.5px] font-semibold text-[#221E1A] truncate">${t(A.doctor)}</div>
                        <div class="text-[10px] text-[#665E54] truncate">${t(A.meta)}</div>
                      </div>
                      <strong class="text-[12.5px] font-semibold tabular-nums text-[#221E1A] shrink-0">${t(A.price)}</strong>
                    </div>
                    <div class="grid grid-cols-4 gap-1">
                      ${["11:00","14:30","17:00","19:15"].map(a=>`<button type="button" data-clinic-slot="${a}" aria-pressed="${b===a}" class="hit-44 py-1 rounded-[7px] text-[10.5px] font-semibold tabular-nums border transition-colors cursor-pointer ${b===a?"border-[#455B4B] bg-[#455B4B] text-white":"border-[#DDD5C9] bg-white text-[#221E1A]"}">${a}</button>`).join("")}
                    </div>
                  </div>
                  <button type="button" data-clinic-book class="touch-44 w-full px-3 py-1.5 rounded-[8px] bg-[#221E1A] hover:bg-[#38322C] text-[#FCFBF8] text-[11.5px] font-semibold transition-colors cursor-pointer">${$?"✓ Слот забронирован":`Записаться · завтра ${t(b)}`}</button>
                </div>`:`<div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  <div class="sm:col-span-7 flex flex-col justify-between gap-2">
                    <h3 class="text-[18.5px] font-medium tracking-[-0.028em] leading-[1.1] text-[#221E1A]">
                      Спокойная диагностика и эстетика по доказательным протоколам
                    </h3>
                    <div class="space-y-1">
                      ${i.map((a,y)=>{const B=p===y;return`<button type="button" data-clinic-idx="${y}" aria-pressed="${B}" class="w-full text-left py-1.5 px-2.5 rounded-[9px] border flex items-center justify-between gap-2 transition-colors cursor-pointer ${B?"bg-[#EBE4D9] border-[#C9BFA9]":"bg-transparent border-[#DDD5C9]/80 hover:bg-[#EFEAE1]"}">
                          <span class="block min-w-0">
                            <span class="text-[11.5px] font-semibold text-[#221E1A] flex items-center gap-1.5">
                              <span class="w-1.5 h-1.5 rounded-full shrink-0 ${B?"bg-[#455B4B]":"bg-[#C5BBB0]"}"></span>
                              <span class="truncate">${t(a.name)}</span>
                            </span>
                            <span class="block text-[10px] text-[#665E54] pl-3">${t(a.meta)}</span>
                          </span>
                          <span class="text-[11.5px] font-semibold tabular-nums text-[#221E1A] shrink-0">${t(a.price)}</span>
                        </button>`}).join("")}
                    </div>
                  </div>
                  <div class="sm:col-span-5 rounded-[12px] p-3 gap-2 bg-[#FCFBF8] border border-[#DDD5C9] flex flex-col justify-between">
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between gap-2">
                        <div>
                          <div class="text-[9.5px] uppercase tracking-[0.08em] text-[#665E54]">Специалист</div>
                          <div class="text-[12px] font-semibold text-[#221E1A]">${t(A.doctor)}</div>
                        </div>
                        <span class="px-2 py-0.5 rounded-full bg-[#455B4B]/12 text-[#3B5141] text-[10px] font-semibold whitespace-nowrap">Завтра</span>
                      </div>
                      <div class="grid grid-cols-2 gap-1">
                        ${["11:00","14:30","17:00","19:15"].map(a=>`<button type="button" data-clinic-slot="${a}" aria-pressed="${b===a}" class="hit-44 py-1 rounded-[7px] text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${b===a?"border-[#455B4B] bg-[#455B4B] text-white":"border-[#DDD5C9] bg-white text-[#221E1A] hover:border-[#B6ABA0]"}">${a}</button>`).join("")}
                      </div>
                    </div>
                    <div class="space-y-1.5 pt-1.5 border-t border-[#EAE3D8]">
                      <div class="flex items-center justify-between text-[10.5px] text-[#665E54]">
                        <span class="truncate">${t(A.name)} · ${t(b)}</span>
                        <strong class="text-[#221E1A] tabular-nums shrink-0">${t(A.price)}</strong>
                      </div>
                      <button type="button" data-clinic-book class="touch-44 w-full px-3 py-1.5 rounded-[8px] bg-[#221E1A] hover:bg-[#38322C] text-[#FCFBF8] text-[11.5px] font-semibold transition-colors cursor-pointer">${$?"✓ Слот забронирован":"Подтвердить визит"}</button>
                    </div>
                  </div>
                </div>`}
        </div>
      `;else if(f==="ai-saas"){g="bg-[#0A0B0F]";const a=d*S.hrsPerPerson,y=d*S.rubPerPerson;j=`
        <div class="relative bg-[#0A0B0F] text-[#F2F4F8] overflow-hidden" style="background-image:radial-gradient(ellipse 70% 55% at 75% 0%, rgba(59,130,246,0.16), transparent 62%)">
          <div class="px-4 py-1.5 border-b border-white/[0.09] flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 font-semibold text-[11.5px] tracking-[0.06em]">
              <span class="w-2 h-2 rounded-full bg-[#34D399]"></span>
              <span>KINETIC AI</span>
            </div>
            <div class="flex items-center gap-2 text-[10.5px] text-[#94A3B8]">
              ${u?"":'<span class="tabular-nums">Серверы РФ · 99.98%</span>'}
              <span class="px-2 py-0.5 rounded-md bg-white/[0.08] border border-white/[0.1] text-white font-medium">v4.2</span>
            </div>
          </div>

          ${u?`<div class="p-3 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-[14.5px] font-semibold tracking-[-0.025em] leading-[1.12] text-white">
                      Ассистенты закрывают поток за ${t(S.sla)}
                    </h3>
                  </div>
                  <div class="grid grid-cols-3 gap-1">
                    ${r.map((B,C)=>`<button type="button" data-ai-mode="${C}" aria-pressed="${v===C}" class="hit-44 py-1 rounded-md text-[10.5px] font-medium border text-center transition-colors cursor-pointer ${v===C?"bg-[#2563EB]/25 border-[#60A5FA] text-white":"bg-white/[0.04] border-white/[0.1] text-[#CBD5E1]"}">${t(B.label)}</button>`).join("")}
                  </div>
                  <div class="rounded-[10px] bg-white/[0.04] border border-white/[0.09] px-2.5 py-1.5 space-y-1">
                    <div class="flex items-center justify-between text-[10px]">
                      <span class="text-[#94A3B8]">Команда · SLA ${t(S.sla)}</span>
                      <span data-ai-count class="font-semibold tabular-nums text-white">${d} чел.</span>
                    </div>
                    <input data-ai-range type="range" min="3" max="50" value="${d}" aria-label="Размер команды" aria-valuetext="${d} человек" class="ai-range" />
                  </div>
                  <div class="grid grid-cols-2 gap-1.5">
                    <div class="rounded-[9px] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1.5">
                      <div class="text-[9.5px] text-[#94A3B8]">Экономия</div>
                      <div data-ai-hours class="text-[14.5px] font-semibold tabular-nums text-white leading-tight">${a} ч/мес</div>
                    </div>
                    <div class="rounded-[9px] bg-[#2563EB]/20 border border-[#60A5FA]/40 px-2.5 py-1.5">
                      <div class="text-[9.5px] text-[#BFDBFE]">Выгода</div>
                      <div data-ai-rub class="text-[14.5px] font-semibold tabular-nums text-white leading-tight">${t(H(y))}</div>
                    </div>
                  </div>
                  <button type="button" data-ai-request class="touch-44 w-full px-3 py-1.5 rounded-[8px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11.5px] font-semibold transition-colors cursor-pointer">${h?"✓ Пилот запрошен":"Запустить пилот за 1 день"}</button>
                </div>`:`<div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  <div class="sm:col-span-6 flex flex-col justify-between gap-2.5">
                    <div class="space-y-0.5">
                      <div class="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#60A5FA]">Автоматизация операций</div>
                      <h3 class="text-[18.5px] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
                        Ассистенты закрывают поток заявок за ${t(S.sla)}
                      </h3>
                      <p class="text-[11px] text-[#94A3B8] leading-snug">Интеграция с CRM и Telegram за 1 день.</p>
                    </div>
                    <div class="space-y-1.5">
                      <div class="flex flex-wrap gap-1.5">
                        ${r.map((B,C)=>`<button type="button" data-ai-mode="${C}" aria-pressed="${v===C}" class="hit-44 px-2.5 py-1 rounded-md text-[10.5px] font-medium border transition-colors cursor-pointer ${v===C?"bg-[#2563EB]/25 border-[#60A5FA] text-white":"bg-white/[0.04] border-white/[0.1] text-[#CBD5E1] hover:border-white/20"}">${t(B.label)}</button>`).join("")}
                      </div>
                      <div class="rounded-[10px] bg-white/[0.04] border border-white/[0.09] px-2.5 py-2 space-y-1.5">
                        <div class="flex items-center justify-between text-[10.5px]">
                          <span class="text-[#94A3B8]">Команда в отделе</span>
                          <span data-ai-count class="font-semibold tabular-nums text-white">${d} чел.</span>
                        </div>
                        <input data-ai-range type="range" min="3" max="50" value="${d}" aria-label="Размер команды" aria-valuetext="${d} человек" class="ai-range" />
                      </div>
                    </div>
                  </div>
                  <div class="sm:col-span-6 rounded-[12px] p-3 gap-2.5 bg-[#11141C] border border-white/[0.1] flex flex-col justify-between">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between text-[10px] text-[#94A3B8]">
                        <span>Прогноз · ${t(S.label)}</span>
                        <span class="text-[#34D399] font-semibold tabular-nums">SLA ${t(S.sla)}</span>
                      </div>
                      <div class="grid grid-cols-2 gap-1.5">
                        <div class="rounded-[9px] bg-white/[0.04] border border-white/[0.07] p-2">
                          <div class="text-[9.5px] text-[#94A3B8]">Экономия</div>
                          <div data-ai-hours class="text-[16.5px] font-semibold tabular-nums text-white mt-0.5 leading-tight">${a} ч/мес</div>
                        </div>
                        <div class="rounded-[9px] bg-[#2563EB]/20 border border-[#60A5FA]/40 p-2">
                          <div class="text-[9.5px] text-[#BFDBFE]">Выгода</div>
                          <div data-ai-rub class="text-[16px] font-semibold tabular-nums text-white mt-0.5 leading-tight">${t(H(y))}</div>
                        </div>
                      </div>
                      <div class="space-y-1">
                        <div class="flex items-center justify-between text-[10px] text-[#94A3B8]">
                          <span>Автоматическая обработка</span>
                          <span class="tabular-nums text-white font-medium">${S.load}%</span>
                        </div>
                        <div class="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                          <div class="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#34D399]" style="width:${S.load}%"></div>
                        </div>
                      </div>
                    </div>
                    <button type="button" data-ai-request class="touch-44 w-full px-3 py-1.5 rounded-[8px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11.5px] font-semibold transition-colors cursor-pointer">${h?"✓ Пилот запрошен · ответ за 10 мин":"Запустить пилот за 1 день"}</button>
                  </div>
                </div>`}
        </div>
      `}else{const a=E==="dark";g=a?"bg-[#08090D]":"bg-[#F3F2EE]",j=`
        <div class="transition-colors duration-300 ${a?"bg-[#08090D] text-[#F5F5F7]":"bg-[#F3F2EE] text-[#18181B]"}">
          <div class="px-4 py-1.5 border-b flex items-center justify-between gap-2 ${a?"border-white/[0.09]":"border-black/[0.08]"}">
            <div class="inline-flex items-center gap-2 font-semibold text-[11.5px] tracking-[0.14em] uppercase">
              <span>NORDIC SOUND</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[10.5px] font-semibold tabular-nums px-2.5 py-0.5 rounded-full ${a?"bg-white/[0.09] text-white":"bg-black/[0.07] text-[#18181B]"}">Корзина · ${m}</span>
            </div>
          </div>

          ${u?`<div class="p-3 space-y-2.5">
                  <div class="grid grid-cols-[108px_1fr] gap-3 items-center">
                    <div class="relative flex items-center justify-center py-1">
                      <div
                        aria-hidden="true"
                        class="absolute inset-0 pointer-events-none"
                        style="background:${a?"radial-gradient(circle at 50% 50%, rgba(124,156,225,0.22) 0%, transparent 72%)":"radial-gradient(circle at 50% 50%, rgba(255,255,255,0.92) 0%, transparent 72%)"}"
                      ></div>
                      <img
                        src="${a?"./media/studio_headphones_dark.webp":"./media/studio_headphones.webp"}"
                        alt="Беспроводные наушники Acoustic One"
                        width="1152"
                        height="864"
                        loading="eager"
                        decoding="async"
                        class="relative z-10 w-[104px] aspect-[4/3] object-contain block"
                      />
                    </div>
                    <div class="space-y-1 min-w-0">
                      <div class="text-[9px] font-semibold uppercase tracking-[0.11em] ${a?"text-[#7AA7FF]":"text-[#0F4AE8]"}">Флагман · 48 ч</div>
                      <h3 class="text-[17.5px] font-semibold tracking-[-0.03em] leading-[1.06]">Acoustic One</h3>
                      <p class="text-[10.5px] leading-snug ${a?"text-[#A1A1AA]":"text-[#52525B]"}">
                        Цельный алюминий и тишина даже в перелёте.
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-[10.5px] ${a?"text-[#A1A1AA]":"text-[#52525B]"}">Отделка:</span>
                    <button type="button" data-d2c-color="dark" aria-pressed="${a}" aria-label="Отделка Обсидиан" class="hit-44 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-semibold border transition-colors cursor-pointer ${a?"border-transparent bg-[#F5F5F7] text-[#08090D]":"border-black/15 bg-black/[0.04] text-[#18181B]"}">
                      <span class="w-2.5 h-2.5 rounded-full bg-[#1C1E24] ring-1 ring-black/30"></span>
                      <span>Обсидиан</span>
                    </button>
                    <button type="button" data-d2c-color="silver" aria-pressed="${!a}" aria-label="Отделка Серебро" class="hit-44 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-semibold border transition-colors cursor-pointer ${a?"border-white/18 bg-white/[0.06] text-white/80":"border-transparent bg-[#18181B] text-white"}">
                      <span class="w-2.5 h-2.5 rounded-full bg-[#D8D9DF] ring-1 ring-black/25"></span>
                      <span>Серебро</span>
                    </button>
                  </div>
                  <div class="flex items-center justify-between gap-2 pt-2 border-t ${a?"border-white/[0.09]":"border-black/[0.08]"}">
                    <div>
                      <div class="text-[17px] font-semibold tabular-nums leading-none">24 900 ₽</div>
                      <div class="text-[10px] mt-0.5 ${a?"text-white/65":"text-[#52525B]"}">Доставка завтра · чехол</div>
                    </div>
                    <button type="button" data-d2c-cart aria-pressed="${m>0}" class="touch-44 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${a?"bg-white text-[#08090D] hover:bg-white/90":"bg-[#18181B] text-white hover:bg-[#2F2F35]"}">${m>0?`✓ В корзине (${m})`:"В корзину"}</button>
                  </div>
                </div>`:`<div class="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div class="sm:col-span-6 relative flex flex-col items-center justify-center py-1">
                    <div
                      aria-hidden="true"
                      class="absolute inset-0 pointer-events-none"
                      style="background:${a?"radial-gradient(circle at 50% 48%, rgba(124,156,225,0.20) 0%, rgba(255,255,255,0.04) 38%, transparent 70%)":"radial-gradient(circle at 50% 48%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.25) 45%, transparent 72%)"}"
                    ></div>
                    <img
                      src="${a?"./media/studio_headphones_dark.webp":"./media/studio_headphones.webp"}"
                      alt="Беспроводные наушники Acoustic One"
                      width="1152"
                      height="864"
                      loading="eager"
                      decoding="async"
                      class="relative z-10 w-full max-w-[206px] aspect-[4/3] object-contain block"
                    />
                    <div class="relative z-10 mt-0.5 text-[10px] font-medium ${a?"text-white/65":"text-[#52525B]"}">
                      ${a?"Анодированный обсидиан":"Сатинированное серебро"} · 48 ч
                    </div>
                  </div>
                  <div class="sm:col-span-6 space-y-2.5">
                    <div class="space-y-0.5">
                      <div class="text-[9.5px] font-semibold uppercase tracking-[0.12em] ${a?"text-[#7AA7FF]":"text-[#0F4AE8]"}">Флагманская акустика</div>
                      <h3 class="text-[21px] font-semibold tracking-[-0.032em] leading-[1.06]">Acoustic One</h3>
                      <p class="text-[11px] leading-snug ${a?"text-[#A1A1AA]":"text-[#52525B]"}">
                        Цельный алюминий, пространственный звук и тишина даже в перелёте.
                      </p>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] ${a?"text-[#A1A1AA]":"text-[#52525B]"}">Отделка:</span>
                      <button type="button" data-d2c-color="dark" aria-pressed="${a}" aria-label="Отделка Обсидиан" class="hit-44 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${a?"border-transparent bg-[#F5F5F7] text-[#08090D]":"border-black/15 bg-black/[0.04] text-[#18181B]"}">
                        <span class="w-2.5 h-2.5 rounded-full bg-[#1C1E24] ring-1 ${a?"ring-black/30":"ring-black/20"}"></span>
                        <span>Обсидиан</span>
                      </button>
                      <button type="button" data-d2c-color="silver" aria-pressed="${!a}" aria-label="Отделка Серебро" class="hit-44 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${a?"border-white/18 bg-white/[0.06] text-white/80":"border-transparent bg-[#18181B] text-white"}">
                        <span class="w-2.5 h-2.5 rounded-full bg-[#D8D9DF] ring-1 ring-black/25"></span>
                        <span>Серебро</span>
                      </button>
                    </div>
                    <div class="flex items-center justify-between gap-3 pt-1.5 border-t ${a?"border-white/[0.09]":"border-black/[0.08]"}">
                      <div>
                        <div class="text-[19px] font-semibold tabular-nums leading-none">24 900 ₽</div>
                        <div class="text-[10px] mt-0.5 ${a?"text-white/65":"text-[#52525B]"}">Доставка завтра · чехол в коробке</div>
                      </div>
                      <button type="button" data-d2c-cart aria-pressed="${m>0}" class="touch-44 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${a?"bg-white text-[#08090D] hover:bg-white/90":"bg-[#18181B] text-white hover:bg-[#2F2F35]"}">${m>0?`✓ В корзине (${m})`:"В корзину"}</button>
                    </div>
                  </div>
                </div>`}
        </div>
      `}e.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          ${M(n,f,"data-site-tab")}
          <div class="hidden sm:inline-flex items-center p-[3px] rounded-full bg-[var(--bg-tile)] border border-[var(--border-subtle)] gap-0.5">
            <button type="button" data-site-vp="desktop" aria-pressed="${!u}" aria-label="Вид на компьютере" class="inline-flex items-center gap-1.5 h-[30px] px-3 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${u?"text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]":"modal-pill-active"}">${ye("w-3.5 h-3.5")}<span>ПК</span></button>
            <button type="button" data-site-vp="mobile" aria-pressed="${u}" aria-label="Вид на смартфоне" class="inline-flex items-center gap-1.5 h-[30px] px-3 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${u?"modal-pill-active":"text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"}">${we("w-3.5 h-3.5")}<span>Телефон</span></button>
          </div>
        </div>

        <div class="g2-inner bg-[var(--bg-tile)] p-2 sm:p-2.5 border border-[var(--border-subtle)] space-y-2">
          <div data-site-frame class="mx-auto g2-inner-sm overflow-hidden border border-[var(--border-subtle)] shadow-[0_14px_34px_-22px_rgba(0,0,0,0.2)] ${u?"max-w-[344px]":"max-w-[832px]"}">
            <div class="px-3.5 py-1.5 bg-[var(--bg-tile)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]"></span>
              </div>
              <div class="px-3 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[12px] font-medium text-[var(--ink-secondary)] truncate">${F.domain}</div>
              <span class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--ink-secondary)] whitespace-nowrap"><span class="w-1.5 h-1.5 rounded-full bg-[#34C759]"></span>Интерактив</span>
            </div>
            <div data-site-viewport class="text-left ${g}">${j}</div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--ink-secondary)] px-1.5">
            <span>${t(F.tag)} · Адаптация ПК + смартфон</span>
            <span class="font-medium text-[var(--ink-primary)]">Живой прототип вашей ниши · бесплатно до оплаты</span>
          </div>
        </div>
      </div>
    `,e.querySelector("[data-ai-range]")?.addEventListener("input",a=>{const y=a.target;d=Number(y.value),y.setAttribute("aria-valuetext",`${d} человек`);const B=r[v]??r[0],C=e.querySelector("[data-ai-count]"),P=e.querySelector("[data-ai-hours]"),O=e.querySelector("[data-ai-rub]");C&&(C.textContent=`${d} чел.`),P&&(P.textContent=`${d*B.hrsPerPerson} ч/мес`),O&&(O.textContent=H(d*B.rubPerPerson))})},_=F=>{const u=F.target;if(!u)return;const D=u.closest("[data-site-tab]");if(D?.dataset.siteTab){f=D.dataset.siteTab,l(),T(e.querySelector("[data-site-frame]")),e.querySelector(`[data-site-tab="${CSS.escape(f)}"]`)?.focus();return}const A=u.closest("[data-site-vp]");if(A?.dataset.siteVp){w=A.dataset.siteVp,l(),T(e.querySelector("[data-site-frame]")),e.querySelector(`[data-site-vp="${CSS.escape(w)}"]`)?.focus();return}const S=u.closest("[data-tutor-idx]");if(S?.dataset.tutorIdx!==void 0){c=Number(S.dataset.tutorIdx),o=!1,l(),e.querySelector(`[data-tutor-idx="${c}"]`)?.focus();return}if(u.closest("[data-tutor-book]")){o=!o,l(),e.querySelector("[data-tutor-book]")?.focus();return}const j=u.closest("[data-clinic-idx]");if(j?.dataset.clinicIdx!==void 0){p=Number(j.dataset.clinicIdx),$=!1,l(),e.querySelector(`[data-clinic-idx="${p}"]`)?.focus();return}const g=u.closest("[data-clinic-slot]");if(g?.dataset.clinicSlot){b=g.dataset.clinicSlot,$=!1,l(),e.querySelector(`[data-clinic-slot="${CSS.escape(b)}"]`)?.focus();return}if(u.closest("[data-clinic-book]")){$=!$,l(),e.querySelector("[data-clinic-book]")?.focus();return}const a=u.closest("[data-ai-mode]");if(a?.dataset.aiMode!==void 0){v=Number(a.dataset.aiMode),h=!1,l(),e.querySelector(`[data-ai-mode="${v}"]`)?.focus();return}if(u.closest("[data-ai-request]")){h=!h,l(),e.querySelector("[data-ai-request]")?.focus();return}const y=u.closest("[data-d2c-color]");if(y?.dataset.d2cColor){E=y.dataset.d2cColor,l(),e.querySelector(`[data-d2c-color="${E}"]`)?.focus();return}u.closest("[data-d2c-cart]")&&(m=m>0?0:1,l(),e.querySelector("[data-d2c-cart]")?.focus())};return e.addEventListener("click",_),l(),()=>e.removeEventListener("click",_)}function Ce(e){const n=[{id:"headphones",label:"Наушники"},{id:"bag",label:"Сумка"},{id:"perfume",label:"Парфюм"},{id:"watch",label:"Смарт-часы"},{id:"thermos",label:"Термостакан"}],s={headphones:{category:"Электроника · 3:4 и 1:1",videoLight:"./media/card_headphones_light_v110.mp4",videoDark:"./media/card_headphones_dark_v110.mp4",posterLight:"./media/card_headphones_light_v110_poster.webp",posterDark:"./media/card_headphones_dark_v110_poster.webp",title:"Весь мир стихает.",sub:"Тишина и чистый звук.",specs:"До 48 ч тишины",marketNote:"Живая видеообложка останавливает скролл в выдаче без кричащих рамок и наклеек.",slides:[{label:"01 Обложка",head:"Главный кадр + видеообложка",body:"Чистый свет, движение корпуса и главная выгода за 1 секунду."},{label:"02 Детали",head:"Слайд 2–4 · Комфорт и звук",body:"Мягкие амбушюры, 48 ч работы, точные подписи без перегруза."},{label:"03 Комплект",head:"Слайд 5–7 · Что в коробке",body:"Жёсткий чехол, кабель USB-C и ответы на вопросы покупателя."}]},bag:{category:"Одежда и аксессуары · 3:4 и 1:1",videoLight:"./media/card_bag_light_v110.mp4",videoDark:"./media/card_bag_dark_v110.mp4",posterLight:"./media/card_bag_light_v110_poster.webp",posterDark:"./media/card_bag_dark_v110_poster.webp",title:"Держит форму.",sub:"Плотная натуральная кожа.",specs:"2 ремня · Металл",marketNote:"Фактура кожи и фурнитура читаются уже на первом кадре, и вещь ощущается дороже.",slides:[{label:"01 Обложка",head:"Главный кадр + видеообложка",body:"Спокойный свет подчёркивает зерно кожи и металлическую застёжку."},{label:"02 Детали",head:"Слайд 2–4 · Швы и отделения",body:"Крупный план замка, подкладки и вместимости на каждый день."},{label:"03 Размеры",head:"Слайд 5–7 · Габариты и ремни",body:"Точные сантиметры и два варианта ношения в руке и через плечо."}]},perfume:{category:"Красота и уход · 3:4 и 1:1",videoLight:"./media/card_perfume_light_v110.mp4",videoDark:"./media/card_perfume_dark_v110.mp4",posterLight:"./media/card_perfume_light_v110_poster.webp",posterDark:"./media/card_perfume_dark_v110_poster.webp",title:"Кедр и амбра.",sub:"Тёплый шлейф на весь день.",specs:"12 ч · 100 мл",marketNote:"Чистое стекло и янтарный блик создают ощущение бренда вместо масс-маркета.",boostScale:!0,slides:[{label:"01 Обложка",head:"Главный кадр + видеообложка",body:"Мягкий свет на стекле и сразу понятный характер аромата."},{label:"02 Ноты",head:"Слайд 2–4 · Пирамида аромата",body:"Верхние, сердечные и базовые ноты в чистой типографике."},{label:"03 Подарок",head:"Слайд 5–7 · Стойкость и флакон",body:"12 ч стойкости, 100 мл и аккуратная подарочная упаковка."}]},watch:{category:"Гаджеты · 3:4 и 1:1",videoLight:"./media/card_watch_light_v110.mp4",videoDark:"./media/card_watch_dark_v110.mp4",posterLight:"./media/card_watch_light_v110_poster.webp",posterDark:"./media/card_watch_dark_v110_poster.webp",title:"Титан на руке.",sub:"Сапфир без царапин.",specs:"7 дней · Вода 50 м",marketNote:"2 главных факта на обложке и понятные слайды характеристик внутри карточки.",slides:[{label:"01 Обложка",head:"Главный кадр + видеообложка",body:"Титановый корпус и чёткий силуэт сразу выделяются в поиске."},{label:"02 Защита",head:"Слайд 2–4 · Автономность и сапфир",body:"7 дней без зарядки, защита от воды 50 м и сапфировое стекло."},{label:"03 Комплект",head:"Слайд 5–7 · Ремешки и зарядка",body:"Магнитная зарядка и совместимость со смартфоном без сложных настроек."}]},thermos:{category:"Дом и кухня · 3:4 и 1:1",videoLight:"./media/card_thermos_light_v110.mp4",videoDark:"./media/card_thermos_dark_v110.mp4",posterLight:"./media/card_thermos_light_v110_poster.webp",posterDark:"./media/card_thermos_dark_v110_poster.webp",title:"Горячий до вечера.",sub:"Двойная сталь без протечек.",specs:"12 ч · 480 мл",marketNote:"Покупатель за секунду считывает пользу, материал и объём в 3:4 и 1:1.",boostScale:!0,slides:[{label:"01 Обложка",head:"Главный кадр + видеообложка",body:"Чистый силуэт термостакана и главный смысл без визуального шума."},{label:"02 Тепло",head:"Слайд 2–4 · Держит температуру",body:"12 ч горячий, 24 ч холодный – наглядная схема двойных стенок."},{label:"03 Крышка",head:"Слайд 5–7 · 100% герметичность",body:"Удобно носить в сумке и подходит в подстаканник авто."}]}};let i="headphones",r="3/4",f=0,w=0;const c=()=>{const k=R()==="dark";for(const x of Object.values(s)){const q=new Image;q.src=k?x.posterDark:x.posterLight}};c();const o=s[i],p=R(),b=["3/4","1/1"].map(k=>`<button type="button" data-cover-ratio="${k}" aria-pressed="${r===k}" class="touch-44 min-w-[44px] px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer transition-colors ${r===k?"modal-pill-active":"bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"}">${k==="3/4"?"3:4":"1:1"}</button>`).join(""),$=k=>k.slides.map((x,q)=>`<button type="button" data-cover-slide="${q}" aria-pressed="${q===f}" class="hit-44 px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors ${q===f?"modal-pill-active":"bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"}">${t(x.label)}</button>`).join(""),v=o.slides[0];e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        ${M(n,i,"data-cover-tab")}
        <div class="inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0" role="group" aria-label="Формат карточки">${b}</div>
      </div>
      <div class="covers-preview-well g2-inner overflow-hidden border border-[var(--border-subtle)] p-3.5 sm:px-6 sm:py-4 flex flex-col sm:grid sm:grid-cols-[auto_1fr] items-center gap-4 sm:gap-7">
        <div class="shrink-0">
          ${Fe(!1,{videoLight:o.videoLight,videoDark:o.videoDark,posterLight:o.posterLight,posterDark:o.posterDark,title:o.title,sub:o.sub,specs:o.specs,ratio:r,initialTheme:p,eager:!0,videoId:"video-sheet-card"})}
        </div>
        <div class="flex flex-col items-center sm:items-start text-center sm:text-left gap-2.5 w-full">
          <div class="space-y-1">
            <div data-card-category class="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-text)]">${t(o.category)}</div>
            <p data-card-market class="text-[13.5px] text-[var(--ink-primary)] font-medium leading-snug [text-wrap:pretty]">${t(o.marketNote)}</p>
          </div>
          <div class="w-full g2-inner-sm bg-[var(--bg-elevated)] p-3 text-left space-y-2">
            <div class="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">Ключевые слайды серии</div>
            <div data-cover-slide-tabs class="flex flex-wrap gap-1.5">${$(o)}</div>
            <div data-cover-slide-body class="space-y-0.5 pt-0.5">
              <div data-slide-head class="text-[13px] font-semibold text-[var(--ink-primary)]">${t(v.head)}</div>
              <p data-slide-desc class="text-[12.5px] text-[var(--ink-secondary)] leading-snug">${t(v.body)}</p>
            </div>
          </div>
          <p class="text-[12px] text-[var(--ink-muted)] leading-snug">Светлый или тёмный фон · под требования модерации площадок.</p>
        </div>
      </div>
    </div>
  `;const d=te(e),h=e.querySelector("[data-card-frame]"),E=e.querySelector("[data-card-aspect]"),m=e.querySelector("[data-card-poster]"),l=e.querySelector("[data-card-video]"),_=e.querySelector("[data-card-title]"),F=e.querySelector("[data-card-sub]"),u=e.querySelector("[data-card-specs]"),D=e.querySelector("[data-card-category]"),A=e.querySelector("[data-card-market]"),S=e.querySelector("[data-cover-slide-tabs]"),j=e.querySelector("[data-slide-head]"),g=e.querySelector("[data-slide-desc]"),a=e.querySelector("[data-cover-slide-body]"),y=()=>{const k=s[i],x=r==="1/1",q=!!k.boostScale;[m,l].forEach(L=>{L&&(L.classList.remove("object-contain","object-cover","scale-[1.18]","translate-y-[3%]"),L.classList.add("object-cover"),!x&&q&&L.classList.add("scale-[1.18]","translate-y-[3%]"))})},B=()=>{const k=s[i],x=k.slides[f]??k.slides[0];S&&(S.innerHTML=$(k)),j&&(j.textContent=x.head),g&&(g.textContent=x.body)},C=()=>{e.querySelectorAll("[data-cover-tab]").forEach(k=>{const x=k.dataset.coverTab===i;k.setAttribute("aria-pressed",String(x)),k.className=`touch-44 shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-[transform,background-color,color] duration-150 active:scale-[0.96] cursor-pointer ${x?"modal-pill-active":"text-[var(--ink-primary)] bg-[var(--bg-tile)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"}`})},P=()=>{const k=++w,x=s[i],L=R()==="dark"?x.posterDark:x.posterLight;f=0,C(),y(),B(),_&&(_.textContent=x.title),F&&(F.textContent=x.sub),u&&(u.textContent=x.specs),D&&(D.textContent=x.category),A&&(A.textContent=x.marketNote),m&&(m.dataset.srcLight=x.posterLight,m.dataset.srcDark=x.posterDark);const I=()=>{if(k!==w||!e.isConnected)return;const Q=R()==="dark"?x.posterDark:x.posterLight;m&&m.getAttribute("src")!==Q&&m.setAttribute("src",Q),l&&(l.dataset.srcLight=x.videoLight,l.dataset.srcDark=x.videoDark,l.dataset.ready="false",l.dataset.userPaused="0",Y(l))};l&&(l.dataset.ready="false",l.pause());const N=new Image;N.src=L,typeof N.decode=="function"?N.decode().then(I,I):(N.onload=I,N.onerror=I)},O=()=>{h&&(h.classList.remove("w-[172px]","sm:w-[182px]","w-[236px]","sm:w-[252px]"),r==="1/1"?h.classList.add("w-[236px]","sm:w-[252px]"):h.classList.add("w-[172px]","sm:w-[182px]")),E&&(E.classList.toggle("aspect-square",r==="1/1"),E.classList.toggle("aspect-[3/4]",r==="3/4"),E.style.aspectRatio=r==="1/1"?"1 / 1":"3 / 4"),y(),e.querySelectorAll("[data-cover-ratio]").forEach(k=>{const x=k.dataset.coverRatio===r;k.setAttribute("aria-pressed",String(x)),k.className=`touch-44 min-w-[44px] px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer transition-colors ${x?"modal-pill-active":"bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"}`})},G=()=>c();window.addEventListener("altpear:theme-change",G);const K=k=>{const x=k.target,q=x?.closest("[data-cover-tab]");if(q?.dataset.coverTab&&q.dataset.coverTab!==i){i=q.dataset.coverTab,P();return}const L=x?.closest("[data-cover-ratio]");if(L?.dataset.coverRatio&&L.dataset.coverRatio!==r){r=L.dataset.coverRatio,O();return}const I=x?.closest("[data-cover-slide]");I?.dataset.coverSlide!==void 0&&(f=Number(I.dataset.coverSlide),B(),T(a),S?.querySelector(`[data-cover-slide="${f}"]`)?.focus())};return e.addEventListener("click",K),()=>{w+=1,d(),window.removeEventListener("altpear:theme-change",G),e.removeEventListener("click",K)}}function qe(e){const n=[{id:"booking",label:"Запись 24/7",botName:"Ассистент записи",avatarGlyph:"АЗ",isBrandAvatar:!1,ownerTitle:"Предзаявка из бота",slots:["11:00","14:30","18:00"],buttons:[{label:"Другое время",reply:"На завтра открыты три окна. Нажмите на удобное время – бронь закрепится мгновенно.",client:"Анна Ковалёва",lead:"Выбор окна на завтра",check:"Ожидает выбора времени"},{label:"Адрес и парковка",reply:"Центр, проезд свободный, бесплатная парковка для гостей.",client:"Анна Ковалёва",lead:"Запрос маршрута",check:"Отправлена геометка"},{label:"Напомнить за 2 часа",reply:"Готово! За 2 часа до визита пришлю напоминание и маршрут в 1 клик.",client:"Анна Ковалёва",lead:"Напоминание за 2 ч",check:"Автоуведомление активно"}]},{id:"shop",label:"Магазин и каталог",botName:"Бот-витрина магазина",avatarGlyph:"БВ",isBrandAvatar:!1,ownerTitle:"Новый заказ из каталога",slots:[],buttons:[{label:"Каталог новинок",reply:"В наличии 14 позиций с актуальными ценами и фото. Выберите карточку для оформления.",client:"@dmitry_msk",lead:"Открыт каталог новинок",check:"14 позиций в наличии"},{label:"Доставка и чек",reply:"Отправляем за 1–3 дня по РФ. Официальный чек ФНС и гарантия 12 месяцев.",client:"@dmitry_msk",lead:"Уточнение доставки",check:"1–3 дня · чек ФНС"},{label:"Оформить заказ",reply:"Заказ #1048 сформирован и передан менеджеру. Ссылка на оплату отправлена в чат.",client:"@dmitry_msk",lead:"Заказ #1048 оформлен",check:"2 990 ₽ · оплата СБП"}]},{id:"agency",label:"Бот заявок и примеров",botName:"Altpear Бот",avatarGlyph:"AP",isBrandAvatar:!0,ownerTitle:"Заявка на бесплатный пример",slots:[],buttons:[{label:"Бесплатный пример",reply:"Пришлите фото товара или задачу – соберём бесплатный пример за 2–4 часа до оплаты.",client:"@marina_brand",lead:"Запрос бесплатного примера",check:"Готовность 2–4 ч · 0 ₽"},{label:"Сколько стоит бот?",reply:"Бот заявок с меню и уведомлениями – 1 490 ₽. Срок – 24 часа.",client:"@marina_brand",lead:"Интерес: Telegram-бот",check:"1 490 ₽ · запуск 24 ч"},{label:"Нужен сайт + бот",reply:"Полная связка «Быстрый сайт + Telegram-бот»: 3 190 ₽ за 48–72 часа.",client:"@marina_brand",lead:"Интерес: Сайт + бот",check:"3 190 ₽ · 48–72 ч"}]}];let s="booking",i=0,r="14:30";const f=()=>{const c=n.find(l=>l.id===s)??n[0],o=c.buttons[i]??c.buttons[0],p=c.slots.length>0&&i===0,b=r?`Запись на завтра · ${r}`:o.label,$=r?`Слот ${r} закреплён. Напоминание придёт за 2 часа, можно поменять время кнопками ниже:`:o.reply,v=r?`Бронь на завтра · ${r}`:o.lead,d=r?`Подтверждено · ${r}`:o.check,h=r?"Запись подтверждена":c.ownerTitle,E=z("tg-bots"),m=c.isBrandAvatar?`<div class="w-8 h-8 rounded-full bg-[#111216] text-white ring-1 ring-white/20 flex items-center justify-center shrink-0">${fe("w-[17px] h-[17px] -translate-y-[0.5px]")}</div>`:`<div class="w-8 h-8 rounded-full bg-gradient-to-br from-[#2B6BFF] to-[#0F4AE8] text-white shadow-xs text-[11px] font-semibold flex items-center justify-center shrink-0">${t(c.avatarGlyph)}</div>`;e.innerHTML=`
      <div class="space-y-3">
        ${M(n,s,"data-bot-scen")}
        <div class="g2-inner bg-[var(--bg-tile)] border border-[var(--border-subtle)] p-3 sm:p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch text-left">
          <div class="sm:col-span-7 g2-inner-sm bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between">
            <div class="px-3.5 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                ${m}
                <div>
                  <div class="text-[13px] font-semibold text-[var(--ink-primary)] leading-tight">${t(c.botName)}</div>
                  <div class="text-[11.5px] text-[var(--accent-text)] flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-[#34C759]"></span>отвечает за 1 с · 24/7</div>
                </div>
              </div>
            </div>
            <div class="p-3 space-y-2 bg-[var(--bg-tile)] min-h-[136px] flex flex-col justify-end" aria-live="polite" aria-atomic="true">
              <div data-bot-dialog class="space-y-2">
                <div class="flex justify-end">
                  <div class="max-w-[86%] rounded-[16px] rounded-br-[5px] bg-[#1B5BFF] text-white px-3 py-1.5 text-[12.5px] inline-flex items-end gap-1.5">
                    <span>${t(b)}</span>
                    <span class="inline-flex items-center gap-0.5 text-[9.5px] tabular-nums opacity-80 leading-none pb-0.5 shrink-0">02:24${he("w-3.5 h-3.5")}</span>
                  </div>
                </div>
                <div class="flex justify-start">
                  <div class="max-w-[92%] rounded-[16px] rounded-bl-[5px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--ink-primary)] px-3 py-2 text-[12.5px] leading-snug space-y-2">
                    <div>${t($)}</div>
                    <div class="flex items-end justify-between gap-2">
                      ${p?`<div class="flex flex-wrap gap-1.5">${c.slots.map(l=>`<button type="button" data-sheet-slot="${l}" aria-pressed="${r===l}" class="hit-44 px-2.5 py-1 rounded-lg text-[11.5px] font-semibold tabular-nums border cursor-pointer transition-colors ${r===l?"bg-[#1B5BFF] text-white border-[#1B5BFF]":"bg-[var(--bg-tile)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"}">${l}</button>`).join("")}</div>`:"<span></span>"}
                      <span class="text-[10px] font-medium tabular-nums text-[var(--ink-muted)] leading-none pb-0.5 shrink-0">02:24</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="p-2.5 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
              ${c.buttons.map((l,_)=>{const F=!r&&_===i;return`<button type="button" data-bot-q="${_}" aria-pressed="${F}" class="hit-44 text-[11.5px] font-medium px-2.5 py-1 rounded-full transition-colors cursor-pointer ${F?"modal-pill-active":"bg-[var(--bg-tile)] text-[var(--ink-primary)] border border-[var(--border-subtle)]"}">${t(l.label)}</button>`}).join("")}
            </div>
          </div>

          <div class="sm:col-span-5 g2-inner-sm bg-[#0B0E16] text-white p-3.5 flex flex-col justify-between gap-2.5 border border-white/14">
            <div class="flex items-center justify-between text-[12px] text-[#96BEFF] font-semibold">
              <span class="inline-flex items-center gap-1.5">${ee("w-3.5 h-3.5")}Вам в Telegram</span>
              <span class="inline-flex items-center gap-1 text-[11.5px] text-[#D0D5E0] font-normal"><span class="w-1.5 h-1.5 rounded-full bg-[#34C759]"></span>0.4 с</span>
            </div>
            <div data-bot-owner-card class="rounded-xl bg-white/[0.09] border border-white/15 p-3 space-y-1.5 text-[12.5px]" aria-live="polite" aria-atomic="true">
              <div class="font-semibold text-white">${t(h)}</div>
              <div class="text-white/80">Клиент: <strong class="text-white">${t(o.client)}</strong></div>
              <div class="text-white/80">Запрос: <strong class="text-white">${t(v)}</strong></div>
              <div class="text-white/80">Статус: <strong class="text-[#6CE88B]">${t(d)}</strong></div>
              <div class="text-[11.5px] text-[#D0D5E0] pt-1.5 border-t border-white/14">${r?"Бронь и напоминание активны":"Приходит мгновенно · без звонков"}</div>
            </div>
            <a href="${t(E)}" target="_blank" rel="noopener noreferrer" class="touch-44 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/16 hover:bg-white/24 border border-white/28 text-white text-[12.5px] font-semibold transition-colors">
              <span>Открыть демо-бота</span>
              ${U("w-3.5 h-3.5")}
              <span class="sr-only"> (откроется Telegram в новой вкладке)</span>
            </a>
          </div>
        </div>
      </div>
    `},w=c=>{const o=c.target,p=o?.closest("[data-bot-scen]");if(p?.dataset.botScen){s=p.dataset.botScen,i=0,r=s==="booking"?"14:30":null,f(),T(e.querySelector("[data-bot-dialog]")),T(e.querySelector("[data-bot-owner-card]")),e.querySelector(`[data-bot-scen="${CSS.escape(s)}"]`)?.focus();return}const b=o?.closest("[data-sheet-slot]");if(b?.dataset.sheetSlot){r=b.dataset.sheetSlot,f(),T(e.querySelector("[data-bot-dialog]")),T(e.querySelector("[data-bot-owner-card]")),e.querySelector(`[data-sheet-slot="${CSS.escape(r)}"]`)?.focus();return}const $=o?.closest("[data-bot-q]");$?.dataset.botQ!==void 0&&(i=Number($.dataset.botQ),r=null,f(),T(e.querySelector("[data-bot-dialog]")),T(e.querySelector("[data-bot-owner-card]")),e.querySelector(`[data-bot-q="${i}"]`)?.focus())};return e.addEventListener("click",w),f(),()=>e.removeEventListener("click",w)}function Te(e){const n=[{client:"@alexey_shop",niche:"Видеообложка · 3 товара",budget:"1 290 ₽",time:"только что"},{client:"@marina_clinic",niche:"Сайт клиники + бот записи",budget:"3 190 ₽",time:"1 с назад"},{client:"@dmitry_tech",niche:"Ролик запуска",budget:"2 490 ₽",time:"2 с назад"}];let s="bridge",i=0;const r=()=>{const w=n[i]??n[0];e.innerHTML=`
      <div class="space-y-3.5">
        ${M([{id:"bridge",label:"Связка «Сайт → Бот»"},{id:"visual",label:"Путь заявки"}],s,"data-bundle-tab")}
        ${s==="bridge"?`<div class="g2-inner bg-[var(--bg-tile)] border border-[var(--border-subtle)] p-3 sm:p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                <div class="g2-inner-sm bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 flex flex-col justify-between gap-2.5">
                  <div>
                    <div class="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-text)]">1. Клиент нажимает на сайте</div>
                    <div class="text-[14.5px] font-semibold text-[var(--ink-primary)] mt-0.5">Выберите тестовую заявку:</div>
                    <div class="mt-2 space-y-1.5">
                      ${n.map((c,o)=>`<button type="button" data-lead-preset="${o}" aria-pressed="${i===o}" class="w-full text-left px-3 py-2 rounded-xl border text-[12px] transition-colors cursor-pointer ${i===o?"border-[#1B5BFF] bg-[var(--accent-tint)] text-[var(--ink-primary)] font-semibold":"border-[var(--border-subtle)] bg-[var(--bg-tile)] text-[var(--ink-secondary)]"}"><span class="block">${t(c.niche)}</span><span class="block text-[11.5px] text-[var(--ink-secondary)] tabular-nums font-normal">${t(c.client)} · ${t(c.budget)}</span></button>`).join("")}
                    </div>
                  </div>
                  <div class="inline-flex items-center gap-1.5 text-[11.5px] text-[var(--success-ink)] font-medium">${ge("w-3.5 h-3.5")}<span>Анти-спам и приватность проверены</span></div>
                </div>
                <div class="g2-inner-sm bg-[#0B0E16] text-white p-3.5 flex flex-col justify-between gap-2.5 border border-white/14">
                  <div class="flex items-center justify-between text-[12px] text-[#96BEFF] font-semibold">
                    <span class="inline-flex items-center gap-1.5">${ee("w-3.5 h-3.5")}2. Мгновенно в Telegram</span>
                    <span class="inline-flex items-center gap-1.5 text-[11.5px] text-[#D0D5E0] font-normal"><span class="w-1.5 h-1.5 rounded-full bg-[#34C759]"></span>0.4 с · ${t(w.time)}</span>
                  </div>
                  <div data-bundle-reply class="rounded-xl bg-white/[0.09] border border-white/15 p-3.5 space-y-1.5 text-[12.5px]" aria-live="polite" aria-atomic="true">
                    <div class="font-semibold text-white">Новая заявка с сайта</div>
                    <div class="text-white/90">Услуга: <strong class="text-white">${t(w.niche)}</strong></div>
                    <div class="text-white/90">Контакт: <strong class="text-[#96BEFF]">${t(w.client)}</strong></div>
                    <div class="text-white/90">Чек: <strong class="text-[#6CE88B] tabular-nums">${t(w.budget)}</strong></div>
                    <div class="text-[12px] text-[#D0D5E0] pt-1.5 border-t border-white/14">Защита формы: подтверждено · источник: сайт</div>
                  </div>
                  <a href="${t(z("site-plus-bot"))}" target="_blank" rel="noopener noreferrer" class="touch-44 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/16 hover:bg-white/24 border border-white/28 text-white text-[12.5px] font-semibold transition-colors">
                    <span>Открыть демо-бота</span>
                    ${U("w-3.5 h-3.5")}
                    <span class="sr-only"> (откроется Telegram в новой вкладке)</span>
                  </a>
                </div>
              </div>`:`<div class="g2-inner overflow-hidden bg-[var(--bg-tile)] border border-[var(--border-subtle)] p-5">${Ae()}</div>`}
      </div>
    `},f=w=>{const c=w.target,o=c?.closest("[data-bundle-tab]");if(o?.dataset.bundleTab){s=o.dataset.bundleTab,r(),e.querySelector(`[data-bundle-tab="${CSS.escape(s)}"]`)?.focus();return}const p=c?.closest("[data-lead-preset]");if(p?.dataset.leadPreset!==void 0){i=Number(p.dataset.leadPreset),r(),T(e.querySelector("[data-bundle-reply]")),e.querySelector(`[data-lead-preset="${i}"]`)?.focus();return}const b=c?.closest("[data-bridge-btn]");if(b){const $=b.closest("[data-bridge-demo]");if(!$)return;$.querySelectorAll("[data-bridge-btn]").forEach(E=>{const m=E===b;E.dataset.active=String(m),E.setAttribute("aria-pressed",String(m))});const v=$.querySelector("[data-bridge-task]"),d=$.querySelector("[data-bridge-budget]"),h=$.querySelector("[data-bridge-term]");v&&b.dataset.task&&(v.textContent=b.dataset.task),d&&b.dataset.budget&&(d.textContent=b.dataset.budget),h&&b.dataset.term&&(h.textContent=b.dataset.term),T($.querySelector("[data-bridge-card]"))}};return e.addEventListener("click",f),r(),()=>e.removeEventListener("click",f)}function Le(e){const n={cobalt:{label:"Кобальт-акцент",pill:"bg-[#1B5BFF] text-white",sub:"ЧИСТЫЙ СВЕТ И РИТМ"},clean:{label:"Чистый минимал",pill:"bg-white/95 text-[#1D1D1F]",sub:"БЕЗ ЛИШНЕГО ШУМА"},cinema:{label:"Кино-титр",pill:"bg-black/80 text-[#F5F5F7] border border-white/20",sub:"СМОТРЯТ ДО ФИНАЛА"}};let s="kinetic",i="cobalt";e.innerHTML=`
    <div class="space-y-3.5">
      <div data-reels-tabs>${M([{id:"kinetic",label:"Живые субтитры"},{id:"styles",label:"Варианты плашек"}],s,"data-reels-tab")}</div>
      <div class="g2-inner overflow-hidden bg-gradient-to-br from-[#1B1D26] via-[#13141B] to-[#0D0E14] border border-white/12 py-3 px-5 sm:px-8 sm:py-4 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-9">
        <div class="rounded-[30px] relative w-[154px] sm:w-[164px] aspect-[9/19.5] shrink-0 p-[2px] bg-gradient-to-b from-[#5A4847] via-[#2C2323] to-[#4A3B3B] shadow-[0_24px_56px_-16px_rgba(0,0,0,0.78),0_0_0_0.5px_rgba(255,255,255,0.22),inset_0_0.5px_0.8px_rgba(255,255,255,0.42)]">
          <span aria-hidden="true" class="absolute -left-[2px] top-[44px] w-[2px] h-[11px] rounded-l bg-gradient-to-b from-[#645150] to-[#3A2F2F]"></span>
          <span aria-hidden="true" class="absolute -left-[2px] top-[64px] w-[2px] h-[22px] rounded-l bg-gradient-to-b from-[#645150] to-[#3A2F2F]"></span>
          <span aria-hidden="true" class="absolute -left-[2px] top-[92px] w-[2px] h-[22px] rounded-l bg-gradient-to-b from-[#645150] to-[#3A2F2F]"></span>
          <span aria-hidden="true" class="absolute -right-[2px] top-[74px] w-[2px] h-[30px] rounded-r bg-gradient-to-b from-[#645150] to-[#3A2F2F]"></span>
          <div class="rounded-[27.5px] w-full h-full p-[3px] bg-[#050507]">
            <div class="rounded-[24.5px] relative w-full h-full overflow-hidden bg-[#0A0A0C]">
              <div class="absolute inset-0">
                ${De("./media/altpear_reels_60fps_v110.mp4","./media/altpear_reels_60fps_v110_poster.webp","w-full h-full object-cover","video-sheet-reels")}
              </div>
              <div aria-hidden="true" class="relative z-20 px-2.5 pt-1.5 pb-0.5 grid grid-cols-[1fr_auto_1fr] items-center text-[8px] font-semibold tracking-[-0.015em] text-white pointer-events-none">
                <span class="tabular-nums justify-self-center">2:24</span>
                <span class="w-[34px] h-[9.5px] rounded-full bg-black ring-1 ring-white/14"></span>
                <span class="inline-flex items-center gap-[1.5px] text-white scale-[0.66] justify-self-center">
                  ${be()}
                  ${ue()}
                  ${xe()}
                </span>
              </div>
              <div data-cap-overlay hidden class="absolute inset-x-2 top-[23%] z-20 flex justify-center pointer-events-none">
                <span data-cap-pill class="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-[0.04em] shadow-lg ${n[i].pill}">${n[i].sub}</span>
              </div>
              <div aria-hidden="true" class="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 w-[52px] h-[3px] rounded-full bg-white/85 pointer-events-none"></div>
            </div>
          </div>
        </div>
        <div class="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 max-w-[340px]">
          <div class="space-y-1">
            <div class="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#6EA2FF]">Монтаж · цвет · субтитры</div>
            <div class="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-white leading-snug">Ритм и звук в одном дыхании</div>
            <p class="text-[13px] text-[#B4B4BA] leading-relaxed [text-wrap:pretty]">Три смены света, студийный цвет и пословные титры удерживают взгляд до финала.</p>
          </div>
          <div data-cap-bar hidden class="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            ${Object.entries(n).map(([v,d])=>`<button type="button" data-cap-style="${v}" aria-pressed="${v===i}" class="hit-44 px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer ${v===i?"bg-[#1B5BFF] text-white":"bg-white/10 text-white/85 hover:bg-white/15"}">${t(d.label)}</button>`).join("")}
          </div>
          <div class="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              data-video-toggle
              aria-controls="video-sheet-reels"
              aria-label="Поставить видео на паузу"
              class="hit-44 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/16 text-white text-[12px] font-medium border border-white/15 transition-colors cursor-pointer"
            >
              <span data-v-pause class="inline-flex">${J("w-3 h-3",!0)}</span>
              <span data-v-play hidden class="inline-flex ml-0.5">${Z("w-3 h-3",!0)}</span>
              <span data-v-label>Пауза</span>
            </button>
            <button
              type="button"
              data-reels-mute
              ${X()?"hidden":""}
              aria-label="Включить звук"
              class="hit-44 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/16 text-white text-[12px] font-medium border border-white/15 transition-colors cursor-pointer"
            >
              <span data-mute-off class="inline-flex">${ve("w-3.5 h-3.5")}</span>
              <span data-mute-on hidden class="inline-flex">${me("w-3.5 h-3.5")}</span>
              <span data-mute-label>Звук</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;const r=te(e),f=e.querySelector("[data-cap-bar]"),w=e.querySelector("[data-cap-overlay]"),c=e.querySelector("[data-cap-pill]"),o=v=>{const d=e.querySelector("[data-reels-mute]");if(!d)return;d.setAttribute("aria-label",v?"Выключить звук":"Включить звук");const h=d.querySelector("[data-mute-off]"),E=d.querySelector("[data-mute-on]"),m=d.querySelector("[data-mute-label]");h&&(h.hidden=v),E&&(E.hidden=!v),m&&(m.textContent=v?"Звук вкл.":"Звук")},p=()=>o(!1);e.addEventListener("altpear:forced-mute",p);const b=()=>{const v=s==="styles";if(f&&(f.hidden=!v),w&&(w.hidden=!v),e.querySelectorAll("[data-reels-tab]").forEach(d=>{const h=d.dataset.reelsTab===s;d.setAttribute("aria-pressed",String(h)),d.className=`touch-44 shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-[transform,background-color,color] duration-150 active:scale-[0.96] cursor-pointer ${h?"modal-pill-active":"text-[var(--ink-primary)] bg-[var(--bg-tile)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"}`}),e.querySelectorAll("[data-cap-style]").forEach(d=>{const h=d.dataset.capStyle===i;d.setAttribute("aria-pressed",String(h)),d.className=`touch-44 px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer ${h?"bg-[#1B5BFF] text-white":"bg-white/10 text-white/85 hover:bg-white/15"}`}),c){const d=n[i];c.className=`px-3 py-1.5 rounded-xl text-[12px] font-bold tracking-[0.04em] shadow-lg ${d.pill}`,c.textContent=d.sub}},$=v=>{const d=v.target,h=d?.closest("[data-reels-tab]");if(h?.dataset.reelsTab){s=h.dataset.reelsTab,b();return}const E=d?.closest("[data-cap-style]");if(E?.dataset.capStyle){i=E.dataset.capStyle,b();return}if(d?.closest("[data-reels-mute]")){if(X())return;const l=e.querySelector("video[data-auto-video]");if(l){const _=l.muted;if(l.muted=!_,l.dataset.userUnmuted=_?"1":"0",_){l.dataset.userPaused="0",Y(l);const F=se(l);F&&re(F,!1)}o(_)}}};return e.addEventListener("click",$),b(),()=>{r(),e.removeEventListener("altpear:forced-mute",p),e.removeEventListener("click",$)}}function Pe(e,n){switch(n.id){case"premium-sites":return je(e);case"wb-cover":return Ce(e);case"tg-bots":return qe(e);case"site-plus-bot":return Te(e);case"reels-4k60":return Le(e);default:return()=>{}}}function Oe(e,n){const s=Se.find(g=>g.id===e),i=document.getElementById("altpear-modal-root");if(!s||!i)return;const r=$e(n),f=ke();let w=0;const c=s.tiers[0],o=g=>{const a=`Привет! Расчёт в ${V.name}: ${s.shortTitle} · ${g.name} – ${H(g.price)} (срок ${g.eta}). Хочу получить бесплатный пример.`;return`mailto:${V.email}?subject=${encodeURIComponent(`Запрос в ${V.name}: ${s.shortTitle} (${g.name})`)}&body=${encodeURIComponent(a)}`},p=document.createElement("div");p.setAttribute("role","dialog"),p.setAttribute("aria-modal","true"),p.setAttribute("aria-labelledby","sheet-title"),p.className="altpear-modal-backdrop fixed inset-0 z-[60] bg-black/72 sm:bg-black/62 flex items-end sm:items-center justify-center p-0 sm:p-6 overscroll-contain";const b=s.tiers.length>1?`<div>
          <p class="text-[12px] font-semibold text-[var(--ink-secondary)] mb-1.5">Выберите вариант:</p>
          <div class="grid grid-cols-1 ${s.tiers.length===2?"sm:grid-cols-2":"sm:grid-cols-3"} gap-2">
            ${s.tiers.map((g,a)=>`<button type="button" data-sheet-tier="${a}" data-active="${a===0}" aria-pressed="${a===0}" class="ui-tier-card h-full flex flex-col justify-between text-left px-3.5 py-2.5 g2-inner-sm border transition-[transform,border-color,background-color] duration-150 active:scale-[0.98] cursor-pointer">
                  <span class="block">
                    <span class="block text-[13.5px] font-semibold text-[var(--ink-primary)] leading-snug">${t(g.name)}</span>
                    <span class="block text-[11.5px] text-[var(--ink-secondary)] mt-0.5 leading-snug">${t(g.note).replace(/(\d+–\d+\u00A0[а-яёa-z]+)/gi,'<span class="whitespace-nowrap">$1</span>')}</span>
                  </span>
                  <span class="mt-2 flex items-baseline justify-between gap-2 w-full">
                    <span class="text-[17px] font-semibold tabular-nums text-[var(--ink-primary)]">${t(H(g.price))}</span>
                    <span class="text-[11.5px] font-medium tabular-nums text-[var(--ink-muted)] whitespace-nowrap">${t(g.eta)}</span>
                  </span>
                </button>`).join("")}
          </div>
        </div>`:"",$=s.deliverables.map(g=>`<div class="flex items-start gap-2 text-[12.5px] text-[var(--ink-primary)] leading-snug">
        <span class="mt-0.5 text-[var(--accent-text)] shrink-0">${oe("w-3.5 h-3.5")}</span>
        <span>${t(g)}</span>
      </div>`).join(""),v=z(s.id,0);p.innerHTML=`
    <div style="-webkit-overflow-scrolling:touch" class="altpear-modal-panel relative w-full max-w-[880px] max-h-[92dvh] sm:max-h-[94vh] overflow-y-auto overscroll-contain rounded-t-[28px] sm:g2-card bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-[0_32px_100px_-24px_rgba(0,0,0,0.5)] border border-[var(--border-subtle)] flex flex-col">
      <div class="sticky-edge sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-2 shrink-0">
        <span class="type-eyebrow text-[var(--accent-text)]">${t(s.eyebrow)}</span>
        <button type="button" data-close-sheet aria-label="Закрыть окно" class="w-11 h-11 shrink-0 rounded-full bg-[var(--bg-tile)] hover:bg-[var(--bg-subtle)] text-[var(--ink-primary)] flex items-center justify-center transition-[transform,background-color] duration-150 active:scale-[0.96] cursor-pointer">
          ${le("w-4 h-4")}
        </button>
      </div>

      <div class="p-4 sm:px-6 sm:py-2.5 space-y-2.5">
        <div>
          <h2 id="sheet-title" class="text-[20px] sm:text-[23px] font-semibold tracking-[-0.028em] leading-[1.1] [text-wrap:balance]">${t(s.title)}</h2>
          <p class="hidden sm:block text-[13px] text-[var(--ink-secondary)] mt-0.5 leading-snug [text-wrap:pretty]">${t(s.summary)}</p>
        </div>

        <div data-sheet-showcase></div>
        <p class="sm:hidden text-[13.5px] text-[var(--ink-secondary)] leading-relaxed [text-wrap:pretty]">${t(s.summary)}</p>
        ${b}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 pt-0.5">${$}</div>
      </div>

      <div class="sticky-edge-bottom sticky bottom-0 z-20 px-4 sm:px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div aria-live="polite" aria-atomic="true" class="min-w-0">
            <div class="flex items-baseline gap-2.5 flex-wrap">
              <span data-sheet-price class="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] tabular-nums text-[var(--ink-primary)] leading-none">${t(H(c.price))}</span>
              <span data-sheet-heading class="text-[12.5px] font-medium text-[var(--ink-secondary)] truncate">${t(`${s.shortTitle} · ${c.name}`)}</span>
            </div>
            <div class="text-[12px] text-[var(--ink-secondary)] mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span class="inline-flex items-center gap-1">
                ${ce("w-3.5 h-3.5 text-[var(--accent-text)] shrink-0")}
                <span data-sheet-eta class="tabular-nums">Срок: ${t(c.eta)} · чек ФНС</span>
              </span>
              <span class="text-[var(--ink-muted)]">·</span>
              <a href="./offer.html" data-open-legal="offer" class="inline-flex items-center min-h-[28px] text-[var(--accent-text)] hover:underline font-medium">Оферта</a>
              <span class="text-[var(--ink-muted)]">·</span>
              <a href="./privacy.html" data-open-legal="privacy" class="inline-flex items-center min-h-[28px] text-[var(--accent-text)] hover:underline font-medium">ПДн</a>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <a data-sheet-order href="${t(v)}" target="_blank" rel="noopener noreferrer" class="pill-primary px-4 sm:px-5 text-[13.5px] sm:text-[14px] shrink-0 whitespace-nowrap">
              <span>Получить пример в Telegram</span>
              ${U("w-4 h-4")}
              <span class="sr-only"> (откроется Telegram в новой вкладке)</span>
            </a>
            <a data-sheet-mail href="${t(o(c))}" aria-label="Отправить запрос на почту" class="min-h-[44px] px-3.5 rounded-full bg-[var(--bg-tile)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[13px] font-medium text-[var(--ink-primary)] inline-flex items-center justify-center gap-1.5 shrink-0">
              <span>Почта</span>
              ${pe("w-3.5 h-3.5 text-[var(--accent-text)]")}
            </a>
          </div>
        </div>
      </div>
    </div>
  `;let d=()=>{},h=()=>{},E=()=>{};const m=()=>{window.removeEventListener("keydown",j),E(),d(),h(),p.remove(),f()};E=Be(m,r),i.innerHTML="",i.appendChild(p);const l=p.querySelector("[data-sheet-showcase]");d=l?Pe(l,s):()=>{},h=Ee(p,!0,r);const _=Array.from(p.querySelectorAll("[data-sheet-tier]")),F=p.querySelector("[data-sheet-heading]"),u=p.querySelector("[data-sheet-price]"),D=p.querySelector("[data-sheet-eta]"),A=p.querySelector("[data-sheet-order]"),S=p.querySelector("[data-sheet-mail]");_.forEach((g,a)=>{g.addEventListener("click",()=>{w=a;const y=s.tiers[w]??c;_.forEach((B,C)=>{const P=C===w;B.dataset.active=String(P),B.setAttribute("aria-pressed",String(P))}),F&&(F.textContent=`${s.shortTitle} · ${y.name}`),u&&(u.textContent=H(y.price),T(u)),D&&(D.textContent=`Срок: ${y.eta} · чек ФНС`),A&&(A.href=z(s.id,w)),S&&(S.href=o(y))})});const j=g=>{g.key==="Escape"&&m()};p.addEventListener("click",g=>{g.target===p&&m()}),p.querySelector("[data-close-sheet]")?.addEventListener("click",m),window.addEventListener("keydown",j)}export{Oe as openServiceSheet};
