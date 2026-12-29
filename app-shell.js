/* VEYL app shell: install, offline updates, and character backup.
   Kept apart from index.html so the builder's look and this file can change independently.
   Load it in <head>, before the builder's own script, without defer.
   It fills <span id="appMenu"></span> with one "App" button, or floats that button if the span is missing. */
{
const APP_URL = 'https://thehollowhive.github.io/Veyl/'; // the installable app, linked from the claude.ai copy
const KEY = 'veyl-builder-v1', KEEPER = 'veyl-keeper-v1', THEME = 'veyl-theme';
const framed = (() => { try { return window.top !== window; } catch (e) { return true; } })();
const hosted = !framed && !window.claude; // running at its own address, not inside claude.ai
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function saveFile(filename, data, type) {
  const url = URL.createObjectURL(new Blob([data], {type})), a = document.createElement('a');
  a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
/* The builder saves its PDF through claude.ai's downloads capability. At the app's own address the browser does it. */
if (hosted) window.claude = {use: async name => {
  if (name !== 'downloads') throw new Error('Not available here');
  return {save: async ({filename, data}) => saveFile(filename, data, /\.pdf$/i.test(filename) ? 'application/pdf' : 'application/octet-stream')};
}};

/* ---------- offline copy and updates ---------- */
let waiting = null, installEvent = null, reloading = false;
if (hosted && 'serviceWorker' in navigator && isSecureContext) {
  let had = !!navigator.serviceWorker.controller; // false on the first visit, when there is nothing to replace
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (had && !reloading) { reloading = true; location.reload(); }
    had = true;
  });
  navigator.serviceWorker.register('sw.js').then(reg => {
    if (reg.waiting && had) reg.waiting.postMessage('activate'); // nothing typed yet, so take the update at once
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { waiting = w; showUpdate(); } });
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; if (panel && !panel.hidden) render(); });
addEventListener('appinstalled', () => { installEvent = null; if (panel && !panel.hidden) render(); });

/* ---------- backup ---------- */
const readStore = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && Array.isArray(s.chars) ? s : null; } catch (e) { return null; } };
const readCamps = () => { try { const s = JSON.parse(localStorage.getItem(KEEPER)); return s && Array.isArray(s.camps) ? s.camps.filter(c => c && c.id) : []; } catch (e) { return []; } };
const nameOf = c => c.name || 'Unnamed';
function backupText() {
  return JSON.stringify({veylBackup: 1, saved: new Date().toISOString(), theme: localStorage.getItem(THEME) || '', chars: readStore()?.chars || [], camps: readCamps()}, null, 1);
}
const noteBackup = () => { try { localStorage.setItem('veyl-backed-up', new Date().toISOString()); } catch (e) {} };
/* A backup may come from someone else, so nothing in it may act as page code. */
const NUMBERS = ['shillings', 'extraShillings', 'grit', 'dread', 'corruption', 'embers', 'step', 'level', 'shortRests'];
function clean(v, depth = 0) {
  if (depth > 8) return null;
  if (typeof v === 'string') return v.replace(/</g, '‹').replace(/>/g, '›').slice(0, 500000);
  if (Array.isArray(v)) return v.slice(0, 500).map(x => clean(x, depth + 1));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter(([k]) => /^[\w -]{1,40}$/.test(k) && k !== '__proto__').map(([k, x]) => [k, clean(x, depth + 1)]));
  return typeof v === 'number' || typeof v === 'boolean' ? v : null;
}
function cleanChar(raw) {
  const p = raw.portrait, c = clean({...raw, portrait: null});
  for (const k of NUMBERS) if (k in c && c[k] !== null) c[k] = Number.isFinite(+c[k]) ? +c[k] : null;
  if (c.assign && typeof c.assign === 'object') for (const k in c.assign) c.assign[k] = Number(c.assign[k]) || 0;
  if ('level' in c) c.level = Math.min(Math.max(Math.trunc(c.level) || 1, 1), window.VEYL_RULES?.levels?.length || 15);
  c.id = String(c.id).replace(/[^\w-]/g, '').slice(0, 40);
  if (p && typeof p === 'object') {
    if (typeof p.up === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(p.up)) c.portrait = {up: p.up};
    else if (['Female', 'Male'].includes(p.g) && Number.isInteger(p.n)) c.portrait = {g: p.g, n: p.n};
  }
  return c;
}
function readBackup(text) {
  let b; try { b = JSON.parse(text); } catch (e) { throw new Error('That is not a VEYL backup. Paste the whole text, or choose the backup file.'); }
  if (!b || b.veylBackup !== 1 || !Array.isArray(b.chars)) throw new Error('That is not a VEYL backup.');
  const chars = b.chars.filter(c => c && typeof c === 'object' && c.id).map(cleanChar).filter(c => c.id);
  const camps = (Array.isArray(b.camps) ? b.camps : []).filter(c => c && typeof c === 'object' && c.id).map(c => ({...clean(c), id: String(c.id).replace(/[^\w-]/g, '').slice(0, 40)})).filter(c => c.id);
  if (!chars.length && !camps.length) throw new Error('That backup is empty.');
  return {chars, camps, theme: /^[a-z-]{1,20}$/.test(b.theme) ? b.theme : ''};
}
function applyBackup(b) {
  const s = readStore() || {chars: [], current: ''};
  if (b.chars.some(c => c.id !== 'sample')) s.chars = s.chars.filter(c => c.id !== 'sample'); // the sample makes way for real characters
  for (const c of b.chars) { const i = s.chars.findIndex(x => x.id === c.id); if (i < 0) s.chars.push(c); else s.chars[i] = c; }
  if (s.draft && b.chars.some(c => c.id === s.draft.id)) delete s.draft; // unsaved edits to a character the backup replaces
  const was = localStorage.getItem(KEY);
  if (b.chars.length) { if (!s.chars.some(c => c.id === s.current)) s.current = b.chars[0].id; localStorage.setItem(KEY, JSON.stringify(s)); }
  if (b.camps.length) {
    const camps = readCamps(); for (const c of b.camps) { const i = camps.findIndex(x => x.id === c.id); if (i < 0) camps.push(c); else camps[i] = c; }
    try { localStorage.setItem(KEEPER, JSON.stringify({camps, current: b.camps[0].id})); } catch (e) { if (was === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, was); throw e; }
  }
  if (b.theme) localStorage.setItem(THEME, b.theme);
}

/* ---------- the panel ---------- */
let panel = null, opener = null, note = '', pending = null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const list = cs => cs.map(c => esc(nameOf(c))).join(', ');
function installHTML() {
  if (installed) return '<p>Installed. It opens and works without internet.</p>';
  if (!hosted) return APP_URL ? `<p>The phone app has its own address, where it can be installed and used without internet. Back up here, then restore there to bring your characters along.</p><p><a class="btn pri" href="${esc(APP_URL)}">Open the phone app</a></p>` : '';
  if (installEvent) return '<p>Put VEYL on your home screen. It opens full screen and works without internet.</p><p><button class="btn pri" id="asInstall">Install VEYL</button></p>';
  if (isApple) return '<p>In Safari, tap Share, then Add to Home Screen. The installed app keeps its own characters, so back up here first, then restore inside the app.</p>';
  return '<p>In your browser’s menu, choose Install app or Add to Home screen. Once installed, it works without internet.</p>';
}
function render() {
  const have = [...(readStore()?.chars || []), ...readCamps()], inst = installHTML();
  panel.innerHTML = `<div class="as-box" role="dialog" aria-modal="true" aria-labelledby="asTitle"><h2 id="asTitle">App</h2>
   ${inst ? `<section><h3>Install</h3>${inst}</section>` : ''}
   <section><h3>Back up</h3><p>Characters and campaigns are saved only on this device. A backup lets you keep them safe or move them to another one.</p>
   <p>${have.length ? 'Saved here: ' + list(have) + '.' : 'Nothing saved yet. Use Save in the builder first.'}</p>
   <p class="as-row"><button class="btn" id="asSave" ${have.length ? '' : 'disabled'}>Save backup file</button><button class="btn" id="asCopy" ${have.length ? '' : 'disabled'}>Copy backup</button></p></section>
   <section><h3>Restore</h3>${pending ? restoreHTML(have) : `<p class="as-row"><label class="btn as-file">Choose backup file<input type="file" id="asFile" accept=".json,application/json,text/plain"></label></p>
   <label for="asPaste">Or paste a copied backup</label><textarea id="asPaste" rows="3" spellcheck="false" autocomplete="off"></textarea><p><button class="btn" id="asRead">Read pasted backup</button></p>`}</section>
   <p class="as-note" role="status">${esc(note)}</p><p class="as-end"><button class="btn" id="asClose">Close</button></p></div>`;
}
function restoreHTML(have) {
  const all = [...pending.chars, ...pending.camps], old = all.filter(c => have.some(h => h.id === c.id)), add = all.filter(c => !old.includes(c));
  return `${add.length ? `<p>Adds: ${list(add)}.</p>` : ''}${old.length ? `<p><b>Replaces the copy saved here:</b> ${list(old)}.</p>` : ''}
   <p class="as-row"><button class="btn pri" id="asApply">Restore</button><button class="btn" id="asCancel">Cancel</button></p>`;
}
function open(from) { opener = from; note = ''; pending = null; panel.hidden = false; render(); panel.querySelector('#asClose').focus({preventScroll: true}); }
function close() { panel.hidden = true; panel.innerHTML = ''; opener?.focus?.(); }
function tell(t) { note = t; render(); }
function take(text) { try { pending = readBackup(text); tell(''); } catch (e) { pending = null; tell(e.message); } }
async function onClick(e) {
  if (e.target === panel) return close();
  const id = e.target.closest('button')?.id; if (!id) return;
  if (id === 'asClose') close();
  else if (id === 'asInstall' && installEvent) { const ev = installEvent; installEvent = null; ev.prompt(); await ev.userChoice.catch(() => {}); if (!panel.hidden) render(); }
  else if (id === 'asSave') {
    const name = `VEYL backup ${new Date().toLocaleDateString('en-CA')}.json`, text = backupText();
    try { const dl = await window.claude?.use?.('downloads'); if (!dl) throw new Error(); await dl.save({filename: name, data: new TextEncoder().encode(text).buffer}); noteBackup(); tell('Backup file saved.'); }
    catch (err) { tell(err?.code === 'declined' ? 'Backup cancelled.' : 'This view cannot save files. Use Copy backup instead.'); }
  }
  else if (id === 'asCopy') {
    const text = backupText();
    try { await navigator.clipboard.writeText(text); noteBackup(); tell('Backup copied. Paste it somewhere safe, or into Restore on your other device.'); }
    catch (err) { note = 'Copying was blocked. The backup is in the box below: select it all and copy it.'; render(); const t = panel.querySelector('#asPaste'); if (t) { t.value = text; t.focus(); t.select(); } }
  }
  else if (id === 'asRead') take(panel.querySelector('#asPaste').value.trim());
  else if (id === 'asCancel') { pending = null; tell(''); }
  else if (id === 'asApply' && pending) {
    try { applyBackup(pending); } catch (err) { return tell('This device has no room to save them. Nothing was changed.'); }
    location.reload();
  }
}
function showUpdate() {
  if (document.querySelector('.as-update')) return;
  const b = document.createElement('div'); b.className = 'as-update'; b.setAttribute('role', 'status');
  b.innerHTML = '<span>A new version is ready. Save first if you are mid-build.</span><button class="btn pri" type="button">Update</button>';
  b.querySelector('button').onclick = () => waiting?.postMessage('activate');
  document.body.append(b);
}
const CSS = `.as-over{position:fixed;inset:0;z-index:1000;background:#000a;display:grid;place-items:center;padding:16px;overflow:auto}.as-over[hidden]{display:none}
.as-box{width:min(520px,100%);background:var(--panel,#17141a);color:var(--ink,#ece4d6);border:1px solid var(--edge,#352d38);border-radius:8px;padding:20px}
.as-box h2,.as-box h3{margin:0 0 6px}.as-box section{margin:0 0 16px}.as-box p{margin:0 0 10px;overflow-wrap:anywhere}.as-row{display:flex;flex-wrap:wrap;gap:8px}
.as-box .btn{min-height:44px}.as-box .btn[disabled]{opacity:.5}.as-file{display:inline-flex;align-items:center;cursor:pointer;position:relative}.as-file input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%}
.as-file:focus-within{outline:2px solid var(--lamp,#8fb4c9);outline-offset:2px}
.as-box textarea{width:100%;font:inherit;font-size:16px;background:var(--bg,#0e0c10);color:inherit;border:1px solid var(--edge,#352d38);border-radius:6px;padding:8px;margin:4px 0 8px}
.as-note:empty{display:none}.as-end{text-align:end;margin:0!important}
.as-update{position:fixed;inset:auto 12px calc(12px + env(safe-area-inset-bottom)) 12px;z-index:999;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--panel2,#1f1a22);color:var(--ink,#ece4d6);border:1px solid var(--edge,#352d38);border-radius:8px;padding:10px 14px}
.as-float{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:90}`;
function start() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  panel = document.createElement('div'); panel.className = 'as-over'; panel.hidden = true; document.body.append(panel);
  panel.addEventListener('click', onClick);
  panel.addEventListener('change', async e => { if (e.target.id === 'asFile' && e.target.files[0]) take(await e.target.files[0].text()); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
  const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'appBtn'; btn.className = 'btn'; btn.textContent = 'App';
  btn.addEventListener('click', () => open(btn));
  const slot = document.getElementById('appMenu');
  if (slot) slot.append(btn); else { btn.classList.add('as-float'); document.body.append(btn); }
  if (hosted) navigator.storage?.persist?.().catch(() => {}); // ask the phone not to clear saved characters
  if (waiting) showUpdate();
}
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
}
