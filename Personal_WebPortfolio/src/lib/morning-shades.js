/*!
 * <morning-shades> — sunrise + sunglasses on in light mode, night + sunglasses off in dark mode.
 *
 * Usage:
 *   <script src="morning-shades.js" defer></script>
 *   <morning-shades src="person.webp" style="width:360px"></morning-shades>
 *
 * Attributes:
 *   src       path to the transparent portrait (default "person.webp")
 *   alt       alt text for the portrait
 *   mode      "auto" (default) | "light" | "dark"
 *             auto follows your site: <html class="dark">, <html data-theme="dark">,
 *             <body class="dark">, or the visitor's system setting.
 *   switch    add this attribute to show a small sun/moon switch in the corner
 *
 * Styling: size it with width (it stays square). Corner radius: --ms-radius (default 24px).
 *          Palette is monochrome + halftone to match the site. Set --ms-x / --ms-y (-1..1) on any
 *          ancestor for a depth parallax: the person moves forward, the sky and hills move back.
 *          --ms-gray (0..1, default 1) controls how black-and-white the portrait is.
 */
(() => {
  if (customElements.get('morning-shades')) return;

  const CSS = `
morning-shades{display:block;position:relative;aspect-ratio:1;width:100%;max-width:100%;border-radius:var(--ms-radius,24px);overflow:hidden;isolation:isolate;contain:paint}
morning-shades *{box-sizing:border-box}
.ms-layer{position:absolute;inset:0;transition:opacity 1.4s ease}
.ms-sky-day{background:radial-gradient(90% 70% at 80% 72%,#ffffff 0%,rgba(255,255,255,0) 60%),linear-gradient(180deg,#e7e7e7 0%,#f1f1f1 45%,#f7f7f7 70%,#ececec 100%)}
.ms-sky-night{background:radial-gradient(110% 70% at 20% 0%,#1e1e24 0%,transparent 60%),linear-gradient(180deg,#08080a 0%,#0c0c0f 45%,#141418 80%,#1b1b20 100%);opacity:0}
.ms-sun{position:absolute;width:34%;aspect-ratio:1;left:63%;top:47%;border-radius:50%;background:radial-gradient(circle,rgba(10,10,10,.85) 1.15px,transparent 1.6px) 0 0/7px 7px;-webkit-mask:radial-gradient(circle,#000 0 46%,rgba(0,0,0,.35) 60%,transparent 71%);mask:radial-gradient(circle,#000 0 46%,rgba(0,0,0,.35) 60%,transparent 71%);translate:calc(var(--ms-x,0)*-9px) calc(var(--ms-y,0)*-6px);transition:transform 2.2s cubic-bezier(.2,.7,.2,1),opacity 1.2s,translate .35s ease-out}
.ms-rays{position:absolute;left:81%;top:67%;width:160%;aspect-ratio:1;translate:-50% -50%;background:repeating-conic-gradient(from 0deg,rgba(10,10,10,.07) 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(circle,#000 8%,transparent 55%);mask:radial-gradient(circle,#000 8%,transparent 55%);animation:ms-spin 60s linear infinite;transition:opacity 1.2s}
@keyframes ms-spin{to{rotate:360deg}}
.ms-moon{position:absolute;left:10%;top:9%;width:15%;aspect-ratio:1;border-radius:50%;box-shadow:inset -14px 8px 0 0 #f4f4f5;filter:drop-shadow(0 0 18px rgba(244,244,245,.35));opacity:0;transform:translateY(-40%) rotate(-20deg);transition:opacity 1.4s .3s,transform 2s cubic-bezier(.2,.7,.2,1) .3s}
.ms-stars{opacity:0;transition:opacity 1.6s .4s}
.ms-stars i{position:absolute;border-radius:50%;background:#fff;animation:ms-tw 3s ease-in-out infinite}
@keyframes ms-tw{50%{opacity:.25;transform:scale(.6)}}
.ms-clouds{transition:opacity 1.2s}
.ms-cloud{fill:#fff;opacity:.95;animation:ms-drift linear infinite}
@keyframes ms-drift{from{transform:translateX(-30%)}to{transform:translateX(130%)}}
.ms-hills{position:absolute;left:-6%;bottom:0;width:112%;height:30%;translate:calc(var(--ms-x,0)*-5px) calc(var(--ms-y,0)*-3px);transition:translate .35s ease-out}
.ms-hills path{transition:fill 1.4s}
.ms-h1{fill:#dadada}.ms-h2{fill:#c6c6c6}
.ms-person,.ms-tint,.ms-shades{translate:calc(var(--ms-x,0)*7px) calc(var(--ms-y,0)*4px);scale:1.05;transform-origin:50% 100%}
.ms-person,.ms-tint{position:absolute;inset:0;width:100%;height:100%}
.ms-person{object-fit:cover;filter:grayscale(var(--ms-gray,1)) contrast(1.06);transition:filter .8s,translate .35s ease-out;display:block;max-width:none}
.ms-tint{object-fit:cover;display:block;max-width:none;transition:opacity 1.4s,translate .35s ease-out;pointer-events:none}
.ms-defs{position:absolute;width:0;height:0;overflow:hidden}
.ms-warm{mix-blend-mode:soft-light;opacity:0}
.ms-cool{mix-blend-mode:multiply;opacity:0}
.ms-shades{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;transition:translate .35s ease-out}
.ms-dots{inset:-8px;background:radial-gradient(circle,rgba(10,10,10,.5) 1px,transparent 1.3px) 0 0/9px 9px;-webkit-mask:linear-gradient(180deg,#000 0%,rgba(0,0,0,.25) 55%,transparent 80%);mask:linear-gradient(180deg,#000 0%,rgba(0,0,0,.25) 55%,transparent 80%);opacity:.35;translate:calc(var(--ms-x,0)*-3px) calc(var(--ms-y,0)*-3px);transition:opacity 1.4s,translate .35s ease-out}
.ms-glasses{transform-box:view-box;transform-origin:1085px 930px;opacity:0}
.ms-glint{transform:translateX(-600px)}
.ms-spark{transform-origin:center;transform-box:fill-box;scale:0}
.ms-switch{position:absolute;right:4%;bottom:4%;width:64px;height:34px;border:0;border-radius:999px;padding:0;cursor:pointer;background:linear-gradient(90deg,#ffcf7a,#ff8a5c);box-shadow:0 4px 14px rgba(0,0,0,.25),inset 0 2px 5px rgba(0,0,0,.18);transition:background .9s;z-index:2}
.ms-switch:focus-visible{outline:3px solid #fff;outline-offset:2px}
.ms-knob{position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;background:#fff6ee;display:grid;place-items:center;transition:transform .6s cubic-bezier(.3,1.4,.5,1),background .9s}
.ms-knob svg{width:16px;height:16px}.ms-moonic{display:none}
morning-shades.ms-night .ms-sky-night{opacity:1}
morning-shades.ms-night .ms-sun{transform:translateY(90%);opacity:0}
morning-shades.ms-night .ms-rays{opacity:0}
morning-shades.ms-night .ms-moon{opacity:1;transform:none}
morning-shades.ms-night .ms-stars{opacity:1}
morning-shades.ms-night .ms-clouds{opacity:.12}
morning-shades.ms-night .ms-h1{fill:#1c1c21}morning-shades.ms-night .ms-h2{fill:#26262c}
morning-shades.ms-night .ms-dots{background-image:radial-gradient(circle,rgba(244,244,245,.6) 1px,transparent 1.3px);opacity:.22}
morning-shades.ms-night .ms-person{filter:grayscale(var(--ms-gray,1)) brightness(.8) contrast(1.08)}
morning-shades.ms-night .ms-warm{opacity:0}morning-shades.ms-night .ms-cool{opacity:.35}
morning-shades.ms-night .ms-switch{background:linear-gradient(90deg,#28306e,#121741)}
morning-shades.ms-night .ms-knob{transform:translateX(30px);background:#1a2150}
morning-shades.ms-night .ms-sunic{display:none}morning-shades.ms-night .ms-moonic{display:block}
morning-shades.ms-instant,morning-shades.ms-instant *{transition:none!important}
@media (prefers-reduced-motion:reduce){morning-shades *{animation:none!important;transition:none!important}}`;

  const LENS_L = 'M700 836 L1012 838 Q1026 840 1022 858 L1008 948 Q996 1030 912 1032 L800 1032 Q716 1030 702 952 L690 858 Q688 836 700 836 Z';
  const LENS_R = 'M1150 838 L1478 836 Q1492 836 1490 858 L1478 952 Q1464 1030 1376 1032 L1258 1032 Q1170 1030 1158 948 L1142 858 Q1138 840 1150 838 Z';

  const shadesSVG = (u) => `
<svg class="ms-shades" viewBox="0 0 2257 2257" aria-hidden="true">
  <defs>
    <linearGradient id="${u}lens" x1="0" y1="836" x2="0" y2="1032" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1c1c1f"/><stop offset=".55" stop-color="#0e0e10"/><stop offset="1" stop-color="#2c2c30"/></linearGradient>
    <linearGradient id="${u}frame" x1="0" y1="820" x2="0" y2="1040" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2e2e2e"/><stop offset=".25" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></linearGradient>
    <linearGradient id="${u}armL" x1="690" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#151515"/><stop offset="1" stop-color="#151515" stop-opacity="0"/></linearGradient>
    <linearGradient id="${u}armR" x1="1490" y1="0" x2="1585" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#151515"/><stop offset="1" stop-color="#151515" stop-opacity="0"/></linearGradient>
    <clipPath id="${u}clip"><path d="${LENS_L}"/><path d="${LENS_R}"/></clipPath>
    <filter id="${u}shadow" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#000" flood-opacity=".32"/></filter>
  </defs>
  <g class="ms-glasses" filter="url(#${u}shadow)">
    <path d="M694 852 Q650 864 606 892" stroke="url(#${u}armL)" stroke-width="18" fill="none" stroke-linecap="round"/>
    <path d="M1486 852 Q1534 864 1584 894" stroke="url(#${u}armR)" stroke-width="18" fill="none" stroke-linecap="round"/>
    <g clip-path="url(#${u}clip)">
      <rect x="600" y="780" width="1000" height="300" fill="url(#${u}lens)" opacity=".95"/>
            <g class="ms-glint"><rect x="700" y="700" width="70" height="460" fill="#fff" opacity=".45" transform="rotate(24 735 930)"/><rect x="800" y="700" width="22" height="460" fill="#fff" opacity=".3" transform="rotate(24 811 930)"/></g>
    </g>
    <path d="${LENS_L}" fill="none" stroke="url(#${u}frame)" stroke-width="20" stroke-linejoin="round"/>
    <path d="${LENS_R}" fill="none" stroke="url(#${u}frame)" stroke-width="20" stroke-linejoin="round"/>
    <path d="M682 832 Q690 822 712 822 L1010 824 Q1030 826 1032 846 L1030 856 Q1020 850 1008 850 L712 850 Q694 850 686 860Z" fill="url(#${u}frame)"/>
    <path d="M1132 846 Q1134 826 1152 824 L1476 822 Q1496 822 1500 834 L1494 860 Q1488 850 1472 850 L1152 850 Q1140 850 1132 856Z" fill="url(#${u}frame)"/>
    <path d="M1024 856 Q1080 826 1140 856" fill="none" stroke="#111" stroke-width="18" stroke-linecap="round"/>
    <circle cx="694" cy="846" r="7" fill="#9a9a9a"/><circle cx="1486" cy="846" r="7" fill="#9a9a9a"/>
    <path d="M712 868 Q712 848 736 846" stroke="#fff" stroke-opacity=".28" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M1166 868 Q1166 848 1190 846" stroke="#fff" stroke-opacity=".2" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path class="ms-spark" d="M1420 870 l9 26 26 9 -26 9 -9 26 -9 -26 -26 -9 26 -9Z" fill="#fff"/>
  </g>
</svg>`;

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  let count = 0;

  const siteIsDark = () => {
    const h = document.documentElement, b = document.body;
    const t = (h.dataset.theme || h.dataset.mode || h.dataset.colorScheme || b?.dataset.theme || '').toLowerCase();
    if (t.includes('dark')) return true;
    if (t.includes('light')) return false;
    if (h.classList.contains('dark') || b?.classList.contains('dark')) return true;
    if (h.classList.contains('light') || b?.classList.contains('light')) return false;
    return matchMedia('(prefers-color-scheme: dark)').matches;
  };

  class MorningShades extends HTMLElement {
    static get observedAttributes() { return ['mode', 'src']; }

    connectedCallback() {
      if (!document.getElementById('morning-shades-css')) {
        const st = document.createElement('style');
        st.id = 'morning-shades-css';
        st.textContent = CSS;
        document.head.appendChild(st);
      }
      if (!this._built) this._build();
      this._night = null;
      this.classList.add('ms-instant');
      this._sync(true);
      requestAnimationFrame(() => requestAnimationFrame(() => this.classList.remove('ms-instant')));

      this._mq = matchMedia('(prefers-color-scheme: dark)');
      this._onMq = () => { this._override = null; this._sync(false); };
      this._mq.addEventListener?.('change', this._onMq);
      this._themeObs = new MutationObserver(() => { this._override = null; this._sync(false); });
      const opts = {attributes: true, attributeFilter: ['class', 'data-theme', 'data-mode', 'data-color-scheme']};
      this._themeObs.observe(document.documentElement, opts);
      if (document.body) this._themeObs.observe(document.body, opts);
    }

    disconnectedCallback() {
      this._mq?.removeEventListener?.('change', this._onMq);
      this._themeObs?.disconnect();
      this._stop();
    }

    attributeChangedCallback(name) {
      if (!this._built) return;
      if (name === 'src') this._setSrc();
      if (name === 'mode') { this._override = null; this._sync(false); }
    }

    _build() {
      this._built = true;
      const u = 'ms' + (++count) + '-';
      let seed = 7;
      const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      const stars = Array.from({length: 70}, () => {
        const s = (rnd() * 2 + 1).toFixed(1);
        return `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 62).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(-rnd() * 3).toFixed(2)}s;animation-duration:${(2 + rnd() * 3).toFixed(2)}s"></i>`;
      }).join('');
      this.setAttribute('role', 'img');
      this.innerHTML = `
<div class="ms-layer ms-sky-day"></div>
<div class="ms-layer ms-sky-night"></div>
<div class="ms-layer ms-rays"></div>
<div class="ms-sun"></div>
<div class="ms-moon"></div>
<div class="ms-layer ms-stars">${stars}</div>
<div class="ms-layer ms-dots"></div>
<svg class="ms-layer ms-clouds" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <g class="ms-cloud" style="animation-duration:46s;animation-delay:-12s"><ellipse cx="8" cy="18" rx="9" ry="3.2"/><ellipse cx="12" cy="16" rx="5" ry="3.4"/></g>
  <g class="ms-cloud" style="animation-duration:64s;animation-delay:-40s;opacity:.6"><ellipse cx="4" cy="30" rx="7" ry="2.4"/><ellipse cx="7" cy="28.6" rx="4" ry="2.6"/></g>
</svg>
<svg class="ms-hills" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
  <path class="ms-h1" d="M0 14 C14 6 26 10 38 15 S70 8 100 12 V30 H0Z"/>
  <path class="ms-h2" d="M0 22 C18 15 34 19 52 23 S82 17 100 20 V30 H0Z"/>
</svg>
<img class="ms-person" alt="" decoding="async">
<svg class="ms-defs" aria-hidden="true" focusable="false"><defs>
  <filter id="${u}warm" color-interpolation-filters="sRGB"><feFlood flood-color="#ffffff"/><feComposite in2="SourceAlpha" operator="in"/></filter>
  <filter id="${u}cool" color-interpolation-filters="sRGB"><feFlood flood-color="#3a3a46"/><feComposite in2="SourceAlpha" operator="in"/></filter>
</defs></svg>
<img class="ms-tint ms-warm" alt="" aria-hidden="true" style="filter:url(#${u}warm)">
<img class="ms-tint ms-cool" alt="" aria-hidden="true" style="filter:url(#${u}cool)">
${shadesSVG(u)}
${this.hasAttribute('switch') ? `<button class="ms-switch" type="button" role="switch" aria-checked="false" aria-label="Night mode"><span class="ms-knob">
  <svg class="ms-sunic" viewBox="0 0 24 24" fill="none" stroke="#e8772e" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="#ffb347" stroke="none"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>
  <svg class="ms-moonic" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="#dfe3ff"/></svg>
</span></button>` : ''}`;
      this._img = this.querySelector('.ms-person');
      this._g = this.querySelector('.ms-glasses');
      this._glint = this.querySelector('.ms-glint');
      this._spark = this.querySelector('.ms-spark');
      this._sw = this.querySelector('.ms-switch');
      this._sw?.addEventListener('click', () => { this._override = !this._night; this._sync(false); });
      this._setSrc();
      this._anims = [];
    }

    _setSrc() {
      const src = this.getAttribute('src') || 'person.webp';
      this._img.src = src;
      this._img.alt = this.getAttribute('alt') || 'Portrait';
      this.setAttribute('aria-label', this._img.alt);
      for (const t of this.querySelectorAll('.ms-tint')) t.src = src;
    }

    _wantNight() {
      if (this._override != null) return this._override;
      const m = (this.getAttribute('mode') || 'auto').toLowerCase();
      if (m === 'dark') return true;
      if (m === 'light') return false;
      return siteIsDark();
    }

    _stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
    _play(el, frames, opts) { const a = el.animate(frames, {fill: 'forwards', ...opts}); this._anims.push(a); return a; }
    _reduced() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

    _putOn(delay) {
      this._stop();
      if (this._reduced()) { this._g.style.opacity = 1; this._g.style.transform = 'none'; return; }
      this._play(this._g, [
        {transform: 'translateY(-1500px) rotate(-16deg) scale(1.12)', opacity: 0},
        {transform: 'translateY(-900px) rotate(-10deg) scale(1.08)', opacity: 1, offset: .25},
        {transform: 'translateY(170px) rotate(2deg) scale(1.02)', offset: .62},
        {transform: 'translateY(150px) rotate(1deg) scale(1.02)', offset: .72},
        {transform: 'translateY(-12px) rotate(-1deg)', offset: .88},
        {transform: 'none', opacity: 1}
      ], {duration: 2100, delay, easing: 'cubic-bezier(.3,.6,.3,1)'});
      this._play(this._glint, [{transform: 'translateX(-600px)'}, {transform: 'translateX(1100px)'}],
        {duration: 900, delay: delay + 2050, easing: 'ease-in-out'});
      this._play(this._spark, [{scale: 0, rotate: '0deg'}, {scale: 1.3, rotate: '45deg', offset: .4}, {scale: 0, rotate: '90deg'}],
        {duration: 800, delay: delay + 2450, easing: 'ease-out'});
    }

    _takeOff(delay) {
      this._stop();
      if (this._reduced()) { this._g.style.opacity = 0; return; }
      this._play(this._g, [
        {transform: 'none', opacity: 1},
        {transform: 'translateY(150px) rotate(1deg) scale(1.02)', offset: .28},
        {transform: 'translateY(150px) rotate(1deg) scale(1.02)', offset: .52},
        {transform: 'translateY(-700px) rotate(12deg) scale(1.08)', opacity: 1, offset: .82},
        {transform: 'translateY(-1500px) rotate(18deg) scale(1.12)', opacity: 0}
      ], {duration: 2300, delay, easing: 'cubic-bezier(.45,0,.3,1)'});
    }

    _sync(first) {
      const night = this._wantNight();
      if (night === this._night) return;
      this._night = night;
      this.classList.toggle('ms-night', night);
      this._sw?.setAttribute('aria-checked', String(night));
      if (night) {
        if (first) { this._g.style.opacity = 1; this._g.style.transform = 'none'; }
        this._takeOff(first ? 700 : 250);
      } else {
        this._putOn(first ? 500 : 600);
      }
    }
  }

  customElements.define('morning-shades', MorningShades);
})();
