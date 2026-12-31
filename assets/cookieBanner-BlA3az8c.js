import{i as u,a as b,s as c}from"./index-Bdo4Ixt2.js";import{c as x,u as m,i as k,v as y}from"./modalLock-CdZZHI09.js";let d=null;function w(i=!1){const o=document.getElementById("altpear-cookie-root");if(!o)return;d?.();const t=u();let n=!!b()?.analytics&&!t,r=i;const e=document.createElement("aside");e.setAttribute("role","dialog"),e.setAttribute("aria-label","Настройки приватности и файлов cookie"),e.style.background="var(--sheet-bg)",e.className=`altpear-modal-panel fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-[450px] ${i?"z-[60]":"z-40"} g2-card-sm backdrop-blur-xl border border-[var(--border-subtle)] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.32)] p-5 text-[var(--ink-primary)]`;const p=i?x():()=>{},a=()=>{window.removeEventListener("keydown",l),e.remove(),p(),d=null},l=s=>{s.key==="Escape"&&i&&a()},v=()=>{e.innerHTML=`
      <div class="flex items-start gap-3">
        <span class="w-9 h-9 rounded-full bg-[var(--bg-tile)] text-[var(--accent-text)] flex items-center justify-center shrink-0">
          ${m("w-4 h-4")}
        </span>
        <div class="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
          <div class="text-[14px] font-semibold text-[var(--ink-primary)] mb-1">Настройки приватности и cookie</div>
          На сайте нет рекламных трекеров и внешних шрифтов. До вашего выбора аналитика полностью отключена.
          <a href="./cookies.html" data-open-legal="cookies" class="text-[var(--accent-text)] hover:underline font-medium">Политика cookie</a>
        </div>
      </div>

      ${t?`<div class="mt-3 rounded-xl bg-[var(--success-bg)] text-[var(--success-ink)] px-3 py-2 text-[12px] flex items-center gap-2">
              ${k("w-4 h-4 shrink-0")}
              <span>Учтён сигнал приватности браузера (GPC/DNT): аналитика автоматически отключена.</span>
            </div>`:""}

      <div class="altpear-accordion" data-open="${r}">
        <div>
          <div class="mt-4 pt-3.5 border-t border-[var(--border-subtle)] space-y-2.5 text-[12.5px]">
            <div class="flex items-center justify-between gap-3">
              <div>
                <div class="font-semibold text-[var(--ink-primary)]">Строго необходимые</div>
                <div class="text-[var(--ink-secondary)]">Сохраняют выбор приватности и темы</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-[var(--bg-tile)] text-[var(--ink-secondary)] font-medium shrink-0">Всегда вкл.</span>
            </div>
            <label class="flex items-center justify-between gap-3 cursor-pointer">
              <div>
                <div class="font-semibold text-[var(--ink-primary)]">Обезличенная аналитика (Opt-in)</div>
                <div class="text-[var(--ink-secondary)]">Без IP и третьих лиц; по умолчанию выключена</div>
              </div>
              <input
                id="altpear-cookie-analytics"
                name="analyticsEnabled"
                type="checkbox"
                ${n?"checked":""}
                ${t?"disabled":""}
                class="w-4 h-4 accent-[#1B5BFF] cursor-pointer disabled:opacity-50"
              />
            </label>
          </div>
        </div>
      </div>

      <div class="mt-4 grid grid-cols-2 gap-2">
        <button type="button" data-cookie-reject class="min-h-[40px] px-3.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-tile)] text-[var(--ink-primary)] text-[13px] font-medium transition-[transform,background-color] duration-150 active:scale-[0.96] cursor-pointer">
          Только необходимые
        </button>
        ${r?'<button type="button" data-cookie-save class="min-h-[40px] px-3.5 rounded-full bg-[var(--chip-active-bg)] text-[var(--chip-active-ink)] text-[13px] font-medium transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.96] cursor-pointer">Сохранить выбор</button>':'<button type="button" data-cookie-accept class="min-h-[40px] px-3.5 rounded-full bg-[var(--chip-active-bg)] text-[var(--chip-active-ink)] text-[13px] font-medium transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.96] cursor-pointer">Принять все</button>'}
      </div>

      ${r?"":`<button type="button" data-cookie-expand class="mt-2 w-full min-h-[34px] rounded-full text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-tile)] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
              ${y("w-3.5 h-3.5")}
              <span>Настроить категории</span>
            </button>`}
    `,e.querySelector("#altpear-cookie-analytics")?.addEventListener("change",s=>{n=s.target.checked}),e.querySelector("[data-cookie-reject]")?.addEventListener("click",()=>{c(!1,t),a()}),e.querySelector("[data-cookie-accept]")?.addEventListener("click",()=>{c(!0,t),a()}),e.querySelector("[data-cookie-save]")?.addEventListener("click",()=>{c(n,t),a()}),e.querySelector("[data-cookie-expand]")?.addEventListener("click",()=>{r=!0,v()})};v(),o.innerHTML="",o.appendChild(e),window.addEventListener("keydown",l),d=a}export{w as showCookieBanner};
