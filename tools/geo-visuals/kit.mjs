// GeoVisuLab visual kit: builds one self-contained, step-through HTML page from a sheet.
// Original code for GeoVisuLab. No third-party code, fonts or images are used.
//
// A sheet is { id, titleEn, titleHi, chapter, viewBox, svg, steps, model, panelHtml }.
// Every SVG element that belongs to a step carries data-step="<id> [<id> ...]".
// The page highlights the elements of the current step and shows its note.

export const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Bilingual label: English with the Hindi term in brackets. */
export const bi = (en, hi) => (hi ? `${en} (${hi})` : en);

export const ARROW_DEFS = `
<defs>
  <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/>
  </marker>
</defs>`;

const CSS = `
:root{--ink:#26303b;--muted:#5d6875;--paper:#faf6ee;--card:#fffdf8;--line:#d9d1c2;--accent:#c2611f;--focus:#1f6fb2}
*{box-sizing:border-box}
html,body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Devanagari",sans-serif}
header{padding:14px 18px 6px}
h1{margin:0;font:600 22px/1.2 Georgia,"Times New Roman",serif}
.sub{color:var(--muted);font-size:13px;margin-top:2px}
main{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:14px;padding:8px 18px 18px}
@media (max-width:820px){main{grid-template-columns:1fr}}
.stage{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px}
svg.sheet{width:100%;height:auto;display:block}
svg.sheet text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Devanagari",sans-serif}
svg.sheet .lbl{font-size:13px;fill:var(--ink)}
svg.sheet .sm{font-size:11px;fill:var(--muted)}
svg.sheet .big{font-size:15px;font-weight:600;fill:var(--ink)}
svg.sheet [data-step]{transition:opacity .35s}
svg.sheet.focus [data-step]{opacity:.18}
svg.sheet.focus [data-step].on{opacity:1}
svg.sheet [data-step]{cursor:pointer}
svg.sheet .flow{stroke-dasharray:9 7;animation:flow 1.6s linear infinite}
@keyframes flow{to{stroke-dashoffset:-32}}
@media (prefers-reduced-motion:reduce){svg.sheet .flow{animation:none}svg.sheet [data-step]{transition:none}}
aside{display:flex;flex-direction:column;gap:10px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px}
.step-no{font-size:12px;color:var(--muted)}
.step-title{font-weight:600;font-size:16px;margin:2px 0 6px}
.step-note{margin:0;color:var(--ink)}
.btns{display:flex;flex-wrap:wrap;gap:6px}
button{font:inherit;font-size:14px;border:1px solid var(--line);background:#fff;border-radius:8px;padding:6px 11px;cursor:pointer;color:var(--ink)}
button.primary{background:var(--accent);border-color:var(--accent);color:#fff}
button:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
button:disabled{opacity:.45;cursor:default}
ol.steps{margin:0;padding-left:20px}
ol.steps li{cursor:pointer;padding:2px 0}
ol.steps li.on{font-weight:600;color:var(--accent)}
table{border-collapse:collapse;width:100%;font-size:13px}
td,th{border-bottom:1px solid var(--line);padding:4px 2px;text-align:left}
td.n,th.n{text-align:right}
footer{padding:0 18px 16px;color:var(--muted);font-size:12px}
`;

const JS = `
(function(){
  var steps = JSON.parse(document.getElementById('steps').textContent);
  var svg = document.querySelector('svg.sheet');
  var list = document.getElementById('steplist');
  var no = document.getElementById('stepno'), title = document.getElementById('steptitle'), note = document.getElementById('stepnote');
  var back = document.getElementById('back'), next = document.getElementById('next'), play = document.getElementById('play'), all = document.getElementById('all');
  var at = -1, timer = null;
  steps.forEach(function(s, i){
    var li = document.createElement('li'); li.textContent = s.label; li.tabIndex = 0;
    li.addEventListener('click', function(){ stop(); go(i); });
    li.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop(); go(i); } });
    list.appendChild(li);
  });
  function show(ids){
    svg.querySelectorAll('[data-step]').forEach(function(el){
      var mine = el.getAttribute('data-step').split(/\\s+/);
      var on = ids === null || mine.some(function(m){ return ids.indexOf(m) >= 0; });
      el.classList.toggle('on', on);
    });
    svg.classList.toggle('focus', ids !== null);
  }
  function go(i){
    at = Math.max(-1, Math.min(steps.length - 1, i));
    Array.prototype.forEach.call(list.children, function(li, k){ li.classList.toggle('on', k === at); });
    if (at < 0) {
      show(null); no.textContent = document.documentElement.dataset.intro || '';
      title.textContent = document.documentElement.dataset.introTitle || ''; note.textContent = document.documentElement.dataset.introNote || '';
    } else {
      var s = steps[at];
      show(s.show || [s.id]);
      no.textContent = 'Step (चरण) ' + (at + 1) + ' / ' + steps.length;
      title.textContent = s.label; note.textContent = s.note;
    }
    back.disabled = at < 0; next.disabled = at >= steps.length - 1;
  }
  function stop(){ if (timer) { clearInterval(timer); timer = null; play.textContent = 'Play all (सब चलाएँ)'; } }
  back.addEventListener('click', function(){ stop(); go(at - 1); });
  next.addEventListener('click', function(){ stop(); go(at + 1); });
  all.addEventListener('click', function(){ stop(); go(-1); });
  play.addEventListener('click', function(){
    if (timer) { stop(); return; }
    if (at >= steps.length - 1) go(-1);
    play.textContent = 'Pause (रोकें)';
    go(at + 1);
    timer = setInterval(function(){ if (at >= steps.length - 1) { stop(); return; } go(at + 1); }, 3200);
  });
  svg.addEventListener('click', function(e){
    var el = e.target.closest ? e.target.closest('[data-step]') : null; if (!el) return;
    var first = el.getAttribute('data-step').split(/\\s+/)[0];
    for (var i = 0; i < steps.length; i++) { if (steps[i].id === first) { stop(); go(i); return; } }
  });
  document.addEventListener('keydown', function(e){
    if (e.target && e.target.tagName === 'LI') return;
    if (e.key === 'ArrowRight') { stop(); go(at + 1); }
    if (e.key === 'ArrowLeft') { stop(); go(at - 1); }
  });
  go(-1);
})();
`;

export function page(sheet) {
  const steps = sheet.steps.map((s) => ({ id: s.id, label: s.label, note: s.note, show: s.show }));
  return `<!doctype html>
<html lang="en" data-intro="${esc(sheet.introNo || "Whole picture (पूरा चित्र)")}" data-intro-title="${esc(sheet.titleEn + " (" + sheet.titleHi + ")")}" data-intro-note="${esc(sheet.intro)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="generator" content="GeoVisuLab visual kit">
<title>${esc(sheet.titleEn)} · GeoVisuLab</title>
<style>${CSS}</style>
</head>
<body>
<header>
  <h1>${esc(sheet.titleEn)} <span style="font-weight:400">(${esc(sheet.titleHi)})</span></h1>
  <div class="sub">${esc(sheet.chapter)} · Not to scale (पैमाने पर नहीं)</div>
</header>
<main>
  <div class="stage">
    <svg class="sheet" viewBox="${sheet.viewBox}" role="img" aria-label="${esc(sheet.titleEn)} diagram">
${ARROW_DEFS}
${sheet.svg}
    </svg>
  </div>
  <aside>
    <div class="card" aria-live="polite">
      <div class="step-no" id="stepno"></div>
      <div class="step-title" id="steptitle"></div>
      <p class="step-note" id="stepnote"></p>
    </div>
    <div class="card btns">
      <button id="back" type="button">Back (पीछे)</button>
      <button id="next" type="button" class="primary">Next (आगे)</button>
      <button id="play" type="button">Play all (सब चलाएँ)</button>
      <button id="all" type="button">Whole picture (पूरा चित्र)</button>
    </div>
    <div class="card"><ol class="steps" id="steplist"></ol></div>
    ${sheet.panelHtml ? `<div class="card">${sheet.panelHtml}</div>` : ""}
  </aside>
</main>
<footer>GeoVisuLab · ${esc(sheet.footer || "Facts follow the NCERT textbook; the drawing is original to GeoVisuLab.")} · © PP Creations</footer>
<script type="application/json" id="steps">${JSON.stringify(steps).replace(/</g, "\\u003c")}</script>
<script type="application/json" id="model">${JSON.stringify(sheet.model || {}).replace(/</g, "\\u003c")}</script>
<script>${JS}</script>
</body>
</html>
`;
}
