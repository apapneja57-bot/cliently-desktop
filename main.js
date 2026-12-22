/* Cliently for Mac and Windows.
   A small, locked-down window around the Cliently app:
   - when the live site is set (app-config.json → appUrl), it opens that, so every update reaches the laptop by itself.
     If the live site can't be reached it shows a "no internet — try again" screen. It NEVER quietly switches to the demo,
     so nobody types real work into a copy that isn't saved online;
   - with no appUrl it opens the copy packed inside, which says clearly on screen that it is a demo.
   Nothing in this window can touch the laptop's files or run code from other sites. */
const {app, BrowserWindow, Menu, shell, session, protocol, net, nativeTheme, dialog} = require('electron');
const path = require('path');
const fs = require('fs');
const {pathToFileURL} = require('url');

const CFG = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'app-config.json'), 'utf8')); } catch (e) { return {}; } })();
const LIVE = typeof CFG.appUrl === 'string' && /^https:\/\/[a-z0-9.-]+\//.test(CFG.appUrl) ? CFG.appUrl : null;
const LIVE_ORIGIN = LIVE ? new URL(LIVE).origin : null;
/* an installed app that isn't pointed at the live Cliently never opens the demo copy for real work (test builds set demoOk) */
const NOT_READY = app.isPackaged && !LIVE && CFG.demoOk !== true;
const LOCAL = 'cliently://app/index.html';
const WEB = path.join(__dirname, 'web');

protocol.registerSchemesAsPrivileged([{scheme:'cliently', privileges:{standard:true, secure:true, supportFetchAPI:true, corsEnabled:false, stream:true}}]);
if (!app.requestSingleInstanceLock()) app.quit();
app.setAppUserModelId('in.cliently.app');
nativeTheme.themeSource = 'dark';

/* links that belong to the app stay inside; everything else (WhatsApp, Razorpay, help pages…) opens in the normal browser */
/* only these exact places: the packed app, the live app, Cliently's own Firebase sign-in page and Google's reCAPTCHA */
const AUTH_ORIGIN = typeof CFG.authDomain === 'string' && /^[a-z0-9-]+\.firebaseapp\.com$/.test(CFG.authDomain) ? 'https://' + CFG.authDomain : null;
const OK_ORIGINS = [LIVE_ORIGIN, AUTH_ORIGIN].filter(Boolean);
const inside = url => { try { const u = new URL(url); return u.protocol === 'cliently:' || OK_ORIGINS.includes(u.origin) ||
  (u.origin === 'https://www.google.com' && u.pathname.startsWith('/recaptcha/')) || (u.origin === 'https://www.gstatic.com' && u.pathname.startsWith('/recaptcha/')); } catch (e) { return false; } };
const appPage = url => { try { const u = new URL(url); return u.protocol === 'cliently:' || (LIVE_ORIGIN && u.origin === LIVE_ORIGIN); } catch (e) { return false; } };
const outside = url => { try { const u = new URL(url); if (['https:', 'http:', 'mailto:', 'tel:'].includes(u.protocol)) shell.openExternal(url); } catch (e) {} };

let win = null;
function createWindow() {
  win = new BrowserWindow({
    width:1320, height:860, minWidth:960, minHeight:620, show:false, backgroundColor:'#09090B', title:'Cliently',
    icon:path.join(__dirname, 'build', process.platform === 'win32' ? 'icon.ico' : 'icon.png'),
    autoHideMenuBar:true,
    webPreferences:{contextIsolation:true, nodeIntegration:false, sandbox:true, webSecurity:true, spellcheck:true, devTools:!app.isPackaged}
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({url}) => { if (inside(url)) return {action:'allow'}; outside(url); return {action:'deny'}; });
  win.webContents.on('will-navigate', (e, url) => { if (url === 'cliently://app/retry') { e.preventDefault(); if (LIVE) win.loadURL(LIVE); return; } if (!inside(url)) { e.preventDefault(); outside(url); } });
  win.webContents.on('will-attach-webview', e => e.preventDefault());
  /* live site first; if it can't be reached, the packed copy */
  const start = LIVE || LOCAL;
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => { if (isMain && LIVE && url.startsWith(LIVE_ORIGIN) && code !== -3) win.loadURL('cliently://app/offline.html'); });
  win.loadURL(start);
}

app.whenReady().then(() => {
  if (NOT_READY) { dialog.showErrorBox('Cliently', 'This copy of Cliently is not set up yet. Please download the latest version from the Cliently website.'); app.quit(); return; }
  /* the packed app is served from inside the installed folder only (no ../ tricks) */
  protocol.handle('cliently', req => {
    const u = new URL(req.url); let rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html';
    const file = path.normalize(path.join(WEB, rel));
    if (!file.startsWith(WEB + path.sep)) return new Response('Not found', {status:404});
    return net.fetch(pathToFileURL(file).toString()).then(r => new Response(r.body, {status:r.status, headers:{'content-type':r.headers.get('content-type') || 'application/octet-stream',
      'content-security-policy':"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'"}}));
  });
  /* no camera/mic/location/etc. — only notifications and copying */
  /* permissions only for the Cliently app page itself (staff check-in location, reminders, copy) — never for any other page */
  const OKP = ['notifications', 'clipboard-sanitized-write', 'fullscreen', 'geolocation'];
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb, details) => cb(OKP.includes(perm) && appPage((details && details.requestingUrl) || (wc && wc.getURL()) || '')));
  session.defaultSession.setPermissionCheckHandler((wc, perm, origin) => OKP.includes(perm) && appPage(origin || (wc && wc.getURL()) || ''));
  /* downloads (Excel export, locked backup) ask where to save */
  session.defaultSession.on('will-download', item => { item.setSaveDialogOptions({title:'Save from Cliently'}); });

  const mac = process.platform === 'darwin';
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{role:'appMenu'}] : []),
    {label:'File', submenu:[mac ? {role:'close'} : {role:'quit'}]},
    {role:'editMenu'},
    {label:'View', submenu:[{role:'reload'}, {type:'separator'}, {role:'resetZoom'}, {role:'zoomIn'}, {role:'zoomOut'}, {type:'separator'}, {role:'togglefullscreen'}]},
    {role:'windowMenu'},
    {role:'help', submenu:[{label:'Cliently website', click:() => outside(CFG.siteUrl || 'https://cliently.in')}]}
  ]));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('web-contents-created', (e, wc) => { wc.on('will-redirect', (ev, url) => { if (!inside(url)) { ev.preventDefault(); outside(url); } }); });
