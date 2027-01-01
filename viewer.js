/* Wheelchairs in 3D for openassistivetech.org, 2027-01-01 22:07.
   Puts a frame with the 3D viewer (folder 3d) into <div id="wcs"></div>; its button opens the fitting room (folder fitting) in the same frame.
   A browser that cannot show 3D gets pictures instead: a chair is rendered from 36 sides at several heights. */
(function () {
'use strict';
var R = document.getElementById('wcs');
if (!R || R.getAttribute('data-on')) return;
R.setAttribute('data-on', '1');

var D = [["quickie2","Quickie 2","Quickie 2"],["exelle","Progeo Exelle Junior","Exelle"],["trident","Drive Trident HD","Trident HD"],["jazzy614","Pride Jazzy 614","Jazzy 614"],["x8","Magic Mobility Extreme X8","Extreme X8"],["edge4","Quantum Edge 4","Edge 4"],["whill","WHILL Model C2","Model C2"],["iris","Zippie Iris","Zippie Iris"],["focuscr","Ki Mobility Focus CR","Focus CR"],["cross6","Etac Cross 6","Cross 6"],["pulse6","Quickie Pulse 6","Pulse 6"],["victory","Pride Victory 10","Victory 10"],["ski","Wolturnus Amasis Skiing","Amasis"],["levo","Levo C3","Levo C3"],["apex","Motion Composites APEX","APEX"],["bounder","Bounder Plus","Bounder"],["noir","Progeo Noir 2.0","Noir 2.0"],["ego","Progeo Ego","Ego"],["aeroz","TiLite Aero Z","Aero Z"],["x3","Panthera X3","Panthera X3"],["inv9000","Invacare 9000 XT","9000 XT"],["m3","Permobil M3 Corpus","M3 Corpus"],["f5","Permobil F5 Corpus","F5 Corpus"],["xdt","Invacare 9000 XDT","9000 XDT"],["q6edge2","Quantum Q6 Edge 2","Q6 Edge 2"],["nitrum","Quickie Nitrum + e-motion","Nitrum"],["d100","Vermeiren D100","D100"],["q6edge","Quantum Q6 Edge","Q6 Edge"],["edge4b","Quantum Edge 4, seat lowered","Edge 4, low"],["allcourt","RGK All Court","All Court"],["electra7","Electra 7 HD Wide","Electra 7"],["eaglehd","Eagle HD","Eagle HD"],["ally303","Golden Ally","Ally"],["ally304","Golden Ally Pro","Ally Pro"],["ally305","Golden Ally Sport","Ally Sport"],["q700m","Quickie Q700 M","Q700 M"],["catalyst5","Ki Mobility Catalyst 5","Catalyst 5"],["rogue2","Ki Mobility Rogue 2","Rogue 2"],["helioc2","Motion Composites Helio C2","Helio C2"],["f3","Permobil F3 Corpus","F3"],["qxi","Quickie QXi","QXi"],["q5r","Quickie 5R","5R"],["liberty","Ki Mobility Liberty","Liberty"],["stretto","Quantum Edge 3 Stretto","Stretto"],["q500m","Quickie Q500 M","Q500 M"],["m5","Permobil M5 Corpus","M5 Corpus"],["front2","Quantum 4Front 2","4Front 2"],["alltrack","Amylior Alltrack M3","Alltrack M3"],["tdxsp2","Invacare TDX SP2","TDX SP2"],["encore","Broda Encore Rehab","Encore Rehab"],["tracersx5","Invacare Tracer SX5","Tracer SX5"],["silversport2","Drive Silver Sport 2","Silver Sport 2"],["flylite","Drive Fly-Lite","Fly-Lite"],["jazzycarbon","Pride Jazzy Carbon","Jazzy Carbon"],["whillf","WHILL Model F","Model F"]];                 // chair: folder, name, short name for the small picture
var MORE = [];              // chairs that have no pictures and are shown only in 3D
var P = [14,34,54,74];                 // heights of the camera, degrees above the floor (below zero: from underneath)
var Z = [[1.0,0.863,0.832,0.927],[1.0,0.847,0.815,0.888],[1.0,0.893,0.898,1.019],[1.0,0.933,0.983,1.176],[1.0,0.907,0.919,1.027],[1.0,0.985,1.091,1.332],[1.0,0.882,0.869,0.958],[1.0,0.831,0.795,0.844],[1.0,0.882,0.85,0.815],[1.0,0.83,0.784,0.847],[1.0,0.949,1.002,1.192],[1.0,0.817,0.758,0.804],[1.0,0.949,0.829,0.801],[1.0,0.974,1.065,1.297],[1.0,0.888,0.889,0.975],[1.0,0.883,0.885,1.006],[1.0,0.898,0.901,0.979],[1.0,0.896,0.891,0.984],[1.0,0.894,0.846,0.89],[1.0,0.889,0.868,0.931],[1.0,0.847,0.797,0.849],[1.0,0.95,1.014,1.184],[1.0,0.953,1.011,1.149],[1.0,0.831,0.789,0.852],[1.0,0.926,0.936,1.083],[1.0,0.891,0.89,0.992],[1.0,0.872,0.828,0.881],[1.0,0.91,0.934,1.091],[1.0,0.952,1.012,1.158],[1.0,0.886,0.879,0.946],[1.0,0.865,0.846,0.936],[1.0,0.879,0.866,0.951],[1.0,0.857,0.834,0.92],[1.0,0.882,0.88,0.988],[1.0,0.858,0.837,0.919],[1.0,0.924,0.964,1.129],[1.0,0.849,0.775,0.803],[1.0,0.883,0.879,0.952],[1.0,0.848,0.811,0.878],[1.0,0.956,1.024,1.165],[1.0,0.853,0.827,0.91],[1.0,0.894,0.882,0.938],[1.0,0.823,0.779,0.851],[1.0,0.98,1.082,1.331],[1.0,0.917,0.948,1.096],[1.0,0.954,1.013,1.152],[1.0,0.971,1.059,1.278],[1.0,0.949,0.996,1.121],[1.0,0.961,1.037,1.23],[1.0,0.907,0.898,0.998],[1.0,0.868,0.813,0.854],[1.0,0.866,0.811,0.848],[1.0,0.868,0.811,0.855],[1.0,0.891,0.895,1.016],[1.0,0.867,0.841,0.916]];                 // how large each chair is at each height
var HOME = 0, N = 36, W = 720, H = 600;
var me = document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^\/]*$/, '') : '';
var HERE = me || 'https://fordragon88.github.io/wheels-and-bones-chairs/', FROM = [HERE, 'https://raw.githubusercontent.com/fordragon88/wheels-and-bones-chairs/main/'];

/* ---------- 3D models ---------- */
function able(any) {                             // a video card with WebGL 2; without one 3D would move in jerks, the pictures turn smoothly. any: 3D will do even if slow
  if (!window.DecompressionStream || !window.IntersectionObserver || !window.ResizeObserver) return false;
  try {
    var c = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: !any });
    var yes = !!c && !!(c.getExtension('EXT_color_buffer_float') || c.getExtension('EXT_color_buffer_half_float')), l = c && c.getExtension('WEBGL_lose_context');
    var n = c ? String(c.getParameter(c.RENDERER)) : '', i = /^webkit/i.test(n) && c.getExtension('WEBGL_debug_renderer_info');
    if (i) n = String(c.getParameter(i.UNMASKED_RENDERER_WEBGL));
    if (l) l.loseContext();
    return yes && (any || !/swiftshader|llvmpipe|softpipe|basic render|software/i.test(n));     // no real video card behind it
  } catch (z) { return false; }
}
var ROOM = /^#chair=([a-z0-9]{2,12})(&[a-z]+=[\w.%-]*)*$/, ONE = /^#([a-z0-9]{2,12})$/;     // the address of the page may name a chair or a whole setup of the fitting room
function asked() {                               // the chair it names; other links inside the page are not ours
  var m = ROOM.exec(location.hash) || ONE.exec(location.hash);
  return m && (D.some(function (c) { return c[0] === m[1]; }) || MORE.indexOf(m[1]) >= 0) ? m[1] : '';
}
var BOX = '#wcs .wcs-v{position:relative;height:78vh;min-height:520px;max-height:860px;border-radius:12px;overflow:hidden;background:#dfe4ea;color:#14202a;display:flex;align-items:center;justify-content:center;font-size:18px}' +
  '#wcs .wcs-v.wcs-r{height:max(78vh,min(98vh,700px));height:max(78vh,min(98svh,700px))}' +      // the fitting room has more to show: in a low window it takes a little more height
  '@media(max-width:640px){#wcs .wcs-v.wcs-r{height:max(78vh,min(100vh,760px));height:max(78vh,min(100svh,760px))}}' +
  '#wcs iframe{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;display:block}' +
  '#wcs iframe.wcs-y{position:fixed;z-index:2147483000;background:#0c0d12}';
function frame(src, fail, home) {                // fail(): nothing came. home(chair): the way back from the fitting room if it was opened from the pictures
  var V = document.createElement('div'), F = document.createElement('iframe'), said = false, wide = false, tm = 0;
  V.className = home ? 'wcs-v wcs-r' : 'wcs-v'; V.innerHTML = '<span>Loading the 3D models\u2026</span>';
  F.title = 'Wheelchairs in 3D';
  F.setAttribute('allow', 'fullscreen; clipboard-write'); F.setAttribute('allowfullscreen', '');
  function say(what) { F.contentWindow.postMessage(what, '*'); }
  function grow(on) {                            // iPhone has no full screen for frames: the frame itself takes the whole window
    wide = on; F.className = on ? 'wcs-y' : '';
    document.documentElement.style.overflow = on ? 'hidden' : '';
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(function () {});      // the browser's own full screen may outlive the page that asked for it
    say({ wcs: on ? 'grown' : 'shrunk' });
  }
  function end(then, id) {
    clearTimeout(tm);
    window.removeEventListener('message', hear); document.removeEventListener('keydown', key); window.removeEventListener('hashchange', turn);
    if (wide) document.documentElement.style.overflow = '';
    V.remove(); then(id);
  }
  function plain() { end(fail); }
  function near() { if (!wide) V.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function seat(room) {                          // which of the two pages is in the frame now
    var was = V.className;
    F.title = room ? 'Fitting room' : 'Wheelchairs in 3D';
    V.className = room ? 'wcs-v wcs-r' : 'wcs-v';
    if (room && V.className !== was) near();     // only on the way in: the page also says "alive" when it had to start again
  }
  function hear(e) {
    var d = e.source === F.contentWindow && e.data, m = d && d.wcs;
    if (m === 'alive') { said = true; clearTimeout(tm); seat(!!d.room); say({ wcs: 'page', at: location.href.split('#')[0] }); if (wide) say({ wcs: 'grown' }); }
    else if (m === 'here') clearTimeout(tm);
    else if (m === 'fail') plain();
    else if (m === 'home') { if (home) end(home, d.id); }
    else if (m === 'grow') grow(true);
    else if (m === 'shrink') grow(false);
  }
  function key(e) { if (e.key === 'Escape' && wide) grow(false); }
  function turn() { if (asked()) { F.contentWindow.location.replace(HERE + there()); near(); } }      // another link was put into the address bar of the same tab
  window.addEventListener('message', hear); document.addEventListener('keydown', key); if (!home) window.addEventListener('hashchange', turn);
  F.addEventListener('load', function () {       // our pages say "alive" before they have loaded. A new # for the page that is there already brings "load" alone, so it is asked; a page that is not ours will not answer
    var ours = said; said = false; if (ours) return;
    clearTimeout(tm); tm = setTimeout(plain, 5000); say({ wcs: 'ask' });
  });
  tm = setTimeout(plain, 45000);
  F.src = HERE + src;                            // pages open only from here, the spare address gives files
  V.appendChild(F); R.appendChild(V);
  if (home) near();
  return function () { end(home); };
}
function there() { return (asked() && ROOM.test(location.hash) ? 'fitting/' : '3d/') + '?embed=1' + (asked() ? location.hash : ''); }
function models() {
  R.innerHTML = '<style>#wcs{display:block;min-height:0;margin:20px 0}' + BOX + '</style>';
  frame(there(), function () { R.innerHTML = ''; pictures(); });
}

/* ---------- pictures ---------- */
function pictures() {
var CSS = '\
#wcs{display:block;min-height:0;container-type:inline-size;margin:20px 0;color:#14202a;text-align:left;line-height:1.25;font-size:16px}\
#wcs *{box-sizing:border-box}\
#wcs .wcs-m{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}\
#wcs .wcs-l{display:grid;gap:10px;grid-template-columns:minmax(0,1fr);width:100%;max-width:720px;margin:0 auto;align-content:start}\
#wcs .wcs-t{display:flex;gap:12px;align-items:center;justify-content:space-between;min-height:44px}\
#wcs .wcs-n{display:block;min-width:0}\
#wcs .wcs-n b{font-size:24px;font-weight:700;line-height:1.15}\
#wcs .wcs-s{display:block;position:relative;width:100%;aspect-ratio:6/5;border-radius:12px;overflow:hidden;background:#e1e1e3}\
#wcs canvas{display:block;width:100%;height:100%;max-width:none;object-fit:contain;cursor:grab;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\
#wcs canvas:active{cursor:grabbing}\
#wcs canvas:focus-visible{outline:4px solid #1467c8;outline-offset:-4px;border-radius:12px}\
#wcs .wcs-w{display:block;position:absolute;left:50%;bottom:16px;transform:translateX(-50%);max-width:90%;padding:8px 18px;border-radius:10px;background:#14202a;color:#fff;font-size:16px}\
#wcs button{all:unset;box-sizing:border-box;cursor:pointer;color:#14202a;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\
#wcs button:focus-visible{outline:3px solid #1467c8;outline-offset:2px}\
#wcs .wcs-x{flex:none;min-height:44px;padding:0 16px;display:flex;align-items:center;border:1px solid #8a98a5;border-radius:10px;background:#fff;font-size:16px;font-weight:600}\
#wcs .wcs-c{display:grid;gap:10px;align-items:center;grid-template-columns:auto minmax(0,1fr) auto}\
#wcs .wcs-b{display:flex;gap:8px}\
#wcs .wcs-b button{width:60px;height:48px;display:flex;align-items:center;justify-content:center;border:1px solid #8a98a5;border-radius:10px;background:#fff}\
#wcs .wcs-b svg{display:block;width:22px;height:22px;fill:none;stroke:#14202a;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}\
#wcs .wcs-b button[aria-disabled=true]{opacity:.35;cursor:default}\
#wcs .wcs-h{display:block;text-align:center;color:#4a5a67;font-size:16px}\
#wcs .wcs-x:hover,#wcs .wcs-b button:hover{background:#e6ebf0}\
#wcs a.wcs-k{display:flex;align-items:center;justify-content:center;min-height:48px;padding:6px 16px;border:1px solid #14202a;border-radius:10px;background:#14202a;color:#fff;font-size:16px;font-weight:600;text-decoration:none;text-align:center}\
#wcs a.wcs-k:hover{background:#2b3d4b}\
#wcs a.wcs-k.wcs-o{background:#fff;color:#14202a;border-color:#8a98a5}\
#wcs a.wcs-k.wcs-o:hover{background:#e6ebf0}\
#wcs a.wcs-k:focus-visible{outline:3px solid #1467c8;outline-offset:2px}\
#wcs .wcs-g{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));align-content:start}\
#wcs .wcs-g button{display:block;border:2px solid #cfd6dd;border-radius:10px;background:#fff;overflow:hidden;text-align:center}\
#wcs .wcs-g button:hover{border-color:#6b7b88}\
#wcs .wcs-g button[aria-pressed=true]{border-color:#14202a;box-shadow:0 0 0 2px #14202a}\
#wcs .wcs-p{display:block;aspect-ratio:6/5;background:#e1e1e3 var(--wcs-t,none) 0 0/600% 1000% no-repeat}\
#wcs .wcs-q{display:block;padding:4px 2px 5px;font-size:13px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
@container (min-width:1000px){#wcs .wcs-m{grid-template-columns:minmax(0,720px) minmax(424px,1fr);gap:20px}#wcs .wcs-g{grid-template-columns:repeat(5,minmax(0,1fr))}#wcs .wcs-q{font-size:12px;padding:4px 0 5px}}\
@container (max-width:559px){#wcs .wcs-g{grid-auto-flow:column;grid-template-columns:none;grid-template-rows:repeat(2,auto);grid-auto-columns:86px;overflow-x:auto;padding:4px 4px 10px;overscroll-behavior-x:contain}#wcs .wcs-n b{font-size:20px}#wcs .wcs-x{padding:0 12px;font-size:15px}#wcs .wcs-c{grid-template-columns:1fr auto}#wcs .wcs-h{grid-column:1/3;order:3}#wcs .wcs-b button{width:64px}}\
#wcs.wcs-f{position:fixed;inset:0;z-index:2147483000;margin:0;padding:12px;background:#fff;overflow:hidden}\
#wcs.wcs-f .wcs-m{height:100%;gap:10px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}\
#wcs.wcs-f .wcs-l{max-width:none;min-height:0;grid-template-rows:auto minmax(0,1fr) auto;align-content:stretch}\
#wcs.wcs-f .wcs-s{aspect-ratio:auto;height:100%;min-height:0}\
#wcs.wcs-f canvas{touch-action:none}\
#wcs.wcs-f a.wcs-k{display:none}\
#wcs.wcs-f .wcs-c{width:100%;max-width:720px;margin:0 auto}\
#wcs.wcs-f .wcs-g{grid-auto-flow:column;grid-template-columns:none;grid-template-rows:auto;grid-auto-columns:86px;overflow-x:auto;padding:4px 4px 10px}\
@media (max-height:560px){#wcs.wcs-f .wcs-g{display:none}#wcs.wcs-f .wcs-h{display:none}#wcs.wcs-f .wcs-l{grid-template-rows:auto minmax(0,1fr)}#wcs.wcs-f .wcs-c{position:absolute;left:12px;right:12px;bottom:12px;width:auto;max-width:none;display:flex;justify-content:space-between;pointer-events:none}#wcs.wcs-f .wcs-c button{pointer-events:auto}}\
#wcs.wcs-3{container-type:normal}\
' + BOX + '\
#wcs [hidden],#wcs a.wcs-k[hidden]{display:none}';

function arrow(cls, name, d) { return '<button type="button" class="' + cls + '" aria-label="' + name + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg></button>'; }
R.innerHTML = '<style>' + CSS + '</style><div class="wcs-m"><div class="wcs-l"><div class="wcs-t"><span class="wcs-n" aria-live="polite"><b>' + D.length + ' wheelchairs</b></span><button type="button" class="wcs-x">Full screen</button></div>' +
  '<div class="wcs-s"><canvas width="' + W + '" height="' + H + '" tabindex="0" role="slider" aria-label="Turn the chair" aria-valuemin="0" aria-valuemax="350" aria-valuenow="0"></canvas><span class="wcs-w" role="status">Loading\u2026</span></div>' +
  '<div class="wcs-c"><span class="wcs-b">' + arrow('wcs-a', 'Turn left', 'M15 4L7 12l8 8') + arrow('wcs-z', 'Turn right', 'M9 4l8 8-8 8') + '</span><span class="wcs-h">Drag the chair to turn and tilt it</span><span class="wcs-b">' + arrow('wcs-u', 'Look from higher up', 'M4 15l8-8 8 8') + arrow('wcs-d', 'Look from lower down', 'M4 9l8 8 8-8') + '</span></div><a class="wcs-k" hidden></a></div>' +
  '<div class="wcs-g" role="group" aria-label="Choose a chair"></div></div>';

function q(s) { return R.querySelector(s); }
var cv = q('canvas'), x = cv.getContext('2d'), nm = q('.wcs-n b'), ms = q('.wcs-w'), g = q('.wcs-g'), fx = q('.wcs-x'), up = q('.wcs-u'), dn = q('.wcs-d');
var old = document.createElement('canvas'); old.width = W; old.height = H;
var ox = old.getContext('2d');
var CW = W, CH = H;                             // canvas; on the whole screen it is larger than the picture, whose edges are then continued to the sides
var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches, thrift = !!(navigator.connection && navigator.connection.saveData);
var FADE = 170, side = ['front', 'front right', 'right side', 'back right', 'back', 'back left', 'left side', 'front left'];

var B = [], T = null, cur = -1, stop = null;    // buttons, sheet of small pictures, chair shown, how to cancel its downloads
var sets = {};                                  // pictures of the current chair by height
var pos = 0, to = 0;                            // turn: shown and wanted, in pictures
var row = HOME, want = HOME;                    // height: shown and wanted
var fade = 0, zoomWas = 1, lastK = -1, lastRow = -1, lastA = 1, raf = 0, t0 = 0, first = true, down = null, keen = false, slow = 0;

function mod(v) { return ((v % N) + N) % N; }
function now() { return performance.now(); }
function ready(r) { return !!(sets[r] && sets[r].im); }
function near(v) { for (var b = 0, i = 1; i < P.length; i++) if (Math.abs(P[i] - v) < Math.abs(P[b] - v)) b = i; return b; }     // the height closest to this angle
function level(p) { return p > 60 ? ', from the top' : p > 20 ? ', from above' : p < -50 ? ', from underneath' : p < -2 ? ', from below' : p < 10 ? ', from the level of the wheels' : ''; }

/* ---------- drawing ---------- */
function strip(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
var lie = strip(40, 1), stand = strip(1, 40);
function band(i, a, b, c, d, l, t, w, h) {       // the edge of the picture goes through a very small canvas first: that evens out its grain, which would become stripes
  var m = c > d ? lie : stand, z = m.getContext('2d');
  z.imageSmoothingQuality = 'high';
  z.drawImage(i, a, b, c, d, 0, 0, m.width, m.height);
  x.drawImage(m, l, t, w, h);
}
function put(i, s, a, b, c, d) {                 // picture (or its part a, b, c, d) in the middle, its edges continued to the edges of the canvas
  if (!c) { a = b = 0; c = W; d = H; }
  var w = W * s, h = H * s, l = (CW - w) / 2, t = (CH - h) / 2;
  if (l >= 1) { band(i, a, b, 2, d, 0, t, l + 1, h); band(i, a + c - 2, b, 2, d, CW - l - 1, t, l + 1, h); }
  if (t >= 1) { band(i, a, b, c, 2, l, 0, w, t + 1); band(i, a, b + d - 2, c, 2, l, CH - t - 1, w, t + 1); }
  x.drawImage(i, a, b, c, d, l, t, w, h);
}
function preview() {
  x.clearRect(0, 0, CW, CH);
  if (T && cur >= 0) put(T, 1, (cur % 6) * 240, Math.floor(cur / 6) * 200, 240, 200);
}
function fit() {
  var b = q('.wcs-s'), k = R.classList.contains('wcs-f') && b.clientHeight > 40 ? b.clientWidth / b.clientHeight * H / W : 1;
  var w = k > 1 ? W + 2 * Math.round(W * (k - 1) / 2) : W, h = k < 1 ? H + 2 * Math.round(H * (1 / k - 1) / 2) : H;
  if (w === CW && h === CH) return;
  cv.width = old.width = CW = w;
  cv.height = old.height = CH = h;
  fade = 0; lastRow = -1;
  if (ready(row)) draw(now()); else preview();
}
function draw(t) {
  if (!ready(row)) return;
  var k = mod(Math.round(pos)), a = fade ? Math.min(1, Math.max(0, (t - fade) / FADE)) : 1, im = sets[row].im[k];
  if (k === lastK && row === lastRow && a === 1 && lastA === 1) return;
  if (!im.complete || !im.naturalWidth) return;
  if (a === 1) { fade = 0; put(im, 1); }
  else {
    var e = a * a * (3 - 2 * a), s = Z[cur][row] / zoomWas, o = s > 1 ? 1 + (s - 1) * e : 1;   // the picture with the smaller chair is enlarged, so the chair does not jump in size
    x.drawImage(old, (CW - CW * o) / 2, (CH - CH * o) / 2, CW * o, CH * o);
    x.globalAlpha = e; put(im, s < 1 ? 1 + (1 / s - 1) * (1 - e) : 1); x.globalAlpha = 1;
  }
  if (k !== lastK || row !== lastRow) {
    cv.setAttribute('aria-valuenow', k * 10);
    cv.setAttribute('aria-valuetext', side[Math.round(((47 + k * 10) % 360) / 45) % 8] + level(P[row]));
    cv.setAttribute('data-row', row);
  }
  if (k !== lastK) for (var d = mod(k - lastK) < N / 2 ? 1 : -1, i = 1; i < 4; i++) { var f = sets[row].im[mod(k + d * i)]; if (f.decode) f.decode().catch(function () {}); }   // unpack the next pictures beforehand
  lastK = k; lastRow = row; lastA = a;
}
function run(t) {
  raf = 0;
  var s = Math.min(.05, Math.max(0, (t - t0) / 1000)), d = to - pos;
  t0 = t;
  if (calm) pos = to; else pos += Math.max(-26 * s, Math.min(26 * s, d * Math.min(1, s * 9)));
  if (Math.abs(to - pos) < .025) pos = to;
  draw(t);
  if (pos !== to || fade) raf = requestAnimationFrame(run);
}
function wake() { if (raf) return; t0 = now(); raf = requestAnimationFrame(run); }
function go(v) { to = v; wake(); }
function halt() { to = pos; }

/* ---------- height ---------- */
function marks() { up.setAttribute('aria-disabled', String(want === P.length - 1)); dn.setAttribute('aria-disabled', String(want === 0)); }
function tilt(r) {
  r = Math.max(0, Math.min(P.length - 1, r));
  if (r === want) return;
  want = r; marks(); follow();
}
function follow() {
  var r = want;
  while (r !== row && !ready(r)) r += r > row ? -1 : 1;
  if (r !== row && ready(r)) {
    ox.drawImage(cv, 0, 0); zoomWas = Z[cur][row]; row = r;
    fade = calm ? 0 : now(); lastRow = -1; wake();
  }
  clearTimeout(slow);
  if (want !== row) { need(want); slow = setTimeout(function () { if (want !== row && ready(row)) { ms.textContent = 'Loading\u2026'; ms.hidden = false; } }, 350); }
  else if (ready(row)) ms.hidden = true;
  if (keen) more();
}

/* ---------- downloading ---------- */
function bytes(name, signal, good, bad, i) {
  i = i || 0;
  if (i === FROM.length) { bad(); return; }
  fetch(FROM[i] + name, { signal: signal }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (b) {
    if (i) FROM.unshift(FROM.splice(i, 1)[0]);
    good(b);
  }, function () { if (!signal.aborted) bytes(name, signal, good, bad, i + 1); });
}
function need(r) {
  if (sets[r]) return;
  var n = cur, s = sets[r] = {};
  bytes('chair-' + ('0' + (n + 1)).slice(-2) + '-' + D[n][0] + '/' + P[r] + '.pack', stop.signal, function (b) {
    if (cur !== n || sets[r] !== s) return;
    var v = new DataView(b), o = N * 4, im = [], k, z;
    for (k = 0; k < N; k++) { z = v.getUint32(k * 4, true); im.push(picture(new Blob([new Uint8Array(b, o, z)], { type: 'image/webp' }))); o += z; }
    var a = im[mod(Math.round(pos))], show = function () { if (cur !== n) return; s.im = im; shown(r); };
    if (a.decode) a.decode().then(show, show); else a.onload = show;
  }, function () {
    if (cur !== n) return;
    delete sets[r];
    if (r === HOME) ms.textContent = 'The pictures did not load. Please reload the page.';
    else if (r === want) { clearTimeout(slow); want = row; marks(); ms.hidden = true; }
  });
}
function picture(blob) {
  var i = new Image(), u = URL.createObjectURL(blob);
  i.addEventListener('load', function () { URL.revokeObjectURL(u); if (raf === 0) draw(now()); });
  i.src = u;
  return i;
}
function shown(r) {
  if (r === HOME && lastRow === -1 && !fade) { ms.hidden = true; draw(now()); if (first) { first = false; intro(); } }
  follow();
}
function more() {                               // quietly brings the other heights, nearest first
  var far = touch || thrift ? 1 : 4, r, b = -1, k;
  for (k in sets) if (!sets[k].im) return;
  for (r = 0; r < P.length; r++) if (!sets[r] && Math.abs(r - want) <= far && (b < 0 || Math.abs(r - want) < Math.abs(b - want))) b = r;
  if (b >= 0) need(b);
}
function care() { if (keen) return; keen = true; if (ready(HOME)) more(); }
q('.wcs-l').addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !thrift) care(); });
q('.wcs-l').addEventListener('pointerdown', care);
q('.wcs-l').addEventListener('keydown', care);

/* ---------- choosing a chair ---------- */
function intro() {
  if (calm || !window.IntersectionObserver) return;
  var o = new IntersectionObserver(function (e) { if (!e.some(function (z) { return z.isIntersecting; })) return; o.disconnect(); if (!down && pos === 0) go(N); }, { threshold: .5 });
  o.observe(cv);
}
function pick(n) {
  if (n === cur) return;
  if (stop) stop.abort();
  stop = new AbortController();
  clearTimeout(slow);
  cur = n; sets = {}; keen = false; pos = to = 0; row = want = HOME; fade = 0; lastK = lastRow = -1; lastA = 1; marks();
  B.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); });
  nm.textContent = D[n][1];
  cv.setAttribute('aria-label', D[n][1] + '. Turn the chair with the left and right arrow keys, tilt it with the up and down arrow keys');
  preview(); toFitting();
  ms.textContent = 'Loading\u2026';
  ms.hidden = false;
  need(HOME);
}
D.forEach(function (c, n) {
  var b = document.createElement('button'), p = document.createElement('span'), t = document.createElement('span');
  b.type = 'button'; b.title = c[1];
  b.setAttribute('aria-label', (n + 1) + '. ' + c[1]);
  b.setAttribute('aria-pressed', 'false');
  p.className = 'wcs-p'; p.style.backgroundPosition = (n % 6) * 20 + '% ' + Math.floor(n / 6) * 11.1111 + '%';
  t.className = 'wcs-q'; t.textContent = c[2];      // the full name does not fit under a small picture
  b.appendChild(p); b.appendChild(t);
  b.addEventListener('click', function () { pick(n); });
  g.appendChild(b); B.push(b);
});

/* ---------- fitting room: the button is shown if that page is there, and the page itself says which chairs it has ---------- */
var rooms = [], kn = q('.wcs-k'), gift = asked() && ROOM.test(location.hash) && location.hash.indexOf('&') > 0 ? location.hash : '';      // gift: the address names a whole setup
function toFitting() {
  var here = cur >= 0 && rooms.indexOf(D[cur][0]) >= 0, t = 'Fitting room: ' + (here ? 'try other backs on this wheelchair' : 'available for ' + rooms.length + ' other wheelchairs');
  kn.hidden = !rooms.length; kn.href = HERE + 'fitting/' + (here ? '#chair=' + D[cur][0] : ''); kn.className = 'wcs-k' + (here ? '' : ' wcs-o'); kn.textContent = t;
}
function enter(ask, step) {                      // the fitting room takes the place of the pictures; its way back brings them again. step: so does the Back button of the browser
  var m = q('.wcs-m'), out;
  function back() { out(); }
  function leave(id) {
    window.removeEventListener('popstate', back); if (history.state && history.state.wcs) history.back();
    R.classList.remove('wcs-3'); m.hidden = false; if (id) D.forEach(function (c, n) { if (c[0] === id) pick(n); }); if (R.getBoundingClientRect().top < 0) R.scrollIntoView();
  }
  R.classList.add('wcs-3'); m.hidden = true;
  if (step) { history.pushState({ wcs: 1 }, ''); window.addEventListener('popstate', back); }
  out = frame('fitting/?embed=1&home=1' + ask, function () { rooms = []; toFitting(); leave(); }, function (id) { leave(id); kn.focus({ preventScroll: true }); });
}
kn.addEventListener('click', function (e) { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); enter(kn.hash, true); });
if (able(true)) fetch(HERE + 'fitting/chairs.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { rooms = a; toFitting(); if (gift && a.length) enter(gift); }, function () {});

/* ---------- mouse and finger ---------- */
cv.addEventListener('pointerdown', function (e) {
  if (e.button || down) return;
  halt();
  down = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, p: pos, a: 0, h: 0, r: row, t: e.timeStamp, v: 0, ours: e.pointerType !== 'touch' || R.classList.contains('wcs-f') };
  try { cv.setPointerCapture(e.pointerId); } catch (z) {}
});
cv.addEventListener('pointermove', function (e) {
  if (!down) return;
  var w = cv.clientWidth / N, u = 10 / Math.max(26, cv.clientHeight / 16), dx = e.clientX - down.x, dy = e.clientY - down.y, s = Math.max(1, e.timeStamp - down.t);
  down.x = e.clientX; down.y = e.clientY; down.t = e.timeStamp;
  if (!down.ours) {                             // a finger moving up or down scrolls the page: wait until it is clear that this is not the case
    down.ours = Math.abs(e.clientX - down.x0) > 10 || Math.abs(e.clientY - down.y0) > 40;
    dy = 0;
  }
  if (Math.abs(dx) >= Math.abs(dy) * .5) down.a += dx; else dx = 0;     // a hand never moves exactly along one axis: the smaller part is dropped
  if (Math.abs(dy) >= Math.abs(dx) * .7) down.h += dy;
  down.v = down.v * .5 + dx / w / s * 500;
  pos = to = down.p + down.a / w;
  var z = down.h > 0 ? 10 : -10, h = Math.abs(down.h) > 10 ? down.h - z : 0;                // the first 10 pixels do not tilt: a hand trembles
  var r = P[down.r] + h * u, c = Math.max(P[0], Math.min(P[P.length - 1], r));              // u: degrees of tilt in one pixel
  if (r !== c) down.h = (c - P[down.r]) / u + z;                                            // past the last height: the way back starts at once
  tilt(near(c));
  if (fade) wake(); else draw(now());
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) {
  cv.addEventListener(n, function (e) {
    if (!down) return;
    if (n === 'pointercancel') { var b = down; down = null; tilt(b.r); go(Math.round(b.p)); return; }     // the browser took the gesture to scroll the page
    var k = n === 'pointerup' ? Math.max(0, 1 - (e.timeStamp - down.t) / 90) : 0, v = Math.max(-50, Math.min(50, down.v));
    down = null;
    go(Math.round(pos + (calm ? 0 : v * k * .2)));
  });
});
// a quick swipe must not become a scroll fling: Chrome would spend the next tap on stopping it, and the button would not work
cv.addEventListener('touchmove', function (e) { if (down && down.ours && e.touches.length === 1 && e.cancelable) e.preventDefault(); }, { passive: false });
cv.addEventListener('dragstart', function (e) { e.preventDefault(); });

/* ---------- keys and buttons ---------- */
cv.addEventListener('keydown', function (e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  var turn = { ArrowRight: 1, ArrowLeft: -1 }[e.key], lift = { ArrowUp: 1, ArrowDown: -1 }[e.key];
  if (e.key === 'Home') { go(Math.round(to / N) * N); tilt(HOME); }
  else if (turn) go(Math.round(to) + turn);
  else if (lift) tilt(want + lift);
  else return;
  e.preventDefault();
});
function hold(b, click, again, every) {
  var tm = 0, held = false, rest = -9999;
  function end() { if (!tm) return; clearTimeout(tm); clearInterval(tm); tm = 0; if (held) rest = now(); held = false; }
  b.addEventListener('pointerdown', function (e) { if (e.button) return; end(); tm = setTimeout(function () { held = true; tm = setInterval(again, every); }, 350); });
  ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(function (n) { b.addEventListener(n, end); });
  b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  b.addEventListener('click', function () { if (now() - rest < 300) return; click(); });
}
[['.wcs-a', -1], ['.wcs-z', 1]].forEach(function (z) { hold(q(z[0]), function () { go(Math.round(to) + z[1] * 3); }, function () { go(Math.round(to) + z[1]); }, 70); });
[[up, 1], [dn, -1]].forEach(function (z) { hold(z[0], function () { tilt(want + z[1]); }, function () { tilt(want + z[1]); }, 260); });

/* ---------- full screen ---------- */
function full(on) {
  R.classList.toggle('wcs-f', on);
  fx.textContent = on ? 'Close' : 'Full screen';
  document.documentElement.style.overflow = on ? 'hidden' : '';
  hint(on); fit();
  if (on && B[cur]) B[cur].scrollIntoView({ block: 'nearest', inline: 'center' });
}
function hint(on) {
  var one = P.length < 2;                        // only one height so far: no tilting
  q('.wcs-b:last-child').hidden = one;
  q('.wcs-h').textContent = !touch ? (one ? 'Drag the chair to turn it' : 'Drag the chair to turn and tilt it') : one ? 'Swipe the chair sideways to turn it' : on ? 'Swipe the chair to turn and tilt it' : 'Swipe sideways to turn the chair, use the arrows to tilt it';
}
fx.addEventListener('click', function () {
  var on = !R.classList.contains('wcs-f');
  full(on);
  if (on) { if (R.requestFullscreen) R.requestFullscreen().catch(function () {}); }
  else if (document.fullscreenElement) document.exitFullscreen();
});
document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) full(false); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && R.classList.contains('wcs-f')) full(false); });

/* ---------- start ---------- */
var START = 0;
D.forEach(function (c, n) { if (c[0] === asked()) START = n; });
hint(false); marks();
if (window.ResizeObserver) new ResizeObserver(fit).observe(q('.wcs-s')); else window.addEventListener('resize', fit);
function sheet(i) {
  if (i === FROM.length) { pick(START); return; }
  var im = new Image(), d = FROM[i];
  im.onload = function () { T = im; R.style.setProperty('--wcs-t', 'url("' + im.src + '")'); pick(START); };
  im.onerror = function () { sheet(i + 1); };
  im.src = d + 'chairs-thumbs-55.jpg';
}
if (window.IntersectionObserver) {
  var o = new IntersectionObserver(function (e) { if (!e.some(function (z) { return z.isIntersecting; })) return; o.disconnect(); sheet(0); }, { rootMargin: '600px' });
  o.observe(R);
} else sheet(0);
}

if (able()) models(); else pictures();
})();
