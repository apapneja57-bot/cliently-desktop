{
const D = window.DEMO, TYPES = window.TYPES, APP_VERSION = '0.3.3';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = n => '₹' + Math.round(+n || 0).toLocaleString('en-IN');
const trim0 = s => s.includes('.') ? s.replace(/\.?0+$/, '') : s;
const lakh = n => { n = +n || 0; const a = Math.abs(n), sg = n < 0 ? '-' : ''; return a >= 1e7 ? sg + '₹' + trim0((a / 1e7).toFixed(2)) + 'Cr' : a >= 1e5 ? sg + '₹' + trim0((a / 1e5).toFixed(2)) + 'L' : sg + inr(a); };
const initials = n => [...String(n).trim().split(/\s+/)].filter(Boolean).slice(0, 2).map(w => [...w][0]).join('').toUpperCase() || '?';
const tidy = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const CH = {wa:'WhatsApp', ig:'Instagram', mail:'Gmail', web:'Website', call:'Calls', p99:'99acres', mb:'MagicBricks', hs:'Housing.com', im:'IndiaMART'};
const chipCls = s => ({wa:'c-wa', ig:'c-ig', mail:'c-mail', call:'c-call'})[s] || 'c-web';
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const KBD = isMac ? '⌘K' : 'Ctrl K';
const P = {
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.6-2.8 2.6"/><path d="M12 16.8h.01"/>',
  menu:'<path d="M8 6h.01M8 12h.01M8 18h.01M16 6h.01M16 12h.01M16 18h.01" stroke-width="3"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', bin:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>', gift:'<path d="M3 10h18v4H3zM5 14h14v7H5zM12 10v11M12 10c-2-3-6-3-6-1s4 1 6 1zm0 0c2-3 6-3 6-1s-4 1-6 1z"/>', merge:'<path d="M6 3v6a6 6 0 0 0 6 6h6M6 21v-6M15 12l3 3-3 3"/>', lead:'<path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="4"/>', lang:'<path d="M4 5h8M8 3v2M5 9c1.5 3 4 5 7 6M11 5c-1 4-3.5 7-7 9M13 21l4-10 4 10M14.5 17h5"/>', bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>', loc:'<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>', settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>', download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', upload:'<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>', print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/>', camera:'<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>', pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', play:'<path d="M7 5v14l12-7z"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  today:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  deals:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  customers:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  orders:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  products:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
  billing:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
  campaigns:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  automations:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  reports:'<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16V7"/>',
  team:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a4 4 0 0 1-3 4M7 5H4v2a4 4 0 0 0 3 4"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  apps:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  ai:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15v4M17 17h4"/>',
  wa:'<path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9.5c.4 2.2 2.3 4.1 4.5 4.5"/>',
  ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  call:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  visit:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  task:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m9 12 2 2 4-4"/>',
  send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  back:'<path d="m15 18-6-6 6-6"/>', chev:'<path d="m9 18 6-6-6-6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>', check:'<path d="M20 6 9 17l-5-5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', snow:'<path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5 4.9 17.5"/>',
  doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  device:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>', laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  pay:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>', more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'
};
const I = (k, s = 17, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || P.task}</svg>`;
const TINT = {wa:['rgba(74,222,128,.12)','#4ADE80'], ig:['rgba(244,114,182,.12)','#F472B6'], mail:['rgba(147,197,253,.12)','#93C5FD'], call:['rgba(251,191,36,.12)','#FBBF24'], web:['rgba(196,181,253,.12)','#C4B5FD'], visit:['rgba(94,234,212,.12)','#5EEAD4'], billing:['rgba(94,234,212,.12)','#5EEAD4'], deals:['rgba(251,146,60,.12)','#FB923C'], inbox:['rgba(147,197,253,.12)','#93C5FD'], products:['rgba(196,181,253,.12)','#C4B5FD'], orders:['rgba(74,222,128,.12)','#4ADE80'], today:['rgba(251,191,36,.12)','#FBBF24']};
const BADGE = {wa:['#22C55E','#052E16'], ig:['#F472B6','#500724'], mail:['#93C5FD','#0B1E3B']};
const icoBox = (k, s = 34) => { const t = TINT[k] || ['#1E1E23','#D4D4D8']; return `<span class="ico" style="width:${s}px;height:${s}px;background:${t[0]};color:${t[1]}">${I(k, Math.round(s * .47))}</span>`; };
const WIN = {store:'Create order', realty:'Book unit', edu:'Confirm admission', clinic:'Book treatment', whole:'Create order', services:'Start project', mfg:'Create order', travel:'Book trip'};
const T = () => TYPES[S.biz];
const WORDS = {
  store:{dealsLc:'enquiries', oneLc:'enquiry', custOne:'customer', custLc:'customers', itemsLc:'products', itemOne:'product', winDone:'Order created'},
  realty:{dealsLc:'property leads', oneLc:'property lead', custOne:'buyer', custLc:'buyers', itemsLc:'properties', itemOne:'property', winDone:'Unit booked'},
  edu:{dealsLc:'enquiries', oneLc:'enquiry', custOne:'student', custLc:'students', itemsLc:'courses', itemOne:'course', winDone:'Admission confirmed'},
  clinic:{dealsLc:'treatment plans', oneLc:'treatment plan', custOne:'patient', custLc:'patients', itemsLc:'services', itemOne:'service', winDone:'Treatment booked'},
  whole:{dealsLc:'bulk enquiries', oneLc:'bulk enquiry', custOne:'dealer', custLc:'dealers', itemsLc:'stock items', itemOne:'stock item', winDone:'Order created'},
  services:{dealsLc:'proposals', oneLc:'proposal', custOne:'client', custLc:'clients', itemsLc:'services', itemOne:'service', winDone:'Project started'},
  mfg:{dealsLc:'RFQs', oneLc:'RFQ', custOne:'buyer', custLc:'buyers', itemsLc:'products', itemOne:'product', winDone:'Order created'},
  travel:{dealsLc:'trip enquiries', oneLc:'trip enquiry', custOne:'traveller', custLc:'travellers', itemsLc:'packages', itemOne:'package', winDone:'Trip booked'}
};
const W = () => WORDS[S.biz] || WORDS.store;
const NAV = () => {
  const t = T(), sell = ['deals', 'customers'];
  if (t.hasOrders) sell.push('orders');
  if (t.special) sell.push(t.special.key);
  sell.push('products', 'billing');
  const apt = ['clinic', 'edu', 'realty', 'services', 'travel'].includes(S.biz);
  const L = [[null, apt ? ['home', 'today', 'cal', 'inbox'] : ['home', 'today', 'inbox']], ['Sell', sell], ['More', [...(apt ? [] : ['cal']), 'apps', 'reports', 'campaigns', 'automations', 'website', 'reviews', 'team', 'help']]];
  return typeof canPage === 'function' && !isOwner() ? L.map(g => [g[0], g[1].filter(canPage)]).filter(g => g[1].length) : L;
};
const label = p => { const t = T(); return ({home:'Home', today:'Today', inbox:'Inbox', deals:t.deals, customers:t.cust, orders:'Orders', products:t.items, billing:'Billing', campaigns:'Campaigns', website:'Website', reviews:'Reviews', apps:'Apps', pricing:'Plans & billing', automations:'Automations', reports:'Reports', team:'Team', settings:'Settings', security:'Security & privacy', myday:'My day', cal:'Calendar', help:'Help & support'})[p === 'home' && typeof isOwner === 'function' && !isOwner() ? 'myday' : p] || (t.special && t.special.key === p ? t.special.label : p); };
const navIcon = p => (T().special && T().special.key === p) ? T().special.icon : p === 'website' ? 'web' : p === 'reviews' ? 'star' : p;
function greetNow() {
  const d = new Date(), h = d.getHours();
  const g = h < 5 ? ['Working late', 'moon', '#A5B4FC'] : h < 12 ? ['Good morning', 'sunrise', '#FBBF24'] : h < 17 ? ['Good afternoon', 'sun', '#FCD34D'] : h < 21 ? ['Good evening', 'sunset', '#FB923C'] : ['Working late', 'moon', '#A5B4FC'];
  const who = ((AUTH && AUTH.name) || (S.profile && S.profile.owner) || '').trim().split(/\s+/)[0];
  const day = d.toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long'});
  const ic = {sunrise:'<path d="M12 3v3M4.9 8.9l2.1 2.1M19.1 8.9 17 11M3 18h18M7 18a5 5 0 0 1 10 0"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', sunset:'<path d="M12 10V4M8 7l4 3 4-3M3 18h18M7 18a5 5 0 0 1 10 0"/>', moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'}[g[1]];
  return `<span class="greet"><span class="gi" style="--gc:${g[2]}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg></span><b>${esc(g[0])}${who ? ', ' + esc(who) : ''}</b><span class="gd">· ${esc(day)}</span></span>`;
}
const SUBS = {
  cal:'Appointments, visits and follow-ups by day', help:'Tell us what’s wrong — we reply here and on call',
  home:'', security:'Your login, devices and data', myday:'', today:'Your follow-ups, calls and to-dos in one list', inbox:'WhatsApp, Instagram and Gmail in one place',
  deals:'Sorted by how likely each one is to say yes', customers:'Who comes back, how often, and who is slipping away', orders:'From confirmation to delivery and returns',
  products:'Catalogue, prices, stock and GST', products_realty:'Units, prices and availability', products_edu:'Courses, fees and seats', products_clinic:'Services, fees and GST', products_services:'Services, fees and GST', products_travel:'Packages, prices and seats', billing:'GST invoices, quotes and payment links', campaigns:'Send offers to the right group on WhatsApp',
  automations:'Work that runs by itself', website:'Visitors, where they come from and what they look at', reviews:'Your Google reviews — read, reply, and ask for more', apps:'Everything you have connected — tap one to see its data', pricing:'Pick a plan — one price for your whole team', reports:'What is working and what is leaking money', team:'Targets, leaderboard and who can see what', settings:'Business type, connections and security'
};
let S, animOn = true, lastPage = null, toastT, undoFn = null, hi = 26, ro = null, composing = false;
const clone = o => JSON.parse(JSON.stringify(o));
const GSTSTORE = {Hoodies:'6110', 'T-shirts':'6109', Bottoms:'6203', Sweatshirts:'6110', Accessories:'4202', Jackets:'6201'};
function fresh() {
  return {
    v:4, onboarded:false, page:'home', biz:'store', metric:'rev',
    customers:clone(D.customers), convos:clone(D.convos), deals:[], tasks:clone(D.tasks), products:[], orders:clone(D.orders).map(o => { const k = D.customers.find(c => c.id === o.cust) || {}; return Object.assign(o, {addr:(o.cust === 'c1' ? 'Shop 4, Field Ganj, ' : 'House ' + (10 + o.amt % 80) + ', Model Town, ') + (k.city || 'Jalandhar'), phone:k.phone}); }),
    invoices:clone(D.invoices), campaigns:clone(D.campaigns).map(c => Object.assign(c, {tpl:c.status === 'Scheduled' ? 'pending' : 'approved'})), automations:clone(D.automations), team:clone(D.team), sp:[],
    open:{wa:null, ig:null, mail:null}, itab:'all', isel:'w1', ith:false, drafts:{}, pq:'', cq:'', seg:'all', otab:'confirm', btab:'invoices', sptab:null, dtab:'all', pcat:'All', rtab:'30',
    menu:null, drawer:null, modal:null, form:{}, osel:{}, appSel:null, plan:'trial', trialUsed:0, billCycle:'monthly', calcUsers:3, ga:{on:false, prop:null}, int:{razorpay:false, ship:false, shopify:false, gbp:false, gst:true, pin:true}, rv:clone(REVIEWS), palq:'', wonMonth:186000, todaySales:72400, target:90000, nread:false, gone:{},
    seq:{inv:148, qt:32, ord:4841}, banner:true, empty:false, profile:{name:'', gstin:'', addr:'', upi:'', owner:'Owner'},
    conn:{gmail:false, wa:false, ig:false, calls:false, web:true, razorpay:true, ship:true, twoStep:true, applock:true, alerts:true},
    appts:null, bin:[], leadKey:'',
    lang:'English', aiName:'Cliently', ai:{open:false, msgs:[], busy:false, mode:null}
  };
}
const AVS = ['green', 'pink', 'blue', 'gold', 'violet', 'teal'];
function packData(k) {
  const P = window.PACKS[k], t = TYPES[k], av = i => D.P[AVS[i % AVS.length]];
  const customers = P.c.map((c, i) => ({id:'c' + (i + 1), name:c[0], ini:initials(c[0]), city:c[1], phone:'+91 9' + (7 + i % 3) + 'XXX XX' + String(101 + i * 37).slice(-3), ch:c[2], orders:c[3], spent:c[4], last:c[5], av:av(i), tags:c[6], note:c[7]}));
  const cid = x => x == null ? null : 'c' + (x + 1);
  const chat = (ch, pre) => (x, n) => { const o = {id:pre + (n + 1), ch, cust:cid(x[0]), time:['2m', '14m', '1h', '3h'][n], unread:x[3], owner:x[4], msgs:[{them:1, text:x[1], time:x[2]}]}; if (x[5]) { o.cust = null; o.name = x[5][0]; o.ini = x[5][1]; o.handle = x[5][2]; o.av = av(n + 3); } return o; };
  const convos = [...P.wa.map(chat('wa', 'w')), ...P.ig.map(chat('ig', 'i')), ...P.mail.map((m, n) => ({id:'m' + (n + 1), ch:'mail', cust:null, name:m[0], ini:initials(m[0]), handle:m[1], av:av(n), subject:m[2], time:m[4], unread:m[5], owner:['Ravi', 'You', 'You', 'Ravi'][n], msgs:[{them:1, text:m[3], time:m[4]}]}))];
  const tasks = P.tasks.map((x, n) => ({id:'t' + (n + 1), title:x[0], type:x[1], cust:cid(x[2]), due:x[3], when:x[4], done:!!x[5]}));
  const yr = '26', invoices = P.inv.map((x, n) => ({id:x[4] === 'quote' ? 'QT-' + yr + '-' + String(32 - n).padStart(4, '0') : 'INV-' + yr + '-' + String(148 - n - (n > 2 ? 1 : 0)).padStart(4, '0'), cust:cid(x[0]), amt:x[1], date:x[2], due:x[3], status:x[4], quote:x[4] === 'quote', what:x[5] || ''}));
  const campaigns = P.camp.map(x => ({name:x[0], seg:x[1], ch:x[2], sent:x[3], read:x[4], replies:x[5], revenue:x[6], status:x[7] || (x[3] ? 'Sent' : 'Scheduled'), when:x[7] === 'Always on' ? 'Auto' : x[3] ? '14 Dec' : '28 Dec, 7 PM', tpl:x[3] ? 'approved' : 'pending'}));
  const automations = clone(D.automations).map(a => { const o = P.auto[a.id]; if (o) { a.name = o[0]; a.desc = o[1]; a.tag = o[2]; } if (a.id === 'a6') { a.name = 'Ask for a review when the job is done'; a.desc = '3 days later, ask for a Google rating with one tap.'; } if (a.id === 'a5') { a.name = 'Win back quiet customers'; a.desc = 'When a regular goes 45 days without coming back, send a personal note.'; } return a; });
  return {customers, convos, tasks, invoices, campaigns, automations};
}
function loadBiz(k) {
  const t = TYPES[k], P = (window.PACKS || {})[k]; S.biz = k;
  S.deals = clone(k === 'store' ? D.deals : t.leads).map(d => Object.assign({state:null}, d));
  S.products = clone(k === 'store' ? D.products.map(p => Object.assign(p, {gst:5, hsn:GSTSTORE[p.cat] || '6109'})) : t.catalog.map((p, i) => Object.assign({sku:k.toUpperCase().slice(0, 3) + '-' + (101 + i), gst:GSTDEF(k, p), hsn:''}, p)));
  S.sp = t.sp ? clone(t.sp.rows).map((r, i) => Object.assign({id:'sp' + i}, r)) : [];
  S.sptab = t.sp ? t.sp.tabs[0][0] : null; S.pcat = 'All'; S.pq = ''; S.dtab = 'all'; S.seg = 'all'; S.cq = '';
  S.gone = {}; S.osel = {}; S.drafts = {}; S.open = {wa:null, ig:null, mail:null}; S.isel = 'w1'; S.drawer = null; S.epoch = (S.epoch || 0) + 1;
  if (P) {
    const pd = packData(k); Object.assign(S, pd);
    S.todaySales = P.today; S.target = P.target; S.wonMonth = Math.round(SUMR() * .1);
  } else {
    const f = fresh(); ['customers', 'convos', 'tasks', 'invoices', 'campaigns', 'automations'].forEach(x => S[x] = f[x]); S.todaySales = 72400; S.target = 90000; S.wonMonth = 186000;
  }
  if (!t.hasOrders) { S.otab = 'confirm'; S.orders = []; }
  else if (k === 'whole' || k === 'mfg') {
    const it = S.products, cs = S.customers;
    S.orders = [0,1,2,3,4,5].map(i => ({id:'#' + (4836 + i), cust:cs[i].id, custName:null, items:it[i % it.length].name + ' × ' + (k === 'whole' ? (i + 2) * 250 + ' kg' : (i % 2) + 1), amt:k === 'whole' ? it[i % it.length].price * (i + 2) * 250 : it[i % it.length].price * ((i % 2) + 1), pay:i % 2 ? 'Credit 30 days' : 'Advance', courier:i > 2 ? 'Own truck' : '—', date:i < 2 ? 'Today' : (19 - i) + ' Dec', status:['confirm','confirm','packing','shipped','delivered','delivered'][i], addr:'Shop ' + (12 + i) + ', Industrial Area, ' + cs[i].city, phone:cs[i].phone}));
  } else S.orders = fresh().orders;
  if (S.empty) clearSample(true);
  seqFrom();
}
function retype(k) {
  const t = TYPES[k]; S.spKeep = Object.assign({}, S.spKeep || {}, {[S.biz]:S.sp || []});
  S.biz = k; S.sp = (S.spKeep[k] || []).slice(); S.sptab = t.sp ? t.sp.tabs[0][0] : null;
  S.pcat = 'All'; S.pq = ''; S.dtab = 'all'; S.seg = 'all'; S.cq = ''; S.drawer = null; S.osel = {}; if (!t.hasOrders) S.otab = 'confirm'; S.epoch = (S.epoch || 0) + 1;
}
/* nothing shows as "connected" unless it really is. Real WhatsApp/Instagram/Gmail/payment/shipping links are switched on
   by the Cliently team per account (see "Request" on each app); until then they all show as not connected. */
function noFakeConnections() {
  S.conn = Object.assign({}, S.conn, {gmail:false, wa:false, ig:false, calls:false, web:false, razorpay:false, ship:false});
  S.int = {gst:true, pin:true}; S.ga = Object.assign({}, S.ga, {on:false, prop:null});
}
function clearSample(quiet) {
  S.empty = true; S.banner = false;
  ['customers', 'convos', 'tasks', 'invoices', 'orders', 'deals'].forEach(x => S[x] = []);
  S.campaigns = []; S.sp = []; S.todaySales = 0; S.wonMonth = 0; S.target = 0; S.rv = []; S.team = S.team.filter(m => m.name === 'You').map(m => Object.assign(m, {revenue:0, chats:0, calls:0, won:0, streak:0}));
  S.products = [];
  noFakeConnections();
  if (!quiet) { seqFrom(); S.seq.inv = 0; S.seq.qt = 0; S.seq.ord = 1000; }
}
const GSTDEF = (k, p) => k === 'clinic' ? 0 : k === 'travel' ? 5 : k === 'edu' ? 18 : k === 'realty' ? (/^Rent|^Plot/.test(p.cat) ? 0 : /^Commercial/.test(p.cat) ? 12 : 5) : 18;
const cust = id => S.customers.find(c => c.id === id) || {id, name:'Unknown', ini:'?', city:'—', phone:'—', ch:'web', orders:0, spent:0, last:0, av:'', tags:[], note:''};
const ordName = o => o.custName || cust(o.cust).name;
const convPerson = c => { if (c.cust) { const k = cust(c.cust); return {name:k.name, ini:k.ini, av:k.av, handle:c.ch === 'ig' ? '@' + k.name.toLowerCase().replace(/\s+/g, '.') : k.phone}; } return {name:c.name, ini:c.ini, av:c.av || 'background:#1E1E23;color:#D4D4D8', handle:c.handle || ''}; };
const segOf = c => c.orders === 0 ? 'new' : c.last > 90 ? 'lost' : (c.last <= 14 && (c.orders >= 8 || c.spent >= 50000)) ? 'champ' : (c.orders <= 2 && c.last <= 30) ? 'new' : (c.orders >= 5 && c.last <= 45) ? 'loyal' : c.last > 30 ? 'risk' : 'loyal';
const SEGBASE = {
  champ:{n:'Best buyers', c:'#4ADE80', hint:'Buy often, spend the most', act:'Give early access'},
  loyal:{n:'Regulars', c:'#93C5FD', hint:'Buy now and then', act:'Offer a bundle'},
  new:{n:'New', c:'#C4B5FD', hint:'First order recently', act:'Nudge a 2nd order'},
  risk:{n:'Slipping away', c:'#FBBF24', hint:'Used to buy, gone quiet', act:'Send a win-back'},
  lost:{n:'Lost (90+ days)', c:'#F87171', hint:'No order in 3 months', act:'Last-chance offer'}
};
function SEGT() {
  const P = PK(), w = P ? P.custWord : null, o = clone(SEGBASE);
  if (!w) return o;
  Object.assign(o.champ, {n:w.best, hint:w.bestSub, act:w.bestTip}); Object.assign(o.new, {hint:w.newSub, act:w.newTip});
  Object.assign(o.loyal, {hint:'Come back now and then', act:'Share something useful'}); Object.assign(o.risk, {hint:'Used to come, gone quiet', act:'Send a personal note'}); Object.assign(o.lost, {hint:'Nothing in 3 months', act:'Last-chance offer'});
  return o;
}
const SEGSIZE = () => { const o = {}; Object.entries(SEGT()).forEach(([k, v]) => o[v.n] = S.customers.filter(c => segOf(c) === k).length); o.Everyone = S.customers.length; return o; };
const ago = d => d === 0 ? 'Today' : d === 1 ? 'Yesterday' : d + ' days ago';
const live = c => S.conn[c === 'mail' ? 'gmail' : c] !== false;
const convosLive = () => S.convos.filter(c => live(c.ch));
const unreadAll = () => convosLive().reduce((a, c) => a + c.unread, 0);
const isTodayTask = t => t.due === 'today' || t.due === 'overdue';
const tasksOpen = () => myTasks().filter(t => !t.done && isTodayTask(t)).length;
const codCount = () => S.orders.filter(o => o.status === 'confirm' && !S.gone[o.id]).length;
const dealsLive = () => S.deals.filter(d => !d.state);
const coldDeals = () => dealsLive().filter(d => d.idle >= 5).length;
const isLow = p => p.st ? ['Low', 'Out of stock', 'Sold out', 'Few left'].includes(p.st[0]) : p.stock < 15;
const lowStock = () => S.products.filter(isLow).length;
const R = d => animOn ? ` rise" data-delay="${d}` : '';
const PK = () => (window.PACKS || {})[S.biz] || null;
const billDays = back => { const out = Array(30).fill(0); (S.invoices || []).forEach(i => { if (i.quote || i.status === 'quote' || i.status === 'cancelled' || !/^\d{4}-\d{2}-\d{2}$/.test(String(i.date || ''))) return; const k = dayAge(i.date) - back; if (k >= 0 && k < 30) out[29 - k] += +i.amt || 0; }); return out; };
const REV = () => S.empty ? billDays(0) : D.rev.map(v => Math.round(v * (PK() ? PK().rev : 1)));
const PREV = () => S.empty ? billDays(30) : D.prev.map(v => Math.round(v * (PK() ? PK().rev : 1)));
const touchCust = (id, buy, paid) => { const c = id != null && (S.customers || []).find(x => x.id === id); if (!c) return; if (buy) { c.orders = (+c.orders || 0) + 1; c.lastD = today(); c.last = 0; } if (paid) c.spent = Math.max(0, (+c.spent || 0) + paid); };
const custAge = () => (S.customers || []).forEach(c => { if (c.lastD) c.last = dayAge(c.lastD); });
const SALES_TODAY = () => (S.empty ? 0 : (+S.todaySales || 0)) + (S.invoices || []).reduce((t, i) => i.quote || i.status === 'quote' || i.status === 'cancelled' ? t : t + (i.pays || []).reduce((a, p) => a + (p && p.d === today() ? +p.a || 0 : 0), 0), 0);
const SUMR = () => REV().reduce((a, b) => a + b, 0), SUMP = () => PREV().reduce((a, b) => a + b, 0), ORDN = () => S.empty ? (S.invoices || []).filter(i => !i.quote && i.status !== 'quote' && i.status !== 'cancelled' && /^\d{4}-\d{2}-\d{2}$/.test(String(i.date || '')) && dayAge(i.date) < 30).length : Math.max(1, Math.round(SUMR() / 1450));
const AVGO = () => ORDN() ? SUMR() / ORDN() : 0;
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dl = i => { const d = new Date(2026, 10, 21 + i); return d.getDate() + ' ' + MON[d.getMonth()]; };
const pct = (a, b) => b ? Math.round((a - b) / b * 1000) / 10 : 0;
const opt = (list, sel) => list.map(o => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return `<option value="${esc(v)}" ${String(sel) === String(v) ? 'selected' : ''}>${esc(l)}</option>`; }).join('');
const seqFrom = () => { const mx = (re, a) => a.reduce((m, x) => { const r = String(x.id).match(re); return r ? Math.max(m, +r[1]) : m; }, 0); S.seq = {inv:mx(/^INV-\d+-(\d+)$/, S.invoices) || 100, qt:mx(/^QT-\d+-(\d+)$/, S.invoices) || 10, ord:mx(/^#(\d+)$/, S.orders) || 4800}; };
const fyCode = () => { const d = new Date(), y = d.getFullYear(), a = d.getMonth() >= 3 ? y : y - 1; return String(a).slice(2) + String(a + 1).slice(2); };
const devCode = () => { let c = LS.get('devCode.' + ((typeof AUTH !== 'undefined' && AUTH && AUTH.bizId) || 'demo')); if (c) return c;
  /* each device gets its own 2-letter series; codes already used by any device of this business (seen in its bills and in
     the shared counter list, which every device's save carries) are never picked again */
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', used = new Set((S.invoices || []).map(x => (String(x.id).match(/^(?:IN|QT)\/\d{4}\/([A-Z0-9]{2})\//) || [])[1]).filter(Boolean).concat(Object.keys(S.seq || {}).filter(k => k.startsWith('dev:')).map(k => k.slice(4))));
  for (let i = 0; i < 80 && (!c || used.has(c)); i++) c = Array.from(crypto.getRandomValues(new Uint8Array(2)), x => A[x % 32]).join('');
  S.seq = S.seq || {}; S.seq['dev:' + c] = 1;
  LS.set('devCode.' + ((typeof AUTH !== 'undefined' && AUTH && AUTH.bizId) || 'demo'), c); return c; };
const nextId = k => { if (k === 'ord') {   /* orders too: one series per device, so two phones never make the same number */
    const dc = devCode(), pre = '#' + dc + '-', key = 'ord:' + dc, mx = (S.orders || []).reduce((m, x) => String(x.id || '').startsWith(pre) ? Math.max(m, +String(x.id).slice(pre.length) || 0) : m, 0);
    const n = Math.max(+(S.seq[key] || 1000), mx) + 1; S.seq[key] = n; return pre + n; }
  const pre = (k === 'inv' ? 'IN/' : 'QT/') + fyCode() + '/' + devCode() + '/', key = k + ':' + pre;
  const mx = (S.invoices || []).concat((S.bin || []).map(b => b.item || {})).reduce((m, x) => String(x.id || '').startsWith(pre) ? Math.max(m, +String(x.id).slice(pre.length) || 0) : m, 0);
  const n = Math.max(+(S.seq[key] || 0), mx) + 1; S.seq[key] = n; return pre + String(n).padStart(4, '0'); };

function kpi(lab, val, chip, cls, sub, d, go, tab) {
  const tag = go ? 'button' : 'div';
  return `<${tag} ${go ? `data-go="${go}"${tab ? ` data-tab="${tab}"` : ''}` : ''} class="card lift kpi${R(d)}"><div class="h"><span>${lab}</span>${chip ? `<span class="chip ${cls}">${chip}</span>` : ''}</div><div class="big">${val}</div><span class="sub">${sub}</span></${tag}>`;
}
function ring(v, max, size = 132, lab = '') {
  const r = size / 2 - 8, C = 2 * Math.PI * r, p = max > 0 ? Math.min(1, v / max) : 0;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="#1F1F24"/><circle class="arc" data-off="${C * (1 - p)}" cx="${size/2}" cy="${size/2}" r="${r}" stroke-dasharray="${C}" stroke-dashoffset="${animOn ? C : C * (1 - p)}"/></svg><div class="mid"><div><b>${Math.round(p * 100)}%</b><span class="sub">${lab}</span></div></div></div>`;
}
const dueOf = i => Math.max(0, i.amt - (i.paidAmt || 0));
const AWBPRE = {Delhivery:'DL', Bluedart:'BD', Xpressbees:'XB', 'Ecom Express':'EC', 'India Post':'EP'};
const DOM = {
  order(o, action, courier, awb) {
    if (action === 'ask') o.asked = true;
    else if (action === 'confirm') o.status = 'packing';
    else if (action === 'cancel') o.status = 'cancelled';
    else if (action === 'dispatch') { o.status = 'shipped'; o.courier = courier; o.date = today(); o.pickup = S.int.ship ? 'Today, 2–5 PM' : ''; o.awb = awb || (S.int.ship && AWBPRE[courier] ? AWBPRE[courier] + String(7730214455 + parseInt(o.id.slice(1), 10) * 97).slice(0, 10) : ''); }
    else if (action === 'delivered') o.status = 'delivered';
    o.fresh = 1; delete S.osel[o.id];
  },
  win(d) { d.state = 'won'; S.wonMonth += d.value; },
  pay(i, a) { const was = i.paidAmt || 0; i.paidAmt = was + a; if (i.paidAmt >= i.amt) { i.status = 'paid'; i.paidAmt = i.amt; } else if (i.status !== 'overdue') i.status = 'part'; const got = i.paidAmt - was; if (got > 0) { i.pays = (i.pays || []).concat([{d:today(), a:got}]).slice(-50); touchCust(i.cust, false, got); } }
};
const spN = (tab, f) => S.sp.filter(r => r.t === tab && (!f || f(r))).length;
const collected = () => (S.invoices || []).filter(i => i.status !== 'quote').reduce((a, i) => a + (i.status === 'paid' ? i.amt : (i.paidAmt || 0)), 0);
const spSum = (tab, col) => S.sp.filter(r => r.t === tab).reduce((a, r) => a + (parseInt(String(r.c[col]).replace(/[^\d]/g, ''), 10) || 0), 0);
const unconf = tab => spN(tab, r => r.chip && r.chip[0] === 'Unconfirmed');
const nb = n => Number(n).toLocaleString('en-IN');
const CALLS = () => S.conn.calls ? {store:[38, 6], realty:[54, 9], edu:[61, 7], clinic:[44, 5], whole:[47, 4], services:[12, 1], mfg:[29, 3], travel:[38, 6]}[S.biz] : null;
function LIVE() {
  const b = S.biz, mon = lakh(SUMR());
  const M = {
    realty:{'Site visits today':() => [spN('today'), pl(unconf('today'), 'unconfirmed', 'unconfirmed')], 'Today':() => [spN('today'), unconf('today') + ' unconfirmed'], 'Bookings':() => [4, mon], 'Units available':() => [nb(S.products.reduce((a, p) => a + (p.st && p.st[0] === 'Sold' ? 0 : p.stock), 0)) + ' units', S.products.filter(p => p.st && p.st[0] === 'Blocked').length + ' blocked']},
    edu:{'Fees overdue':() => [lakh(spSum('overdue', 3)), pl(spN('overdue'), 'student', 'students')], 'Overdue':() => [lakh(spSum('overdue', 3)), pl(spN('overdue'), 'student', 'students')], 'Fees due this week':() => [lakh(spSum('due', 3)), pl(spN('due'), 'student', 'students')], 'Due this week':() => [lakh(spSum('due', 3)), pl(spN('due'), 'instalment', 'instalments')], 'Collected':() => [mon, 'This month']},
    clinic:{'Appointments today':() => [spN('today'), (spN('today') - unconf('today')) + ' confirmed'], 'Today':() => [spN('today'), (spN('today') - unconf('today')) + ' confirmed'], 'Unconfirmed':() => [unconf('today'), unconf('today') ? 'Remind' : 'All set'], 'Recalls due':() => [spN('recall'), 'This week'], 'Revenue today':() => [inr(SALES_TODAY()), '↑ 6%']},
    whole:{'Outstanding':() => [lakh(spSum('overdue', 2) + spSum('due', 2)), pl(spN('overdue') + spN('due'), 'dealer', 'dealers')], 'Collected':() => [lakh(collected()), 'This month'], 'Avg. days to pay':() => { const L = S.sp.filter(r => r.t === 'overdue' || r.t === 'due'), d = L.map(r => parseInt(r.c[3], 10) || 0); return [d.length ? Math.round(d.reduce((a, x) => a + x, 0) / d.length) : 0, 'Open bills']; }, 'Sales this month':() => [mon, '↑ 9%'], 'Overdue 30+ days':() => [lakh(spSum('overdue', 2)), pl(spN('overdue'), 'dealer', 'dealers')], 'Overdue 30+':() => [lakh(spSum('overdue', 2)), pl(spN('overdue'), 'dealer', 'dealers')], 'Orders today':() => { const L = S.orders.filter(o => isTod(o.date)); return [L.length, lakh(L.reduce((a, o) => a + o.amt, 0))]; }},
    services:{'Revenue this month':() => [mon, '↑ 11%'], 'Active projects':() => [spN('active') + spN('risk'), spN('risk') + ' at risk'], 'Active':() => [spN('active') + spN('risk'), 'Projects'], 'At risk':() => [spN('risk'), spN('risk') ? 'Act now' : 'None'], 'Retainers renewing':() => [spN('renew'), 'In 30 days'], 'Renewals':() => [spN('renew'), '30 days']},
    mfg:{'Orders this month':() => [mon, '↑ 7%'], 'In production':() => [spN('prod'), spN('prod', r => r.chip && r.chip[1] === 'bad') + ' delayed'], 'Delayed':() => [spN('prod', r => r.chip && r.chip[1] === 'bad'), 'Tell buyers'], 'Ready to dispatch':() => [spN('ready'), 'Need e-way bills'], 'Ready':() => [spN('ready'), 'Dispatch']},
    travel:{'Bookings this month':() => [mon, '↑ 18%'], 'Departing this week':() => [spN('soon'), 'Trips'], 'Departing':() => [spN('soon'), 'This week'], 'Payments due':() => [lakh(spSum('due', 3)), pl(spN('due'), 'trip', 'trips')], 'Balance due':() => [lakh(spSum('due', 3)), pl(spN('due'), 'trip', 'trips')], 'Documents pending':() => [spN('docs'), 'Visa / IDs'], 'Docs missing':() => [spN('docs'), 'People'], 'Happy trips':() => ['4.8★', '↑ 0.2']}
  }[b] || {};
  return k => { const c = k.slice(); if (/^Calls today/.test(c[0])) { const cl = CALLS(); return cl ? [c[0], cl[0], cl[1] + ' missed', 'bad', 'Avg. talk 3m 12s', 'today'] : ['Calls', '—', 'Not connected', 'neu', 'Connect business calls to count them', 'apps']; } const f = M[c[0]]; if (f && !S.empty) { const v = f(); c[1] = v[0]; c[2] = v[1]; } if (S.empty && !/%|★|days?$/.test(String(c[1]))) { c[1] = 0; c[2] = '—'; } if (c[0] === 'Happy trips') c[0] = 'Trip rating'; return c; };
}
function typeSteps() {
  const b = S.biz, sp = T().special ? T().special.key : null, L = [];
  const add = (go, tab, n, one, many, sub, cls) => { if (n > 0) L.push([go, tab, n, n === 1 ? one : many, sub, cls || '']); };
  if (b === 'realty') { add(sp, 'today', unconf('today'), 'site visit to confirm', 'site visits to confirm', 'Today, before 11 AM', 'warn'); add('products', null, S.products.filter(p => p.st && p.st[0] === 'Blocked').length, 'unit blocked too long', 'units blocked too long', 'No token money yet'); }
  if (b === 'edu') { add(sp, 'overdue', spN('overdue'), 'fee instalment overdue', 'fee instalments overdue', lakh(spSum('overdue', 3)) + ' to collect', 'bad'); add('products', null, S.products.filter(p => p.stock > 0 && p.stock <= 3).length, 'batch almost full', 'batches almost full', 'Tell waiting enquiries'); }
  if (b === 'clinic') { add(sp, 'today', unconf('today'), 'appointment to confirm', 'appointments to confirm', 'Before patients forget', 'warn'); add(sp, 'recall', spN('recall'), 'patient due for recall', 'patients due for recall', 'Send a booking link'); }
  if (b === 'whole') { add(sp, 'overdue', spN('overdue'), 'dealer past credit days', 'dealers past credit days', lakh(spSum('overdue', 2)) + ' stuck 30+ days', 'bad'); add('orders', 'confirm', codCount(), 'dealer order to confirm', 'dealer orders to confirm', 'Check the credit limit first', 'warn'); }
  if (b === 'services') { add(sp, 'risk', spN('risk'), 'project at risk', 'projects at risk', 'Over budget or late', 'bad'); add(sp, 'renew', spN('renew'), 'retainer renewing', 'retainers renewing', 'Book a review call'); }
  if (b === 'mfg') { add(sp, 'prod', spN('prod', r => r.chip && r.chip[1] === 'bad'), 'order running late', 'orders running late', 'Tell the buyer the new date', 'bad'); add(sp, 'ready', spN('ready'), 'order ready to dispatch', 'orders ready to dispatch', 'Make the e-way bills'); }
  if (b === 'travel') { add(sp, 'due', spN('due'), 'trip with balance due', 'trips with balance due', lakh(spSum('due', 3)) + ' to collect', 'warn'); add(sp, 'docs', spN('docs'), 'traveller missing documents', 'travellers missing documents', 'Visa and ID copies'); }
  return L;
}
function chartHTML() {
  const rev = S.metric === 'rev' || !T().hasOrders;
  return `<section class="card chartcard${R(200)}">
  <div class="hd" style="align-items:flex-start;flex-wrap:wrap"><div><div class="lbl">${PK() ? PK().chartLabel : 'Sales · last 30 days'}</div><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:6px"><span class="big" style="font-size:30px">${rev ? inr(SUMR()) : ORDN().toLocaleString('en-IN') + ' orders'}</span>${S.empty ? '' : `<span class="chip ok">↑ ${pct(SUMR(), SUMP())}% vs previous 30 days</span>`}</div></div>
  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:10px">${T().hasOrders ? `<div class="tabs"><button class="tab ${rev ? 'on' : ''}" data-act="metric" data-arg="rev">Revenue</button><button class="tab ${rev ? '' : 'on'}" data-act="metric" data-arg="ord">Orders</button></div>` : ''}<div class="legend"><span><i></i>This period</span><span><i class="p"></i>Previous</span></div></div></div>
  ${S.empty ? '<div class="empty" style="padding:60px 10px">Your 30-day chart fills in as your business runs on Cliently.</div>' : ''}<div class="plot" ${S.empty ? 'hidden' : ''}><div class="yax" id="yax"></div><div style="flex:1"><div class="svgwrap" id="svgwrap"></div><div class="xax">${[0,6,12,17,23,29].map(i => `<span>${dl(i)}</span>`).join('')}</div></div></div></section>`;
}
function drawChart() {
  const wrap = $('svgwrap'); if (!wrap) return;
  const rev = S.metric === 'rev' || !T().hasOrders, cur = rev ? REV() : REV().map(v => Math.round(v / 1450)), prv = rev ? PREV() : PREV().map(v => Math.round(v / 1450));
  const W = Math.max(260, wrap.clientWidth || 600), H = W < 500 ? 180 : 220, n = cur.length, max = Math.max(1, ...cur, ...prv) * 1.12;   /* an empty month draws a flat line, not NaN */
  if (n < 2) { wrap.innerHTML = ''; return; }
  const pts = a => a.map((v, i) => [i * W / (n - 1), H - (v / max) * H]);
  const path = p => { let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 1; i < n; i++) { const a = p[i - 1], b = p[i], cx = ((a[0] + b[0]) / 2).toFixed(1); d += ` C${cx} ${a[1].toFixed(1)} ${cx} ${b[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; } return d; };
  const pc = pts(cur), pp = pts(prv), d = path(pc);
  const fmt = v => v < 1 ? '0' : rev ? '₹' + Math.round(v / 1000) + 'k' : String(Math.round(v));
  $('yax').innerHTML = [1, .75, .5, .25, 0].map(f => `<span>${fmt(max * f)}</span>`).join('');
  $('yax').style.height = H + 'px';
  wrap.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sales this period against the previous period">
  <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAFAFA" stop-opacity=".16"/><stop offset="1" stop-color="#FAFAFA" stop-opacity="0"/></linearGradient></defs>
  <path d="M0 ${H*.25}H${W}M0 ${H*.5}H${W}M0 ${H*.75}H${W}" stroke="#1F1F24" stroke-dasharray="3 5"/><path d="M0 ${H - .5}H${W}" stroke="#26262B"/>
  <path d="${path(pp)}" fill="none" stroke="#52525B" stroke-width="1.6" stroke-dasharray="5 5"/>
  <path class="${animOn ? 'area' : ''}" d="${d} L${W} ${H} L0 ${H} Z" fill="url(#ar)"/>
  <path class="${animOn ? 'line' : ''}" d="${d}" fill="none" stroke="#FAFAFA" stroke-width="2" stroke-linecap="round"/>
  <path id="hl" stroke="#52525B" stroke-dasharray="3 4"/><circle id="hd" r="5.5" fill="#FAFAFA" stroke="#111113" stroke-width="3"/></svg>
  <div class="tip" id="tip"><small></small><b></b> <em></em></div>`;
  const move = i => {
    hi = Math.max(0, Math.min(n - 1, i)); const p = pc[hi];
    $('hl').setAttribute('d', `M${p[0]} ${p[1]} V${H}`); $('hd').setAttribute('cx', p[0]); $('hd').setAttribute('cy', p[1]);
    const t = $('tip'); t.querySelector('small').textContent = dl(hi);
    t.querySelector('b').textContent = rev ? inr(cur[hi]) : cur[hi] + ' orders'; t.querySelector('em').textContent = '· previous ' + (rev ? inr(prv[hi]) : prv[hi]);
    const tx = hi < 4 ? '0%' : hi > n - 5 ? '-100%' : '-50%', below = p[1] < H * .45;
    t.style.left = p[0] + 'px'; t.style.top = p[1] + 'px'; t.style.transform = `translate(${tx},${below ? '16px' : 'calc(-100% - 16px)'})`;
  };
  const svg = wrap.querySelector('svg');
  const at = x => { const r = svg.getBoundingClientRect(); move(Math.round((x - r.left) / r.width * (n - 1))); };
  svg.addEventListener('pointermove', e => at(e.clientX)); svg.addEventListener('pointerdown', e => at(e.clientX));
  move(hi);
  if (!ro) { ro = new ResizeObserver(() => { if (S.page === 'home' && $('svgwrap')) { const was = animOn; animOn = false; drawChart(); animOn = was; } }); }
  ro.disconnect(); ro.observe(wrap.parentElement);
}
function convRow(c, act, on) {
  const p = convPerson(c), b = BADGE[c.ch], last = c.msgs[c.msgs.length - 1] || {text:'', them:1};
  const prev = c.ch === 'mail' ? c.subject : (last.them ? '' : 'You: ') + last.text;
  const badge = c.unread ? (c.ch === 'mail' ? `<span style="width:8px;height:8px;border-radius:50%;background:${b[0]};flex:none"></span>` : `<span class="cnt" style="background:${b[0]};color:${b[1]}">${c.unread}</span>`) : '';
  return `<button class="conv ${on ? 'on' : ''}" data-act="${act}" data-arg="${esc(c.id)}"><span class="av" style="${avS(p.av)}">${esc(p.ini)}</span><span class="t"><span class="r"><b>${esc(p.name)}</b><time>${esc(c.time)}</time></span><span class="r"><em>${esc(prev)}</em>${badge}</span>${act === 'isel' ? `<span class="r" style="justify-content:flex-start;gap:6px"><span class="chip ${chipCls(c.ch)}">${CH[c.ch]}</span><span class="chip neu">${esc(c.owner)}</span></span>` : ''}</span></button>`;
}
const msgsHTML = c => c.msgs.length ? c.msgs.map(m => `<div class="bub ${m.them ? 'them' : 'me'} ${m.fresh ? 'pop' : ''}">${esc(m.text)}<small>${esc(m.time)}</small></div>`).join('') : '<p class="note" style="text-align:center;margin:auto">New conversation — say hello</p>';
function boxHTML(b, d) {
  const mine = S.convos.filter(c => c.ch === b), unread = mine.reduce((a, c) => a + c.unread, 0), open = mine.find(c => c.id === S.open[b]);
  let body, tag;
  if (!live(b)) { tag = '<span class="chip neu">Off</span>'; body = `<div class="empty" style="margin:auto">${I(b, 28)}<p style="margin:10px 0 14px">${CH[b]} is not connected</p><button class="ghost" data-act="appConnect" data-arg="${b === 'mail' ? 'gmail' : b}">Connect</button></div>`; }
  else if (open) {
    tag = {wa:'<span class="chip ok">Live</span>', ig:'<span class="chip neu">DMs</span>', mail:'<span class="chip neu">Inbox</span>'}[b];
    const p = convPerson(open);
    body = `<div class="thd"><button class="ib" data-act="closeBox" data-arg="${b}" aria-label="Back to list">${I('back', 16, 2)}</button><div style="flex:1"><b class="clip" style="font-size:13.5px;display:block">${esc(b === 'mail' ? open.subject : p.name)}</b><span class="sub clip" style="display:block">${esc(b === 'mail' ? p.name + ' · ' + p.handle : p.handle)}</span></div>${open.cust ? `<button class="ghost sm" data-act="openCust" data-arg="${open.cust}">Profile</button>` : ''}</div>
    <div class="msgs">${msgsHTML(open)}</div>
    <div class="compose"><input class="inp" data-draft="${esc(open.id)}" aria-label="Reply on ${CH[b]}" placeholder="Reply on ${CH[b]}…" value="${esc(S.drafts[open.id] || '')}"><button class="btn" data-act="send" data-arg="${esc(open.id)}" aria-label="Send reply">${I('send', 16, 2)}</button></div>`;
  } else { tag = {wa:'<span class="chip ok">Live</span>', ig:'<span class="chip neu">DMs</span>', mail:'<span class="chip neu">Inbox</span>'}[b]; body = `<div class="list">${mine.map(c => convRow(c, 'openBox', false)).join('')}</div>`; }
  return `<section class="card box${d != null ? R(d) : ''}" id="box-${b}"><div class="bh"><div class="l">${icoBox(b)}<div><b style="font-size:14px">${CH[b]}</b><div class="sub">${live(b) ? unread + ' unread' : 'Not connected'}</div></div></div>${tag}</div>${body}</section>`;
}
const pl = (n, one, many) => n + ' ' + (n === 1 ? one : many);
function todos() {
  const L = [], t = T(), store = S.biz === 'store';
  if (S.biz === 'store' && codCount()) L.push(['orders', 'confirm', codCount(), pl(codCount(), 'COD order', 'COD orders').replace(/^\d+ /, '') + ' to confirm', 'Get a yes on WhatsApp before it ships', 'warn']);
  const late = lateOrders().length; if (late && S.biz !== 'mfg') L.push(['orders', 'late', late, (late === 1 ? 'order is' : 'orders are') + ' late', 'Stuck in confirm, dispatch or delivery', 'bad']);
  const tod = t.hasOrders ? S.orders.filter(o => o.status === 'packing' && !S.gone[o.id]).length : 0; if (tod) L.push(['orders', 'packing', tod, (tod === 1 ? 'order' : 'orders') + ' to dispatch', 'Packed and waiting for the courier', '']);
  if (unreadAll()) L.push(['inbox', null, unreadAll(), (unreadAll() === 1 ? 'chat' : 'chats') + ' waiting for a reply', 'WhatsApp, Instagram and Gmail', '']);
  if (!store) typeSteps().forEach(x => L.push(x));
  if (coldDeals()) L.push(['deals', null, coldDeals(), coldDeals() === 1 ? W().oneLc + ' going quiet' : W().dealsLc + ' going quiet', 'No reply in 5+ days', '']);
  const od = S.invoices.filter(i => i.status === 'overdue').length; if (od) L.push(['billing', null, od, (od === 1 ? 'payment' : 'payments') + ' overdue', 'Send a reminder with a pay link', 'bad']);
  if (store && lowStock()) L.push(['products', null, lowStock(), (lowStock() === 1 ? 'product' : 'products') + ' to restock', 'Low or out of stock', '']);
  return L;
}
function homeSteps() {
  const L = todos();
  if (!L.length) return `<p class="sub" style="margin:0;padding:6px 0">Nothing needs you right now.</p>`;
  return L.map(x => `<button class="todo" data-go="${x[0]}" ${x[1] ? `data-tab="${x[1]}"` : ''}><span class="tn ${x[5]}">${x[2]}</span><span class="tt"><b>${esc(x[3])}</b><small>${esc(x[4])}</small></span><span class="ta">${I('chev', 15, 2)}</span></button>`).join('');
}
function heroSpark(pT) {
  const td = [0,3.1,8.4,15.2,22.8,30.1,41.5,49.9,58.2,66.0,72.4], yd = [0,2.6,6.9,12.8,19.5,26.4,33.0,41.8,50.2,57.3,64.6,71.0,76.9,80.3];
  const W = 520, H = 70, mx = 92, x = i => i / 13 * W, y = v => H - v / mx * H;
  const path = a => a.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  const last = td.length - 1;
  return `<svg class="hspark" viewBox="0 0 ${W} ${H + 18}" preserveAspectRatio="none" aria-label="Sales through today against yesterday"><path d="${path(yd)}" fill="none" stroke="#3F3F46" stroke-width="1.5" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><path d="${path(td)} L${x(last)} ${H} L0 ${H}Z" fill="url(#hsg)"/><defs><linearGradient id="hsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAFAFA" stop-opacity=".10"/><stop offset="1" stop-color="#FAFAFA" stop-opacity="0"/></linearGradient></defs><path class="${animOn ? 'line' : ''}" d="${path(td)}" fill="none" stroke="#FAFAFA" stroke-width="1.8" vector-effect="non-scaling-stroke"/><circle cx="${x(last)}" cy="${y(td[last])}" r="3.5" fill="#FAFAFA"/><path d="M0 ${y(90)}H${W}" stroke="#2A2A30" stroke-dasharray="2 4" vector-effect="non-scaling-stroke"/><text x="${W}" y="${y(90) - 5}" text-anchor="end" fill="#52525B" font-size="10">target</text><text x="0" y="${H + 15}" fill="#52525B" font-size="10">9 AM</text><text x="${x(last)}" y="${H + 15}" text-anchor="middle" fill="#A1A1AA" font-size="10">now</text><text x="${W}" y="${H + 15}" text-anchor="end" fill="#52525B" font-size="10">10 PM</text></svg>`;
}
const V = {};
const srcRows = () => { const C = {wa:['WhatsApp', '#4ADE80'], ig:['Instagram', '#F472B6'], web:['Website', '#C4B5FD'], call:['Calls', '#FBBF24'], calls:['Calls', '#FBBF24'], mail:['Gmail', '#93C5FD']}, sum = {};
  (S.customers || []).forEach(c => { const k = C[c.ch] ? C[c.ch][0] : 'Other'; sum[k] = (sum[k] || 0) + (+c.spent || 0); }); const tot = Object.values(sum).reduce((a, b) => a + b, 0);
  if (!tot) return '<p class="sub" style="margin:0">Fills in by itself as you record sales.</p>';
  return Object.entries(sum).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([n, v]) => { const pc = Math.round(v / tot * 100), col = (Object.values(C).find(c => c[0] === n) || ['', '#A1A1AA'])[1]; return `<div style="display:flex;flex-direction:column;gap:7px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${n}</span><span><b>${lakh(v)}</b> <span class="sub">${pc}%</span></span></div><div class="bar"><i style="width:${pc}%;background:${col}"></i></div></div>`; }).join(''); };
const HOMEB = () => [['brief', 'Today at a glance'], ['wishes', 'Birthdays & wishes'], ['dayend', 'Day-end summary'], ['hero', T().hasOrders !== false ? 'Sales today' : 'Today'], ['todos', 'Needs you today'], ['kpis', 'Key numbers'], ['charts', 'Sales chart and sources'], ['noticed', S.aiName + ' noticed'], ['messages', 'Messages'], ['more', 'Calls, top items and team']];
function homeOrder() { const all = HOMEB().map(x => x[0]); const o = ((LS.get('homeLayout') || {}).order || []).filter(k => all.includes(k)); all.forEach(k => { if (!o.includes(k)) o.splice(k === 'brief' ? 0 : o.length, 0, k); }); return o; }
function homeBlocks(html) {
  const parts = {}; html.split(/<!--B:(\w+)-->/).forEach((x, i, a) => { if (i % 2) parts[x] = a[i + 1]; });
  parts.brief = briefHTML(); parts.wishes = wishesHTML();
  parts.dayend = isOwner() && new Date().getHours() >= 18 ? `<section class="card pad dayend"><span class="ico-s">${I('wa', 18)}</span><div style="flex:1;min-width:0"><b>Your day-end summary is ready</b><p class="sub" style="margin:2px 0 0;font-size:13px">Sales, orders, payments and follow-ups — send it to your WhatsApp in one tap.</p></div><button class="btn sm" data-act="daySum">See summary</button></section>` : '';
  const hide = (LS.get('homeLayout') || {}).hide || [];
  return homeOrder().filter(k => !hide.includes(k) && parts[k]).map(k => `<div class="hblk" data-blk="${k}">${parts[k]}</div>`).join('') + `<div class="hcust"><button class="ghost sm" data-act="homeCust">${I('settings', 14)} Arrange Home</button></div>`;
}
function todayLine() {
  const t = T(), store = S.biz === 'store', bits = [];
  if (S.empty) return 'Your day starts here — add a customer, an order or a bill and this fills up by itself.';
  const od = (S.orders || []).filter(o => isTod(o.date)).length, cod = store ? codCount() : 0, overdue = (S.invoices || []).filter(i => i.status === 'overdue').length, un = unreadAll(), fu = tasksOpen();
  bits.push(`<b>${inr(SALES_TODAY())}</b> in sales today${od ? ` · <a data-go="orders">${pl(od, 'new order', 'new orders')}</a>` : ''}${REAL() ? '' : ' · <span class="up">12% more</span> than yesterday'}.`);
  const need = [];
  if (cod) need.push(`<a data-go="orders" data-tab="confirm">${pl(cod, 'COD order needs', 'COD orders need')} a yes</a>`);
  if (un) need.push(`<a data-go="inbox">${pl(un, 'chat is', 'chats are')} waiting</a>`);
  if (overdue) need.push(`<a data-go="billing">${pl(overdue, 'payment is', 'payments are')} overdue</a>`);
  if (fu) need.push(`<a data-go="today">${pl(fu, 'follow-up', 'follow-ups')} due</a>`);
  if (need.length) bits.push(need.length === 1 ? need[0][0].toUpperCase() + need[0].slice(1) + '.' : need.slice(0, -1).join(', ') + ' and ' + need.slice(-1) + '.');
  else bits.push('Nothing urgent — a good time to message old customers.');
  return bits.join(' ');
}
function feedItems() {
  const cn = id => (S.customers.find(c => c.id === id) || {}).name || '';
  const L = [];
  if (['wa', 'ig', 'gmail'].some(c => S.conn[c])) (S.convos || []).slice(0, 6).forEach(c => { const m = (c.msgs || []).filter(x => x.them).slice(-1)[0]; if (m) L.push({k:'c' + c.id + (c.msgs || []).length, ic:{wa:'wa', ig:'ig', mail:'mail'}[c.ch] || 'inbox', t:`<b>${esc(c.name || cn(c.cust))}</b> ${c.ch === 'mail' ? 'emailed' : 'messaged'}: “${esc((m.text || '').slice(0, 46))}${(m.text || '').length > 46 ? '…' : ''}”`, w:c.time || '', go:'inbox'}); });
  (S.orders || []).filter(o => isTod(o.date)).slice(0, 3).forEach(o => L.push({k:'o' + o.id + o.status, ic:'orders', t:`New order <b>${esc(o.id)}</b> · ${inr(o.amt)} from ${esc(o.custName || cn(o.cust))}`, w:'Today', go:'orders'}));
  (S.invoices || []).filter(i => i.status === 'paid').slice(0, 2).forEach(i => L.push({k:'p' + i.id, ic:'billing', t:`<b>${inr(i.amt)}</b> received from ${esc(i.custName || cn(i.cust))}`, w:dlab(i.date) || '', go:'billing'}));
  (S.feedNew || []).forEach(x => L.unshift(x));
  return L.slice(0, 5);
}
function briefHTML() {
  const pT = S.target ? Math.min(100, Math.round(SALES_TODAY() / S.target * 100)) : 0, C = 2 * Math.PI * 42, off = C * (1 - pT / 100);
  const seen = S.feedSeen || (S.feedSeen = {}), items = feedItems(), t = T();
  const qa = [...(t.hasOrders ? [['order', 'orders', 'New order']] : [[ 'deal', 'deals', 'New ' + t.one.toLowerCase()]]), ['customer', 'customers', 'Add ' + t.cust.replace(/s$/, '').toLowerCase()], ['invoice', 'billing', 'New bill'], ['task', 'today', 'Follow-up']];
  const html = `<section class="card brief${animOn ? '' : ' still'}${R(0)}">
  <div class="br-main"><div class="br-tag">${I('ai', 14)} Today at a glance</div><p class="br-line">${todayLine()}</p>
    <div class="br-qa">${qa.map(q => `<button class="qa" data-act="newDrawer" data-arg="${q[0]}">${I(q[1], 15)}<span>${esc(q[2])}</span></button>`).join('')}<button class="qa ai" data-act="aiOpen"><i class="qa-glow" aria-hidden="true"></i><span class="qa-spark">${I('ai', 15)}</span><span>Ask ${esc(S.aiName)}</span></button></div></div>
  <button class="br-ring" data-go="reports" aria-label="${pT}% of today's target"><svg viewBox="0 0 100 100" width="118" height="118"><circle cx="50" cy="50" r="42" class="rt"/><circle cx="50" cy="50" r="42" class="rv ${pT >= 100 ? 'done' : ''}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(animOn ? C : off).toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><span class="rn"><b class="pr">${pT}%</b><small>of ${inr(S.target || 0)}</small></span><span class="rl">Today’s target</span></button>
  <div class="br-feed"><div class="br-tag"><i class="livedot"></i> Live</div>${items.length ? items.map((x, i) => `<button class="fd ${seen[x.k] ? '' : 'new'}" data-go="${x.go}" style="animation-delay:${i * 60}ms"><span class="fi">${I(x.ic, 14)}</span><span class="ft">${x.t}</span><span class="fw">${esc(x.w)}</span></button>`).join('') : '<p class="sub" style="margin:6px 0 0">New chats, orders and payments appear here as they happen.</p>'}</div>
</section>`;
  items.forEach(x => { seen[x.k] = 1; });
  return html;
}

V.home = () => {
  const t = T(), store = S.biz === 'store';
  const tc = [2,4,5,3,6,4,2,3,4,3,2], th = ['9a','10','11','12','1p','2','3','4','5','6','7'];
  const byCount = !['store', 'whole', 'mfg'].includes(S.biz), score = p => byCount ? p.sold : p.sold * p.price, top = [...S.products].sort((a, b) => score(b) - score(a)).slice(0, 4), maxT = Math.max(1, top[0] ? score(top[0]) : 1), unitW = (t.itemCols[4] || 'Sold').replace(/ \(30d\)/, '').toLowerCase();
  const live = LIVE(), P = PK();
  const late = lateOrders().length, pT = S.target ? Math.round(SALES_TODAY() / S.target * 100) : 0;
  const tiles = (store ? [
    ['Orders today', S.orders.filter(o => isTod(o.date)).length, 'From all channels', '', 'orders', 'confirm'],
    ['To dispatch', S.orders.filter(o => o.status === 'packing' && !S.gone[o.id]).length, (() => { const lp = S.orders.filter(o => o.status === 'packing' && lateOf(o)).length; return lp ? `<i class="baddot"></i>${lp} waiting too long` : 'None waiting too long'; })(), '', 'orders', S.orders.some(o => o.status === 'packing' && lateOf(o)) ? 'late' : 'packing']
  ] : [
    [t.deals + ' today', dealsLive().filter(d => d.idle === 0).length, 'Reply fast to win', '', 'deals'],
    ['Follow-ups due', tasksOpen(), 'For today', '', 'today']
  ]).concat([
    ['Unread chats', unreadAll(), ['wa', 'ig', 'gmail'].some(c => S.conn[c]) ? 'WhatsApp · Instagram · Gmail' : 'Connect your chats →', '', ['wa', 'ig', 'gmail'].some(c => S.conn[c]) ? 'inbox' : 'apps'],
    ['Website visitors today', S.ga.on ? WEB.today : '—', S.ga.on ? `<i class="livedot"></i>${WEB.live} on site now` : 'Connect your website →', '', 'website']
  ]);
  const kp = store ? [
    ['Sales · 30 days', lakh(SUMR()), S.empty ? '—' : '↑ ' + pct(SUMR(), SUMP()) + '%', 'ok', 'vs previous 30 days', 'reports'],
    ['Orders · 30 days', ORDN().toLocaleString('en-IN'), S.empty ? '—' : '↑ 8.1%', 'ok', 'Avg. ' + inr(AVGO()) + ' each', 'orders', 'delivered'],
    ['COD to confirm', codCount(), codCount() ? 'Action' : 'Clear', codCount() ? 'warn' : 'ok', 'Cash on delivery · confirm first', 'orders', 'confirm'],
    ['On the way', S.orders.filter(o => o.status === 'shipped').length, 'Pickup 2–5 PM', 'neu', 'With couriers now', 'orders', 'shipped'],
    ['Came back (RTO)', S.empty ? '0%' : '7.5%', S.empty ? '—' : '↓ 1.1%', 'ok', 'Courier brought it back', 'orders', 'returns'],
    ['Calls today', 38, '6 missed', 'bad', 'Avg. talk 3m 12s', 'today']
  ].map(live) : t.kpis.map(live);
  const ins = S.empty ? [] : store ? [['call', 'Kunal Shah used to order every month. It has been 64 days.', 'Send a win-back', null, 'c8'], ['products', 'Black tee sold out after 288 sales in 30 days. 3 people asked for it this week.', 'Restock now', 'products'], ['wa', 'COD orders come back undelivered about 5× more than prepaid ones in your store.', 'See COD orders', 'orders']] : t.insights;
  const html = `<!--B:hero-->
<section class="card hero${R(0)}">
<div class="hero-l"><div class="lbl">${P ? P.todayLabel : 'Sales today'}</div><div class="hero-n">${inr(SALES_TODAY())}</div>
<div class="hero-meta">${S.empty ? '' : '<span class="up">↑ 12%</span> vs yesterday <span class="dotsep"></span> '}${pT}% of ${inr(S.target)} target</div>
${S.empty ? '<p class="sub" style="margin:14px 0 0">Your sales show up here as soon as you add your first order or invoice.</p>' : heroSpark(pT)}</div>
<div class="hero-r">${tiles.map((x, i) => `<button class="stat${R(60 + i * 40)}" data-go="${x[4]}" ${x[5] ? `data-tab="${x[5]}"` : ''}><span class="sl">${esc(x[0])}</span><b>${x[1]}</b><small class="tone-${x[3]}">${x[2]}</small></button>`).join('')}</div></section>
<!--B:todos--><section class="card pad${R(120)}" style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="margin-bottom:6px"><h2>Needs you today</h2><span class="sub">${pl(todos().length, 'thing', 'things')}</span></div><div class="todos" id="homeSteps">${homeSteps()}</div></section>
<!--B:kpis--><div class="hd" style="margin-top:6px"><h2 style="font-size:18px">Key numbers</h2><button class="ghost sm" data-go="reports">Full report ${I('chev', 14, 2)}</button></div>
<div class="grid kpis k6">${kp.map((k, i) => kpi(k[0], k[1], k[2], k[3], k[4], 160 + i * 40, k[5], k[6])).join('')}</div>
<!--B:charts--><div class="row2">${chartHTML()}
<section class="card pad${R(260)}" style="flex:1 1 300px;display:flex;flex-direction:column;gap:16px">
<div class="hd"><h2>Where ${store ? 'sales come' : 'business comes'} from</h2><span class="sub">This month</span></div>
${REAL() || S.empty ? srcRows() : (store ? [['WhatsApp',42,'#4ADE80'],['Instagram',27,'#F472B6'],['Website',21,'#C4B5FD'],['Calls',10,'#FBBF24']] : S.biz === 'realty' ? [['99acres',31,'#C4B5FD'],['MagicBricks',26,'#93C5FD'],['WhatsApp',22,'#4ADE80'],['Walk-ins & calls',21,'#FBBF24']] : S.biz === 'mfg' || S.biz === 'whole' ? [['Calls',34,'#FBBF24'],['WhatsApp',29,'#4ADE80'],['IndiaMART',22,'#C4B5FD'],['Email',15,'#93C5FD']] : [['WhatsApp',38,'#4ADE80'],['Instagram',31,'#F472B6'],['Calls',19,'#FBBF24'],['Website',12,'#C4B5FD']]).map((s, i) => `<div style="display:flex;flex-direction:column;gap:7px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${s[0]}</span><span><b>${lakh(SUMR() * s[1] / 100)}</b> <span class="sub">${s[1]}%</span></span></div><div class="bar"><i style="width:${S.empty ? 0 : s[1] * 2}%;background:${s[2]};animation-delay:${i * 80}ms"></i></div></div>`).join('')}
<p class="note" style="margin-top:auto">Tap any number above to see the list behind it.</p></section></div>
<!--B:noticed--><section class="card pad${R(320)}" style="display:flex;flex-direction:column;gap:12px">
<div class="hd"><h2 style="display:flex;align-items:center;gap:8px">${I('ai', 18)} ${esc(S.aiName)} noticed</h2><button class="ghost sm" data-act="aiOpen">Ask ${esc(S.aiName)}</button></div>
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px">${ins.length ? '' : '<p class="sub" style="margin:0">Tips show up here once you have a few days of your own data.</p>'}${ins.map(x => `<div class="insight">${icoBox(x[0], 30)}<div><p>${esc(x[1])}</p><button class="ghost sm" ${x[4] ? `data-act="openCust" data-arg="${x[4]}"` : `data-go="${x[3]}"`}>${esc(x[2])}</button></div></div>`).join('')}</div>
</section>
<!--B:messages--><div class="hd" style="margin-top:4px"><h2 style="font-size:18px">Messages</h2><button class="ghost" data-go="inbox">Open inbox ${I('chev', 14, 2)}</button></div>
<div class="boxes">${boxHTML('wa', 380)}${boxHTML('ig', 420)}${boxHTML('mail', 460)}</div>
<!--B:more--><div class="row2">
${CALLS() && !S.empty ? `<section class="card pad${R(480)}" style="flex:1 1 300px;display:flex;flex-direction:column;gap:16px">
<div class="hd" style="align-items:flex-start"><div><div class="lbl">Calls today</div><div class="big" style="margin-top:4px">${CALLS()[0]} <span class="sub" style="font-size:13px;letter-spacing:0">· ${CALLS()[0] - CALLS()[1]} answered</span></div></div>${icoBox('call')}</div>
<div class="vbars">${tc.map((v, i) => `<div><i class="${v === 6 ? 'pk' : ''}" title="${v} calls" style="height:${Math.round(v / 6 * 100)}%;animation-delay:${i * 40}ms"></i>${th[i]}</div>`).join('')}</div>
<div style="display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--line);padding-top:14px"><span class="sub" style="font-weight:500">Missed — call back</span>
<div class="who"><span class="av" style="background:#1E1E23">KS</span><div style="flex:1"><b style="font-size:13px">Karan Singh</b><small>11:42 AM · new number</small></div><button class="ghost sm" data-act="callBack" data-arg="Karan Singh">Call</button></div>
<div class="who"><span class="av" style="background:#1E1E23">97</span><div style="flex:1"><b style="font-size:13px">+91 97XXX XX018</b><small>1:15 PM · unknown</small></div><button class="ghost sm" data-act="callBack" data-arg="+91 97XXX XX018">Call</button></div></div></section>` : `<section class="card pad${R(480)}" style="flex:1 1 300px;display:flex;flex-direction:column;gap:12px;justify-content:center"><div class="hd"><div class="lbl">Calls</div>${icoBox('call')}</div><b style="font-size:16px">Calls aren’t connected yet</b><p class="sub" style="margin:0">Connect business calls to see calls, missed calls and who to call back.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="appConnect" data-arg="calls">Connect calls</button><button class="ghost sm" data-act="demo" data-arg="calls">${PLAYI} Watch how</button></div></section>`}
<section class="card pad${R(520)}" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px">
<div class="hd"><h2>${byCount ? 'Most ' + (S.biz === 'realty' ? 'enquired ' : S.biz === 'edu' ? 'joined ' : 'booked ') + W().itemsLc : 'Top ' + W().itemsLc}</h2><button class="ghost sm" data-go="products">All</button></div>
${top.map((p, i) => `<div style="display:flex;flex-direction:column;gap:7px"><div class="hd" style="font-size:13px"><span class="clip" style="color:var(--soft)">${esc(p.name)}</span><b>${byCount ? nb(p.sold) + ' <span class="sub">' + esc(unitW) + '</span>' : lakh(p.sold * p.price)}</b></div><div class="bar"><i style="width:${score(p) / maxT * 100}%;background:#FAFAFA;opacity:${1 - i * .18};animation-delay:${i * 80}ms"></i></div></div>`).join('')}</section>
<section class="card pad${R(560)}" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px">
<div class="hd"><h2>Team this month</h2><button class="ghost sm" data-go="team">Leaderboard</button></div>
${S.team.map(m => { const p = m.target ? Math.round(m.revenue / m.target * 100) : 0; return `<div class="who"><span class="av" style="${avS(m.av)}">${esc(m.ini)}</span><div style="flex:1"><b style="font-size:13px">${esc(m.name)}</b><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100, p)}%;background:var(--ok)"></i></div></div><span class="sub" style="min-width:42px;text-align:right">${p}%</span></div>`; }).join('')}
<p class="note">Progress to each person's monthly target.</p></section></div>
`;
  return homeBlocks(html);
};
V.today = () => {
  const groups = [['overdue','Overdue'],['today','Today'],['tomorrow','Tomorrow'],['week','This week']];
  const MT = myTasks(), todays = MT.filter(isTodayTask), done = todays.filter(t => t.done).length;
  const calls = MT.filter(t => !t.done && t.type === 'call' && isTodayTask(t) && t.cust && cust(t.cust)).map(t => cust(t.cust)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 4);
  const btnFor = t => ({call:['Call','call'], wa:['WhatsApp','wa'], ig:['Instagram','ig'], mail:['Email','mail'], visit:['Directions','visit']})[t.type];
  return `<div class="row2" style="align-items:flex-start">
<section class="card${R(0)}" style="flex:3 1 520px;overflow:hidden">
<form id="taskForm" style="display:flex;flex-wrap:wrap;gap:10px;padding:16px;border-bottom:1px solid var(--line)"><input class="inp" id="newTask" aria-label="New follow-up" placeholder="Add a follow-up… e.g. Call Simran about restock" style="flex:3 1 240px" autocomplete="off"><button class="btn" type="submit">${I('plus', 15, 2.4)}Add</button></form>
${MT.length ? '' : `<div class="empty" style="padding:34px 16px">${I('today', 26)}<b style="display:block;margin:10px 0 4px">No follow-ups yet</b><span class="sub">Tap <b>Add</b> — say what to do, for which customer, when, and who will do it.</span></div>`}${groups.map(g => { const ts = MT.filter(t => t.due === g[0]); if (!ts.length) return ''; return `<div style="padding:14px 14px 4px" class="hd"><b style="font-size:13px;color:${g[0] === 'overdue' ? 'var(--bad)' : 'var(--soft)'}">${g[1]}</b><span class="sub">${ts.filter(t => !t.done).length} left</span></div>
${ts.map(t => { const b = btnFor(t); return `<div class="task ${t.done ? 'done' : ''}"><button class="check ${t.done ? 'on' : ''}" data-act="toggleTask" data-arg="${esc(t.id)}" aria-label="${t.done ? 'Mark not done' : 'Mark done'}">${t.done ? `<span style="color:#052E16">${I('check', 14, 3)}</span>` : ''}</button>${icoBox(t.type === 'task' ? 'today' : t.type, 30)}<div style="flex:1"><div class="tt">${esc(t.title)}</div><span class="sub">${esc(t.when)}${t.cust && cust(t.cust) ? ' · ' + esc(cust(t.cust).name) : ''}${t.to && isOwner() ? ` · <span class="chip neu" style="padding:1px 8px;font-size:11px">${I('team', 11)} ${esc(t.toName || 'Staff')}</span>` : ''}${t.by && !isOwner() ? ' · from ' + esc(t.by) : ''}</span></div>${b && !t.done ? `<button class="ghost sm icon-s" data-act="doTask" data-arg="${esc(t.id)}" aria-label="${b[0]}">${I(b[1], 14)}<span class="hide-s">${b[0]}</span></button>` : ''}</div>`; }).join('')}`; }).join('')}
</section>
<div style="flex:2 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="card pad${R(80)}" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">${ring(done, todays.length, 120, 'done today')}<div style="flex:1 1 140px"><div class="big">${done} of ${todays.length}</div><p class="sub" style="margin:6px 0 12px">today’s follow-ups done</p>${AUTH || S.empty ? '' : `<span class="chip hotc">${I('deals', 13)} 12-day streak</span>`}</div></section>
<section class="card pad${R(140)}" style="display:flex;flex-direction:column;gap:12px"><h2>Calls to make</h2>
${calls.length ? calls.map(c => `<div class="who"><span class="av" style="${avS(c.av)}">${esc(c.ini)}</span><div style="flex:1;min-width:0"><b style="font-size:13px">${esc(c.name)}</b><small>${esc(c.phone || '')}</small></div><button class="ghost sm" data-act="callBack" data-arg="${esc(c.id)}">${I('call', 14)} Call</button></div>`).join('') : `<p class="sub" style="margin:0;font-size:13px">No calls due today. Add a follow-up with <b>Call</b> and a customer — it shows up here.</p>`}</section>
<section class="card pad${R(200)}"><h2>How it works</h2><p class="sub" style="font-size:13px;margin:8px 0 0;color:var(--mute)">When a chat or ${esc(T().one.toLowerCase())} goes quiet for 2 days, a follow-up lands here by itself. Tick it when it's done.</p></section>
</div></div>`;
};
function inboxList() { return convosLive().filter(c => S.itab === 'all' || c.ch === S.itab || (S.itab === 'mine' && c.owner === 'You') || (S.itab === 'unassigned' && c.owner === 'Unassigned')).map(c => convRow(c, 'isel', c.id === S.isel)).join('') || '<div class="empty">Nothing here</div>'; }
function inboxThread() {
  const c = S.convos.find(x => x.id === S.isel) || convosLive()[0]; if (!c) return '<div class="empty" style="margin:auto">No conversations</div>';
  S.isel = c.id; const p = convPerson(c);
  const lastOrd = c.cust ? S.orders.find(o => o.cust === c.cust) : null;
  const qr = [['Price list', 'Here is our latest price list: yourbusiness.in/prices'], ...(T().hasOrders ? [['Tracking link', lastOrd && lastOrd.awb ? `Your order ${lastOrd.id} is on the way with ${lastOrd.courier}. Tracking number: ${lastOrd.awb}` : lastOrd ? `Your order ${lastOrd.id} will be dispatched soon — I’ll send tracking as soon as it leaves.` : 'Your order will be dispatched soon — I’ll send tracking as soon as it leaves.']] : []), ['Payment link', 'You can pay here by UPI or card: rzp.io/l/yourstore'], ['Thank you', 'Thank you for choosing us! 🙏']];
  return `<div class="hd" style="padding:12px 16px;border-bottom:1px solid #1C1C20;gap:10px"><button class="ib m-only" data-act="ithBack" aria-label="Back to chats" style="width:40px;height:40px">${I('back', 16, 2)}</button><div class="who" style="flex:1"><span class="av" style="${avS(p.av)};width:40px;height:40px">${esc(p.ini)}</span><div><b class="clip" style="font-size:15px;display:block">${esc(p.name)}</b><small class="clip">${esc(p.handle)}</small></div></div>
  <div style="display:flex;gap:8px;align-items:center"><span class="chip ${chipCls(c.ch)} hide-s">${CH[c.ch]}</span><select class="inp" style="height:38px;font-size:13px;width:auto" data-assign="${esc(c.id)}" aria-label="Assign to">${opt(['You','Anjali','Ravi','Karan','Unassigned'], c.owner)}</select>${c.cust ? `<button class="ib m-only" data-act="openCust" data-arg="${c.cust}" aria-label="Customer details" style="width:38px;height:38px">${I('info', 16)}</button>` : ''}</div></div>
  ${c.ch === 'mail' ? `<div style="padding:14px 20px 0;font-size:15px;font-weight:600">${esc(c.subject)}</div>` : ''}
  <div class="msgs" style="padding:18px;min-height:320px">${msgsHTML(c)}</div>
  <div class="qr">${qr.map(q => `<button class="ghost sm" data-act="quick" data-arg="${esc(q[1])}">${q[0]}</button>`).join('')}</div>
  <div class="compose" style="border:0;padding:12px 16px 18px"><input class="inp" data-draft="${esc(c.id)}" aria-label="Write a reply" placeholder="Reply on ${CH[c.ch]}…" value="${esc(S.drafts[c.id] || '')}"><button class="btn" data-act="send" data-arg="${esc(c.id)}" style="width:auto;padding:0 16px">Send ${I('send', 15, 2)}</button></div>`;
}
function inboxSide() {
  const c = S.convos.find(x => x.id === S.isel); if (!c) return '';
  if (!c.cust) return `<h2>Not saved yet</h2><p class="sub" style="font-size:13px;margin:0">Save this contact to keep their chats, history and follow-ups in one place.</p><button class="btn sm" data-act="newDrawer" data-arg="customer" data-name="${esc(convPerson(c).name)}">Save as ${esc(T().cust.toLowerCase().replace(/s$/, ''))}</button><button class="ghost sm" data-act="newDrawer" data-arg="deal" data-name="${esc(convPerson(c).name)}">Create ${esc(T().one.toLowerCase())}</button>`;
  const k = cust(c.cust), sg = SEGT()[segOf(k)], os = S.orders.filter(o => o.cust === k.id).slice(0, 3);
  return `<div class="who"><span class="av" style="${avS(k.av)};width:44px;height:44px">${esc(k.ini)}</span><div><b style="font-size:15px">${esc(k.name)}</b><small>${esc(k.city)}</small></div></div>
  <span class="chip" style="align-self:flex-start;background:${sg.c}1A;color:${sg.c}">${sg.n}</span>
  <div class="stat3" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><span class="sub">Lifetime</span><b>${lakh(k.spent)}</b></div><div><span class="sub">Orders</span><b>${k.orders}</b></div></div>
  ${k.tags.length ? `<div style="display:flex;flex-wrap:wrap;gap:6px">${k.tags.map(t => `<span class="chip neu">${esc(t)}</span>`).join('')}</div>` : ''}
  ${T().hasOrders ? `<div><span class="sub" style="font-weight:500">Recent orders</span>${os.length ? os.map(o => `<div class="hd" style="font-size:13px;padding:8px 0;border-bottom:1px solid #1C1C20"><span class="clip">${esc(o.id)} · ${esc(o.items)}</span><b>${inr(o.amt)}</b></div>`).join('') : '<p class="sub" style="font-size:13px">No orders yet</p>'}</div><button class="btn sm" data-act="newDrawer" data-arg="order" data-cust="${esc(k.id)}">${I('plus', 14, 2.4)} Create order</button>` : ''}
  <button class="ghost sm" data-act="openCust" data-arg="${esc(k.id)}">Open full profile</button>`;
}
V.inbox = () => !['wa', 'ig', 'gmail'].some(c => S.conn[c]) ? `<section class="card pad${R(0)}" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:48px 20px">${icoBox('inbox', 52)}<h2 style="font-size:20px">Connect your chats</h2><p class="sub" style="margin:0;max-width:460px;font-size:14px">WhatsApp, Instagram and Gmail land here in one inbox your whole team can answer. Your WhatsApp Business app keeps working on your phone.</p><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn" data-act="appConnect" data-arg="wa">${I('wa', 15)} Connect WhatsApp</button><button class="ghost" data-act="appConnect" data-arg="ig">${I('ig', 15)} Instagram</button><button class="ghost" data-act="appConnect" data-arg="gmail">${I('mail', 15)} Gmail</button></div><button class="ghost sm" data-act="demo" data-arg="wa">${PLAYI} Watch how WhatsApp connects</button></section>` : `<div class="card ibx ${S.ith ? 'th' : ''}${R(0)}" id="ibx">
<div class="pane1"><div style="padding:12px;border-bottom:1px solid #1C1C20" class="scroll nobar"><div class="tabs">${[['all','All'],['mine','Mine'],['unassigned','Unassigned'],['wa','WhatsApp'],['ig','Instagram'],['mail','Gmail']].map(t => `<button class="tab ${S.itab === t[0] ? 'on' : ''}" data-act="itab" data-arg="${t[0]}">${t[1]}</button>`).join('')}</div></div><div class="list" id="ilist" style="max-height:700px">${inboxList()}</div></div>
<div class="pane2" id="ithread">${inboxThread()}</div>
<div class="pane3" id="iside">${inboxSide()}</div></div>
<p class="note">One shared inbox for the team: assign chats, tap a quick reply (Price list, Payment link…) to fill the box, and see the ${esc(W().custOne)}’s details on the right.</p>`;
function dealCard(d) {
  const lane = d.heat >= 70 ? '#FB923C' : d.heat >= 40 ? '#FBBF24' : '#93C5FD';
  const ch = ['wa','ig','mail','call'].includes(d.src) ? d.src : d.src === 'web' ? 'mail' : 'call';
  const act = {wa:'WhatsApp', ig:'Instagram', mail:'Email', call:'Call'}[ch];
  if (d.state) return `<div class="deal done-card pop"><div class="hd"><b style="font-size:14px">${esc(d.name)}</b><b>${lakh(d.value)}</b></div><div class="hd"><span class="chip ${d.state === 'won' ? 'ok' : 'neu'}">${d.state === 'won' ? I('check', 12, 3) + ' ' + esc(W().winDone) : 'Lost · ' + esc(d.reason || '')}</span><span class="sub">Undo from the message below</span></div></div>`;
  return `<div class="deal ${d.fresh ? 'pop' : ''}">
  <div class="hd" style="align-items:flex-start"><div style="min-width:0"><b class="wrap" style="font-size:14.5px">${esc(d.name)}</b><div class="sub wrap" style="font-size:12.5px;color:var(--mute)">${esc(d.what)}</div></div><b style="font-size:14.5px;flex:none">${lakh(d.value)}</b></div>
  <div style="display:flex;flex-direction:column;gap:6px"><div class="hd sub"><span style="display:flex;align-items:center;gap:5px">Chance of a yes <button class="qmark" data-act="heatInfo" aria-label="How is this worked out?">${I('info', 13)}</button></span><b style="color:${lane}">${d.heat}%</b></div><div class="heat"><i style="width:${d.heat}%;background:${lane}"></i></div></div>
  <div style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--soft)">${I('chev', 13, 2)} <span class="wrap">Next: ${esc(d.step)}</span></div>
  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span class="chip ${chipCls(d.src)}">${CH[d.src] || 'Website'}</span>${d.idle >= 5 ? `<span class="cold">${I('snow', 13)} ${d.idle} days quiet</span>` : `<span class="sub">${ago(d.idle)} · ${esc(d.owner)}</span>`}</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="ghost sm" data-act="dealPing" data-arg="${esc(d.id)}">${I(ch, 14)} ${act}</button><button class="btn sm green" data-act="dealWin" data-arg="${esc(d.id)}">${I('check', 14, 2.6)} ${esc(WIN[S.biz])}</button><button class="ghost sm" data-act="dealClose" data-arg="${esc(d.id)}">Mark lost</button><button class="ghost sm icon" data-act="dealDel" data-arg="${esc(d.id)}" aria-label="Delete" title="Delete">${I('bin', 14)}</button></div></div>`;
}
V.deals = () => {
  const t = T(), list = S.deals.filter(d => S.dtab === 'all' || (S.dtab === 'mine' && d.owner === 'You') || (S.dtab === 'cold' && d.idle >= 5));
  const lanes = [['Hot', 'Likely to say yes this week', d => d.heat >= 70, '#FB923C'], ['Warm', 'Interested, needs a push', d => d.heat >= 40 && d.heat < 70, '#FBBF24'], ['Cold', 'Early, or slipping away', d => d.heat < 40, '#93C5FD']];
  const dl2 = dealsLive(), open = dl2.reduce((a, d) => a + d.value, 0), fc = dl2.reduce((a, d) => a + d.value * d.heat / 100, 0);
  return `<div class="grid kpis">
${kpi('Open value', lakh(open), dl2.length + ' open', 'neu', 'Total value of open ' + W().dealsLc, 0)}
${kpi('Likely to come in', lakh(fc), 'Estimate', 'ok', 'Value × chance of a yes', 60)}
${kpi('Won this month', lakh(S.wonMonth), S.empty ? '—' : '↑ 22%', 'ok', 'Turned into ' + (S.biz === 'store' ? 'orders' : 'business'), 120)}
${kpi('Quiet 5+ days', coldDeals(), coldDeals() ? 'Follow up' : 'All good', coldDeals() ? 'bad' : 'ok', 'No reply from them', 180)}
</div>
<div class="hd" style="flex-wrap:wrap"><div class="tabs">${[['all','All'],['mine','Mine'],['cold','Quiet 5+ days']].map(x => `<button class="tab ${S.dtab === x[0] ? 'on' : ''}" data-act="dtab" data-arg="${x[0]}">${x[1]}</button>`).join('')}</div><button class="btn" data-act="newDrawer" data-arg="deal">${I('plus', 15, 2.4)} New ${esc(t.one.toLowerCase())}</button></div>
<div class="lanes">${lanes.map((l, i) => { const ds = list.filter(l[2]).sort((a, b) => b.heat - a.heat); return `<div class="lane${R(i * 70)}"><div class="hd" style="padding:2px 4px"><div style="display:flex;align-items:center;gap:8px"><span style="width:10px;height:10px;border-radius:50%;background:${l[3]};box-shadow:0 0 12px ${l[3]}"></span><b style="font-size:15px">${l[0]}</b><span class="chip neu">${ds.filter(d => !d.state).length}</span></div><b style="font-size:13px">${lakh(ds.filter(d => !d.state).reduce((a, d) => a + d.value, 0))}</b></div><span class="sub" style="padding:0 4px 4px">${l[1]}</span>${ds.map(dealCard).join('') || '<div class="empty" style="padding:20px">Nothing here</div>'}</div>`; }).join('')}</div>
<p class="note">No stages to drag around. Each one gets a "chance of a yes" from how fast they reply, how often you talk and the amount. Tap the channel button to follow up, or "${esc(WIN[S.biz])}" when they say yes.</p>`;
};
function custRows() {
  const q = S.cq.trim().toLowerCase();
  const qd = q.replace(/\D/g, '');
  const rows = S.customers.filter(c => (S.seg === 'all' || segOf(c) === S.seg) && (!q || (c.name + ' ' + c.city).toLowerCase().includes(q) || (qd.length > 2 && c.phone.replace(/\D/g, '').includes(qd)))).sort((a, b) => (b.fresh ? 1e12 : b.spent) - (a.fresh ? 1e12 : a.spent));
  return rows.map(c => { const s = SEGT()[segOf(c)]; return `<tr class="click ${c.fresh ? 'pop' : ''}" tabindex="0" data-act="openCust" data-arg="${esc(c.id)}"><td><div class="who"><span class="av" style="${avS(c.av)}">${esc(c.ini)}</span><div style="min-width:0"><span class="wrap" style="color:var(--ink)">${esc(c.name)}</span><small>${esc(c.city)} · ${esc(c.phone)}</small></div></div></td><td><span class="chip" style="background:${s.c}1A;color:${s.c}">${s.n}</span></td><td class="num">${c.orders}</td><td class="num" style="font-weight:600">${inr(c.spent)}</td><td style="color:${c.last > 45 ? 'var(--warn)' : 'var(--mute)'}">${c.orders ? ago(c.last) : '—'}</td><td><span class="chip ${chipCls(c.ch)}">${CH[c.ch]}</span></td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">No one matches</td></tr>';
}
V.customers = () => {
  const counts = {}; S.customers.forEach(c => { const s = segOf(c); counts[s] = (counts[s] || 0) + 1; });
  return `<div class="grid segs">
<button class="seg ${S.seg === 'all' ? 'on' : ''}${R(0)}" data-act="seg" data-arg="all"><span class="hd"><b>Everyone</b><span class="dot" style="background:#FAFAFA"></span></span><span class="big">${S.customers.length}</span><p>All your ${esc(W().custLc)}</p></button>
${Object.entries(SEGT()).map(([k, s], i) => `<button class="seg ${S.seg === k ? 'on' : ''}${R(40 + i * 40)}" data-act="seg" data-arg="${k}"><span class="hd"><b>${s.n}</b><span class="dot" style="background:${s.c}"></span></span><span class="big">${counts[k] || 0}</span><p>${s.hint} · <span style="color:var(--soft)">${s.act}</span></p></button>`).join('')}
</div>
<div class="hd" style="flex-wrap:wrap"><label class="sbtn" style="flex:1 1 260px;max-width:420px;background:#0C0C0E;height:44px">${I('search', 16)}<input id="cq" aria-label="Search" placeholder="Search name, city or phone…" value="${esc(S.cq)}" style="flex:1;border:0;background:none;outline:none;font-size:16px;color:var(--ink)"></label>
<div style="display:flex;gap:8px;flex-wrap:wrap">${S.seg !== 'all' ? `<button class="ghost" data-act="campaignFor" data-arg="${S.seg}">${I('campaigns', 15)} Message these ${counts[S.seg] || 0}</button>` : ''}<button class="ghost" data-act="impOpen">${I('doc', 15)} Import</button><button class="ghost" data-act="mergeOpen">${I('merge', 15)} Duplicates</button><button class="btn" data-act="newDrawer" data-arg="customer">${I('plus', 15, 2.4)} Add</button></div></div>
<section class="card${R(120)}" style="padding:8px"><div class="scroll"><table class="stack"><thead><tr><th style="width:30%">Name</th><th>Group</th><th class="num">${PK() ? PK().custWord.visits : 'Orders'}</th><th class="num">${PK() ? PK().custWord.spent : 'Spent'}</th><th>${PK() ? PK().custWord.last : 'Last order'}</th><th>Came from</th></tr></thead><tbody id="ctb">${custRows()}</tbody></table></div></section>
<p class="note">Groups update by themselves from how recently, how often and how much each person ${S.biz === 'store' ? 'buys' : 'comes back'}. Tap anyone to see their history.</p>`;
};
const dayAge = d => { if (/^\d{4}-\d{2}-\d{2}$/.test(String(d || ''))) { const a = new Date(d + 'T12:00:00'), b = new Date(today() + 'T12:00:00'); return Math.max(0, Math.round((b - a) / 864e5)); } return d === 'Today' ? 0 : d === 'Yesterday' ? 1 : Math.max(0, 20 - (parseInt(d, 10) || 20)); };
const lateOf = o => { if (S.gone[o.id]) return null; const a = dayAge(o.date), dd = a + (a === 1 ? ' day' : ' days'); return o.status === 'confirm' && a >= 1 ? 'Not confirmed for ' + dd : o.status === 'packing' && a >= 2 ? 'Waiting ' + dd + ' to dispatch' : o.status === 'shipped' && a >= 5 ? 'On the way for ' + dd : null; };
const lateOrders = () => T().hasOrders ? S.orders.filter(lateOf) : [];
const OST = () => S.biz === 'store' ? {confirm:['COD to confirm','warn'], packing:['To dispatch','neu'], shipped:['On the way','c-mail'], delivered:['Delivered','ok'], rto:['Came back (RTO)','bad'], returned:['Returned','bad'], cancelled:['Cancelled','neu']} : {confirm:['To confirm','warn'], packing:['To dispatch','neu'], shipped:['On the way','c-mail'], delivered:['Delivered','ok'], cancelled:['Cancelled','neu']};
const FLOW = () => [['confirm', S.biz === 'store' ? 'Confirm' : 'Check & confirm', S.biz === 'store' ? 'COD needs a yes' : 'Rate, quantity, credit'], ['packing', S.biz === 'store' ? 'Pack & dispatch' : 'Load & dispatch', S.biz === 'store' ? 'Hand to courier' : 'Hand over to transport'], ['shipped', 'On the way', byTruck() ? 'With the transporter' : 'With the courier'], ['delivered', 'Delivered', 'All done']];
const ordRows = tab => tab === 'late' ? S.orders.filter(lateOf) : tab === 'returns' ? S.orders.filter(o => o.status === 'rto' || o.status === 'returned' || o.status === 'cancelled') : S.orders.filter(o => o.status === tab);
const flushGone = () => { Object.keys(S.gone).forEach(id => { if (S.gone[id] === 'Cancelled') { const o = S.orders.find(x => x.id === id); if (o) o.status = 'cancelled'; } }); S.gone = {}; };
const COURIERS = ['Delhivery (best value)', 'Bluedart (fastest)', 'Xpressbees', 'Ecom Express', 'India Post', 'Own delivery'];
const TRUCKS = ['Own truck', 'Transporter (LR)', 'Tempo / pickup', 'Customer collects'];
const byTruck = () => ['whole', 'mfg'].includes(S.biz);
function orderAct(o) {
  if (S.gone[o.id]) return `<span class="chip ${S.gone[o.id] === 'Confirmed' ? 'ok' : 'neu'}">${esc(S.gone[o.id])}</span>`;
  const store = S.biz === 'store';
  return ({
    confirm: (o.asked ? '<span class="chip warn">Asked · waiting</span>' : `<button class="ghost sm" data-act="ordAsk" data-arg="${esc(o.id)}">${I('wa', 14)} Ask</button>`) + ` <button class="btn sm green" data-act="ordConfirm" data-arg="${esc(o.id)}">${I('check', 14, 2.6)} Confirm</button> <button class="ghost sm icon-only" data-act="ordCancel" data-arg="${esc(o.id)}" aria-label="Cancel order ${esc(o.id)}" title="Cancel order">${I('x', 14, 2)}</button>`,
    packing: `<button class="ghost sm" data-act="label" data-arg="${esc(o.id)}">${I('doc', 14)} ${byTruck() ? 'Challan' : 'Label'}</button> <button class="btn sm" data-act="dispatch" data-arg="${esc(o.id)}">Dispatch ${I('chev', 14, 2.4)}</button>`,
    shipped: `<button class="ghost sm" data-act="openOrder" data-arg="${esc(o.id)}">${I('visit', 14)} Track</button> <button class="ghost sm" data-act="ordDeliver" data-arg="${esc(o.id)}">${I('check', 14, 2.4)} Delivered</button>`,
    delivered: o.rvAsked ? '<span class="chip ok">Review asked</span>' : `<button class="ghost sm" data-act="askRv" data-arg="${esc(o.id)}">Ask review</button>`,
    rto: REAL() && !S.int.ship ? `<button class="ghost sm" data-act="chatWith" data-arg="${o.cust || ''}">${I('wa', 14)} Call customer</button>` : `<button class="ghost sm" data-act="toast" data-arg="Re-delivery requested with the courier">Try again</button>`,
    returned: REAL() ? '<span class="chip neu">Refund in your bank / UPI app</span>' : `<button class="ghost sm" data-act="toast" data-arg="Refund started">Refund</button>`,
    cancelled: '<span class="chip neu">Cancelled</span>'
  })[o.status] || '';
}
const TABTIP = {
  confirm: s => s === 'store' ? 'New cash-on-delivery orders. Get a "yes" on WhatsApp first, then confirm. Fake orders get stopped here.' : 'Check rate, quantity and the dealer\'s credit limit, then confirm.',
  packing: s => ['whole', 'mfg'].includes(s) ? 'Load the goods, then tap Dispatch and add the truck, LR and e-way bill. Tick several to dispatch together.' : 'Pack the parcel, print the label, then tap Dispatch and pick the courier. Tick several to dispatch together.',
  shipped: s => ['whole', 'mfg'].includes(s) ? 'Goods on the way with your transporter. Mark delivered when the dealer confirms.' : S.int.ship ? 'The courier updates these by itself. Tap Track to see where a parcel is.' : 'Mark delivered when the customer has it. With a courier app connected, these update by themselves.',
  delivered: () => 'Done. Ask happy customers for a review with one tap.',
  late: () => 'Shows up here by itself: not confirmed in 1 day, not dispatched in 2 days, or on the way for 5+ days.',
  returns: () => 'RTO = the courier brought it back because nobody took it. Returned = the customer sent it back. Cancelled orders are kept here too.'
};
V.orders = () => {
  const store = S.biz === 'store', tab = S.otab, rows = ordRows(tab), late = lateOrders().length, st = OST();
  const selectable = tab === 'confirm' || tab === 'packing';
  const sel = selectable ? rows.filter(o => S.osel[o.id] && !S.gone[o.id]).map(o => o.id) : [];
  const allSel = selectable && rows.length && rows.every(o => S.osel[o.id] || S.gone[o.id]);
  const waiting = rows.filter(o => o.status === 'confirm' && !o.asked && !S.gone[o.id]).length;
  return `<div class="flow${R(0)}">${FLOW().map((f, i) => `<button class="fstep ${tab === f[0] ? 'on' : ''}" data-act="otab" data-arg="${f[0]}"><span class="fn">${i + 1}</span><span class="ft"><b>${f[1]}</b><small>${f[2]}</small></span><span class="fc">${ordRows(f[0]).length}</span></button>${i < 3 ? `<span class="farrow">${I('chev', 16, 2)}</span>` : ''}`).join('')}</div>
<div class="hd${R(60)}" style="flex-wrap:wrap;gap:10px"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="fpill ${tab === 'late' ? 'on' : ''} ${late ? 'bad' : ''}" data-act="otab" data-arg="late">${I('info', 15, 2)} Late <b>${late}</b></button>${store ? `<button class="fpill ${tab === 'returns' ? 'on' : ''}" data-act="otab" data-arg="returns">${I('undo', 15)} Returns <b>${ordRows('returns').length}</b></button>` : ''}</div>
<div style="display:flex;gap:8px"><button class="ghost" data-act="help" data-arg="orders">${I('info', 15)} How it works</button><button class="btn" data-act="newDrawer" data-arg="order">${I('plus', 15, 2.4)} New order</button></div></div>
<section class="card tipbar${R(100)} ${tab === 'late' && late ? 'warnb' : ''}">${icoBox(tab === 'confirm' ? 'wa' : tab === 'late' ? 'today' : tab === 'shipped' ? 'visit' : 'orders', 34)}<p>${esc(TABTIP[tab](S.biz))}</p>
${tab === 'confirm' && waiting ? `<button class="btn sm" data-act="codAll">${I('wa', 15)} Ask all ${waiting} on WhatsApp</button>` : ''}
${tab === 'confirm' && store && !S.int.ship ? `<button class="ghost sm" data-act="intHelp" data-arg="ship">See RTO risk</button>` : ''}${tab === 'packing' && rows.filter(o => !S.gone[o.id]).length ? `<button class="btn sm" data-act="dispatch" data-arg="${rows.filter(o => !S.gone[o.id]).map(o => o.id).join(',')}">Dispatch all ${rows.filter(o => !S.gone[o.id]).length}</button>` : ''}</section>
${sel.length ? `<div class="bulk pop"><b>${sel.length} selected</b><button class="ghost sm" data-act="oselClear">Clear</button><span style="flex:1"></span>${tab === 'confirm' ? `<button class="btn sm green" data-act="bulkConfirm" data-arg="${sel.join(',')}">${I('check', 14, 2.6)} Confirm ${sel.length}</button>` : `<button class="btn sm" data-act="dispatch" data-arg="${sel.join(',')}">Dispatch ${sel.length} ${I('chev', 14, 2.4)}</button>`}</div>` : ''}
<section class="card${R(140)}" style="padding:8px"><div class="scroll"><table class="stack otable"><thead><tr>${selectable ? `<th class="cbh"><button class="check ${allSel ? 'on' : ''}" data-act="oselAll" aria-label="Select all">${allSel ? `<span style="color:#052E16">${I('check', 13, 3)}</span>` : ''}</button></th>` : ''}<th>Order</th><th>Customer</th><th>Items</th><th class="num">Amount</th><th>Payment</th><th>${tab === 'shipped' ? 'Courier' : 'Placed'}</th><th>Next step</th></tr></thead><tbody>
${rows.map(o => { const lt = lateOf(o); return `<tr class="click ${o.fresh ? 'pop' : ''} ${S.gone[o.id] ? 'faded' : ''} ${S.osel[o.id] ? 'selrow' : ''}" tabindex="0" data-act="openOrder" data-arg="${esc(o.id)}">${selectable ? `<td class="cbc acts"><button class="check ${S.osel[o.id] ? 'on' : ''}" data-act="osel" data-arg="${esc(o.id)}" aria-label="Select ${esc(o.id)}">${S.osel[o.id] ? `<span style="color:#052E16">${I('check', 13, 3)}</span>` : ''}</button></td>` : ''}<td style="font-weight:600;color:var(--ink)">${esc(o.id)}${S.int.shopify && (cust(o.cust).ch === 'web' || o.shop) ? ' <span class="src-chip">Shopify</span>' : ''}${S.int.ship && o.status === 'confirm' && rtoRisk(o) ? `<span class="risk-chip rk-${rtoRisk(o)[1]}">RTO risk: ${rtoRisk(o)[0]}</span>` : ''}${lt ? `<span class="late-chip">${I('info', 12, 2.4)} ${esc(lt)}</span>` : ''}</td><td>${esc(ordName(o))}</td><td style="color:var(--mute)" class="wrap">${esc(o.items)}</td><td class="num" style="font-weight:600">${inr(o.amt)}</td><td><span class="chip ${o.pay === 'COD' ? 'warn' : o.pay.startsWith('Credit') ? 'c-mail' : 'ok'}">${esc(o.pay)}</span></td><td style="color:var(--mute)">${tab === 'shipped' ? esc(o.courier) + (o.awb ? `<small class="sub" style="display:block">${esc(o.awb)}</small>` : '') : esc(dlab(o.date))}${tab === 'late' ? `<small class="sub" style="display:block">${st[o.status][0]}</small>` : ''}</td><td class="acts">${orderAct(o)}</td></tr>`; }).join('') || `<tr><td colspan="8" class="empty">${tab === 'late' ? 'Nothing late. Great work.' : 'All clear here'}</td></tr>`}
</tbody></table></div></section>
<p class="note">Tap any order to see its full journey.</p>`;
};
const SPDEF = {
  realty:{today:[['Confirm on WhatsApp', 'today', 'Confirmation sent on WhatsApp'], ['Visited', 'done', 'Marked visited · feedback form sent']], upcoming:[['Send reminder', null, 'Reminder sent on WhatsApp'], ['Move to today', 'today', 'Moved to today']], done:[['Send booking form', null, 'Booking form sent on WhatsApp']], noshow:[['Reschedule', 'upcoming', 'New time sent on WhatsApp']], pay:[['Send reminder', null, 'Reminder + UPI link sent on WhatsApp'], ['Mark received', 'paid', 'Payment recorded · receipt sent on WhatsApp']], paid:[['Send receipt again', null, 'Receipt sent again on WhatsApp']]},
  edu:{due:[['Remind parent', null, 'Reminder sent to parent on WhatsApp'], ['Mark paid', 'paid', 'Payment recorded · receipt ready']], overdue:[['Remind parent', null, 'Reminder sent to parent on WhatsApp'], ['Mark paid', 'paid', 'Payment recorded · receipt ready']], paid:[['Send receipt', null, 'Receipt sent on WhatsApp']]},
  clinic:{today:[['Confirm on WhatsApp', 'today', 'Confirmation sent on WhatsApp'], ['Check in', 'done', 'Checked in · doctor notified']], tomorrow:[['Confirm on WhatsApp', 'tomorrow', 'Confirmation sent on WhatsApp']], recall:[['Send booking link', null, 'Booking link sent on WhatsApp'], ['Booked', 'tomorrow', 'Booked for tomorrow']], done:[['Book follow-up', 'tomorrow', 'Follow-up booked for tomorrow']]},
  whole:{overdue:[['Send reminder', null, 'Ledger + reminder sent on WhatsApp'], ['Record payment', 'clear', 'Payment recorded · ledger updated']], due:[['Send ledger', null, 'Ledger sent on WhatsApp'], ['Record payment', 'clear', 'Payment recorded · ledger updated']], clear:[['Send thank-you', null, 'Thank-you and ledger sent on WhatsApp']]},
  services:{active:[['Share preview', null, 'Preview link sent'], ['Delivered', 'done', 'Marked delivered · invoice ready']], risk:[['Tell client', null, 'Update sent to client'], ['Mark on track', 'active', 'Moved back to on track']], renew:[['Book review call', null, 'Review call booked'], ['Renewed', 'active', 'Renewed for 12 months']], done:[['Send invoice', null, 'Invoice sent on WhatsApp']]},
  mfg:{prod:[['Tell buyer', null, 'Update sent with the new date'], ['Mark ready', 'ready', 'Moved to ready for dispatch']], ready:[['E-way bill', null, 'E-way bill created'], ['Dispatch', 'sent', 'Dispatched · LR (lorry receipt) number sent on WhatsApp']], sent:[['Ask for feedback', null, 'Feedback request sent on WhatsApp']]},
  travel:{soon:[['Send itinerary', null, 'Itinerary sent on WhatsApp'], ['Completed', 'done', 'Trip marked completed']], due:[['Payment link', null, 'UPI payment link sent'], ['Mark paid', 'soon', 'Payment recorded · vouchers sent']], docs:[['Ask on WhatsApp', null, 'Document request sent'], ['Received', 'soon', 'Documents marked received']], done:[['Ask for a review', null, 'Review request sent on WhatsApp']]}
};
const SPCELL = {
  edu:{paid:r => { r.c[2] = 'Paid · 20 Dec'; }},
  clinic:{recall:r => { r.c[2] = 'Rebook'; }},
  whole:{clear:r => { r.c[2] = '₹0'; r.c[3] = 'Cleared today'; }},
  services:{done:r => { r.c[2] = '100% done'; }},
  mfg:{sent:r => { r.c[2] = 'Sent today'; }},
  travel:{soon:(r, from) => { if (from === 'due') r.c[3] = 'Paid'; if (from === 'docs') r.c[3] = 'Docs received'; }}
};
function spRows() {
  const sp = T().sp;
  const rows = S.sp.filter(r => r.t === S.sptab);
  return rows.map(r => { const ch = r.chip || sp.chip[r.t]; return `<tr class="${r.fresh ? 'pop' : ''}">${r.c.map((x, i) => `<td${i === 0 ? ' style="color:var(--ink);font-weight:500"' : ''} class="wrap">${esc(x)}</td>`).join('')}<td><span class="chip ${ch[1]}">${esc(ch[0])}</span></td><td class="acts">${r.a.map((a, i) => a[3] ? `<span class="chip ok">${I('check', 11, 3)} ${esc(a[2].split(' · ')[0])}</span>` : `<button class="${i === r.a.length - 1 && a[1] ? 'btn sm' : 'ghost sm'}" data-act="spAct" data-arg="${esc(r.id)}" data-i="${i}">${esc(a[0])}</button>`).join(' ')}</td></tr>`; }).join('') || `<tr><td colspan="${sp.cols.length + 2}" class="empty">Nothing here right now — rows move here by themselves as you work.</td></tr>`;
}
V.special = () => {
  const t = T(), sp = t.sp, n = k => S.sp.filter(r => r.t === k).length;
  const live = LIVE();
  return `<div class="grid kpis">${sp.kpis.map(live).map((k, i) => kpi(k[0], k[1], k[2], k[3], k[4], i * 60)).join('')}</div>
<div class="scroll nobar"><div class="tabs">${sp.tabs.map(x => `<button class="tab ${S.sptab === x[0] ? 'on' : ''}" data-act="sptab" data-arg="${x[0]}">${x[1]}<b>${n(x[0])}</b></button>`).join('')}</div></div>
<section class="card${R(240)}" style="padding:8px"><div class="scroll"><table class="stack"><thead><tr>${((sp.colsBy && sp.colsBy[S.sptab]) || sp.cols).map(c => `<th>${c}</th>`).join('')}<th>Status</th><th>Action</th></tr></thead><tbody id="sptb">${spRows()}</tbody></table></div></section>
<p class="note">Made for ${esc(t.name.toLowerCase())}: ${esc(t.why.charAt(0).toLowerCase() + t.why.slice(1))}.</p>`;
};
function prodRows() {
  const q = S.pq.trim().toLowerCase(), cols = T().itemCols;
  const rows = S.products.filter(p => (S.pcat === 'All' || p.cat === S.pcat) && (!q || (p.name + ' ' + (p.sku || '')).toLowerCase().includes(q)));
  return rows.map((p, i) => {
    const st = p.st || (p.stock <= 0 ? ['Out of stock','bad'] : p.stock < 15 ? ['Low stock','warn'] : ['In stock','ok']);
    const c2 = p.col2 != null ? esc(p.col2) : (p.price > 0 && p.cost != null ? `<span style="color:${(p.price - p.cost) / p.price >= .5 ? 'var(--ok)' : 'var(--soft)'}">${Math.round((p.price - p.cost) / p.price * 100)}%</span>` : '—');
    return `<tr class="click ${p.fresh ? 'pop' : ''}" tabindex="0" data-act="editProduct" data-arg="${S.products.indexOf(p)}"><td><div class="who"><span class="ico" style="background:#1C1C20;border:1px solid #26262B;color:var(--mute);width:36px;height:36px">${I('products', 16)}</span><div style="min-width:0"><span class="wrap" style="color:var(--ink);font-weight:500">${esc(p.name)}</span><small>${esc(p.cat)}${p.sku ? ' · ' + esc(p.sku) : ''}${p.gst != null ? ' · GST ' + p.gst + '%' : ''}</small></div></div></td><td class="num" style="font-weight:600">${inr(p.price)}</td><td class="num">${c2}</td><td class="num">${p.stock}</td><td><span class="chip ${st[1]}">${esc(st[0])}</span></td><td class="num" style="color:var(--soft)">${p.sold}</td></tr>`;
  }).join('') || '<tr><td colspan="6" class="empty">No match</td></tr>';
}
V.products = () => {
  const t = T(), cols = t.itemCols, cats = ['All', ...new Set(S.products.map(p => p.cat))].slice(0, 9);
  return `<div class="hd" style="flex-wrap:wrap"><label class="sbtn" style="flex:1 1 260px;max-width:420px;background:#0C0C0E;height:44px">${I('search', 16)}<input id="pq" aria-label="Search" placeholder="Search name or code…" value="${esc(S.pq)}" style="flex:1;border:0;background:none;outline:none;font-size:16px;color:var(--ink)"></label><button class="btn" data-act="newDrawer" data-arg="product">${I('plus', 15, 2.4)} Add ${esc(t.ione.toLowerCase())}</button></div>
<div class="scroll nobar"><div class="tabs">${cats.map(c => `<button class="tab ${S.pcat === c ? 'on' : ''}" data-act="pcat" data-arg="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
<section class="card${R(120)}" style="padding:8px"><div class="scroll"><table class="stack"><thead><tr><th style="width:36%">${esc(t.ione)}</th>${cols.map((c, i) => `<th class="${i === 3 ? '' : 'num'}">${esc(c)}</th>`).join('')}</tr></thead><tbody id="ptb">${prodRows()}</tbody></table></div></section>
<p class="note">Tap a row to edit price, stock, GST rate and HSN code. Sample data.</p>`;
};
const avS = v => /^background:#[0-9A-Fa-f]{3,8};color:#[0-9A-Fa-f]{3,8}$/.test(String(v || '')) ? v : 'background:#27272A;color:#FAFAFA';
const IST = {paid:['Paid','ok'], part:['Part paid','warn'], due:['Due','neu'], overdue:['Overdue','bad'], quote:['Quote sent','c-mail']};
V.billing = () => {
  const inv = S.invoices.filter(i => S.btab === 'quotes' ? i.status === 'quote' : i.status !== 'quote');
  const sum = st => S.invoices.filter(i => i.status === st).reduce((a, i) => a + i.amt, 0);
  const isQ = S.btab === 'quotes';
  return `<div class="grid kpis">
${kpi('Collected', lakh(collected()), 'This month', 'ok', 'Paid on invoices', 0)}
${kpi('Not due yet', lakh(S.invoices.filter(i => i.status === 'due' || i.status === 'part').reduce((a, i) => a + dueOf(i), 0)), 'On time', 'neu', 'Still within the due date', 60)}
${kpi('Overdue', lakh(S.invoices.filter(i => i.status === 'overdue').reduce((a, i) => a + dueOf(i), 0)), S.invoices.some(i => i.status === 'overdue') ? 'Chase' : 'None', S.invoices.some(i => i.status === 'overdue') ? 'bad' : 'ok', 'Past the due date', 120)}
${kpi('Quotes open', S.invoices.filter(i => i.status === 'quote').length, lakh(sum('quote')), 'c-mail', 'Waiting for a yes', 180)}
</div>
<div class="hd" style="flex-wrap:wrap"><div class="tabs"><button class="tab ${!isQ ? 'on' : ''}" data-act="btab" data-arg="invoices">Invoices</button><button class="tab ${isQ ? 'on' : ''}" data-act="btab" data-arg="quotes">Quotes</button></div><button class="btn" data-act="newDrawer" data-arg="${isQ ? 'quote' : 'invoice'}">${I('plus', 15, 2.4)} New ${isQ ? 'quote' : 'GST invoice'}</button></div>
<section class="card${R(200)}" style="padding:8px"><div class="scroll"><table class="stack"><thead><tr><th>Number</th><th>Customer</th><th>Date</th><th>Due date</th><th class="num">Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>
${inv.map(i => `<tr class="click ${i.fresh ? 'pop' : ''}" tabindex="0" data-act="invView" data-arg="${esc(i.id)}"><td style="font-weight:600;color:var(--ink)">${esc(i.id)}</td><td>${esc(i.custName || cust(i.cust).name)}</td><td style="color:var(--mute)">${esc(dlab(i.date))}</td><td style="color:${i.status === 'overdue' ? 'var(--bad)' : 'var(--mute)'}">${esc(i.due)}</td><td class="num" style="font-weight:600">${inr(i.amt)}${i.paidAmt && i.status !== 'paid' ? `<small class="sub" style="display:block">${inr(i.paidAmt)} paid · ${inr(dueOf(i))} left</small>` : ''}</td><td><span class="chip ${(IST[i.status] || IST.due)[1]}">${(IST[i.status] || IST.due)[0]}</span></td><td class="acts">${i.status === 'paid' ? `<button class="ghost sm" data-act="invShare" data-arg="${esc(i.id)}">${I('wa', 14)} Share</button>` : i.status === 'quote' ? `<button class="ghost sm" data-act="toast" data-arg="Quote shared on WhatsApp (demo)">${I('wa', 14)} Share</button> <button class="btn sm" data-act="quoteToInv" data-arg="${esc(i.id)}">Convert to invoice</button>` : `${i.linkSent ? '<span class="chip c-mail">Link sent</span>' : `<button class="ghost sm" data-act="payLink" data-arg="${esc(i.id)}">${I('link', 14)} ${S.int.razorpay ? 'Send pay link' : 'Pay link'}</button>`} <button class="btn sm" data-act="markPaid" data-arg="${esc(i.id)}">Record payment</button>`}</td></tr>`).join('') || '<tr><td colspan="7" class="empty">Nothing here yet</td></tr>'}
</tbody></table></div></section>
<p class="note">Invoices carry your GSTIN, HSN/SAC codes and the CGST/SGST or IGST split, numbered one after another.</p>`;
};
const FEST = () => ['Lohri', 'Lohri', 'Holi', 'Baisakhi', 'summer', 'summer', 'monsoon', 'Raksha Bandhan', 'Ganesh Chaturthi', 'Navratri', 'Diwali', 'New Year'][new Date().getMonth()];
const TPLS = () => { const f = FEST(); return ({
  store:[['Festival offer', `Hi {name}! 🎉 Our ${f} offer is live — 10% off for you till Sunday. Reply YES to see the collection.`], ['New arrivals', 'Hi {name}, new stock just landed. Want me to send you photos?'], ['We miss you', 'Hi {name}, it has been a while! Here is 15% off on your next order, just for you.'], ['Back in stock', 'Hi {name}, the item you asked about is back in stock. Shall I keep one for you?']],
  realty:[['New project', 'Hi {name}, bookings are open for our new project. Want the price list and floor plans on WhatsApp?'], ['Site visit', 'Hi {name}, shall we plan a site visit this weekend? Tell me a time that suits you.'], [`${f} offer`, `Hi {name}! Special ${f} booking offer this month — want the details?`], ['Payment reminder', 'Hi {name}, a gentle reminder that your next instalment is due soon. Reply if you need the bank details again.']],
  edu:[['New batch', 'Hi {name}, our new batch starts soon and seats are filling up. Want the timings and fee details?'], ['Fee reminder', 'Hi {name}, a gentle reminder that this month’s fee is due. Reply if you need the UPI link.'], ['Demo class', 'Hi {name}, come for a free demo class this week — which day suits you?'], ['Results', 'Hi {name}, our students did great this term! Ask me about next session’s admissions.']],
  clinic:[['Check-up reminder', 'Hi {name}, it’s time for your regular check-up. Shall I book a slot for you this week?'], ['Health camp', `Hi {name}, we’re holding a free check-up camp this ${f === 'summer' ? 'summer' : 'month'}. Want me to save a slot?`], ['Follow-up', 'Hi {name}, how are you feeling after your last visit? Reply if you’d like a follow-up appointment.'], ['Clinic timings', 'Hi {name}, our clinic timings have changed. Reply for the new timings or to book a visit.']],
  whole:[['Today’s rates', 'Hi {name}, sharing today’s rates. Reply with your requirement and I’ll confirm stock and delivery.'], ['New stock', 'Hi {name}, fresh stock has arrived. Want the rate list?'], ['Payment reminder', 'Hi {name}, a gentle reminder about the pending balance. Reply if you need the statement.'], [`${f} wishes`, `Hi {name}, warm ${f} wishes from all of us! Thank you for your business this year.`]],
  services:[['Follow-up', 'Hi {name}, just checking in on the proposal we shared. Any questions I can answer?'], ['New service', 'Hi {name}, we’ve started a new service that may help your business. Want a quick call to explain?'], ['Review request', 'Hi {name}, thank you for working with us! Could you leave us a short Google review? It helps a lot.'], [`${f} wishes`, `Hi {name}, warm ${f} wishes from our team!`]],
  mfg:[['Quote follow-up', 'Hi {name}, following up on the quotation we sent. Shall we go ahead, or should we revise anything?'], ['Capacity open', 'Hi {name}, we have production capacity open this month. Send your requirement for a quick quote.'], ['Dispatch update', 'Hi {name}, your order is ready for dispatch. Please confirm the delivery address and contact person.'], [`${f} wishes`, `Hi {name}, warm ${f} wishes from all of us. Thank you for your trust!`]],
  travel:[['New package', `Hi {name}, our ${f} holiday packages are out. Want the itinerary and price?`], ['Balance due', 'Hi {name}, a gentle reminder that the balance for your trip is due. Reply if you need the payment link.'], ['Documents', 'Hi {name}, please send your passport/ID copies so we can complete your booking.'], ['Welcome back', 'Hi {name}, hope you loved your last trip! Where would you like to go next?']]
})[S.biz] || []; };
V.campaigns = () => `<div class="grid kpis">
${kpi('Sales from campaigns', lakh(S.campaigns.reduce((a, c) => a + c.revenue, 0)), 'This month', 'ok', 'Orders that came from a message', 0)}
${kpi('Read rate', '88%', 'WhatsApp', 'ok', 'Most read within minutes', 60)}
${kpi('Replies', S.campaigns.reduce((a, c) => a + c.replies, 0), 'Chats', 'neu', 'Land in your inbox', 120)}
</div>
<div class="hd"><h2>Your campaigns</h2><button class="btn" data-act="newDrawer" data-arg="campaign">${I('plus', 15, 2.4)} New campaign</button></div>
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))">
${S.campaigns.map((c, i) => `<section class="card lift pad${R(140 + i * 50)} ${c.fresh ? 'pop' : ''}" style="display:flex;flex-direction:column;gap:14px"><div class="hd" style="align-items:flex-start"><div style="display:flex;gap:12px;min-width:0">${icoBox(c.ch)}<div style="min-width:0"><b class="wrap" style="font-size:14.5px">${esc(c.name)}</b><div class="sub">To ${esc(c.seg)} · ${esc(c.when)}</div></div></div><span class="chip ${c.status === 'Sent' ? 'ok' : c.status === 'Always on' ? 'c-mail' : c.status === 'Sending' ? 'c-mail' : 'warn'}">${esc(c.status)}</span></div>
<div class="stat3"><div><span class="sub">Sent</span><b>${c.sent}</b></div><div><span class="sub">Read</span><b>${c.read ? c.read + '%' : '—'}</b></div><div><span class="sub">Sales</span><b>${c.revenue ? lakh(c.revenue) : '—'}</b></div></div>
${c.ch === 'wa' ? `<span class="sub">${c.tpl === 'pending' ? '⏳ Template waiting for Meta approval' : '✓ Template approved by Meta'}</span>` : '<span class="sub">Instagram ad · people tap to chat on WhatsApp</span>'}</section>`).join('')}
</div>
<section class="card pad${R(320)}" style="display:flex;flex-direction:column;gap:10px"><h2>How sending works</h2>
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:12px">
${[['1','Write once','Pick a ready message or write your own. {name} becomes each person\'s name.'],['2','Meta approves it','WhatsApp checks every bulk message once. Usually minutes, sometimes a day.'],['3','Sent from your number','Goes out from your WhatsApp Business number. Only to people who agreed to hear from you.'],['4','Replies land in Inbox','Every reply is a chat your team can answer. Sales are tracked back to the campaign.']].map(s => `<div class="insight"><span class="medal" style="background:#1E1E23">${s[0]}</span><div><b style="font-size:13.5px">${s[1]}</b><p class="sub" style="margin:4px 0 0;font-size:12.5px">${s[2]}</p></div></div>`).join('')}</div>
<p class="note">Meta charges per marketing message delivered, and limits how many marketing messages one person gets. Instagram does not allow bulk DMs — use an Instagram ad that opens a WhatsApp chat instead.</p></section>`;
const WEB = {vis:[388,412,401,455,520,610,574,430,446,468,492,560,655,603,472,489,505,533,598,702,661,498,512,530,571,622,735,690,447,486], today:486, live:14};
const WSUM = WEB.vis.reduce((a, b) => a + b, 0);
function webChart() {
  const v = WEB.vis, W = 600, H = 150, mx = Math.max(...v) * 1.1, n = v.length;
  const p = v.map((y, i) => [i * W / (n - 1), H - y / mx * H]);
  let d = `M${p[0][0]} ${p[0][1].toFixed(1)}`; for (let i = 1; i < n; i++) { const a = p[i - 1], b = p[i], cx = (a[0] + b[0]) / 2; d += ` C${cx} ${a[1].toFixed(1)} ${cx} ${b[1].toFixed(1)} ${b[0]} ${b[1].toFixed(1)}`; }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:150px;display:block" role="img" aria-label="Visitors per day, last 30 days"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4B5FD" stop-opacity=".28"/><stop offset="1" stop-color="#C4B5FD" stop-opacity="0"/></linearGradient></defs><path d="M0 ${H*.33}H${W}M0 ${H*.66}H${W}" stroke="#1F1F24" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/><path d="${d} L${W} ${H} L0 ${H}Z" fill="url(#wg)"/><path class="${animOn ? 'line' : ''}" d="${d}" fill="none" stroke="#C4B5FD" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
const PLAYI = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>';
const qm = k => `<button class="qmark" data-act="explain" data-arg="${k}" aria-label="What does this mean?">?</button>`;
const EXPL = {
  visitors:['Visitors', 'Different people who opened your website. If one person comes 3 times in a day, they count once.'],
  live:['On your site now', 'People who had your website open in the last 30 minutes.'],
  get conv() { return [S.biz === 'store' ? 'Bought after visiting' : 'Enquired after visiting', 'Out of every 100 visitors, how many placed an order or sent an enquiry. If this goes up, your website is doing its job.']; },
  time:['Time on site', 'How long people stay on average. Longer usually means they like what they see.'],
  sources:['Where visitors come from', 'What people clicked before landing on your site: a Google search, an Instagram post, a WhatsApp link you shared, or typing your address directly (Direct).'],
  pages:['Most visited pages', 'The pages people opened most. If an item gets many views but few sales, check its price and photos.'],
  get funnel() { return [S.biz === 'store' ? 'From visit to purchase' : 'From visit to enquiry', 'Each step shows how many people moved ahead. The biggest drop is where you lose buyers — fix that step first.']; },
  devices:['Phone or computer', 'What people used to open your site. If most use phones, check your site on a phone first.']
};
V.website = () => {
  const store = S.biz === 'store';
  if (!S.ga.on) return `<section class="card connect${R(0)}">${icoBox('web', 56)}<h2 style="font-size:24px;letter-spacing:-.02em">See who visits your website</h2><p class="sub" style="font-size:14px;max-width:520px;margin:0;color:var(--mute)">Sign in with the Gmail you use for Google Analytics. Cliently shows how many people came, where they came from and what they looked at — in simple words.</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-act="gaConnect">${I('web', 16)} Sign in with Google</button><button class="ghost" data-act="demo" data-arg="ga">${PLAYI} Watch the 1-minute demo</button><button class="ghost" data-act="help" data-arg="website">${I('info', 15)} How do I set it up?</button></div>
<p class="note" style="margin:0">${I('lock', 13)} Read-only. Cliently can see your numbers, never change your website.</p></section>
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:14px">${[['1', 'Make a free Google Analytics account', 'Use your Gmail. Takes about 15–30 minutes.'], ['2', 'Add it to your website', 'Shopify, WordPress and Wix have a box for it — just paste one code.'], ['3', 'Sign in here', 'Pick your website and the numbers show up in Cliently.']].map((s, i) => `<button class="card pad lift stepc${R(80 + i * 60)}" data-act="help" data-arg="website"><span class="medal" style="background:#1E1E23">${s[0]}</span><b style="font-size:14.5px">${s[1]}</b><span class="sub" style="font-size:13px">${s[2]}</span><span class="sub" style="color:var(--soft);margin-top:auto">See steps →</span></button>`).join('')}</div>
<p class="note">No website yet? Shopify, Wix or WordPress can make one, and Cliently connects the same way.</p>`;
  const pg = S.products.slice(0, 3).map(p => ['/' + (store ? 'products/' : '') + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), p.name]);
  const pages = [['/', 'Home page', 3120], [pg[0][0], pg[0][1], 2140], [store ? '/collections/winter' : '/contact', store ? 'Winter collection' : 'Contact / enquiry form', 1610], [pg[1][0], pg[1][1], 980], [pg[2][0], pg[2][1], 760]];
  const funnel = store ? [['Visited', WSUM], ['Saw a product', 8960], ['Added to cart', 1410], ['Reached checkout', 690], ['Bought', 412]] : [['Visited', WSUM], ['Saw a ' + T().ione.toLowerCase(), 7240], ['Opened the enquiry form', 1120], ['Sent an enquiry', 396], ['Became a ' + W().custOne, 214]];
  const src = [['Google search', 38, '#93C5FD'], ['Instagram', 27, '#F472B6'], ['WhatsApp links', 14, '#4ADE80'], ['Direct (typed your address)', 12, '#D4D4D8'], ['Meta ads', 9, '#C4B5FD']];
  return `<div class="grid kpis">
<div class="card lift kpi${R(0)}"><div class="h"><span>Visitors today ${qm('visitors')}</span><span class="chip ok">↑ 9%</span></div><div class="big">${WEB.today}</div><span class="sub"><i class="livedot"></i>${WEB.live} on your site now ${qm('live')}</span></div>
<div class="card lift kpi${R(50)}"><div class="h"><span>Visitors · 30 days ${qm('visitors')}</span><span class="chip ok">↑ 14%</span></div><div class="big">${WSUM.toLocaleString('en-IN')}</div><span class="sub">vs previous 30 days</span></div>
<div class="card lift kpi${R(100)}"><div class="h"><span>${store ? 'Bought' : 'Enquired'} after visiting ${qm('conv')}</span><span class="chip ok">↑ 0.3%</span></div><div class="big">${(funnel[store ? 4 : 3][1] / WSUM * 100).toFixed(1)}%</div><span class="sub">${funnel[store ? 4 : 3][1]} ${store ? 'orders' : 'enquiries'} from the website</span></div>
<div class="card lift kpi${R(150)}"><div class="h"><span>Time on site ${qm('time')}</span><span class="chip neu">Avg.</span></div><div class="big">1m 48s</div><span class="sub">per visit</span></div></div>
<section class="card pad${R(200)}"><div class="hd" style="margin-bottom:10px"><h2>Visitors per day</h2><span class="sub">Last 30 days</span></div>${webChart()}<div class="xax">${[0,6,12,17,23,29].map(i => `<span>${dl(i)}</span>`).join('')}</div></section>
<div class="row2">
<section class="card pad${R(240)}" style="flex:1 1 340px;display:flex;flex-direction:column;gap:12px"><div class="hd"><h2>Where visitors come from ${qm('sources')}</h2></div>
${src.map((s, i) => `<div style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${s[0]}</span><span><b>${Math.round(WSUM * s[1] / 100).toLocaleString('en-IN')}</b> <span class="sub">${s[1]}%</span></span></div><div class="bar"><i style="width:${s[1] * 2.4}%;background:${s[2]};animation-delay:${i * 70}ms"></i></div></div>`).join('')}</section>
<section class="card pad${R(280)}" style="flex:1 1 340px;display:flex;flex-direction:column;gap:12px"><div class="hd"><h2>From visit to ${store ? 'purchase' : 'enquiry'} ${qm('funnel')}</h2></div>
${funnel.map((x, i) => `<div style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${esc(x[0])}</span><span><b>${x[1].toLocaleString('en-IN')}</b>${i ? ` <span class="sub">${Math.round(x[1] / funnel[i - 1][1] * 100)}%</span>` : ''}</span></div><div class="bar" style="height:12px"><i style="width:${Math.max(1.5, x[1] / funnel[0][1] * 100)}%;background:#FAFAFA;opacity:${1 - i * .15};animation-delay:${i * 70}ms"></i></div></div>`).join('')}
<p class="note">Biggest drop: ${store ? 'from seeing a product to adding it to cart' : 'from the page to the enquiry form'}. Clear prices and a WhatsApp button help here.</p></section></div>
<div class="row2">
<section class="card tcard${R(320)}" style="flex:2 1 440px"><div class="hd"><h2>Most visited pages ${qm('pages')}</h2><span class="sub">30 days</span></div><div class="scroll"><table><thead><tr><th>Page</th><th class="num">Views</th></tr></thead><tbody>${pages.map(p => `<tr><td><span style="color:var(--ink)">${esc(p[1])}</span><small class="sub" style="display:block">${esc(p[0])}</small></td><td class="num" style="font-weight:600">${p[2].toLocaleString('en-IN')}</td></tr>`).join('')}</tbody></table></div></section>
<section class="card pad${R(360)}" style="flex:1 1 260px;display:flex;flex-direction:column;gap:12px"><div class="hd"><h2>Phone or computer ${qm('devices')}</h2></div>
${[['Phone', 82, '#4ADE80'], ['Computer', 16, '#93C5FD'], ['Tablet', 2, '#C4B5FD']].map(d => `<div style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${d[0]}</span><b>${d[1]}%</b></div><div class="bar"><i style="width:${d[1]}%;background:${d[2]}"></i></div></div>`).join('')}
<p class="note">Most people open your site on a phone.</p></section></div>
<section class="card pad${R(400)}" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">${icoBox('web', 36)}<div style="flex:1 1 220px"><b style="font-size:14px">Connected to Google Analytics</b><div class="sub">${esc(S.ga.prop)} · read-only · updates every hour</div></div><button class="ghost sm" data-act="help" data-arg="website">${I('info', 14)} Help</button><button class="ghost sm" data-act="gaOff">Disconnect</button></section>
<p class="note">Sample numbers for this demo.</p>`;
};
const INTS = [
  {k:'razorpay', n:'Razorpay', ic:'pay', how:'oauth', prov:'Razorpay', noacc:'No Razorpay account? You can make one in the same window — KYC takes a day or two.', after:'Payment links now work from chats, orders and invoices. Paid invoices update by themselves.', d:'Send UPI / card payment links on WhatsApp. Invoices mark themselves paid.', cost:'2% + GST per payment · no setup fee', steps:[
    ['Make a Razorpay account', 'Go to <b>razorpay.com</b> → Sign up with your mobile and email. It is free to join.'],
    ['Finish KYC', 'Add PAN, business details and the bank account where money should land. Approval usually takes a day or two.'],
    ['Connect here', 'Tap <b>Connect</b> below, sign in to Razorpay and tap <b>Allow</b>. Payment links now work from chats, orders and invoices.']]},
  {k:'ship', n:'Shiprocket', ic:'orders', how:'creds', after:'The Dispatch button now shows live courier rates and prints real labels.', d:'Live courier rates, labels, pickups, tracking — and RTO risk on COD orders. Uses your own Shiprocket account.', cost:'Pay per shipment · no monthly fee', steps:[
    ['Make a Shiprocket account', 'Go to <b>shiprocket.in</b> → Sign up free. Add your pickup address.'],
    ['Add money to the wallet', 'Shiprocket takes the courier charge from this wallet each time you ship.'],
    ['Make a login for Cliently', 'In Shiprocket: <b>Settings → API → Configure</b> → create a new user with a new email (Shiprocket calls it an “API user”).'],
    ['Connect here', 'Tap <b>Connect</b> and enter that email and password. The Dispatch button now shows live rates and prints real labels.']]},
  {k:'shopify', n:'Shopify', ic:'web', how:'oauth', prov:'Shopify', noacc:'Shopify asks you to install Cliently — one tap.', after:'New website orders will show up in Orders within minutes.', d:'Website orders, customers and abandoned carts come in by themselves.', cost:'Free to connect', steps:[
    ['Open your Shopify admin', 'Sign in to your store on Shopify.'],
    ['Add the Cliently app', 'Tap <b>Connect</b> below. Shopify opens and asks you to install Cliently — tap <b>Install</b>.'],
    ['Done', 'New website orders show up in Orders within minutes, marked “Shopify”.']]},
  {k:'gbp', n:'Google reviews', ic:'star', how:'oauth', prov:'Google', noacc:'Use the Gmail that manages your shop on Google Maps.', after:'Your reviews are in the Reviews page. You can reply from there.', d:'See and reply to your Google Maps reviews. Ask happy customers for one.', cost:'Free', steps:[
    ['Have a Google Business Profile', 'Your business should show on Google Maps and be verified. If not, set it up at <b>business.google.com</b>.'],
    ['Sign in with Google', 'Tap <b>Connect</b> and use the same Gmail that manages your Maps listing. Tap <b>Allow</b>.'],
    ['Pick your business', 'Choose your shop. Reviews appear in Cliently → <b>Reviews</b>.']]},
  {k:'gst', n:'GST number check', ic:'billing', how:'auto', always:true, d:'Type a GSTIN — Cliently checks its format, check digit and state for free.', cost:'Check: free · Name lookup ≈ ₹0.50', steps:[
    ['Nothing to set up', 'Every GSTIN you type is checked for free: right format, right state, last letter matches.'],
    ['Business name lookup', 'Tap <b>Fetch business name</b> to get the legal name and Active status. This uses a paid GST service, about ₹0.50 per lookup.']]},
  {k:'pin', n:'Pincode auto-fill', ic:'visit', d:'Type a 6-digit pincode — city and state fill in by themselves.', cost:'Free', always:true, steps:[
    ['Always on', 'Type a pincode in any address box. City and state fill in by themselves from India Post data.']]}
];
function intsHTML() {
  return `<section class="card pad${R(60)}"><div class="hd" style="margin-bottom:14px;flex-wrap:wrap"><div><h2>Connect your tools</h2><p class="sub" style="font-size:13px;margin:4px 0 0">Each one has a <b style="color:var(--soft)">?</b> with easy steps. Costs are what the other company charges — Cliently adds nothing.</p></div></div>
<div class="ints">${INTS.map(x => { const on = x.always || S.int[x.k]; return `<div class="intc ${on ? 'on' : ''}"><div class="hd" style="align-items:flex-start">${icoBox(x.ic, 38)}<span class="chip ${on ? 'ok' : 'neu'}">${on ? (x.always ? 'Built in' : 'Connected') : 'Not connected'}</span></div><b style="font-size:14.5px">${x.n}</b><p class="sub" style="margin:0;font-size:12.5px;line-height:1.5;color:var(--mute)">${x.d}</p><span class="cost">${x.cost}</span><div style="display:flex;gap:8px;margin-top:auto">${x.always ? '' : on ? `<button class="ghost sm" data-act="intOff" data-arg="${x.k}">Disconnect</button>` : `<button class="btn sm" data-act="intHelp" data-arg="${x.k}">${x.how === 'oauth' ? 'Connect · 1 tap' : 'Connect'}</button>`}<button class="ghost sm" data-act="intHelp" data-arg="${x.k}" aria-label="How to connect ${x.n}">?</button></div></div>`; }).join('')}</div></section>`;
}
const GSTST = {'01':'Jammu & Kashmir','02':'Himachal Pradesh','03':'Punjab','04':'Chandigarh','05':'Uttarakhand','06':'Haryana','07':'Delhi','08':'Rajasthan','09':'Uttar Pradesh','10':'Bihar','18':'Assam','19':'West Bengal','20':'Jharkhand','21':'Odisha','22':'Chhattisgarh','23':'Madhya Pradesh','24':'Gujarat','27':'Maharashtra','29':'Karnataka','30':'Goa','32':'Kerala','33':'Tamil Nadu','36':'Telangana','37':'Andhra Pradesh'};
function gstCheck(v) {
  const g = String(v || '').toUpperCase().replace(/\s/g, ''), C = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (!g) return null;
  if (g.length < 15) return {ok:false, msg:`${15 - g.length} more characters — a GSTIN has 15`};
  if (g.length > 15) return {ok:false, msg:'Too long — a GSTIN has exactly 15 characters'};
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return {ok:false, msg:'This doesn\'t look like a GSTIN. Check letters and numbers.'};
  let s = 0; for (let i = 0; i < 14; i++) { const p = C.indexOf(g[i]) * (i % 2 ? 2 : 1); s += Math.floor(p / 36) + p % 36; }
  if (C[(36 - s % 36) % 36] !== g[14]) return {ok:false, msg:'Last character doesn\'t match — one letter or number is probably wrong.'};
  return {ok:true, g, state:GSTST[g.slice(0, 2)] || 'State code ' + g.slice(0, 2), pan:g.slice(2, 12)};
}
function gstHintHTML() {
  const r = gstCheck(S.form.gstin); if (!r) return '';
  if (!r.ok) return `<span class="fh fh-bad">${I('x', 13, 2.4)} ${esc(r.msg)}</span>`;
  const f = S.form._gstName && S.form._gstFor === r.g ? S.form._gstName : null;
  return `<span class="fh fh-ok">${I('check', 13, 2.6)} GSTIN format and check digit are right · ${esc(r.state)} · PAN ${esc(r.pan)}</span>${f ? `<span class="fh">${I('info', 13, 2)} ${esc(f)} — sample name (demo only)</span>` : !REAL() && S.int.gst ? `<button class="ghost sm" type="button" data-act="gstFetch" style="align-self:flex-start">Try name lookup (demo)</button>` : ''}`;
}
const PINS = {'144001':['Jalandhar','Punjab'],'144002':['Jalandhar','Punjab'],'144003':['Jalandhar Cantt','Punjab'],'144008':['Jalandhar','Punjab'],'141001':['Ludhiana','Punjab'],'141002':['Ludhiana','Punjab'],'143001':['Amritsar','Punjab'],'147001':['Patiala','Punjab'],'146001':['Hoshiarpur','Punjab'],'144401':['Phagwara','Punjab'],'144601':['Kapurthala','Punjab'],'160017':['Chandigarh','Chandigarh'],'160062':['Mohali','Punjab'],'133001':['Ambala','Haryana'],'180001':['Jammu','Jammu & Kashmir'],'110001':['New Delhi','Delhi'],'400001':['Mumbai','Maharashtra'],'411001':['Pune','Maharashtra'],'560001':['Bengaluru','Karnataka'],'600001':['Chennai','Tamil Nadu'],'700001':['Kolkata','West Bengal']};
function pinHintHTML() {
  const p = String(S.form.pin || '').replace(/\D/g, ''); if (!p) return '';
  if (p.length !== 6) return `<span class="fh">${6 - p.length > 0 ? (6 - p.length) + ' more digits' : 'A pincode has 6 digits'}</span>`;
  const r = PINS[p]; return r ? `<span class="fh fh-ok">${I('visit', 13, 2)} ${esc(r[0])}, ${esc(r[1])} — filled in for you</span>` : `<span class="fh">${I('info', 13)} Not in the built-in list — type the city yourself.</span>`;
}
const RATES = [['Delhivery', 62, '3 days', 'Best value'], ['Xpressbees', 58, '4 days', 'Cheapest'], ['Bluedart', 96, '2 days', 'Fastest'], ['Ecom Express', 65, '4 days', '']];
const rtoRisk = o => o.pay !== 'COD' ? null : (o.amt > 2500 || cust(o.cust).last > 90 || cust(o.cust).orders <= 1) ? ['High', 'bad'] : o.amt > 1500 ? ['Medium', 'warn'] : ['Low', 'ok'];
const REVIEWS = [
  {n:'Simran Kaur', s:5, t:'2 days ago', x:'Great service and very quick replies on WhatsApp. Will come back again!', r:'Thank you Simran! So happy you liked it. See you again soon 🙏'},
  {n:'Harsh Vardhan', s:4, t:'4 days ago', x:'Good experience overall, but it took a day longer than promised.', r:null},
  {n:'Neha Arora', s:5, t:'1 week ago', x:'Very professional team. Explained everything clearly and kept me updated.', r:'Thanks a lot Neha, means a lot to us!'},
  {n:'Kunal Shah', s:2, t:'1 week ago', x:'Had an issue and it took too long to sort out. Expected better.', r:null},
  {n:'Rohit Mehta', s:5, t:'2 weeks ago', x:'Third time with them — always on time. Recommended.', r:null}
];
const rvDraft = v => v.s >= 4 ? `Thank you ${v.n.split(' ')[0]}! So glad you had a good experience. See you again soon 🙏` : `Sorry about this, ${v.n.split(' ')[0]}. We've noted it and want to make it right — please WhatsApp us on +91 98XXX XX210.`;
const stars = n => `<span class="stars" aria-label="${n} out of 5 stars">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
V.reviews = () => {
  if (!S.int.gbp) return `<section class="card connect${R(0)}">${icoBox('star', 56)}<h2 style="font-size:24px;letter-spacing:-.02em">Your Google reviews, in one place</h2><p class="sub" style="font-size:14px;max-width:520px;margin:0;color:var(--mute)">See every review from Google Maps, reply in one tap, and send a review link to happy customers on WhatsApp.</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-act="intHelp" data-arg="gbp">${I('star', 16)} Connect Google reviews</button><button class="ghost" data-act="demo" data-arg="gbp">${PLAYI} Watch the demo</button></div><p class="note" style="margin:0">Free. Uses the Gmail that manages your Google Maps listing.</p></section>`;
  const R5 = S.rv, waiting = R5.filter(v => !v.r).length, done = S.orders.filter(o => o.status === 'delivered');
  const dist = [[5, 98], [4, 19], [3, 5], [2, 3], [1, 3]], tot = dist.reduce((a, d) => a + d[1], 0);
  return `<div class="grid kpis">
${kpi('Google rating', '4.6 ★', tot + ' reviews', 'ok', 'Shown on Google Maps', 0)}
${kpi('New this month', 14, '↑ 5', 'ok', 'More reviews = more trust', 50)}
${kpi('Waiting for reply', waiting, waiting ? 'Reply' : 'All done', waiting ? 'warn' : 'ok', 'Replies show you care', 100)}
${kpi('Replied', Math.round((R5.length - waiting) / R5.length * 100) + '%', 'Last 30 days', 'neu', 'Aim for 100%', 150)}</div>
<div class="row2" style="align-items:flex-start">
<section class="card pad${R(200)}" style="flex:3 1 520px;display:flex;flex-direction:column;gap:4px"><div class="hd" style="margin-bottom:8px"><h2>Latest reviews</h2><span class="sub">From Google Maps</span></div>
${R5.map((v, i) => `<div class="rv"><div class="hd" style="align-items:flex-start"><div class="who"><span class="av" style="background:#1E1E23">${esc(initials(v.n))}</span><div><b style="font-size:13.5px">${esc(v.n)}</b><small>${stars(v.s)} · ${esc(v.t)}</small></div></div>${!v.r && !v.ed ? `<button class="ghost sm" data-act="rvReply" data-arg="${i}">Reply</button>` : ''}</div><p class="rvx">${esc(v.x)}</p>
${v.ed ? `<div class="rvbox"><span class="sub">${I('ai', 13)} ${esc(S.aiName)} wrote a reply — change anything you like</span><textarea class="inp" id="rvText${i}">${esc(v.ed)}</textarea><div style="display:flex;gap:8px;justify-content:flex-end"><button class="ghost sm" data-act="rvCancel" data-arg="${i}">Cancel</button><button class="btn sm" data-act="rvPost" data-arg="${i}">Post reply on Google</button></div></div>` : v.r ? `<div class="rvr"><b>Your reply</b><p>${esc(v.r)}</p></div>` : ''}</div>`).join('')}
<p class="note" style="margin-top:8px">Sample reviews for this demo.</p></section>
<div style="flex:2 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="card pad${R(240)}" style="display:flex;flex-direction:column;gap:10px"><h2>Rating breakdown</h2>${dist.map(d => `<div class="hd" style="gap:10px;font-size:13px"><span style="width:28px;color:var(--soft)">${d[0]} ★</span><div class="bar" style="flex:1"><i style="width:${d[1] / tot * 100}%;background:#FCD34D"></i></div><span class="sub" style="width:28px;text-align:right">${d[1]}</span></div>`).join('')}</section>
<section class="card pad${R(280)}" style="display:flex;flex-direction:column;gap:12px"><div class="hd"><h2>Ask for a review</h2>${done.filter(o => !o.rvAsked).length ? `<button class="ghost sm" data-act="askAllRv">Ask all ${done.filter(o => !o.rvAsked).length}</button>` : ''}</div><p class="sub" style="margin:0;font-size:12.5px">${S.biz === 'store' ? 'Customers whose order was delivered.' : 'People you served recently.'} They get a WhatsApp with your Google review link.</p>
${done.map(o => `<div class="who"><span class="av" style="${avS(cust(o.cust).av)}">${esc(initials(ordName(o)))}</span><div style="flex:1"><b style="font-size:13px">${esc(ordName(o))}</b><small>${esc(o.items)}</small></div>${o.rvAsked ? '<span class="chip ok">Sent</span>' : `<button class="ghost sm" data-act="askRv" data-arg="${esc(o.id)}">${I('wa', 14)} Ask</button>`}</div>`).join('') || '<p class="sub">No delivered orders yet.</p>'}</section></div></div>`;
};
const CHATINTS = [
  {k:'wa', n:'WhatsApp Business', ic:'wa', chat:true, how:'oauth', prov:'Meta', grp:'Chats & calls', d:'Chats, order confirmations and offers on WhatsApp.', cost:'Replies free in 24 h · offers ≈₹0.86 each', noacc:'Log in with Facebook and pick your WhatsApp number.', after:'WhatsApp chats now come into your Inbox.', steps:[['Tap Continue', 'A Meta window opens.'], ['Log in and pick your number', 'Choose the WhatsApp Business number you use for the shop.'], ['Done', 'Chats come into Inbox.']]},
  {k:'ig', n:'Instagram', ic:'ig', chat:true, how:'oauth', prov:'Meta', grp:'Chats & calls', d:'Instagram DMs and story replies in your Inbox.', cost:'Free', noacc:'Your Instagram must be a business or creator account.', after:'Instagram DMs now come into your Inbox.', steps:[['Tap Continue', 'A Meta window opens.'], ['Pick your Instagram', 'Allow messages.'], ['Done', 'DMs come into Inbox.']]},
  {k:'gmail', n:'Gmail', ic:'mail', chat:true, how:'oauth', prov:'Google', grp:'Chats & calls', d:'Customer emails in your Inbox — reply from Cliently.', cost:'Free', noacc:'Use the Gmail your customers write to.', after:'Emails now come into your Inbox.', steps:[['Tap Continue', 'A Google window opens.'], ['Pick your Gmail and Allow', ''], ['Done', 'Emails come into Inbox.']]},
  {k:'calls', n:'Business calls', ic:'call', chat:true, how:'oauth', prov:'the Cliently phone app', grp:'Chats & calls', d:'Calls and missed calls from your phone, matched to customers.', cost:'Free', noacc:'Install the Cliently app on your phone and allow call logs.', after:'Calls now show on Home and Today.', steps:[['Install the Cliently app', ''], ['Allow call logs', ''], ['Done', '']]},
  {k:'ga', n:'Google Analytics', ic:'web', ga:true, how:'oauth', prov:'Google', grp:'Grow', d:'Website visitors, where they come from and what they look at.', cost:'Free', noacc:'Need to set it up first? Open Website → “How do I set it up?”.', after:'Visitor numbers are on the Website page.', steps:[['Tap Continue', ''], ['Pick your Gmail and Allow', ''], ['Pick your website', '']]}
];
const LEADSRC = {indiamart:'IndiaMART', justdial:'JustDial', metalead:'Ad form', webform:'Website form'};
function leadStat(k) { const L = (S.deals || []).filter(d => d.src === k), today = L.filter(d => d.idle === 0).length; return [`${pl(L.length, 'enquiry', 'enquiries')} · ${today} today`, [['Enquiries', L.length], ['Today', today], ['Not called yet', L.filter(d => d.stage === 'New').length]]]; }
function leadItems(k) { return ['Latest enquiries', (S.deals || []).filter(d => d.src === k).slice(0, 6).map(d => [d.name, d.what, d.phone || '', `data-go="deals"`])]; }
function leadLink() {
  if (Cl.real && AUTH && Cl.leadLink) {                       /* real server: a secret link made by the server (it keeps only a fingerprint of it) */
    if (S.leadUrl) return S.leadUrl;
    if (!leadBusy) { leadBusy = true; Cl.leadLink(AUTH.token, AUTH.bizId).then(r => { S.leadUrl = r.url; scheduleSync(); modal(); }).catch(() => toast('Couldn’t make your lead link — check the internet')).finally(() => { leadBusy = false; }); }
    return 'Making your private link…';
  }
  if (!S.leadKey) { S.leadKey = Vt.code(20).toLowerCase(); scheduleSync && scheduleSync(); } return 'https://api.cliently.in/lead/' + S.leadKey;
}
let leadBusy = false;
function leadForm() { const u = leadLink(), m = /^(https?:\/\/.+\/)([A-Za-z0-9_-]{16,})$/.exec(u), act = m ? m[1] : u, key = m ? m[2] : ''; return `<form action="${esc(act)}" method="post" style="display:grid;gap:10px;max-width:420px;font-family:system-ui,sans-serif">
  <input name="name" placeholder="Your name" required style="padding:12px;border:1px solid #ccc;border-radius:10px">
  <input name="phone" placeholder="Mobile number" required inputmode="tel" style="padding:12px;border:1px solid #ccc;border-radius:10px">
  <textarea name="message" placeholder="What do you need?" rows="3" style="padding:12px;border:1px solid #ccc;border-radius:10px"></textarea>
  <input name="cl_hp" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true">
${key ? `  <input type="hidden" name="cl_key" value="${esc(key)}">\n` : ''}  <input type="hidden" name="cl_tok"><script>document.currentScript.previousElementSibling.value=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(36).padStart(2,'0')).join('').replace(/[^a-z0-9]/g,'').slice(0,20)</script>
  <button style="padding:12px;border:0;border-radius:10px;background:#111;color:#fff;font-weight:600">Send enquiry</button>
</form>`; }
function addLead(m, sid) {
  const t = T(), id = sid ? 'd' + String(sid).slice(0, 40) : 'd' + Date.now() + Math.random().toString(36).slice(2, 5), name = (m.name || 'New enquiry').slice(0, 80);
  if (sid && (S.deals || []).some(x => x.id === id)) return (S.deals || []).find(x => x.id === id);
  const d = {id, name, what:(m.product || m.text || 'Asked for details').slice(0, 120), src:m.src || 'webform', value:+m.value || 0, heat:70, idle:0, step:'Call back today', owner:'Unassigned', stage:'New', phone:m.phone || '', email:m.email || '', city:m.city || '', note:m.text || '', fresh:1};
  S.deals = [d, ...(S.deals || [])];
  if (m.phone && !(S.customers || []).some(c => (c.phone || '').replace(/\D/g, '').slice(-10) === String(m.phone).replace(/\D/g, '').slice(-10))) S.customers.unshift({id:sid ? 'c' + String(sid).slice(0, 40) : 'c' + Date.now(), name, ini:initials(name), city:m.city || '', phone:m.phone, ch:'web', orders:0, spent:0, last:0, av:'background:#1E1E23;color:#FAFAFA', tags:[LEADSRC[m.src] || 'Lead'], note:m.text || ''});
  (S.feedNew = S.feedNew || []).unshift({k:'l' + id, ic:'lead', t:`New enquiry from <b>${esc(name)}</b> · ${esc(LEADSRC[m.src] || 'Lead')}`, w:'now', go:'deals'});
  S.feedNew = S.feedNew.slice(0, 3);
  return d;
}
const SAMPLE_LEADS = {indiamart:[['Rakesh Gupta', '500 pcs printed tees for a school', 'Ludhiana', '+91 98XXX XX311'], ['Sunita Enterprises', 'Hoodies — 200 pcs, need rate', 'Delhi', '+91 99XXX XX720']], justdial:[['Harpreet Kaur', 'Wants bulk winter wear for a store', 'Jalandhar', '+91 97XXX XX455']], metalead:[['Neha Verma', 'Filled “Get price list” form', 'Mohali', '+91 98XXX XX812']], webform:[['Arjun Malhotra', 'Corporate jackets for 40 staff', 'Chandigarh', '+91 99XXX XX093']]};

const LEADINTS = [
  {k:'indiamart', n:'IndiaMART', ic:'lead', how:'link', grp:'Leads', d:'Every IndiaMART buy enquiry lands in Enquiries by itself — name, number, product and message.', cost:'Free with your IndiaMART seller plan', after:'New IndiaMART enquiries now show up in Enquiries within a minute.', where:'IndiaMART Seller → Lead Manager → Settings → <b>CRM integration (Push API)</b>', steps:[['Copy your Cliently lead link', 'It is made only for your business.'], ['Open IndiaMART Seller', 'Go to <b>Lead Manager → Settings → CRM integration</b>.'], ['Paste the link and save', 'Send a test lead — it shows up here in a minute.']]},
  {k:'justdial', n:'JustDial', ic:'lead', how:'link', grp:'Leads', d:'JustDial enquiries come straight into Enquiries, so nobody waits for a call back.', cost:'Free with your JustDial listing', after:'New JustDial enquiries now show up in Enquiries.', where:'JustDial → My Business → <b>Lead settings → Send leads to URL</b> (ask your JustDial manager to turn it on)', steps:[['Copy your Cliently lead link', 'It is made only for your business.'], ['Open JustDial lead settings', 'My Business → Lead settings → Send leads to URL. Your JustDial manager can switch it on.'], ['Paste the link', 'New enquiries appear here.']]},
  {k:'metalead', n:'Facebook & Instagram lead forms', ic:'campaigns', how:'oauth', prov:'Meta', grp:'Leads', d:'People who fill your ad forms on Facebook or Instagram become enquiries instantly.', cost:'Free', noacc:'Use the Facebook page that runs your ads.', after:'Lead form entries now come into Enquiries.', steps:[['Tap Continue', ''], ['Pick your Facebook page', ''], ['Tap Allow', '']]},
  {k:'webform', n:'Enquiry form for your website', ic:'web', how:'link', form:true, grp:'Leads', d:'Put a ready-made enquiry form on any website. Every enquiry comes into Cliently.', cost:'Free', after:'Website enquiries now come into Enquiries.', where:'Paste the code into your website (Wix, WordPress, Shopify or any HTML page).', steps:[['Copy the form code', ''], ['Paste it on your website', ''], ['Enquiries come in here', '']]}
];
const GRP = {razorpay:'Money', ship:'Orders & shipping', shopify:'Orders & shipping', gbp:'Grow', gst:'Tools', pin:'Tools'};
const ALLAPPS = () => [...CHATINTS, ...INTS.map(x => Object.assign({grp:GRP[x.k]}, x)), ...LEADINTS].filter(x => x.k !== 'ship' || T().hasOrders || S.int.ship).filter(x => x.k !== 'shopify' || S.biz === 'store' || S.int.shopify);
const appOf = k => ALLAPPS().find(x => x.k === k) || CHATINTS.concat(INTS, LEADINTS).find(x => x.k === k);
const extraOn = () => ALLAPPS().filter(a => !a.chat && !a.always && isOn(a)).length;
function canConnect(k) { const x = appOf(k); if (!x || S.plan !== 'starter' || x.chat || x.always || isOn(x) || extraOn() < 2) return true; S.modal = {type:'confirm', title:'Starter includes 2 extra apps', body:'WhatsApp, Instagram and Gmail are always included. You already use 2 extra apps — Growth connects every app: payments, shipping, Shopify, reviews and your website.', ok:'See Growth'}; pendingOk = () => ACT.checkout('growth'); modal(); return false; }
const isOn = x => x.always || (x.chat ? S.conn[x.k] !== false : x.ga ? S.ga.on : !!S.int[x.k]);
function setOn(k, v) { const x = appOf(k); if (v && k === 'metalead' && !S.int.metalead && !AUTH) setTimeout(() => { (SAMPLE_LEADS.metalead || []).forEach(l => addLead({src:'metalead', name:l[0], product:l[1], city:l[2], phone:l[3]})); soft(); }, 50); if (x.chat) S.conn[k] = v; else if (x.ga) S.ga = v ? {on:true, prop:'yourstore.in · G-8XK2Q7RL'} : {on:false, prop:null}; else S.int[k] = v; }
function appStat(k) {
  const cv = ch => S.convos.filter(c => c.ch === ch), un = ch => cv(ch).reduce((a, c) => a + c.unread, 0);
  return ({
    wa:[`${cv('wa').length} chats · ${un('wa')} unread`, [['Chats', cv('wa').length], ['Unread', un('wa')], ['Offers sent', '1,240']]],
    ig:[`${cv('ig').length} DMs · ${un('ig')} unread`, [['DMs', cv('ig').length], ['Unread', un('ig')], ['Story replies', 18]]],
    gmail:[`${cv('mail').length} emails · ${un('mail')} unread`, [['Emails', cv('mail').length], ['Unread', un('mail')], ['Avg. reply', '1h 20m']]],
    indiamart:leadStat('indiamart'), justdial:leadStat('justdial'), metalead:leadStat('metalead'), webform:leadStat('webform'),
    calls:['38 calls today · 6 missed', [['Calls today', 38], ['Missed', 6], ['Avg. talk', '3m 12s']]],
    ga:[S.ga.on ? `${WEB.today} visitors today` : '', [['Visitors today', WEB.today], ['On site now', WEB.live], ['30 days', WSUM.toLocaleString('en-IN')]]],
    razorpay:['₹1.86L collected this month', [['Collected', '₹1.86L'], ['Links sent', 42], ['Paid', 37]]],
    ship:[`${S.orders.filter(o => o.status === 'shipped').length} parcels on the way`, [['On the way', S.orders.filter(o => o.status === 'shipped').length], ['This month', 186], ['Came back', '7.5%']]],
    shopify:[`${S.orders.filter(o => isTod(o.date)).length} orders today`, [['Orders today', S.orders.filter(o => isTod(o.date)).length], ['Abandoned carts', 9], ['Products synced', S.products.length]]],
    gbp:['4.6 ★ · ' + S.rv.filter(v => !v.r).length + ' to reply', [['Rating', '4.6 ★'], ['Reviews', 128], ['To reply', S.rv.filter(v => !v.r).length]]],
    gst:REAL() || S.empty ? ['Checks the format and check digit · free', [['Cost', 'Free'], ['Checks', 'Format + check digit']]] : ['23 checks this month · free', [['Checks', 23], ['Name lookups', 9], ['Cost', '≈₹4.50']]],
    pin:REAL() || S.empty ? ['Fills the city for common pincodes', [['Cost', 'Free'], ['Coverage', 'Common pincodes']]] : ['140 pincodes filled', [['Filled in', 140], ['Cost', 'Free'], ['Coverage', 'Common pincodes']]]
  })[k] || ['', []];
}
function appItems(k) {
  const conv = ch => S.convos.filter(c => c.ch === ch).slice(0, 5).map(c => { const p = convPerson(c), l = c.msgs[c.msgs.length - 1] || {text:''}; return [p.name, ch === 'mail' ? c.subject : l.text, c.time + (c.unread ? ' · ' + c.unread + ' new' : ''), `data-act="chatOpen" data-arg="${esc(c.id)}"`]; });
  return ({
    wa:['Latest chats', conv('wa')], ig:['Latest DMs', conv('ig')], gmail:['Latest emails', conv('mail')],
    indiamart:leadItems('indiamart'), justdial:leadItems('justdial'), metalead:leadItems('metalead'), webform:leadItems('webform'),
    calls:['Recent calls', [['Karan Singh', 'Missed · new number', '11:42 AM', 'data-act="callBack" data-arg="Karan Singh"'], ['Rohit Mehta', 'Answered · 4m 10s', '10:58 AM', 'data-act="openCust" data-arg="c3"'], ['+91 97XXX XX018', 'Missed · unknown', '1:15 PM', 'data-act="callBack" data-arg="+91 97XXX XX018"'], ['Aman Traders', 'Answered · 6m 02s', '9:40 AM', 'data-act="openCust" data-arg="c1"']]],
    ga:['Where visitors come from', [['Google search', '38% of visitors', Math.round(WSUM * .38).toLocaleString('en-IN'), 'data-go="website"'], ['Instagram', '27% of visitors', Math.round(WSUM * .27).toLocaleString('en-IN'), 'data-go="website"'], ['WhatsApp links', '14% of visitors', Math.round(WSUM * .14).toLocaleString('en-IN'), 'data-go="website"']]],
    razorpay:['Latest payments', S.invoices.filter(i => i.status !== 'quote').slice(0, 5).map(i => [i.custName || cust(i.cust).name, i.id + ' · ' + (i.status === 'paid' ? 'Paid by UPI' : i.status === 'part' ? 'Part paid' : 'Not paid yet'), inr(i.status === 'part' ? i.paidAmt : i.amt), 'data-go="billing"'])],
    ship:['Parcels', S.orders.filter(o => o.status === 'shipped' || o.status === 'delivered').slice(0, 5).map(o => [o.id + ' · ' + ordName(o), o.courier + (o.awb ? ' · ' + o.awb : ''), o.status === 'shipped' ? (lateOf(o) ? 'Late' : 'On the way') : 'Delivered', `data-act="openOrder" data-arg="${esc(o.id)}"`])],
    shopify:['Latest website orders', S.orders.slice(0, 5).map(o => [o.id + ' · ' + ordName(o), o.items, inr(o.amt), `data-act="openOrder" data-arg="${esc(o.id)}"`])],
    gbp:['Latest reviews', S.rv.slice(0, 4).map(v => [v.n, '★'.repeat(v.s) + ' · ' + v.x.slice(0, 60) + (v.x.length > 60 ? '…' : ''), v.r ? 'Replied' : 'Reply', 'data-go="reviews"'])],
    gst:['Customers with GST', S.customers.filter(c => c.tags.some(t => /GST/.test(t))).slice(0, 5).map(c => [c.name, c.tags.find(t => /GST/.test(t)) || '', c.city, `data-act="openCust" data-arg="${esc(c.id)}"`])],
    pin:['How it works', [['Type a pincode', 'In any customer or order form', 'Auto', ''], ['City and state fill in', 'From India Post data', 'Free', '']]]
  })[k] || ['', []];
}
V.apps = () => {
  if (S.appSel) {
    const x = appOf(S.appSel); if (!x) { S.appSel = null; return V.apps(); }
    const on = isOn(x), st = appStat(x.k), it = appItems(x.k);
    return `<button class="ghost sm${R(0)}" data-act="appBack" style="align-self:flex-start">${I('back', 14, 2)} All apps</button>
<section class="card pad apphead${R(40)}">${icoBox(x.ic, 52)}<div style="flex:1;min-width:0"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h2 style="font-size:22px">${esc(x.n)}</h2><span class="chip ${on ? 'ok' : 'neu'}">${on ? (x.always ? 'Built in' : '● Working') : 'Not connected'}</span></div><p class="sub" style="margin:6px 0 0;font-size:13.5px;color:var(--mute)">${esc(x.d)}</p>${on ? `<span class="sub" style="display:block;margin-top:6px">${x.always ? 'Built in · always on' : 'Last synced 2 min ago'} · ${esc(x.cost)}</span>` : ''}</div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${on ? (x.always ? '' : `<button class="ghost sm" data-act="appOff" data-arg="${x.k}">Disconnect</button>`) : `<button class="btn" data-act="appConnect" data-arg="${x.k}">Connect${x.how === 'oauth' ? ' · 1 tap' : ''}</button>`}${DEMOS[x.k] ? `<button class="ghost sm" data-act="demo" data-arg="${x.k}">${PLAYI} Demo</button>` : ''}<button class="ghost sm" data-act="intHelp" data-arg="${x.k}" aria-label="Help">?</button></div></section>
${on ? `<div class="grid kpis">${st[1].map((k, i) => `<div class="card kpi${R(80 + i * 40)}"><div class="h"><span>${esc(k[0])}</span></div><div class="big">${k[1]}</div></div>`).join('')}</div>
<section class="card pad${R(200)}" style="display:flex;flex-direction:column;gap:2px"><div class="hd" style="margin-bottom:8px"><h2>${esc(it[0])}</h2><span class="sub">From ${esc(x.n)}</span></div>
${it[1].map(r => `<button class="arow" ${r[3] || ''}><span class="tt"><b>${esc(r[0])}</b><small>${esc(r[1])}</small></span><span class="sub">${esc(r[2])}</span>${r[3] ? `<span class="ta">${I('chev', 15, 2)}</span>` : ''}</button>`).join('') || '<p class="sub">Nothing yet.</p>'}
<p class="note" style="margin-top:8px">Tap a row to open it in Cliently.</p></section>` : `<section class="card pad${R(80)}"><p class="sub" style="margin:0;font-size:14px">Connect ${esc(x.n)} to see its data here. ${x.how === 'oauth' ? 'It takes one tap — sign in and tap Allow.' : ''}</p></section>`}`;
  }
  const L = ALLAPPS(), on = L.filter(isOn), off = L.filter(x => !isOn(x));
  const groups = [...new Set(off.map(x => x.grp))];
  return `<section class="card pad${R(0)}" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${icoBox('apps', 44)}<div style="flex:1 1 260px"><div class="big" style="font-size:26px">${REAL() ? pl(on.filter(x => !['gst', 'pin'].includes(x.k)).length, 'app', 'apps') + ' connected' : pl(on.length, 'app', 'apps') + ' connected'}</div><p class="sub" style="margin:4px 0 0;font-size:13px">${REAL() ? 'GST number check and pincode fill are built in. Other apps are switched on by the Cliently team while they are in early access — tap one to request it.' : 'Tap any app to see its data. Most apps connect in one tap — sign in and tap Allow.'}</p></div><button class="ghost sm" data-act="help" data-arg="apps">${I('info', 14)} How apps work</button></section>
<div class="hd"><h2 style="font-size:18px">Connected</h2><span class="sub">${on.length}</span></div>
<div class="appgrid">${on.map((x, i) => { const st = appStat(x.k); return `<button class="appc${R(40 + i * 30)}" data-act="appOpen" data-arg="${x.k}">${icoBox(x.ic, 40)}<span class="tt"><b>${esc(x.n)}</b><small>${esc(st[0] || x.d)}</small></span><span class="dotok" title="Working"></span></button>`; }).join('')}</div>
${off.length ? `<div class="hd" style="margin-top:6px"><h2 style="font-size:18px">Add more</h2><span class="sub">Most connect in one tap</span></div>
${groups.map(g => `<div class="lbl" style="margin:2px 2px -4px">${esc(g)}</div><div class="appgrid">${off.filter(x => x.grp === g).map(x => `<div class="appc off">${icoBox(x.ic, 40)}<span class="tt"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></span><div class="appbtns">${DEMOS[x.k] ? `<button class="ib sm-ib" data-act="demo" data-arg="${x.k}" aria-label="Watch how to connect ${esc(x.n)}" title="Watch how">${PLAYI}</button>` : ''}<button class="btn sm" data-act="appConnect" data-arg="${x.k}">${x.how === 'oauth' ? 'Connect' : 'Set up'}</button></div></div>`).join('')}</div>`).join('')}` : ''}
<p class="note">Your data stays encrypted. Apps only see what you allow, and you can disconnect any time.</p>`;
};
const PLANS = [
  {k:'starter', n:'Starter', m:299, y:3289, who:'For a shop run by one or two people', users:2, ai:100, apps:2, cta:'Choose Starter',
    f:['Orders, customers and products', 'GST invoices and quotes', 'Follow-ups, reminders and day-end summary', 'WhatsApp, Instagram and Gmail inbox (coming soon)', '100 AI questions a month', 'Chat support']},
  {k:'growth', n:'Growth', m:499, y:5489, who:'Best for growing shops and small teams', users:5, ai:500, apps:99, cta:'Choose Growth', pop:true,
    f:['Everything in Starter', 'Reports and team leaderboard', 'Campaigns and automations (as WhatsApp goes live)', 'Payments, shipping, Shopify and reviews apps (as each goes live)', '500 AI questions a month', 'Chat and WhatsApp support']},
  {k:'pro', n:'Pro', m:699, y:7689, who:'For bigger teams', users:15, ai:1500, apps:99, cta:'Choose Pro',
    f:['Everything in Growth', 'Up to 15 team members', 'Roles for every person (sales, billing, dispatch)', '1,500 AI questions a month', 'Fastest support replies']}
];
const planOf = k => PLANS.find(p => p.k === k);
const trialLeft = () => S.until ? Math.max(0, Math.ceil((S.until - Date.now()) / 864e5)) : Math.max(0, 14 - (S.trialUsed || 0));
const planLabel = () => S.plan === 'trial' ? `Pro trial · ${trialLeft()} days left` : planOf(S.plan).n + ' plan';
const COMPARE = [
  ['Team members', '2', '5', '15'], ['Orders, dispatch and late-order alerts', true, true, true], ['GST invoices, quotes and payment records', true, true, true], ['Follow-ups and reminders', true, true, true],
  ['WhatsApp, Instagram and Gmail inbox', 'Soon', 'Soon', 'Soon'], ['WhatsApp campaigns', false, 'Soon', 'Soon'], ['Automations', false, 'Soon', 'Soon'], ['Reports', 'Basic', 'Full', 'Full'],
  ['Cliently AI questions / month', '100', '500', '1,500'], ['Team roles (sales, billing, dispatch)', true, true, true], ['End-to-end encryption', true, true, true], ['Laptop app (Mac, Windows)', true, true, true], ['Android app', 'Soon', 'Soon', 'Soon']
];
const FAQ = [
  ['What happens after the 14-day trial?', 'Your trial runs on Pro, so you can try everything. When it ends, pick any plan to keep working. If you don’t, your account becomes read-only — you can still open and download everything, and nothing is deleted unless you ask. No card is needed to start the trial.'],
  ['Are WhatsApp messages included?', 'Replies within 24 hours of a customer’s message are free. Offers and order updates are charged by Meta directly to your own Meta account — about ₹0.86 per offer and ₹0.12 per order update. Cliently adds nothing on top.'],
  ['Can I change my plan later?', 'Yes. Buying the same plan again adds the time on top. To move to another plan, pick it when your current plan ends — or write to us from Help and we’ll switch it for you.'],
  ['Do I get a bill?', 'Yes — every payment gets a numbered bill in Plans & billing → My bills. If Cliently is GST-registered it is a tax invoice with GST shown, and your GSTIN on it lets you claim input tax credit. Refunds get a credit note.'],
  ['What does “1 month free” mean?', 'Pay yearly and you pay for 11 months but get 12.'],
  ['Can I cancel?', 'Yes, any time from Plans & billing. You can download all your data before you go.']
];
const billsS = () => (S.cbills = S.cbills || {list:[], loaded:false, loading:false});
function billsLoad() { const b = billsS(); if (b.loading || !livePay() || !isOwner() || !Cl.myBills) return; b.loading = true; Cl.myBills(AUTH.token, AUTH.bizId).then(r => { b.list = r.list || []; b.loaded = true; b.loading = false; if (S.page === 'pricing') soft(); }).catch(() => { b.loading = false; b.loaded = true; }); }
const myBillsHTML = () => { if (!livePay() || !isOwner()) return ''; const b = billsS(); if (!b.loaded) { billsLoad(); return ''; }
  return `<section class="card pad"><div class="hd"><h2 style="font-size:17px">My bills</h2><span class="sub">${pl(b.list.length, 'bill', 'bills')}</span></div>${b.list.length ? b.list.map((x, i) => `<div class="mg"><span class="ico-s">${I('doc', 15)}</span><div style="flex:1;min-width:0"><b>${esc(x.no)}</b><div class="sub">${x.kind === 'credit' ? 'Credit note (refund) · ' : ''}${esc(planOf(x.plan).n)} · ${x.cycle === 'y' ? '12 months' : '1 month'} · ${new Date(x.at).toLocaleDateString('en-IN')}</div></div><b>${x.kind === 'credit' ? '−' : ''}${rs(x.price.total)}</b><button class="ghost sm" data-act="billView" data-arg="${i}">View</button></div>`).join('') : '<p class="sub" style="margin:8px 0 0">Your bills show here after your first payment.</p>'}</section>`; };
V.pricing = () => {
  const yr = S.billCycle === 'yearly', cur = S.plan;
  const users = S.calcUsers || 3, other = users * 800 + 2799, pick = users <= 2 ? PLANS[0] : users <= 5 ? PLANS[1] : PLANS[2], save = other - pick.m;
  return `<section class="price-hero${R(0)}"><span class="chip ${cur === 'trial' ? 'warn' : 'ok'}">${esc(planLabel())}</span><h1>Simple plans. Everything your business needs.</h1><p>One price for your whole team — not per person. Start free for 14 days on Pro, no card needed.</p>
<div class="seg2" role="tablist"><button class="${!yr ? 'on' : ''}" data-act="cycle" data-arg="monthly">Monthly</button><button class="${yr ? 'on' : ''}" data-act="cycle" data-arg="yearly">Yearly <em>1 month free</em></button></div></section>
<div class="plans">${PLANS.map((p, i) => { const on = cur === p.k; return `<div class="plan ${p.pop ? 'pop' : ''}${R(60 + i * 70)}">${p.pop ? '<span class="pop-tag">Most popular</span>' : ''}<b class="pn">${p.n}</b><span class="pw">${p.who}</span>
<div class="pp"><span class="pr">₹${(yr ? p.y : p.m).toLocaleString('en-IN')}</span><span class="pper">/${yr ? 'year' : 'month'}</span></div><span class="pnote">${yr ? `That’s ₹${Math.round(p.y / 12)} a month · you save ₹${(p.m * 12 - p.y).toLocaleString('en-IN')}` : `or ₹${p.y.toLocaleString('en-IN')} a year — 1 month free`}</span>
<button class="${p.pop ? 'btn' : 'ghost'} pbtn" data-act="${on ? 'noop' : 'checkout'}" data-arg="${p.k}" ${on ? 'disabled' : ''}>${on ? 'Your plan' : p.cta}</button>
<ul class="pf"><li class="pu">${I('customers', 15)} <b>${p.users} team members</b></li>${p.f.map(x => `<li>${I('check', 14, 2.6)} ${x}</li>`).join('')}</ul></div>`; }).join('')}</div>
<p class="note${R(260)}" style="text-align:center">${livePay() ? 'Prices before GST — the exact total shows before you pay.' : 'Prices plus GST where it applies — the exact total shows before you pay.'} Pay by UPI, card or net banking. Each payment is for one period; nothing renews by itself.</p>
<section class="card pad incl${R(300)}"><b>Every plan includes</b><div>${[['lock', 'End-to-end encryption'], ['device', 'Works on phone and laptop'], ['billing', 'GST billing'], ['ai', 'Cliently AI (off until you switch it on)'], ['undo', 'Free updates']].map(x => `<span>${I(x[0], 16)} ${x[1]}</span>`).join('')}</div></section>
<section class="card pad calc${R(340)}"><div style="flex:1 1 300px"><h2>How much will you save?</h2><p class="sub" style="margin:6px 0 16px;font-size:13.5px">Most businesses pay for a CRM per person plus a separate WhatsApp tool.</p>
<label class="fld">Team members: <b id="calcN" style="color:var(--ink)">${users}</b><input type="range" min="1" max="15" value="${users}" id="calcUsers" aria-label="Team members"></label></div>
<div class="calc-r"><div><span class="sub">CRM per person + WhatsApp tool</span><b class="strike" id="calcOther">₹${other.toLocaleString('en-IN')}/mo</b></div><div><span class="sub">Cliently ${pick.n}</span><b id="calcCl">₹${pick.m}/mo</b></div><div class="calc-save"><span>You save</span><b id="calcSave">₹${save.toLocaleString('en-IN')} a month</b></div><span class="note" style="margin:0">Estimate: ₹800 per person (common CRM starter price) + ₹2,799 WhatsApp tool, Dec 2026.</span></div></section>
<details class="card cmp${R(380)}" ${S.cmpOpen ? 'open' : ''}><summary data-act="cmpToggle">Compare all features ${I('down', 16, 2)}</summary><div class="scroll"><table><thead><tr><th></th>${PLANS.map(p => `<th class="num">${p.n}</th>`).join('')}</tr></thead><tbody>${COMPARE.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="num">${v === true ? `<span style="color:var(--ok)">${I('check', 15, 2.6)}</span>` : v === false ? '<span style="color:var(--dim)">—</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
<section class="faq${R(420)}"><h2>Questions</h2>${FAQ.map(f => `<details class="card"><summary>${esc(f[0])} ${I('down', 16, 2)}</summary><p>${esc(f[1])}</p></details>`).join('')}</section>
<section class="card pad endcta${R(460)}"><div><h2>${cur === 'trial' ? 'Try everything free for 14 days' : 'You’re on ' + esc(planLabel())}</h2><p class="sub" style="margin:6px 0 0;font-size:13.5px">${cur === 'trial' ? `You’re on the Pro trial — ${trialLeft()} days left. Pick a plan whenever you’re ready.` : 'You can switch plans any time.'}</p></div><button class="btn" data-act="checkout" data-arg="growth">Choose Growth — ₹${S.billCycle === 'yearly' ? '5,489/year' : '499/month'}</button></section>`;
};
const GSTLIST = [['01','Jammu & Kashmir'],['02','Himachal Pradesh'],['03','Punjab'],['04','Chandigarh'],['05','Uttarakhand'],['06','Haryana'],['07','Delhi'],['08','Rajasthan'],['09','Uttar Pradesh'],['10','Bihar'],['11','Sikkim'],['12','Arunachal Pradesh'],['13','Nagaland'],['14','Manipur'],['15','Mizoram'],['16','Tripura'],['17','Meghalaya'],['18','Assam'],['19','West Bengal'],['20','Jharkhand'],['21','Odisha'],['22','Chhattisgarh'],['23','Madhya Pradesh'],['24','Gujarat'],['26','Dadra & Nagar Haveli and Daman & Diu'],['27','Maharashtra'],['29','Karnataka'],['30','Goa'],['31','Lakshadweep'],['32','Kerala'],['33','Tamil Nadu'],['34','Puducherry'],['35','Andaman & Nicobar'],['36','Telangana'],['37','Andhra Pradesh'],['38','Ladakh']];
const livePay = () => typeof AUTH !== 'undefined' && AUTH && Cl.buyPlan && Cl.planPrice;
const rs = p => '₹' + (p / 100).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
function checkoutPrice(m) {
  const yr = S.billCycle === 'yearly', cyc = yr ? 'y' : 'm', st = coGst(m) ? coGst(m).slice(0, 2) : (m.state || ''), key = m.plan + cyc + st;
  if (!st) return null;
  if (!livePay()) { const base = planOf(m.plan)[cyc === 'y' ? 'y' : 'm'] * 100, tax = Math.round(base * .18), exact = base + tax, total = Math.round(exact / 100) * 100, intra = st === '03';
    return {taxable:base, cgst:intra ? Math.floor(tax / 2) : 0, sgst:intra ? tax - Math.floor(tax / 2) : 0, igst:intra ? 0 : tax, roundOff:total - exact, total, kind:'tax'}; }
  if (m.priceKey !== key) { m.priceKey = key; m.price = null; Cl.planPrice(AUTH.token, AUTH.bizId, m.plan, cyc, st).then(p => { if (S.modal === m && m.priceKey === key) { m.price = p; modal(); } }).catch(e => { if (S.modal === m) { m.priceErr = e.message || 'Could not get the price'; modal(); } }); }
  return m.price;
}
const coGst = m => { const g = tidy(m.gstin || '').toUpperCase(); return g && (gstCheck(g) || {}).ok ? g : ''; };
const planBlock = m => livePay() && S.plan && S.plan !== 'trial' && !S.readOnly && S.until > Date.now() && m.plan !== S.plan ? `You’re on ${planOf(S.plan).n} until ${new Date(S.until).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}. Pick another plan when it ends, add more ${planOf(S.plan).n} time now, or write to us from Help to switch sooner.` : '';
function checkoutHTML(m) {
  const p = planOf(m.plan), yr = S.billCycle === 'yearly', pr = checkoutPrice(m), blk = planBlock(m), gBad = tidy(m.gstin || '') && !coGst(m), needBiz = !!coGst(m);
  if (m.stage === 'busy') return `<div class="modal-bg"><div class="modal" style="width:min(440px,100%)"><div class="oauth-wait"><span class="spin"></span><b style="font-size:16px">Waiting for payment…</b><p class="sub" style="margin:0">Finish the payment in the window that opened.</p></div></div></div>`;
  if (m.stage === 'done') return `<div class="modal-bg" data-act="closeModal"><div class="modal" style="width:min(440px,100%)"><div class="oauth-wait"><span class="okring">${I('check', 26, 3)}</span><b style="font-size:18px">Welcome to ${p.n}!</b><p class="sub" style="margin:0;max-width:320px">${livePay() ? 'Payment received. Your bill appears in Plans & billing → My bills in a minute.' : 'Demo — no money was taken.'}</p></div><div class="df"><button class="btn" style="flex:1" data-act="closeModal" data-x="1">Start using Cliently</button></div></div></div>`;
  const rows = !pr ? `<div class="hd sub"><span>${m.priceErr ? esc(m.priceErr) : !(m.state || coGst(m)) ? 'Pick your state below to see the total' : 'Getting the price…'}</span></div>` : `<div class="hd"><span>${p.n} · ${yr ? '12 months' : '1 month'}</span><span>${rs(pr.taxable)}</span></div>${pr.kind === 'bos' ? `<div class="hd sub"><span>No GST — Cliently is not GST-registered</span><span>₹0.00</span></div>` : pr.igst ? `<div class="hd sub"><span>IGST 18%</span><span>${rs(pr.igst)}</span></div>` : `<div class="hd sub"><span>CGST 9%</span><span>${rs(pr.cgst)}</span></div><div class="hd sub"><span>SGST 9%</span><span>${rs(pr.sgst)}</span></div>`}${pr.roundOff ? `<div class="hd sub"><span>Round off</span><span>${pr.roundOff > 0 ? '' : '−'}${rs(Math.abs(pr.roundOff))}</span></div>` : ''}<div class="hd tot"><b>Total</b><b>${rs(pr.total)}</b></div>`;
  return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Checkout" style="width:min(460px,100%)"><div style="padding:22px;display:flex;flex-direction:column;gap:14px"><div class="hd"><h2 style="font-size:19px">${p.n} plan</h2><div class="seg2 sm"><button class="${!yr ? 'on' : ''}" data-act="cycle" data-arg="monthly">Monthly</button><button class="${yr ? 'on' : ''}" data-act="cycle" data-arg="yearly">Yearly</button></div></div>
  <div class="bill">${rows}${yr ? `<span class="chip ok" style="align-self:flex-start">You save ${inr(p.m * 12 - p.y)} vs monthly</span>` : ''}</div>
  <div class="fld">Pay with<div class="paym">${['UPI', 'Card', 'Net banking'].map(x => `<button class="${(m.pay || 'UPI') === x ? 'on' : ''}" data-act="payPick" data-arg="${x}">${x}</button>`).join('')}</div></div>
  ${m.plan === 'starter' && (extraOn() > 2 || S.team.length > 2) ? `<div class="tipbar warnb" style="padding:10px 12px;border-radius:12px;font-size:12.5px">${I('info', 15, 2)} <span>Starter allows 2 extra apps and 2 team members. You use ${pl(extraOn(), 'extra app', 'extra apps')} and ${pl(S.team.length, 'member', 'members')} now — pick which to keep after paying. Campaigns and automations will lock.</span></div>` : ''}${S.plan === 'trial' ? `<p class="note" style="margin:0">Your ${p.n} plan starts now, and the ${trialLeft()} trial days left are added on top.</p>` : ''}${blk ? `<div class="tipbar warnb" style="padding:10px 12px;border-radius:12px;font-size:12.5px">${I('info', 15, 2)} <span>${esc(blk)}</span></div>` : ''}
  <label class="fld">Your state (for the bill)<select class="inp" data-m="state" ${coGst(m) ? 'disabled' : ''}>${opt([['', 'Pick your state']].concat(GSTLIST.map(x => [x[0], x[1]])), coGst(m) ? coGst(m).slice(0, 2) : (m.state || ''))}</select></label>
  <label class="fld">GSTIN for the bill (optional)<input class="inp" data-m="gstin" placeholder="e.g. 03AAFCB1234K1Z3" value="${esc(m.gstin || '')}">${gBad ? `<small style="color:var(--bad)">${esc((gstCheck(tidy(m.gstin)) || {}).msg || 'This GSTIN looks wrong')}</small>` : ''}</label>
  ${needBiz ? `<label class="fld">Business name (as on your GST certificate)<input class="inp" data-m="bname" value="${esc(m.bname || (S.profile && S.profile.name) || '')}"></label><label class="fld">Business address (as on your GST certificate)<input class="inp" data-m="baddr" value="${esc(m.baddr || (S.profile && S.profile.addr) || '')}"></label>` : ''}
  <p class="note" style="margin:0">${livePay() ? `One-time payment for ${yr ? '12 months' : '1 month'}, through Razorpay. Your bill appears in Plans & billing. Nothing renews by itself.` : 'Demo — no money is taken.'}</p></div>
  <div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Cancel</button><button class="btn" style="flex:2" data-act="payNow" ${pr && !blk && !gBad ? '' : 'disabled'}>Pay ${pr ? rs(pr.total) : ''}</button></div></div></div>`;
}
const lockHTML = (what, why) => `<section class="card lock${R(0)}">${icoBox('lock', 52)}<h2 style="font-size:22px">${esc(what)} ${/s$/.test(what) ? 'are' : 'is'} part of the Growth plan</h2><p class="sub" style="max-width:460px;margin:0;font-size:14px;color:var(--mute)">${esc(why)}</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-act="checkout" data-arg="growth">Upgrade to Growth — ₹499/month</button><button class="ghost" data-go="pricing">See all plans</button></div></section>`;

{ const _vp = V.pricing; V.pricing = (...a) => _vp(...a) + myBillsHTML(); }
const DM = {
  app:(n, ic, btn = 'Connect') => `<div class="dm-app"><div class="dm-side"><i></i><i></i><i class="on"></i><i></i><i></i></div><div class="dm-main"><b class="dm-h">Apps</b><div class="dm-card hl">${icoBox(ic, 30)}<span><b>${n}</b><small>Not connected</small></span><span class="dm-btn" data-t>${btn}</span></div><div class="dm-card">${icoBox('mail', 30)}<span><b>Gmail</b><small>Connected</small></span><i class="dm-dot"></i></div></div></div>`,
  win:(title, body) => `<div class="dm-win"><div class="dm-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="dm-wb">${body}</div></div>`,
  login:(prov, mail = 'owner@yourstore.in') => DM.win(prov + ' — sign in', `<b class="dm-t">Sign in to ${prov}</b><div class="dm-in"><span class="dm-type" data-txt="${mail}"></span></div><div class="dm-in pw">••••••••</div><span class="dm-btn wide" data-t>Continue</span>`),
  allow:(prov, perms) => DM.win(prov, `<b class="dm-t">Cliently wants to:</b>${perms.map(p => `<div class="dm-perm">${I('check', 13, 2.6)} ${p}</div>`).join('')}<div class="dm-row"><span class="dm-btn ghost">Cancel</span><span class="dm-btn" data-t>Allow</span></div>`),
  pick:(prov, title, items) => DM.win(prov, `<b class="dm-t">${title}</b>${items.map((x, i) => `<div class="dm-pick ${i ? '' : 'hl'}" ${i ? '' : 'data-t'}><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}`),
  form:(prov, title, fields, btn) => DM.win(prov, `<b class="dm-t">${title}</b>${fields.map(f => `<div class="dm-lbl">${f[0]}</div><div class="dm-in"><span class="dm-type" data-txt="${f[1]}"></span></div>`).join('')}<span class="dm-btn wide" data-t>${btn}</span>`),
  phone:(lines) => `<div class="dm-phone"><div class="dm-notch"></div>${lines.map(l => `<div class="dm-sms">${l}</div>`).join('')}</div>`,
  done:(n, ic, note) => `<div class="dm-app"><div class="dm-side"><i></i><i></i><i class="on"></i><i></i><i></i></div><div class="dm-main"><b class="dm-h">Apps</b><div class="dm-card ok">${icoBox(ic, 30)}<span><b>${n}</b><small>Working · ${note}</small></span><i class="dm-dot"></i></div><div class="dm-toast">${I('check', 14, 2.6)} ${n} connected</div></div></div>`,
  menu:(prov, path) => DM.win(prov, `<div class="dm-menu">${path.map((p, i) => `<div class="${i === path.length - 1 ? 'hl' : ''}" ${i === path.length - 1 ? 'data-t' : ''}>${p}</div>`).join('')}</div>`),
  qr:() => `<div class="dm-qr"><div class="dm-qrc">${Array.from({length:49}, (_, i) => `<i style="opacity:${(i * 7 + i * i) % 3 ? 1 : 0}"></i>`).join('')}</div><b>Scan to get the Cliently app</b><small>Android and iPhone</small></div>`
};
const DEMOS = {
  wa:{t:'Connect WhatsApp Business', s:[
    ['Open Apps in Cliently and tap Connect next to WhatsApp.', DM.app('WhatsApp Business', 'wa')],
    ['A Meta window opens. Sign in with the Facebook account that runs your business page.', DM.login('Meta')],
    ['Pick your business, or make a new one with your shop name.', DM.pick('Meta', 'Choose your business', [['Your Store', 'yourstore.in'], ['Create a new business', '']])],
    ['Type the WhatsApp number your customers already know.', DM.form('Meta', 'Your WhatsApp number', [['Phone number', '+91 98XXX XX210']], 'Send code')],
    ['Meta sends a 6-digit code by SMS. Type it in to prove the number is yours.', DM.phone(['<b>WhatsApp code</b>', 'Your verification code is 482 915'])],
    ['Last step, only once: in WhatsApp Manager tap Add payment method and add a card. Meta bills offers to this card.', DM.form('WhatsApp Manager', 'Add payment method', [['Card number', '4111 •••• •••• 1234'], ['Name on card', 'Your Store']], 'Save')],
    ['Done! WhatsApp chats now come into your Inbox.', DM.done('WhatsApp Business', 'wa', 'chats syncing')]]},
  ig:{t:'Connect Instagram', s:[
    ['Open Apps and tap Connect next to Instagram.', DM.app('Instagram', 'ig')],
    ['Sign in with Facebook in the Meta window.', DM.login('Meta')],
    ['Pick your shop’s Instagram account. It must be a business or creator account.', DM.pick('Meta', 'Choose Instagram account', [['@yourstore', 'Business account'], ['@personal', 'Personal — not allowed']])],
    ['Allow Cliently to read and reply to your DMs.', DM.allow('Meta', ['Read your Instagram messages', 'Reply from Cliently'])],
    ['Done! Instagram DMs now come into your Inbox.', DM.done('Instagram', 'ig', 'DMs syncing')]]},
  gmail:{t:'Connect Gmail', s:[
    ['Open Apps and tap Connect next to Gmail.', DM.app('Gmail', 'mail')],
    ['Choose the Gmail your customers write to.', DM.pick('Google', 'Choose an account', [['owner@yourstore.in', 'Your Store'], ['Use another account', '']])],
    ['Tap Allow so Cliently can show and send your emails.', DM.allow('Google', ['Read your email', 'Send email for you'])],
    ['Done! Customer emails now show in Inbox.', DM.done('Gmail', 'mail', 'emails syncing')]]},
  calls:{t:'Connect business calls', s:[
    ['Open Apps and tap Connect next to Business calls.', DM.app('Business calls', 'call')],
    ['Scan the code with your phone to install the Cliently app.', DM.qr()],
    ['Open the app and allow it to read your call log.', DM.phone(['<b>Allow Cliently to access your call logs?</b>', '<span class="dm-btn sm" data-t>Allow</span>'])],
    ['Done! Calls and missed calls show on Home and Today.', DM.done('Business calls', 'call', 'calls syncing')]]},
  ga:{t:'Connect Google Analytics', s:[
    ['Open Website (or Apps) and tap Sign in with Google.', DM.app('Google Analytics', 'web', 'Sign in')],
    ['Choose the Gmail you used for Google Analytics.', DM.pick('Google', 'Choose an account', [['owner@yourstore.in', 'Your Store'], ['Use another account', '']])],
    ['Tap Allow — Cliently can only read your numbers.', DM.allow('Google', ['See your Google Analytics data'])],
    ['Pick your website.', DM.pick('Cliently', 'Pick your website', [['yourstore.in', 'G-8XK2Q7RL'], ['old test site', 'no visits']])],
    ['Done! Visitors show on the Website page.', DM.done('Google Analytics', 'web', 'visitors loading')]]},
  razorpay:{t:'Connect Razorpay', s:[
    ['Open Apps and tap Connect next to Razorpay.', DM.app('Razorpay', 'pay')],
    ['Sign in to your Razorpay account. No account? Sign up in the same window.', DM.login('Razorpay')],
    ['Tap Allow so Cliently can make payment links for you.', DM.allow('Razorpay', ['Create payment links', 'See which payments came in'])],
    ['Done! Send pay links from chats, orders and invoices.', DM.done('Razorpay', 'pay', 'payments syncing')]]},
  ship:{t:'Connect Shiprocket', s:[
    ['In Shiprocket, go to Settings → API → Configure.', DM.menu('Shiprocket', ['Settings', 'API', 'Configure'])],
    ['Tap Create user (Shiprocket calls it an API user). Use a new email — not your Shiprocket login.', DM.form('Shiprocket', 'Create an API user', [['Email', 'api@yourstore.in']], 'Create user')],
    ['Shiprocket emails the password to your main login email.', DM.phone(['<b>Shiprocket</b>', 'Login for Cliently created. Password: ••••••••'])],
    ['In Cliently, open Apps → Shiprocket and enter that email and password.', DM.form('Cliently', 'Connect Shiprocket', [['Login email', 'api@yourstore.in'], ['Password', '••••••••']], 'Connect my Shiprocket')],
    ['Done! Dispatch now shows live courier rates and prints labels.', DM.done('Shiprocket', 'orders', 'rates live')]]},
  shopify:{t:'Connect Shopify', s:[
    ['Open Apps and tap Connect next to Shopify.', DM.app('Shopify', 'web')],
    ['Shopify opens. Tap Install to add Cliently to your store.', DM.allow('Shopify', ['See orders and customers', 'See products and stock'])],
    ['Done! Website orders come into Orders, marked “Shopify”.', DM.done('Shopify', 'web', 'orders syncing')]]},
  gbp:{t:'Connect Google reviews', s:[
    ['Open Reviews (or Apps) and tap Connect.', DM.app('Google reviews', 'star')],
    ['Choose the Gmail that manages your shop on Google Maps.', DM.pick('Google', 'Choose an account', [['owner@yourstore.in', 'Your Store'], ['Use another account', '']])],
    ['Tap Allow so Cliently can show and reply to reviews.', DM.allow('Google', ['See your reviews', 'Reply to reviews'])],
    ['Pick your shop.', DM.pick('Cliently', 'Pick your business', [['Your Store', 'Model Town, Jalandhar'], ['Your Store — Ludhiana', 'Ferozepur Road']])],
    ['Done! Reviews are on the Reviews page — reply in one tap.', DM.done('Google reviews', 'star', '128 reviews')]]},
  gst:{t:'Check a GST number', s:[
    ['Type a GSTIN in any customer or invoice form.', DM.form('Cliently', 'Add customer', [['GSTIN', '03AAFCB1234K1Z3']], 'Save')],
    ['Cliently checks it for free and shows the state. Tap Fetch business name to fill the name.', DM.done('GST number check', 'billing', 'valid · Punjab')]]},
  pin:{t:'Pincode auto-fill', s:[
    ['Type a 6-digit pincode in any address.', DM.form('Cliently', 'Add customer', [['Pincode', '144001']], 'Save')],
    ['City and state fill in by themselves.', DM.done('Pincode auto-fill', 'visit', 'Jalandhar, Punjab')]]}
};
let demoT = null;
function demoHTML(m) {
  const d = DEMOS[m.key], i = m.i || 0, sc = d.s[i];
  return `<div class="modal-bg" data-act="closeModal"><div class="modal demo" role="dialog" aria-label="${esc(d.t)} — demo video"><div class="dm-top"><b>${esc(d.t)}</b><span class="sub">Step ${i + 1} of ${d.s.length}</span><button class="ib" data-act="closeModal" data-x="1" aria-label="Close" style="width:36px;height:36px">${I('x', 15, 2)}</button></div>
  <div class="dm-stage" id="dmStage"><div class="dm-scene" id="dmScene">${sc[1]}</div><div class="dm-cursor" id="dmCur"></div></div>
  <div class="dm-cap" id="dmCap">${esc(sc[0])}</div>
  <div class="dm-ctrl"><button class="ib" data-act="demoStep" data-arg="-1" aria-label="Previous step" ${i ? '' : 'disabled'}>${I('back', 15, 2)}</button><button class="ib play" data-act="demoPlay" aria-label="${m.playing ? 'Pause' : 'Play'}">${m.playing ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>' : '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>'}</button><button class="ib" data-act="demoStep" data-arg="1" aria-label="Next step" ${i < d.s.length - 1 ? '' : 'disabled'}>${I('chev', 15, 2)}</button>
  <div class="dm-prog">${d.s.map((_, j) => `<i class="${j < i ? 'done' : j === i ? 'now' : ''}" ${j === i && m.playing ? 'style="--d:4.2s"' : ''}><b></b></i>`).join('')}</div>
  ${m.key !== 'gst' && m.key !== 'pin' && appOf(m.key) && !isOn(appOf(m.key)) ? `<button class="btn sm" data-act="demoConnect" data-arg="${m.key}">Connect now</button>` : ''}</div></div></div>`;
}
function demoRun() {
  clearTimeout(demoT); const m = S.modal; if (!m || m.type !== 'demo') return;
  const st = $('dmStage'), cur = $('dmCur'); if (!st) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  cur.style.transition = 'none'; cur.style.left = '82%'; cur.style.top = '86%';
  const types = [...st.querySelectorAll('.dm-type')]; types.forEach(t => t.textContent = '');
  let delay = 350;
  types.forEach(t => { const txt = t.dataset.txt; [...txt].forEach((ch, k) => setTimeout(() => { if (t.isConnected) t.textContent = txt.slice(0, k + 1); }, delay + k * (reduce ? 0 : 38))); delay += txt.length * (reduce ? 0 : 38) + 200; });
  const tgt = st.querySelector('[data-t]');
  setTimeout(() => { if (!tgt || !tgt.isConnected) return; const a = st.getBoundingClientRect(), b = tgt.getBoundingClientRect(); cur.style.transition = 'left .9s cubic-bezier(.2,.8,.2,1), top .9s cubic-bezier(.2,.8,.2,1)'; cur.style.left = ((b.left + b.width * .6 - a.left) / a.width * 100) + '%'; cur.style.top = ((b.top + b.height * .6 - a.top) / a.height * 100) + '%'; setTimeout(() => { if (!tgt.isConnected) return; tgt.classList.add('press'); cur.classList.add('click'); setTimeout(() => cur.classList.remove('click'), 450); }, 950); }, delay);
  if (m.playing) demoT = setTimeout(() => { if (S.modal !== m) return; const d = DEMOS[m.key]; if ((m.i || 0) < d.s.length - 1) { m.i = (m.i || 0) + 1; modal(); } else { m.playing = false; modal(); } }, Math.max(4200, delay + 1900));
}
const AUTOX = {
  realty:[['Instant reply to portal leads', 'A WhatsApp with brochure and price list within a minute of a 99acres or MagicBricks lead.', true, 640, 'Speed wins'], ['Site visit reminder', 'WhatsApp the evening before and 2 hours before the visit, with location pin.', true, 210, 'Fewer no-shows'], ['Blocked unit expiry alert', 'Tells you when a unit stays blocked 7 days without token money.', true, 18, 'Inventory'], ['Instalment reminder', 'Demand letter with bank details 7 days before each instalment (token, slab, possession), then a reminder on the due date.', true, 42, 'Collections']],
  edu:[['Demo class reminder', 'Parents get a reminder the evening before and 1 hour before.', true, 320, 'More attend'], ['Fee instalment reminder', 'On the due date and 3 days after, with a UPI link.', true, 540, 'On-time fees'], ['Absent alert to parent', 'If a student misses 2 classes in a row.', false, 0, 'Retention']],
  clinic:[['Appointment reminder', '24 hours and 2 hours before, with one-tap confirm.', true, 980, 'Fewer no-shows'], ['Recall when check-up is due', 'Six-month and follow-up recalls with a booking link.', true, 210, 'Fill empty slots'], ['After-visit care message', 'Care instructions the same evening, review request after 3 days.', false, 0, 'Care']],
  whole:[['Payment reminder by days overdue', 'Ledger PDF on WhatsApp at 15, 30 and 45 days.', true, 186, 'Faster collections'], ['Credit limit hold', 'Orders above a dealer\'s credit limit wait for your OK.', true, 22, 'Risk'], ['Reorder nudge', 'When a dealer goes past their usual reorder gap.', false, 0, 'Repeat orders'], ['Daily visit plan for salesmen', 'At 9 AM each salesman gets the day’s dealer list on WhatsApp, with what each dealer owes.', false, 0, 'Field visits']],
  services:[['Proposal follow-up', 'Nudge 3 days after a proposal is opened but not accepted.', true, 34, 'Win more'], ['Retainer renewal alert', '30 days before a retainer ends.', true, 9, 'Renewals'], ['Monthly invoice', 'Raises retainer invoices on the 1st with a pay link.', true, 12, 'Cash flow']],
  mfg:[['RFQ acknowledgement', 'Buyer gets a "received, quote by tomorrow" message instantly.', true, 96, 'Speed'], ['Dispatch update', 'LR number and transporter details sent when an order ships.', true, 140, 'Fewer calls'], ['Dealer reorder nudge', 'When a dealer misses their usual monthly order.', false, 0, 'Repeat orders'], ['Quote follow-up', 'If a buyer is quiet 3 days after a quote, a polite WhatsApp goes out and a follow-up lands in Today.', true, 58, 'Win more'], ['Sample follow-up', 'Asks for feedback 5 days after a sample is dispatched.', false, 0, 'Win more']],
  travel:[['Itinerary in 3 hours', 'Alerts you when an enquiry has no itinerary after 3 hours.', true, 120, 'Speed wins'], ['Balance payment reminder', '10 and 3 days before departure, with a UPI link.', true, 64, 'Collections'], ['Travel-day kit', 'Tickets, vouchers and contacts the evening before departure.', true, 48, 'Happy trips'], ['Passport check', 'Warns you when a traveller’s passport expires within 6 months of the return date.', true, 11, 'No last-minute trouble']]
};
const autoList = () => S.biz === 'store' ? S.automations : (S.autos[S.biz] = S.autos[S.biz] || AUTOX[S.biz].map((a, i) => ({id:'x' + i, name:a[0], desc:a[1], on:a[2], runs:a[3], tag:a[4]})).concat(S.automations.filter(a => ['a4','a6','a8'].includes(a.id)).map(a => clone(a))));
V.automations = () => {
  const L = autoList(), runs = L.filter(a => a.on).reduce((a, x) => a + x.runs, 0);
  return `<section class="card pad${R(0)}" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">${icoBox('automations', 44)}<div style="flex:1 1 240px"><div class="big">${pl(Math.round(runs * 1.5 / 60), 'hour', 'hours')} saved</div><p class="sub" style="margin:4px 0 0;font-size:13px">${runs.toLocaleString('en-IN')} jobs done by themselves this month</p></div><span class="chip ok">${L.filter(a => a.on).length} of ${L.length} on</span></section>
<section class="card${R(80)}">${L.map(a => `<div class="auto" style="border-top:1px solid #1C1C20"><div style="flex:1;min-width:0"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:14px">${esc(a.name)}</b><span class="chip neu">${esc(a.tag)}</span></div><p class="sub" style="margin:4px 0 0;font-size:13px;color:var(--mute)">${esc(a.desc)}</p>${a.on && a.runs ? `<span class="sub">Ran ${a.runs.toLocaleString('en-IN')} times this month</span>` : ''}</div><button class="sw ${a.on ? 'on' : ''}" data-act="togAuto" data-arg="${esc(a.id)}" aria-label="${esc(a.name)}" aria-pressed="${a.on}"><i></i></button></div>`).join('')}</section>
<p class="note">Ready-made for ${esc({store:'online stores', realty:'real estate', edu:'coaching institutes', clinic:'clinics', whole:'wholesalers and traders', services:'agencies and service businesses', mfg:'manufacturers', travel:'travel businesses'}[S.biz])}. Each one is a single switch.</p>`;
};
const MN3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function dateOf(v) {
  const t = new Date(); t.setHours(12, 0, 0, 0); if (v == null || v === '') return null;
  if (typeof v === 'number') { const d = new Date(t); d.setDate(d.getDate() - v); return d; }
  const s = String(v).trim();
  if (/^today$/i.test(s)) return t; if (/^yesterday$/i.test(s)) { const d = new Date(t); d.setDate(d.getDate() - 1); return d; }
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12);
  m = s.match(/^(\d{1,2}) ([A-Za-z]{3})(?: (\d{4}))?$/);
  if (m) { const mo = MN3.indexOf(m[2][0].toUpperCase() + m[2].slice(1, 3).toLowerCase()); if (mo < 0) return null; let d = new Date(m[3] ? +m[3] : t.getFullYear(), mo, +m[1], 12); if (!m[3] && d > t) d.setFullYear(d.getFullYear() - 1); return d; }
  return null;
}
const EXT = () => {
  const cn = id => (S.customers.find(c => c.id === id) || {}).name || '';
  const t = T(), L = [
    ['customers', t.cust, ['Name', 'City', 'Phone', 'Came from', t.hasOrders === false ? 'Visits' : 'Orders', 'Spent (₹)', 'Last active', 'Tags', 'Note'], () => (S.customers || []).map(c => ({d:dateOf(c.last), r:[c.name, c.city, c.phone, c.ch, c.orders, c.spent, dateOf(c.last) ? fmtD(dateOf(c.last)) : '', (c.tags || []).join(', '), c.note || '']}))],
    ['orders', 'Orders', ['Order', 'Customer', 'Items', 'Amount (₹)', 'Payment', 'Courier', 'Tracking', 'Date', 'Status'], () => (S.orders || []).map(o => ({d:dateOf(o.date), r:[o.id, o.custName || cn(o.cust), o.items, o.amt, o.pay, o.courier, o.awb || '', fmtD(dateOf(o.date)) || o.date, o.status]}))],
    ['bills', 'Bills', ['Number', 'Customer', 'Amount (₹)', 'Paid (₹)', 'Due (₹)', 'Date', 'Due date', 'Status'], () => (S.invoices || []).map(i => ({d:dateOf(i.date), r:[i.id, i.custName || cn(i.cust), i.amt, i.status === 'paid' ? i.amt : (i.paidAmt || 0), dueOf(i), fmtD(dateOf(i.date)) || i.date, i.due, i.status]}))],
    ['payments', 'Payments', ['Bill', 'Customer', 'Received (₹)', 'Bill date', 'Status'], () => (S.invoices || []).filter(i => i.status === 'paid' || i.paidAmt).map(i => ({d:dateOf(i.date), r:[i.id, i.custName || cn(i.cust), i.status === 'paid' ? i.amt : i.paidAmt, fmtD(dateOf(i.date)) || i.date, i.status === 'paid' ? 'Paid in full' : 'Part paid']}))],
    ['enquiries', t.deals || 'Enquiries', ['Name', 'What', 'Value (₹)', 'Chance %', 'Next step', 'Stage', 'Owner'], () => (S.deals || []).map(d => ({d:dateOf(d.idle || 0), r:[d.name, d.what, d.value, d.heat, d.step, d.stage || '', d.owner]}))],
    ['followups', 'Follow-ups', ['Task', 'Customer', 'When', 'Done'], () => (S.tasks || []).map(x => ({d:null, r:[x.title, cn(x.cust), (x.due || '') + ' ' + (x.when || ''), x.done ? 'Yes' : 'No']}))],
    ['chats', 'Chats', ['Customer', 'Channel', 'Messages', 'Last message', 'Owner'], () => (S.convos || []).map(c => ({d:null, r:[c.name || cn(c.cust), {wa:'WhatsApp', ig:'Instagram', mail:'Gmail'}[c.ch] || c.ch, (c.msgs || []).length, ((c.msgs || []).slice(-1)[0] || {}).text || '', c.owner || '']}))],
    ['products', t.items || 'Products', ['Name', 'Price (₹)', 'Stock', 'Sold', 'GST %', 'HSN/SAC'], () => (S.products || []).map(x => ({d:null, r:[x.name, x.price, x.stock, x.sold || 0, x.gst ?? '', x.hsn || '']}))]
  ];
  return L.filter(x => x[0] !== 'orders' || (S.orders && S.orders.length) || t.hasOrders);
};
const fmtD = d => d ? d.getDate() + ' ' + MN3[d.getMonth()] + ' ' + d.getFullYear() : '';
function exRange() {
  const e = S.ex, n = new Date(), y = n.getFullYear(), m = n.getMonth(), day = (Y, M, D, end) => new Date(Y, M, D, end ? 23 : 0, end ? 59 : 0, end ? 59 : 0);
  switch (e.period) {
    case 'month': return [day(y, m, 1), day(y, m + 1, 0, 1), 'This month'];
    case 'last': return [day(y, m - 1, 1), day(y, m, 0, 1), 'Last month'];
    case '3m': return [day(y, m - 2, 1), day(y, m + 1, 0, 1), 'Last 3 months'];
    case 'fy': { const s0 = m >= 3 ? y : y - 1; return [day(s0, 3, 1), day(s0 + 1, 2, 31, 1), 'FY ' + s0 + '–' + String(s0 + 1).slice(2)]; }
    case 'year': return [day(+e.year, 0, 1), day(+e.year, 11, 31, 1), 'Year ' + e.year];
    case 'custom': { const a = e.from ? new Date(e.from + 'T00:00') : null, b = e.to ? new Date(e.to + 'T23:59:59') : null; return [a, b, (e.from || '…') + ' to ' + (e.to || '…')]; }
    default: return [null, null, 'All time'];
  }
}
function exRows() {
  const [a, b] = exRange(), keep = x => x.d == null || ((!a || x.d >= a) && (!b || x.d <= b));
  return EXT().filter(x => S.ex.types.includes(x[0])).map(x => ({key:x[0], name:x[1], head:x[2], rows:x[3]().filter(keep).map(y => y.r)}));
}
function exportCard() {
  if (!S.ex) S.ex = {types:['customers', 'orders', 'bills', 'payments'], period:'month', year:new Date().getFullYear(), from:'', to:'', fmt:'xlsx'};
  const e = S.ex, ys = [0, 1, 2, 3].map(i => new Date().getFullYear() - i), rows = exRows(), total = rows.reduce((s, x) => s + x.rows.length, 0);
  const chip = (on, act, arg, txt) => `<button class="exchip ${on ? 'on' : ''}" data-act="${act}" data-arg="${arg}" aria-pressed="${on}">${on ? I('check', 13, 2.6) : ''}${esc(txt)}</button>`;
  return `<section class="card pad excard${R(0)}"><div class="hd"><div><h2 style="display:flex;align-items:center;gap:8px">${I('download', 17)} Download your data</h2><p class="sub" style="margin:4px 0 0">Pick what, when and how — the file is made on this device. Nothing is sent anywhere.</p></div></div>
  <div class="exrow"><span class="exl">1 · What</span><div class="exchips">${EXT().map(x => chip(e.types.includes(x[0]), 'exT', x[0], x[1])).join('')}<button class="lnk" data-act="exAll">${e.types.length === EXT().length ? 'Clear' : 'Select all'}</button></div></div>
  <div class="exrow"><span class="exl">2 · When</span><div class="exchips">${[['month', 'This month'], ['last', 'Last month'], ['3m', 'Last 3 months'], ['fy', 'This financial year'], ['year', 'A full year'], ['custom', 'Pick dates'], ['all', 'All time']].map(x => chip(e.period === x[0], 'exP', x[0], x[1])).join('')}</div></div>
  ${e.period === 'year' ? `<div class="exrow"><span class="exl"></span><div class="exchips">${ys.map(y => chip(+e.year === y, 'exY', y, String(y))).join('')}</div></div>` : ''}
  ${e.period === 'custom' ? `<div class="exrow"><span class="exl"></span><div class="exchips"><label class="exdate">From<input type="date" id="exFrom" value="${esc(e.from)}" max="${today()}"></label><label class="exdate">To<input type="date" id="exTo" value="${esc(e.to)}" max="${today()}"></label></div></div>` : ''}
  <div class="exrow"><span class="exl">3 · Format</span><div class="exchips">${[['xlsx', 'Excel'], ['csv', 'CSV'], ['pdf', 'PDF']].map(x => chip(e.fmt === x[0], 'exF', x[0], x[1])).join('')}</div></div>
  <div class="exfoot"><span class="sub">${e.types.length ? `<b style="color:var(--ink)">${total.toLocaleString('en-IN')}</b> ${total === 1 ? 'row' : 'rows'} · ${esc(exRange()[2])}${e.fmt === 'csv' && rows.length > 1 ? ' · one file per type, in a .zip' : ''}` : 'Pick at least one type'}</span><button class="btn" data-act="exGo" ${e.types.length ? '' : 'disabled'}>${I('download', 15)} Download</button></div></section>`;
}
const dlFile = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
const csvOf = x => '\ufeff' + [x.head, ...x.rows].map(r => r.map(v => { let s = String(v ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\r\n');
function zipOf(files) {
  const te = new TextEncoder(), crcT = Array.from({length:256}, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const parts = [], cent = []; let off = 0;
  const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  for (const f of files) {
    const name = te.encode(f.name), data = te.encode(f.text), c = crc(data);
    const head = [...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0)];
    parts.push(new Uint8Array(head), name, data);
    cent.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), name);
    off += head.length + name.length + data.length;
  }
  const csz = cent.reduce((s, x) => s + x.length, 0);
  return new Blob([...parts, ...cent, new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(csz), ...u32(off), ...u16(0)])], {type:'application/zip'});
}
function exGo() {
  const rows = exRows(), label = exRange()[2], biz = (S.profile && S.profile.name) || 'Cliently', base = (biz + ' ' + label).replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ').trim();
  if (!rows.length) return toast('Pick at least one type');
  if (S.ex.fmt === 'csv') {
    if (rows.length === 1) dlFile(new Blob([csvOf(rows[0])], {type:'text/csv'}), base + ' ' + rows[0].name + '.csv');
    else dlFile(zipOf(rows.map(x => ({name:x.name.replace(/[^\w -]/g, '') + '.csv', text:csvOf(x)}))), base + '.zip');
  } else if (S.ex.fmt === 'pdf') {
    const x = v => String(v ?? '').replace(/[<>&"]/g, c => ({'<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;'})[c]);
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${x(base)}</title><style>@page{size:A4 landscape;margin:14mm}body{font:11px/1.45 Inter,system-ui,Arial,sans-serif;color:#18181B}h1{font-size:20px;margin:0}p.m{color:#71717A;margin:4px 0 18px}h2{font-size:14px;margin:22px 0 8px;break-after:avoid}table{width:100%;border-collapse:collapse}th{text-align:left;background:#F4F4F5;font-weight:600}th,td{padding:6px 8px;border-bottom:1px solid #E4E4E7;vertical-align:top}tr{break-inside:avoid}.n{text-align:right;font-variant-numeric:tabular-nums}</style></head><body><h1>${x(biz)}</h1><p class="m">${x(label)} · made ${x(fmtD(new Date()))} with Cliently</p>${rows.map(r => `<h2>${x(r.name)} · ${r.rows.length}</h2><table><thead><tr>${r.head.map(h => `<th>${x(h)}</th>`).join('')}</tr></thead><tbody>${r.rows.map(rr => `<tr>${rr.map(v => `<td class="${typeof v === 'number' ? 'n' : ''}">${typeof v === 'number' ? v.toLocaleString('en-IN') : x(v)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${r.head.length}" style="color:#A1A1AA">Nothing in this period</td></tr>`}</tbody></table>`).join('')}</body></html>`;
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f);
    f.srcdoc = html; f.onload = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { dlFile(new Blob([html], {type:'text/html'}), base + '.html'); toast('Open the file and choose Print → Save as PDF'); } setTimeout(() => f.remove(), 60000); };
    return toast('Choose “Save as PDF” in the print window');
  } else {
    const xe = v => String(v ?? '').replace(/[<>&"]/g, c => ({'<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;'})[c]);
    const book = `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/><Interior ss:Color="#F4F4F5" ss:Pattern="Solid"/></Style></Styles>${rows.map(r => `<Worksheet ss:Name="${xe(r.name.slice(0, 31))}"><Table>${r.head.map(() => '<Column ss:Width="110"/>').join('')}<Row>${r.head.map(h => `<Cell ss:StyleID="h"><Data ss:Type="String">${xe(h)}</Data></Cell>`).join('')}</Row>${r.rows.map(rr => `<Row>${rr.map(v => `<Cell><Data ss:Type="${typeof v === 'number' ? 'Number' : 'String'}">${xe(v)}</Data></Cell>`).join('')}</Row>`).join('')}</Table></Worksheet>`).join('')}</Workbook>`;
    dlFile(new Blob([book], {type:'application/vnd.ms-excel'}), base + '.xls');
  }
  toast('Downloaded · ' + rows.reduce((s, x) => s + x.rows.length, 0).toLocaleString('en-IN') + ' rows');
}
const myBills = days => (S.invoices || []).filter(i => !i.quote && i.status !== 'quote' && i.status !== 'cancelled' && /^\d{4}-\d{2}-\d{2}$/.test(String(i.date || '')) && dayAge(i.date) < days);
const billStats = days => { const L = myBills(days), sum = L.reduce((a, i) => a + (+i.amt || 0), 0), by = {}; L.forEach(i => { by[i.cust] = (by[i.cust] || 0) + 1; });
  const buyers = Object.keys(by).length, again = Object.values(by).filter(n => n >= 2).length;
  return {n:L.length, sum, avg:L.length ? sum / L.length : 0, buyers, again, top:Object.entries(L.reduce((m, i) => (m[i.cust] = (m[i.cust] || 0) + (+i.amt || 0), m), {})).sort((a, b) => b[1] - a[1]).slice(0, 5)}; };
function realReports() {
  const d = +S.rtab || 30, x = billStats(d), y = (() => { const a = billStats(d * 2); return {sum:a.sum - x.sum}; })();
  const nm = id => { const c = (S.customers || []).find(k => k.id === id); return c ? c.name : 'Walk-in / not named'; };
  return `${exportCard()}<div class="tabs" style="align-self:flex-start">${[['7','7 days'],['30','30 days'],['90','90 days']].map(z => `<button class="tab ${S.rtab === z[0] ? 'on' : ''}" data-act="rtab" data-arg="${z[0]}">${z[1]}</button>`).join('')}</div>
<div class="grid kpis">
${kpi('Billed', lakh(x.sum), y.sum ? (x.sum >= y.sum ? '↑ ' : '↓ ') + Math.abs(pct(x.sum, y.sum)) + '%' : '—', 'neu', 'Last ' + d + ' days', 0)}
${kpi('Bills', String(x.n), '—', 'neu', 'Quotes not counted', 60)}
${kpi('Average bill', lakh(x.avg), '—', 'neu', 'Billed ÷ bills', 120)}
${kpi('Bought 2+ times', x.buyers ? Math.round(x.again / x.buyers * 100) + '%' : '—', x.buyers ? x.again + ' of ' + x.buyers : '—', 'neu', 'Customers with 2+ bills', 180)}
</div>
<section class="card tcard${R(240)}"><div class="hd"><h2>Top customers · last ${d} days</h2></div>${x.top.length ? `<div class="scroll"><table><thead><tr><th style="width:60%">Customer</th><th class="num">Billed</th></tr></thead><tbody>${x.top.map(z => `<tr><td>${esc(nm(z[0]))}</td><td class="num">${lakh(z[1])}</td></tr>`).join('')}</tbody></table></div>` : `<p class="sub" style="padding:0 18px 16px;margin:0">No bills in these days yet. Numbers show up here as you make bills.</p>`}</section>
<p class="note">From your own bills only (quotes and cancelled bills not counted). Nothing here is estimated.</p>`;
}
V.reports = () => {
  if (S.empty) return realReports();
  const f = (+S.rtab) / 30, store = S.biz === 'store', t = T();
  const funnel = [['Chats & calls', 1240], [t.deals, 310], ['Said yes', 162], [store ? 'Delivered' : 'Completed', 141], ['Came back 2+ times', 48]].map(x => [x[0], Math.round(x[1] * f)]);
  const cour = [['Bluedart', 3.1], ['Delhivery', 5.8], ['Xpressbees', 8.9], ['Ecom Express', 14.2]];
  const srcs = S.biz === 'realty' ? [['MagicBricks', 9.1], ['99acres', 4.6], ['Walk-ins', 12.4], ['Meta ads', 3.2]] : [['Referrals', 18.2], ['WhatsApp', 11.4], ['Instagram', 6.8], ['Website', 4.1]];
  const profit = [...S.products].map(p => [p.name, Math.max(0, (p.price - (p.cost || p.price * .55)) * p.sold)]).sort((a, b) => b[1] - a[1]).slice(0, 5), pmax = Math.max(1, profit[0] ? profit[0][1] : 1);
  return `${exportCard()}<div class="tabs" style="align-self:flex-start">${[['7','7 days'],['30','30 days'],['90','90 days']].map(x => `<button class="tab ${S.rtab === x[0] ? 'on' : ''}" data-act="rtab" data-arg="${x[0]}">${x[1]}</button>`).join('')}</div>
<div class="grid kpis">
${kpi('Revenue', lakh(SUMR() * f), '↑ ' + pct(SUMR(), SUMP()) + '%', 'ok', 'Last ' + S.rtab + ' days', 0)}
${kpi('Profit (est.)', lakh(SUMR() * f * .48), '48% margin', 'neu', 'Price minus cost', 60)}
${kpi('First reply time', '6 min', '↓ 2 min', 'ok', 'Average across channels', 120)}
${kpi('Came back 2+ times', S.empty ? '0%' : '34%', S.empty ? '—' : '↑ 3%', 'ok', store ? 'Bought 2+ times' : 'Came back 2+ times', 180)}
</div>
<div class="row2">
<section class="card pad${R(200)}" style="flex:1 1 360px;display:flex;flex-direction:column;gap:12px"><h2>From first chat to coming back</h2>
${funnel.map((x, i) => `<div style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${esc(x[0])}</span><span><b>${x[1].toLocaleString('en-IN')}</b>${i ? ` <span class="sub">${funnel[i - 1][1] ? Math.round(x[1] / funnel[i - 1][1] * 100) : 0}%</span>` : ''}</span></div><div class="bar" style="height:12px"><i style="width:${funnel[0][1] ? x[1] / funnel[0][1] * 100 : 0}%;background:#FAFAFA;opacity:${1 - i * .15};animation-delay:${i * 70}ms"></i></div></div>`).join('')}
<p class="note">Biggest drop: chats and calls that never become ${esc(W().oneLc.match(/^[aeiou]/) ? 'an ' : 'a ')}${esc(W().oneLc)} — only 25% do. Reply faster and ask what they need.</p></section>
<section class="card pad${R(260)}" style="flex:1 1 360px;display:flex;flex-direction:column;gap:12px">${store ? `<h2>Came back undelivered, by courier</h2>
${cour.map((c, i) => { const col = c[1] > 10 ? 'var(--bad)' : c[1] > 6 ? 'var(--warn)' : 'var(--ok)'; return `<div style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${c[0]}</span><b style="color:${col}">${c[1]}%</b></div><div class="bar" style="height:12px"><i style="width:${c[1] / 15 * 100}%;background:${col};animation-delay:${i * 70}ms"></i></div></div>`; }).join('')}
<div class="hd" style="padding-top:10px;border-top:1px solid #1C1C20;font-size:13px"><span>Cash on delivery</span><b style="color:var(--bad)">11.4%</b></div><div class="hd" style="font-size:13px"><span>Prepaid</span><b style="color:var(--ok)">2.1%</b></div>
<p class="note">Send fewer COD orders through the courier with the most returns.</p>` : `<h2>Which source turns into business</h2>
${srcs.map((c, i) => `<div style="display:flex;flex-direction:column;gap:6px"><div class="hd" style="font-size:13px"><span style="color:var(--soft)">${c[0]}</span><b>${c[1]}% say yes</b></div><div class="bar" style="height:12px"><i style="width:${c[1] / 20 * 100}%;background:var(--ok);animation-delay:${i * 70}ms"></i></div></div>`).join('')}
<p class="note">Spend more where people actually say yes, not where most enquiries come from.</p>`}</section></div>
<section class="card tcard${R(320)}"><div class="hd"><h2>Best-earning ${esc(W().itemsLc)} · last ${S.rtab} days</h2></div><div class="scroll"><table><thead><tr><th style="width:55%">${esc(t.ione)}</th><th class="num">Profit (est.)</th><th style="width:30%"></th></tr></thead><tbody>${profit.map(p => `<tr><td style="color:var(--ink)" class="wrap">${esc(p[0])}</td><td class="num" style="font-weight:600">${lakh(p[1])}</td><td><div class="bar"><i style="width:${p[1] / pmax * 100}%;background:var(--ok)"></i></div></td></tr>`).join('')}</tbody></table></div></section>
<p class="note">Sample data.</p>`;
};
V.team = () => {
  const tm = [...S.team].sort((a, b) => b.revenue / (b.target || 1) - a.revenue / (a.target || 1)), md = ['#FCD34D', '#D4D4D8', '#FB923C'];
  return `<div class="row2" style="align-items:flex-start">
<section class="card pad${R(0)}" style="flex:3 1 520px"><div class="hd"><h2>Leaderboard · December</h2><span class="chip neu">Resets monthly</span></div>
${tm.map((m, i) => { const p = m.target ? Math.round(m.revenue / m.target * 100) : 0; return `<div class="lb"><span class="medal" style="background:${md[i] ? md[i] + '22' : '#1E1E23'};color:${md[i] || 'var(--mute)'}">${i + 1}</span><span class="av" style="${avS(m.av)}">${esc(m.ini)}</span><div style="flex:1;min-width:0"><div class="hd"><b style="font-size:14px">${esc(m.name)} <span class="sub" style="font-weight:400">· ${esc(m.role)}</span></b><b>${lakh(m.revenue)}</b></div><div class="bar" style="margin:7px 0"><i style="width:${Math.min(100, p)}%;background:${p >= 85 ? 'var(--ok)' : 'var(--soft)'}"></i></div><div class="hd sub" style="flex-wrap:wrap"><span>${p}% of ${lakh(m.target)}</span><span>${m.won} won · ${m.chats} chats · ${m.calls} calls · <span style="color:var(--hot)">${m.streak}-day streak</span></span></div></div></div>`; }).join('')}
</section>
<section class="card pad${R(80)}" style="flex:2 1 320px;display:flex;flex-direction:column;gap:12px"><div class="hd"><h2>Who can see what</h2><button class="btn sm" data-act="toast" data-arg="Invite link copied">Invite</button></div>
<div class="scroll"><table style="min-width:300px"><thead><tr><th>Access</th><th class="num">Owner</th><th class="num">Sales</th><th class="num">Support</th></tr></thead><tbody>
${[['Reply to chats',1,1,1],['See all ' + T().cust.toLowerCase(),1,1,0],['See sales & reports',1,0,0],['Edit prices',1,0,0],['Export data',1,0,0],['Billing & invoices',1,1,0]].map(r => `<tr><td>${esc(r[0])}</td>${r.slice(1).map(v => `<td class="num" style="color:${v ? 'var(--ok)' : 'var(--dim)'}">${v ? '✓' : '—'}</td>`).join('')}</tr>`).join('')}
</tbody></table></div><p class="note">Staff only see what their role allows (Growth and Pro). Pro also keeps a log of every change.</p></section></div>`;
};
V.settings = () => {
  const C = S.conn;
  const row = (k, ic, name, onTxt) => `<div class="set">${icoBox(ic, 40)}<div style="flex:1;min-width:0"><b style="font-size:14px">${name}</b><div class="sub" style="font-size:12.5px">${C[k] ? onTxt : 'Not connected'}</div></div><button class="sw ${C[k] ? 'on' : ''}" data-act="tog" data-arg="${k}" aria-label="${name}" aria-pressed="${C[k]}"><i></i></button></div>`;
  if (!S.profile) S.profile = fresh().profile;
  return `<section class="card pad${R(0)}"><div class="hd" style="margin-bottom:12px;flex-wrap:wrap"><div><h2>Your business type</h2><p class="sub" style="font-size:13px;margin:4px 0 0">Cliently changes its menu, pages, numbers and automations to fit.</p></div><span class="chip ok">${esc(T().name)}</span></div>
<div class="types">${Object.entries(TYPES).map(([k, b]) => `<button class="type ${S.biz === k ? 'on' : ''}" data-act="biz" data-arg="${k}"><b style="font-size:14px">${b.name}</b><small>${b.desc}</small><small style="color:var(--soft)">${esc(b.why)}</small></button>`).join('')}</div></section>
<section class="card pad${R(60)}" id="bizprofile" style="display:flex;flex-direction:column;gap:12px"><div class="hd" style="flex-wrap:wrap"><div><h2>Business profile</h2><p class="sub" style="font-size:13px;margin:4px 0 0">Printed on every invoice, quote and receipt.</p></div>${S.profile.name ? '<span class="chip ok">Saved</span>' : '<span class="chip warn">Add before your first invoice</span>'}</div>
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:10px">
<label class="fld">Business name<input class="inp" data-pf="name" value="${esc(S.profile.name)}" placeholder="e.g. Kaur Fashion House"></label>
<label class="fld">Your GSTIN <span class="sub" style="font-weight:400">— or leave empty if not registered</span><input class="inp" data-pf="gstin" value="${esc(S.profile.gstin)}" placeholder="e.g. 03AAFCB1234K1Z3" style="text-transform:uppercase"></label>
<label class="fld">Address<input class="inp" data-pf="addr" value="${esc(S.profile.addr)}" placeholder="Shop, street, city, pincode"></label>
<label class="fld">UPI ID for payments<input class="inp" data-pf="upi" value="${esc(S.profile.upi)}" placeholder="e.g. yourshop@okhdfcbank"></label></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn sm" data-act="profileSave">Save profile</button><span class="sub" style="font-size:12.5px">Logo and invoice terms come with the full app.</span></div></section>
<div class="row2" style="align-items:flex-start">
<section class="card pad${R(80)}" style="flex:3 1 460px;display:flex;flex-direction:column;gap:14px"><div class="hd"><h2>Apps & connections</h2><button class="btn sm" data-go="apps">Open Apps ${I('chev', 14, 2.4)}</button></div><p class="sub" style="margin:0;font-size:13px">WhatsApp, Gmail, payments, shipping, reviews and more — all in the Apps page. Most apps connect in one tap.</p><div class="appicons">${ALLAPPS().filter(isOn).map(x => `<span title="${esc(x.n)}">${icoBox(x.ic, 36)}</span>`).join('')}</div><span class="sub">${ALLAPPS().filter(isOn).length} connected</span></section>
<div style="flex:2 1 320px;display:flex;flex-direction:column;gap:20px">
<section class="card pad${R(140)}" style="display:flex;flex-direction:column;gap:14px"><h2>Cliently AI</h2>
<label class="fld">Assistant name<input class="inp" id="aiNameInp" maxlength="24" value="${esc(S.aiName)}"></label>
<p class="sub" style="margin:0;font-size:12.5px">Your team will see this name in the chat button and on Home.</p>
${aiLive() ? `<div class="hd" style="gap:12px"><div><b style="font-size:13.5px">Assistant ${S.aiOn ? 'on' : 'off'}</b><div class="sub" style="font-size:12.5px">${S.aiOn ? 'Only the rows a question needs go to the AI service, for that answer.' : 'Nothing is sent to the AI service.'}</div></div><button class="sw ${S.aiOn ? 'on' : ''}" data-act="${S.aiOn ? 'aiTurnOff' : 'aiOpen'}" aria-pressed="${!!S.aiOn}" aria-label="Assistant on or off"><i></i></button></div>` : ''}</section>
${REAL() ? `<section class="card pad${R(180)}" style="display:flex;flex-direction:column;gap:12px"><h2>Security</h2><p class="sub" style="margin:0">Password, PIN, devices you’re logged in on, recovery code and deleting your account are on the Security page.</p><button class="ghost" data-go="security" style="align-self:flex-start">${I('lock', 15)} Open Security</button></section>` : ''}<section class="card pad${R(180)}" style="display:${REAL() ? 'none' : 'flex'};flex-direction:column;gap:14px"><h2>Security</h2>
<div style="display:flex;gap:12px;padding:14px;border-radius:12px;background:rgba(74,222,128,.06);border:1px solid rgba(74,222,128,.18)"><span style="color:var(--ok)">${I('lock', 20)}</span><div><b style="color:var(--ok);font-size:13.5px">Your data is encrypted</b> <button class="ghost sm" data-go="security" style="margin-left:6px">Open Security</button><div class="sub" style="font-size:12.5px;color:var(--mute);margin-top:4px">Encrypted on the way and when saved. Cliently staff can’t open it. Cliently AI reads only what it needs to answer you.</div></div></div>
<div class="hd"><div><b style="font-size:13.5px">2-step verification</b><div class="sub">Code on every new device</div></div><button class="sw ${C.twoStep ? 'on' : ''}" data-act="tog" data-arg="twoStep" aria-label="2-step verification" aria-pressed="${C.twoStep}"><i></i></button></div>
<div class="hd"><div><b style="font-size:13.5px">App lock</b><div class="sub">Face ID or PIN to open the app</div></div><button class="sw ${C.applock ? 'on' : ''}" data-act="tog" data-arg="applock" aria-label="App lock" aria-pressed="${C.applock}"><i></i></button></div>
<div style="display:flex;flex-direction:column;gap:10px;padding-top:12px;border-top:1px solid #1C1C20"><b style="font-size:13.5px">Recovery key</b><div class="sub" style="font-size:12.5px;color:var(--mute)">If everyone forgets their password, this key is the only way back in. Without it, nobody — not even Cliently — can open your data.</div><button class="ghost" style="align-self:flex-start" data-act="recKey">${I('lock', 15)} Show recovery key</button></div>
<div style="display:flex;flex-direction:column;gap:10px;padding-top:12px;border-top:1px solid #1C1C20"><b style="font-size:13.5px">Signed-in devices</b>
<div class="who">${icoBox('laptop', 32)}<div style="flex:1"><b style="font-size:13px">MacBook · Chrome</b><small>Jalandhar · active now</small></div><span class="chip ok">This device</span></div>
<div class="who">${icoBox('device', 32)}<div style="flex:1"><b style="font-size:13px">iPhone · Cliently app</b><small>Jalandhar · 2 hours ago</small></div><button class="ghost sm" data-act="toast" data-arg="iPhone signed out">Sign out</button></div></div></section>
<section class="card pad${R(220)}" style="display:flex;flex-direction:column;gap:12px"><h2>Preferences</h2>
<label class="fld">Language<select class="inp" data-pref="lang">${opt(['English','Hinglish','हिन्दी'], S.lang)}</select></label>
<label class="fld">Daily sales target (₹)<input class="inp" id="tgt" inputmode="numeric" value="${S.target}"></label>
<div class="hd"><div><b style="font-size:13.5px">Day-end summary</b><div class="sub">Open Home → Day-end summary and share it on WhatsApp in one tap. </div></div></div></section>
</div></div>`;
};
const invBuyerGst = () => { const f = tidy(S.form.gstin || '').toUpperCase(), g = f ? gstCheck(f) : null; if (g && g.ok) return f; const k = S.customers.find(c => c.id === S.form.cust) || {}; return (k.tags || []).map(t => (String(t).match(/^GST: (\w{15})$/) || [])[1]).find(Boolean) || ''; };
const stName = c => (GSTLIST.find(y => y[0] === c) || ['', c || '—'])[1];
/* GST is charged only by a GST-registered business (a GSTIN in the business profile). Same state → CGST + SGST, each
   worked out per line and always equal; other state → IGST. Item prices are saved with GST included. */
function invCalc() {
  const P = S.profile || {}, reg = !!(P.gstin && gstCheck(P.gstin) && gstCheck(P.gstin).ok), sst = reg ? P.gstin.slice(0, 2) : '', bg = invBuyerGst(), bst = bg ? bg.slice(0, 2) : (S.form.bstate || sst), inter = reg && !!bst && bst !== sst;
  const incl = S.form.incl !== false, p2 = v => Math.round(v * 100) / 100;
  const lines = (S.form.lines || []).map(l => { const p = S.products[+l.p] || S.products[0] || {name:'Item', price:0, gst:0, hsn:''}, q = Math.min(99999, Math.round((parseFloat(l.q) || 0) * 100) / 100) || 1, r0 = (S.form.gst === 'item' || !S.form.gst ? (p.gst ?? 18) : +S.form.gst) / 100, r = reg ? r0 : 0,
    rt = parseFloat(l.rt) > 0 ? +l.rt : (incl ? p.price : p2(p.price / (1 + r0))), gross = rt * q, base = p2(incl ? gross / (1 + r) : gross), half = inter ? 0 : p2(base * r / 2), tax = inter ? p2(base * r) : p2(half * 2); return {p, q, rt, r, base, tax, half}; });
  const sum = f => p2(lines.reduce((a, l) => a + l[f], 0)), taxable = sum('base'), cgst = inter ? 0 : sum('half'), sgst = cgst, igst = inter ? sum('tax') : 0, tax = p2(cgst + sgst + igst), exact = p2(taxable + tax), total = Math.round(exact);
  const rates = Object.values(lines.reduce((m, l) => { const k = +(l.r * 100).toFixed(2); m[k] = m[k] || {gst:k, taxable:0, cgst:0, sgst:0, igst:0}; m[k].taxable = p2(m[k].taxable + l.base); if (inter) m[k].igst = p2(m[k].igst + l.tax); else { m[k].cgst = p2(m[k].cgst + l.half); m[k].sgst = m[k].cgst; } return m; }, {}));
  return {lines, taxable, tax, cgst, sgst, igst, inter, total, roundOff:p2(total - exact), rates, kind:!reg ? 'unreg' : lines.every(l => !l.r) ? 'bos' : 'tax', reg, sst, bst, bg};
}
const rs2 = v => '₹' + (+v).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
function invPreview() {
  const c = invCalc();
  const rows = c.lines.map(l => `<div class="hd" style="font-size:13px"><span class="clip">${esc(l.p.name)} × ${l.q} <span class="sub">· GST ${+(l.r * 100).toFixed(2)}%</span></span><span>${rs2(l.base)}</span></div>`).join('');
  const taxLines = c.kind === 'unreg' ? `<div class="hd sub"><span>No GST — your business profile has no GSTIN</span><span>₹0.00</span></div>` : c.tax === 0 ? `<div class="hd sub"><span>GST</span><span>Nil (exempt)</span></div>` : rateRows(c.rates, c.inter);
  return `<div style="display:flex;flex-direction:column;gap:6px">${rows}<div class="hd sub" style="margin-top:6px"><span>Taxable value</span><span>${rs2(c.taxable)}</span></div>${taxLines}${c.roundOff ? `<div class="hd sub"><span>Round off</span><span>${c.roundOff > 0 ? '+' : '−'}${rs2(Math.abs(c.roundOff))}</span></div>` : ''}<div class="hd" style="margin-top:8px;padding-top:10px;border-top:1px solid #222227"><b>Total</b><b style="font-size:18px">${inr(c.total)}</b></div></div>`;
}
const invTotal = () => invCalc().total;
const rateRows = (rates, inter) => (rates || []).filter(r => r.gst > 0).map(r => inter ? `<div class="hd sub"><span>IGST ${r.gst}% on ${rs2(r.taxable)}</span><span>${rs2(r.igst)}</span></div>` : `<div class="hd sub"><span>CGST ${r.gst / 2}% on ${rs2(r.taxable)}</span><span>${rs2(r.cgst)}</span></div><div class="hd sub"><span>SGST ${r.gst / 2}% on ${rs2(r.taxable)}</span><span>${rs2(r.sgst)}</span></div>`).join('');
const invSnap = (k) => { const c = invCalc(), P = S.profile || {};
  return {kind:c.kind, seller:{name:P.name || '', gstin:c.reg ? P.gstin : '', addr:P.addr || '', state:c.sst}, buyer:{name:k.name, gstin:c.bg, city:k.city === '—' ? '' : k.city || '', addr:tidy(S.form.baddr || '') || k.addr || '', state:c.bst}, inter:!!c.inter, incl:S.form.incl !== false,
    lines:c.lines.map(l => ({name:l.p.name, hsn:l.p.hsn || '', q:l.q, rt:l.rt, gst:+(l.r * 100).toFixed(2), base:l.base, tax:l.tax})), taxable:c.taxable, cgst:c.cgst, sgst:c.sgst, igst:c.igst, rates:c.rates, roundOff:c.roundOff, total:c.total, rc:'No', made:today()}; };
const billProblem = sn => { if (!sn || sn.kind !== 'tax') return ''; if (!tidy((sn.seller || {}).addr || '')) return 'Add your business address in Settings → Business profile — it must be on a GST bill';
  if ((sn.buyer.gstin || sn.total >= 50000) && !tidy(sn.buyer.addr || '')) return sn.buyer.gstin ? 'Add the customer’s address — a GST bill to a business needs it' : 'Bills of ₹50,000 or more need the customer’s address';
  const hd = hsnMin(); if (sn.buyer.gstin || hd === 6) { const re = new RegExp('^\\d{' + hd + ',8}$'), i = sn.lines.findIndex(l => !re.test(String(l.hsn || ''))); if (i >= 0) return `${sn.lines[i].name} needs its HSN code (${hd} digits or more)${hd === 6 ? ' — your turnover is over ₹5 crore' : ' on a business bill'}`; } return ''; };
const hsnMin = () => (S.profile || {}).big5cr ? 6 : 4;
const invFromItems = (k, items, quote, gstRate, noId) => { const keep = S.form; S.form = {cust:k.id, lines:items.map(it => ({p:String(S.products.indexOf(it.p)), q:String(it.q)})), gst:gstRate != null ? String(gstRate) : 'item', incl:true};
  try { const snap = invSnap(k); return {id:noId ? '' : nextId(quote ? 'qt' : 'inv'), cust:k.id, amt:snap.total, date:today(), due:quote ? '15 days' : 'On receipt', status:quote ? 'quote' : 'due', what:snap.lines.map(l => l.name + ' × ' + l.q).join(', ').slice(0, 200), snap, fresh:1}; } finally { S.form = keep; } };
function fld(f) {
  const [k, lab, type, o] = f, v = S.form[k] ?? '';
  if (type === 'sel') return `<label class="fld">${lab}<select class="inp" data-f="${k}">${opt(o, v)}</select></label>`;
  if (type === 'area') return `<label class="fld">${lab}<textarea class="inp" data-f="${k}" placeholder="${esc(o)}">${esc(v)}</textarea></label>`;
  const hint = k === 'gstin' ? `<div class="fhint" id="gstHint">${gstHintHTML()}</div>` : k === 'pin' ? `<div class="fhint" id="pinHint">${pinHintHTML()}</div>` : '';
  return `<label class="fld">${lab}<input class="inp" data-f="${k}" ${type === 'num' || k === 'pin' ? 'inputmode="numeric"' : ''} ${k === 'pin' ? 'maxlength="6"' : k === 'gstin' ? 'maxlength="15" style="text-transform:uppercase" autocapitalize="characters"' : ''} placeholder="${esc(o || '')}" value="${esc(v)}"></label>${hint}`;
}
function drawerHTML() {
  const d = S.drawer; if (!d) return '';
  let title = '', body = '', foot = '';
  const t = T(), custOpts = [...S.customers.map(c => [c.id, c.name]), ['__new', '+ New ' + W().custOne]], prodOpts = S.products.map((p, i) => [String(i), p.name]);
  if (d.type === 'cust') {
    const c = cust(d.id), s = SEGT()[segOf(c)], os = S.orders.filter(o => o.cust === c.id), ivs = S.invoices.filter(i => i.cust === c.id), conv = S.convos.find(x => x.cust === c.id);
    const lastMsg = conv && conv.msgs[conv.msgs.length - 1];
    const events = [...(conv && lastMsg ? [[conv.ch, `${CH[conv.ch]}: “${lastMsg.text}”`, conv.time === 'now' ? 'Just now' : conv.time + ' ago']] : []), ...os.map(o => ['orders', `Order ${esc(o.id)} · ${o.items}`, `${esc(dlab(o.date))} · ${inr(o.amt)} · ${OST()[o.status] ? OST()[o.status][0] : ''}`]), ...ivs.map(i => ['billing', `${esc(i.id)} · ${(IST[i.status] || IST.due)[0]}`, `${esc(dlab(i.date))} · ${inr(i.amt)}`]), ['customers', 'Added as ' + t.cust.toLowerCase().replace(/s$/, ''), 'via ' + CH[c.ch]]];
    title = `<span class="av" style="${avS(c.av)};width:44px;height:44px">${esc(c.ini)}</span><div style="flex:1;min-width:0"><b class="clip" style="font-size:16px;display:block">${esc(c.name)}</b><div class="sub">${esc(c.city)} · ${esc(c.phone)}</div></div>`;
    body = `<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip" style="background:${s.c}1A;color:${s.c}">${s.n}</span>${c.tags.map(x => `<span class="chip neu">${esc(x)}</span>`).join('')}</div>
    <div class="stat3"><div><span class="sub">Lifetime</span><b>${lakh(c.spent)}</b></div><div><span class="sub">Orders</span><b>${c.orders}</b></div><div><span class="sub">Avg. order</span><b>${c.orders ? lakh(c.spent / c.orders) : '—'}</b></div></div>
    <div class="insight">${I('ai', 18)}<div><p style="margin:0">${segOf(c) === 'risk' || segOf(c) === 'lost' ? `Last order ${ago(c.last).toLowerCase()}. A personal message with a small offer usually brings regulars back.` : segOf(c) === 'champ' ? 'One of your best buyers. Give early access to the next launch.' : segOf(c) === 'new' ? 'New here. A thank-you and a second-order offer builds the habit.' : 'A regular. Suggest something that goes with what they bought.'}</p></div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="chatWith" data-arg="${esc(c.id)}">${I('wa', 15)} WhatsApp</button><button class="ghost sm" data-act="callBack" data-arg="${esc(c.name)}">${I('call', 15)} Call</button><button class="ghost sm" data-act="custTask" data-arg="${esc(c.id)}">${I('today', 15)} Follow-up</button>${t.hasOrders ? `<button class="ghost sm" data-act="newDrawer" data-arg="order" data-cust="${esc(c.id)}">${I('orders', 15)} Order</button>` : ''}<button class="ghost sm" data-act="custInv" data-arg="${esc(c.id)}">${I('billing', 15)} Invoice</button></div>
    <label class="fld">Private notes<textarea class="inp" id="custNote" data-cid="${esc(c.id)}" placeholder="Anything your team should know…">${esc(c.note)}</textarea></label>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><label class="fld" style="flex:1 1 150px"><span style="display:inline-flex;gap:6px;align-items:center">${I('gift', 13)} Birthday</span><input class="inp" type="date" id="cBday" data-cid="${esc(c.id)}" value="${mdToInput(c.bday)}"></label><label class="fld" style="flex:1 1 150px">Anniversary<input class="inp" type="date" id="cAnniv" data-cid="${esc(c.id)}" value="${mdToInput(c.anniv)}"></label></div>
    <div><b style="font-size:13.5px">History</b><div class="tl-wrap" style="margin-top:12px">${events.map(e => `<div class="tl-i"><span class="d"></span><div style="min-width:0"><div class="wrap" style="color:var(--soft)">${esc(e[1])}</div><span class="sub">${esc(e[2])}</span></div></div>`).join('')}</div></div>
    ${canPage('customers') ? `<button class="ghost sm danger-t" data-act="custDel" data-arg="${esc(c.id)}" style="align-self:flex-start">${I('bin', 14)} Delete ${esc(W().custOne)}</button>` : ''}`;
  } else if (d.type === 'ord') {
    const o = S.orders.find(x => x.id === d.id) || {}; const st = OST()[o.status] || ['', 'neu'], lt = lateOf(o), store = S.biz === 'store';
    const flowI = {confirm:0, packing:1, shipped:2, delivered:3}[o.status];
    title = `<div style="flex:1"><b style="font-size:17px">Order ${esc(o.id)}</b><div class="sub">Placed ${esc(dlab(o.date))} · <span class="chip ${st[1]}">${st[0]}</span></div></div>`;
    body = `${flowI != null ? `<div class="ostep">${FLOW().map((f, i) => `<div class="${i < flowI ? 'done' : i === flowI ? 'now' : ''}"><span>${i < flowI ? I('check', 12, 3) : i + 1}</span><small>${esc(f[1])}</small></div>`).join('')}</div>` : ''}
    ${lt ? `<div class="insight warnb">${I('info', 18)}<div><b style="font-size:13px;color:var(--bad)">Late: ${esc(lt)}</b><p style="margin:2px 0 0">${o.status === 'shipped' ? 'Cliently has asked the courier for an update. You can also call the customer.' : 'Do the next step below to clear it.'}</p></div></div>` : ''}
    <div class="who"><span class="av" style="${o.cust ? cust(o.cust).av : ''}">${esc(initials(ordName(o)))}</span><div><b>${esc(ordName(o))}</b><small>${esc(o.phone || '')}</small></div></div>
    <div class="insight">${I('visit', 18)}<div><b style="font-size:13px">Deliver to</b><p style="margin:2px 0 0">${esc(o.addr || '—')}</p></div></div>
    <div class="card pad" style="background:#0C0C0E"><div class="hd" style="font-size:13.5px"><span class="wrap">${esc(o.items)}</span><b>${inr(o.amt)}</b></div><div class="hd sub" style="margin-top:8px"><span>Payment</span><span>${esc(o.pay)}</span></div><div class="hd sub" style="margin-top:4px"><span>Courier</span><span>${esc(o.courier || '—')}</span></div>${o.awb ? `<div class="hd sub" style="margin-top:4px"><span>Tracking no.</span><span>${esc(o.awb)}</span></div>` : ''}${o.pickup ? `<div class="hd sub" style="margin-top:4px"><span>Pickup</span><span>${esc(o.pickup)}</span></div>` : ''}</div>
    <div><b style="font-size:13.5px">What happened</b><div class="tl-wrap" style="margin-top:12px">${[['Order placed', dlab(o.date)], ...(o.asked ? [['You asked the customer to confirm', '']] : []), ...(['packing','shipped','delivered'].includes(o.status) ? [['Confirmed', dlab(o.date)]] : []), ...(['shipped','delivered'].includes(o.status) ? [[(store ? 'Handed to ' : 'Dispatched with ') + (o.courier || (byTruck() ? 'transport' : 'courier')) + (o.awb ? (byTruck() ? ' · LR ' : ' · tracking ') + o.awb : ''), dlab(o.date)]] : []), ...(o.status === 'shipped' ? [[lt ? (byTruck() ? 'Running late — call the transporter' : 'Stuck at courier hub — check with the courier') : 'In transit to ' + (cust(o.cust).city || 'customer city'), 'Today']] : []), ...(o.status === 'delivered' ? [['Delivered', dlab(o.date)]] : [])].map(e => `<div class="tl-i"><span class="d"></span><div><div style="color:var(--soft)">${esc(e[0])}</div><span class="sub">${esc(e[1])}</span></div></div>`).join('')}</div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="ghost sm" data-act="chatWith" data-arg="${o.cust || ''}">${I('wa', 14)} Message customer</button><button class="ghost sm" data-act="${REAL() ? 'ordInv' : 'toast'}" data-arg="${REAL() ? esc(o.id) : 'Invoice shared on WhatsApp (demo)'}">${I('doc', 14)} Send invoice</button></div>`;
    foot = `<div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:1;justify-content:flex-end"><span class="sub" style="margin-right:auto">Next step</span>${orderAct(o)}</div>`;
  } else {
    const kind = d.type;
    const F = {
      deal:[`New ${t.one.toLowerCase()}`, [['name','Name','text','e.g. Rahul Gupta'],['phone','WhatsApp number','text','+91 98XXX XXXXX'],['what','What they want','text','Short note'],['value','Value (₹)','num','25000'],['src','Came from','sel',[['wa','WhatsApp'],['ig','Instagram'],['mail','Gmail'],['call','Call'],['web','Website']]],['owner','Owner','sel',['You','Anjali','Ravi','Karan']]]],
      task:['New follow-up', [['title','What to do','text','e.g. Call Simran about restock'],['due','When','sel',[['today','Today'],['tomorrow','Tomorrow'],['week','This week']]],['type','How','sel',[['call','Call'],['wa','WhatsApp'],['mail','Email'],['visit','Visit'],['task','Other']]]]],
      product:[d.id != null ? 'Edit ' + t.ione.toLowerCase() : 'Add ' + t.ione.toLowerCase(), [['name','Name','text','e.g. Linen Shirt — Beige'],['cat','Category','text','e.g. Shirts'],['price','Selling price (₹, incl. GST)','num','1299'],['cost','Your cost (₹)','num','560'],['stock','Stock','num','50'],['gst','GST rate','sel',[['5','5%'],['18','18%'],['0','0% (nil)'],['3','3% (gold, silver)'],['0.25','0.25% (diamonds)'],['40','40% (luxury and sin goods)']]],['hsn','HSN / SAC code','text','e.g. 6205'],['size','Sizes / variants','text','e.g. S, M, L, XL']]],
      customer:[`Add ${t.cust.toLowerCase().replace(/s$/, '')}`, [['name','Name','text','Full name'],['phone','WhatsApp number','text','+91'],['pin','Pincode','text','e.g. 144001'],['city','City','text','Fills in from the pincode'],['src','Came from','sel',[['wa','WhatsApp'],['ig','Instagram'],['web','Website'],['call','Calls']]],['gstin','GSTIN (for business customers, optional)','text','e.g. 03AAFCB1234K1Z3']]],
      order:['New order', [['cust','Customer','sel',custOpts],['prod','Item','sel',prodOpts],['qty','Quantity','num','1'],['pay','Payment','sel',S.biz === 'store' ? ['COD','Prepaid'] : ['Advance','Credit 30 days']],['addr','Deliver to','text','House, street, area'],['pin','Pincode','text','e.g. 144001']]],
      invoice:['New GST invoice', []], quote:['New quote', []],
      campaign:['New campaign', [['name','Campaign name','text','e.g. ' + FEST() + ' offer'],['seg','Send to','sel',Object.keys(SEGSIZE()).map(k => [k, k + ' · ' + SEGSIZE()[k]])],['ch','How','sel',[['wa','WhatsApp message'],['ig','Instagram ad → opens WhatsApp chat']]]]]
    }[kind];
    title = `<b style="font-size:17px;flex:1">${esc(F[0])}</b>`;
    if (kind === 'invoice' || kind === 'quote') {
      body = fld(['cust','Customer','sel',custOpts]) + `<div class="fld">Items${(S.form.lines || []).map((l, i) => `<div style="display:flex;gap:8px"><select class="inp" data-line="${i}" data-lk="p" aria-label="Item ${i + 1}" style="flex:3">${opt(prodOpts, l.p)}</select><input class="inp" data-line="${i}" data-lk="q" inputmode="decimal" aria-label="Quantity" placeholder="Qty" value="${esc(l.q)}" style="flex:1;min-width:60px"><input class="inp" data-line="${i}" data-lk="rt" inputmode="decimal" aria-label="Rate in rupees" placeholder="₹ ${esc(String((S.products[+l.p] || S.products[0] || {}).price || 'Rate'))}" value="${esc(l.rt || '')}" style="flex:1.3;min-width:76px">${i ? `<button class="ib" data-act="delLine" data-arg="${i}" aria-label="Remove item" style="width:44px">${I('x', 15, 2)}</button>` : ''}</div>`).join('')}<button class="ghost sm" data-act="addLine" style="align-self:flex-start">${I('plus', 14, 2.4)} Add item</button></div>`
        + (invCalc().reg ? fld(['gst','GST rate','sel',[['item','As set on each item'],['5','5%'],['18','18%'],['0','0% (nil / exempt)'],['3','3% (gold, silver)'],['0.25','0.25% (diamonds)'],['40','40%']]])
        + `<div class="hd"><div><b style="font-size:13.5px">Prices already include GST</b><div class="sub">Most shops quote prices with GST</div></div><button class="sw ${S.form.incl !== false ? 'on' : ''}" data-act="togIncl" aria-label="Prices include GST" aria-pressed="${S.form.incl !== false}"><i></i></button></div>`
        + fld(['gstin','Customer GSTIN (for business customers, optional)','text','e.g. 03AAFCB1234K1Z3'])
        + (invBuyerGst() ? `<p class="note" style="margin:0">Place of supply from their GSTIN: <b>${esc(stName(invBuyerGst().slice(0, 2)))}</b> — ${invBuyerGst().slice(0, 2) === invCalc().sst ? 'CGST + SGST' : 'IGST'}.</p>` : fld(['bstate','Customer’s state (place of supply)','sel',GSTLIST.map(x => [x[0], x[1]])]))
        : `<p class="note" style="margin:0">Your business profile has no GSTIN, so this is a plain invoice with no GST on it. Registered for GST? <a data-act="goProfile">Add your GSTIN</a>.</p>`)
        + fld(['baddr','Customer address (needed on business bills and bills of ₹50,000 or more)','text','Shop / house, street, city']) + fld(['due', kind === 'quote' ? 'Valid for' : 'Due in','sel',['On receipt','7 days','15 days','30 days']])
        + `<div class="card pad" id="invPrev" style="background:#0C0C0E">${invPreview()}</div><p class="note">Pick the rate that matches each item's HSN code.</p>`;
      foot = `<button class="ghost" style="flex:1" data-act="saveForm" data-arg="${kind}">Save</button><button class="btn" style="flex:2" data-act="saveForm" data-arg="${kind}" data-send="1">${I('wa', 15)} Save & send</button>`;
    } else if (kind === 'campaign') {
      const n = SEGSIZE()[S.form.seg || SEGT().champ.n] || 0, wa = (S.form.ch || 'wa') === 'wa';
      body = F[1].map(fld).join('') + `<div class="fld">Message<div style="display:flex;gap:6px;flex-wrap:wrap">${TPLS().map((x, i) => `<button class="ghost sm" data-act="useTpl" data-arg="${i}">${x[0]}</button>`).join('')}</div><textarea class="inp" data-f="msg" id="campMsg" placeholder="Write your message…">${esc(S.form.msg || '')}</textarea><button class="ghost sm" data-act="insName" style="align-self:flex-start">+ Insert {name}</button></div>`
        + fld(['when','When','sel',['Now','Tomorrow 7 PM','This weekend']])
        + (wa ? '' : fld(['budget','Ad budget per day (₹)','num','500']))
        + `<div><span class="sub">Preview</span><div class="msgs" style="padding:12px 0"><div class="bub them" id="campPrev">${esc((S.form.msg || TPLS()[0][1]).replaceAll('{name}', 'Simran'))}</div></div>
        <div class="card pad" id="campCost" style="background:#0C0C0E">${campCost()}</div></div>`;
      foot = `<button class="ghost" style="flex:1" data-act="closeDrawer">Cancel</button><button class="btn" style="flex:2" data-act="saveForm" data-arg="campaign" id="campBtn">${wa ? ((S.form.when || 'Now') === 'Now' ? 'Send to ' + n.toLocaleString('en-IN') + ' now' : 'Schedule') : 'Start ad'}</button>`;
    } else {
      body = F[1].map(fld).join('');
      foot = `<button class="ghost" style="flex:1" data-act="closeDrawer">Cancel</button><button class="btn" style="flex:2" data-act="saveForm" data-arg="${kind}">Save</button>`;
    }
  }
  return `<div class="drawer-bg" data-act="closeDrawer"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Details"><div class="dh">${title}<button class="ib" data-act="closeDrawer" aria-label="Close" style="width:40px;height:40px">${I('x', 16, 2)}</button></div><form class="db" id="drawerForm">${body}</form>${foot ? `<div class="df">${foot}</div>` : ''}</aside>`;
}
function campCost() {
  const n = SEGSIZE()[S.form.seg || SEGT().champ.n] || 0, wa = (S.form.ch || 'wa') === 'wa';
  return wa ? `<div class="hd" style="font-size:13px"><span>People</span><b>${n.toLocaleString('en-IN')}</b></div><div class="hd" style="font-size:13px;margin-top:4px"><span>Meta charge (approx.)</span><b>${inr(n * 0.8631)}</b></div><p class="note" style="margin-top:6px">About ₹0.86 per marketing message in India, plus GST. People who got many offers recently may not receive it.</p>` : `<div class="hd" style="font-size:13px"><span>Budget</span><b>${inr((+S.form.budget || 500) * 3)} for 3 days</b></div><p class="note" style="margin-top:6px">Shown to people similar to your “${esc(S.form.seg || SEGT().champ.n)}” group. Taps open a WhatsApp chat with you.</p>`;
}
function modalHTML() {
  const m = S.modal; if (!m) return '';
  const am = acctModalHTML(m); if (am) return am;
  if (m.type === 'palette') return paletteHTML();
  if (m.type === 'onboard') return `<div class="modal-bg" style="padding-top:6vh"><div class="modal" role="dialog" aria-label="Welcome" style="width:min(760px,100%)"><div style="padding:24px 24px 8px"><div class="logo" style="margin-bottom:14px">${logo()}</div><h2 style="font-size:22px">Welcome to Cliently 👋</h2><p class="sub" style="font-size:14px;margin:6px 0 0;color:var(--mute)">What kind of business do you run? We'll set up the right pages, words and automations for you.</p></div>
  <div class="types" style="padding:16px 24px">${Object.entries(TYPES).map(([k, b]) => `<button class="type ${(m.pick || 'store') === k ? 'on' : ''}" data-act="obPick" data-arg="${k}"><b style="font-size:14px">${b.name}</b><small>${b.desc}</small></button>`).join('')}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 24px 22px;flex-wrap:wrap"><span class="sub">Step 1 of 2 · you can change this later in Settings.</span><button class="btn" data-act="obDone">Set up my CRM ${I('chev', 15, 2.4)}</button></div></div></div>`;
  if (m.type === 'confirm') return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="alertdialog" aria-label="${esc(m.title)}" style="width:min(440px,100%)"><div style="padding:22px"><h2 style="font-size:18px">${esc(m.title)}</h2><p class="sub" style="font-size:14px;margin:8px 0 0;color:var(--mute)">${esc(m.body)}</p></div><div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Cancel</button><button class="btn ${m.danger ? 'red' : ''}" style="flex:1" data-act="modalOk">${esc(m.ok)}</button></div></div></div>`;
  if (m.type === 'reason') return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Why was it lost" style="width:min(440px,100%)"><div style="padding:22px 22px 10px"><h2 style="font-size:18px">Why was it lost?</h2><p class="sub" style="font-size:13.5px;margin:6px 0 0">Helps you see what's losing business.</p></div><div style="display:flex;flex-direction:column;gap:8px;padding:8px 22px 22px">${['Price too high','Bought elsewhere','Stopped replying','Not interested now','Wrong enquiry'].map(r => `<button class="step" data-act="reasonPick" data-arg="${r}"><span>${r}</span><span class="n">${I('chev', 15, 2)}</span></button>`).join('')}</div></div></div>`;
  if (m.type === 'pay') { const i = S.invoices.find(x => x.id === m.id); return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Record payment" style="width:min(440px,100%)"><div style="padding:22px;display:flex;flex-direction:column;gap:12px"><h2 style="font-size:18px">Record payment · ${esc(i.id)}</h2><span class="sub">Invoice total ${inr(i.amt)}${i.paidAmt ? ' · ' + inr(i.paidAmt) + ' already paid' : ''}</span><label class="fld">Amount received (₹)<input class="inp" id="payAmt" inputmode="decimal" value="${i.amt - (i.paidAmt || 0)}"></label><label class="fld">How<select class="inp" id="payHow">${opt(['UPI','Cash','Bank transfer','Cheque','Card'])}</select></label></div><div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Cancel</button><button class="btn" style="flex:1" data-act="payOk">Save</button></div></div></div>`; }
  if (m.type === 'help' || m.type === 'explain') {
    const h = m.type === 'help' ? helpFor(m.key) : {t:EXPL[m.key][0], sub:EXPL[m.key][1], steps:[]};
    return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="${esc(h.t)}" style="width:min(${h.steps.length ? 580 : 420}px,100%)"><div style="padding:22px 22px ${h.steps.length ? 6 : 18}px"><h2 style="font-size:19px">${esc(h.t)}</h2>${h.sub ? `<p class="sub" style="font-size:14px;margin:8px 0 0;color:var(--mute);line-height:1.55">${h.sub}</p>` : ''}</div>${h.steps.length ? `<ol class="hsteps">${h.steps.map((x, i) => `<li><span class="medal" style="background:#1E1E23">${i + 1}</span><div><b>${x[0]}</b><p>${x[1]}</p></div></li>`).join('')}</ol>` : ''}${h.note ? `<p class="note" style="padding:0 22px 14px;margin:0">${h.note}</p>` : ''}<div class="df">${h.extra || ''}<button class="btn" style="flex:1" data-act="closeModal" data-x="1">Got it</button></div></div></div>`;
  }
  if (m.type === 'int') {
    const x = appOf(m.key), on = isOn(x), prov = x.prov || x.n;
    const shell = (body, foot) => `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Connect ${esc(x.n)}" style="width:min(520px,100%)">${body}${foot ? `<div class="df">${foot}</div>` : ''}</div></div>`;
    if (m.stage === 'busy') return shell(`<div class="oauth-wait"><span class="spin"></span><b style="font-size:16px">Waiting for ${esc(prov)}…</b><p class="sub" style="margin:0;font-size:13.5px">${x.how === 'oauth' ? `A ${esc(prov)} window is open. Sign in and tap <b style="color:var(--ink)">Allow</b>.` : 'Checking your details…'}</p></div>`);
    if (m.stage === 'done') return shell(`<div class="oauth-wait"><span class="okring">${I('check', 26, 3)}</span><b style="font-size:17px">${esc(x.n)} connected</b><p class="sub" style="margin:0;font-size:13.5px;max-width:340px">${esc(x.after || '')}</p></div>`);
    const head = `<div style="padding:22px 22px 4px;display:flex;gap:14px;align-items:flex-start">${icoBox(x.ic, 44)}<div style="min-width:0"><h2 style="font-size:19px">${on ? esc(x.n) : 'Connect ' + esc(x.n)}</h2><p class="sub" style="font-size:13.5px;margin:6px 0 0;color:var(--mute);line-height:1.5">${x.d}</p><span class="cost" style="margin-top:8px">${x.cost}</span></div></div>`;
    if (on && !x.always) return shell(head + `<p class="sub" style="padding:8px 22px 16px;margin:0;font-size:13.5px">${I('check', 14, 2.6)} Connected. ${esc(x.after || '')}</p>`, `<button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Close</button>`);
    if (x.how === 'link') { const code = x.form ? leadForm() : leadLink();
      return shell(head + `<div style="padding:10px 22px 4px;display:flex;flex-direction:column;gap:12px"><ol class="lsteps">${x.steps.map((st, i) => `<li><span>${i + 1}</span><div><b>${esc(st[0])}</b>${st[1] ? `<small>${st[1]}</small>` : ''}</div></li>`).join('')}</ol>
      <div class="pick-c" style="cursor:default;gap:8px"><b>${x.form ? 'Your enquiry form code' : 'Your Cliently lead link'}</b>${x.form ? `<textarea class="inp mono" id="leadCode" rows="6" readonly style="font-size:11.5px;resize:vertical">${esc(code)}</textarea>` : `<input class="inp mono" id="leadCode" readonly value="${esc(code)}" style="font-size:12.5px">`}<span class="sub" style="font-size:12px">${x.where}</span></div>
      <p class="note" style="margin:0">Leads are locked for your business the moment they arrive — only you and your Sales team can open them.</p></div>`,
      `<button class="ghost" style="flex:1" data-act="leadCopy">${I('copy', 15)} Copy</button><button class="btn" style="flex:2" data-act="leadOn" data-arg="${x.k}">I’ve pasted it · send a test lead</button>`); }
    if (x.how === 'oauth') return shell(head + `<div class="tap3">${['Tap Continue', 'Sign in to ' + prov, 'Tap Allow — done'].map((t, i) => `<div><span>${i + 1}</span><small>${esc(t)}</small></div>`).join('<i></i>')}</div><p class="note" style="padding:0 22px 14px;margin:0">${x.noacc} No keys or codes to copy. It connects in a few seconds.</p>`,
      `${DEMOS[x.k] ? `<button class="ghost" style="flex:1" data-act="demo" data-arg="${x.k}">${PLAYI} Watch how</button>` : `<button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Later</button>`}<button class="btn" style="flex:2" data-act="intGo" data-arg="${x.k}">Continue with ${esc(prov)} ${I('chev', 15, 2.4)}</button>`);
    if (x.how === 'creds') return shell(head + `<div style="padding:10px 22px 4px;display:flex;flex-direction:column;gap:12px">
      <div class="pick-c" style="cursor:default"><b>Your Shiprocket login for Cliently</b><span class="sub" style="font-size:12.5px">Shiprocket has no one-tap sign-in yet, so it needs a separate email and password — only once. No Shiprocket account? Make one free at shiprocket.in first.</span>
      <input class="inp" id="srEmail" data-m="srEmail" value="${esc(m.srEmail || '')}" placeholder="Email of the login you made for Cliently" autocomplete="off" enterkeyhint="next"><input class="inp" id="srPass" type="password" placeholder="Its password (Shiprocket emailed it to you)" autocomplete="new-password">
      <button class="ghost sm" style="align-self:flex-start" data-act="srHelp">${I('info', 14)} Where do I find these?</button>${m.help ? `<ol class="hsteps" style="padding:0;max-height:none">${x.steps.map((st, i) => `<li><span class="medal" style="background:#1E1E23">${i + 1}</span><div><b>${st[0]}</b><p>${st[1]}</p></div></li>`).join('')}</ol>` : ''}
      <button class="btn sm" style="align-self:flex-start" data-act="shipCreds">Connect my Shiprocket</button></div></div><p class="note" style="padding:6px 22px 14px;margin:0">Demo: nothing you type here is saved or sent.</p>`, `<button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Later</button><button class="ghost" style="flex:1" data-act="demo" data-arg="ship">${PLAYI} Watch how</button>`);
    return shell(head + `<ol class="hsteps">${x.steps.map((st, i) => `<li><span class="medal" style="background:#1E1E23">${i + 1}</span><div><b>${st[0]}</b><p>${st[1]}</p></div></li>`).join('')}</ol>`, `<button class="btn" style="flex:1" data-act="closeModal" data-x="1">Got it</button>`);
  }
  if (m.type === 'onboard2') {
    const t = T(), L = [['wa', 'WhatsApp Business', 'wa', 'Meta'], ['ig', 'Instagram', 'ig', 'Meta'], ['gmail', 'Gmail', 'mail', 'Google'], ['razorpay', 'Razorpay payments', 'pay', 'Razorpay'], ...(t.hasOrders ? [['ship', 'Shiprocket', 'orders', 'Shiprocket']] : []), ...(S.biz === 'store' ? [['shopify', 'Shopify store', 'web', 'Shopify']] : []), ['gbp', 'Google reviews', 'star', 'Google']];
    const n = L.filter(r => m.done[r[0]] === 'ok').length;
    return `<div class="modal-bg"><div class="modal" role="dialog" aria-label="Connect your apps" style="width:min(560px,100%)"><div style="padding:24px 24px 8px"><span class="sub">Step 2 of 2</span><h2 style="font-size:22px;margin-top:4px">Connect your apps</h2><p class="sub" style="font-size:14px;margin:6px 0 0;color:var(--mute)">${REAL() ? 'WhatsApp, Instagram and the other apps are switched on by the Cliently team for each business while they are in early access — tap one to send a request. You can skip this and use Cliently fully without them.' : 'Most apps connect in one tap — sign in and tap Allow. WhatsApp also asks for an SMS code once. You can skip and do it later in Apps.'}</p></div>
    <div class="oblist">${L.map(r => { const st = m.done[r[0]]; return `<div class="obrow">${icoBox(r[2], 36)}<div style="flex:1;min-width:0"><b style="font-size:14px">${r[1]}</b><div class="sub" style="font-size:12px">${st === 'ok' ? 'Connected' : r[0] === 'ship' ? 'Needs a separate Shiprocket login · set it up later in Apps' : r[0] === 'wa' ? 'Sign in with Meta · your WhatsApp Business app keeps working' : 'Sign in with ' + r[3]}</div></div>${st === 'ok' ? `<span class="chip ok">${I('check', 12, 3)} Done</span>` : st === 'busy' ? '<span class="spin sm"></span>' : `<div class="appbtns"><button class="ib sm-ib" data-act="demo" data-arg="${r[0]}" aria-label="Watch how" title="Watch how">${PLAYI}</button>${r[0] === 'ship' ? '<span class="chip neu">Later</span>' : `<button class="btn sm" data-act="obConn" data-arg="${r[0]}">Connect</button>`}</div>`}</div>`; }).join('')}</div>
    <div class="df" style="align-items:center"><span class="sub" style="flex:1">${n} of ${L.length - 1} connected</span><button class="${n ? 'btn' : 'ghost'}" data-act="obFinish">${n ? 'Go to my CRM' : 'Skip for now'} ${I('chev', 15, 2.4)}</button></div></div></div>`;
  }
  if (m.type === 'codAsk') { const os = m.ids.map(id => S.orders.find(o => o.id === id)).filter(Boolean);
    return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Ask to confirm" style="width:min(480px,100%)"><div style="padding:22px;display:flex;flex-direction:column;gap:12px"><h2 style="font-size:19px">Ask on WhatsApp</h2><p class="sub" style="margin:0;font-size:13px">Tap each one — your WhatsApp opens with the message ready. When they say yes, tap <b>Confirm</b> on the order.</p>${os.length ? os.map(o => `<div class="mg"><div style="flex:1;min-width:0"><b>${esc(o.id)} · ${esc(ordName(o))}</b><div class="sub">${esc(o.items)} · ${inr(o.amt)}</div></div><button class="ghost sm" data-act="codOne" data-arg="${esc(o.id)}">${I('wa', 14)} Ask</button></div>`).join('') : '<p class="sub">No orders waiting.</p>'}</div><div class="df"><button class="btn" style="flex:1" data-act="closeModal" data-x="1">Done</button></div></div></div>`; }
  if (m.type === 'checkout') return checkoutHTML(m);
  if (m.type === 'cbill') { const x = billsS().list[m.i]; if (!x) return ''; const P = x.price, sp = x.seller, bu = x.buyer || {}, st = c => (GSTLIST.find(y => y[0] === c) || ['', c])[1];
    return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Bill" style="width:min(560px,100%)"><div class="printme" style="padding:24px;display:flex;flex-direction:column;gap:12px;font-size:13.5px">
    <div class="hd"><div><b style="font-size:18px">${x.kind === 'credit' ? 'Credit note' : P.kind === 'bos' ? 'Invoice' : 'Tax Invoice'}</b><div class="sub">${esc(x.no)} · ${new Date(x.at).toLocaleDateString('en-IN')}${x.against ? ' · against bill ' + esc(x.against) + (x.againstAt ? ' dated ' + new Date(x.againstAt).toLocaleDateString('en-IN') : '') : ''}</div></div></div>
    <div><b>${esc(sp.name)}</b><div class="sub">${esc(sp.address)}<br>State: ${esc(st(sp.state))} (${esc(sp.state)})${sp.gstin ? ' · GSTIN ' + esc(sp.gstin) : ''}</div></div>
    <div><span class="sub">Bill to</span><br><b>${esc(bu.name || '—')}</b><div class="sub">${bu.addr ? esc(bu.addr) + '<br>' : ''}${bu.gstin ? 'GSTIN ' + esc(bu.gstin) + ' · ' : ''}Place of supply: ${esc(st(bu.state))} (${esc(bu.state)})${P.kind !== 'bos' ? ' · Tax payable on reverse charge: No' : ''}</div></div>
    <div class="bill"><div class="hd"><span>Cliently ${esc(planOf(x.plan).n)} plan · ${x.cycle === 'y' ? '12 months' : '1 month'} · SAC ${esc(sp.sac)}</span><span>${rs(P.taxable)}</span></div>${P.kind === 'bos' ? '<div class="hd sub"><span>Supplier not registered under GST — no GST charged</span><span>₹0.00</span></div>' : P.igst ? `<div class="hd sub"><span>IGST 18%</span><span>${rs(P.igst)}</span></div>` : `<div class="hd sub"><span>CGST 9%</span><span>${rs(P.cgst)}</span></div><div class="hd sub"><span>SGST 9%</span><span>${rs(P.sgst)}</span></div>`}${P.roundOff ? `<div class="hd sub"><span>Round off</span><span>${rs(P.roundOff)}</span></div>` : ''}<div class="hd tot"><b>${x.kind === 'credit' ? 'Total refunded' : 'Total paid'}</b><b>${rs(P.total)}</b></div></div>
    <p class="note" style="margin:0">For ${esc(sp.name)} — authorised signatory. Computer-made ${x.kind === 'credit' ? 'credit note' : 'bill'}.</p></div>
    <div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Close</button><button class="btn" style="flex:1" data-act="billPrint">${I('print', 15)} Print / save PDF</button></div></div></div>`; }
  if (m.type === 'invView') { const i = S.invoices.find(x => x.id === m.id); if (!i) return ''; const k = cust(i.cust), P = S.profile || {}, q = i.status === 'quote', sn = i.snap, kind = sn ? sn.kind || 'tax' : 'tax';
    const sample = !sn && !REAL(), gr = (S.products[0] && S.products[0].gst) || 18, base = Math.round(i.amt / (1 + gr / 100) * 100) / 100, tax = Math.round((i.amt - base) * 100) / 100;
    const title = q ? 'Quotation' : kind === 'unreg' ? 'Invoice' : kind === 'bos' ? 'Bill of Supply' : 'Tax invoice', sel = sn ? sn.seller : {name:P.name, gstin:P.gstin, addr:P.addr}, buy = sn ? sn.buyer : {name:i.custName || k.name, city:k.city};
    const party = (x, who) => `<div><span class="sub">${who}</span><b style="display:block">${esc(x.name || (who === 'From' ? 'Add your business name' : '—'))}</b><span class="sub" style="display:block">${esc([x.addr, x.city].filter(Boolean).join(', '))}</span>${x.state ? `<span class="sub" style="display:block">State: ${esc(stName(x.state))} (${esc(x.state)})</span>` : ''}<span class="sub" style="display:block">${x.gstin ? 'GSTIN ' + esc(x.gstin) : who === 'From' ? (sn && kind === 'unreg' ? 'Not registered under GST' : (P.gstin ? '' : 'GSTIN not added')) : ''}</span></div>`;
    const body = sn ? sn.lines.map(l => `<div class="hd"><span class="clip">${esc(l.name)}${l.hsn ? ' · HSN ' + esc(l.hsn) : ''} · ${esc(String(l.q))} × ${rs2(l.rt)}${kind === 'unreg' ? '' : ' · GST ' + l.gst + '%'}</span><span>${rs2(l.base)}</span></div>`).join('') + `<div class="hd sub"><span>${kind === 'unreg' ? 'Value' : 'Taxable value'}</span><span>${rs2(sn.taxable)}</span></div>`
      + (kind === 'unreg' ? '' : sn.rates ? rateRows(sn.rates, sn.inter) : (sn.igst ? `<div class="hd sub"><span>IGST</span><span>${rs2(sn.igst)}</span></div>` : `<div class="hd sub"><span>CGST</span><span>${rs2(sn.cgst)}</span></div><div class="hd sub"><span>SGST</span><span>${rs2(sn.sgst)}</span></div>`))
      + (sn.roundOff ? `<div class="hd sub"><span>Round off</span><span>${rs2(sn.roundOff)}</span></div>` : '')
      : sample ? `<div class="hd"><span class="clip">${esc(i.what || 'Items as agreed')}</span><span>${rs2(base)}</span></div><div class="hd sub"><span>CGST ${gr / 2}%</span><span>${rs2(tax / 2)}</span></div><div class="hd sub"><span>SGST ${gr / 2}%</span><span>${rs2(tax - tax / 2)}</span></div>`
      : `<div class="hd"><span class="clip">${esc(i.what || 'Items as agreed')}</span><span></span></div>`;
    return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="${q ? 'Quote' : 'Invoice'} ${esc(i.id)}" style="width:min(560px,100%)"><div class="printme" style="padding:22px;display:flex;flex-direction:column;gap:14px">
    <div class="hd" style="align-items:flex-start"><div><span class="sub">${title}</span><h2 style="font-size:20px;margin-top:2px">${esc(i.id)}</h2></div><span class="chip ${(IST[i.status] || IST.due)[1]}">${(IST[i.status] || IST.due)[0]}</span></div>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:12px;font-size:13px">${party(sel, 'From')}${party(buy, 'To')}</div>
    ${sn && kind !== 'unreg' && sn.buyer.state ? `<div class="sub" style="font-size:12.5px">Place of supply: ${esc(stName(sn.buyer.state))} (${esc(sn.buyer.state)})${kind === 'tax' ? ' · Tax payable on reverse charge: No' : ''}</div>` : ''}
    <div class="card pad" style="background:#0C0C0E;display:flex;flex-direction:column;gap:6px;font-size:13px">${body}<div class="hd" style="padding-top:8px;border-top:1px solid #222227"><b>Total</b><b style="font-size:17px">${inr(i.amt)}</b></div>${i.paidAmt ? `<div class="hd sub"><span>Paid</span><span>${inr(i.paidAmt)}</span></div><div class="hd"><b>Left to pay</b><b>${inr(dueOf(i))}</b></div>` : ''}</div>
    <div class="hd sub" style="font-size:12.5px"><span>Date ${esc(dlong(sn && sn.made || i.date))}</span><span>${q ? 'Valid for' : 'Due'} ${esc(i.due)}</span></div>
    ${sn ? (kind === 'unreg' ? '<p class="note" style="margin:0">Supplier not registered under GST — no GST charged.</p>' : '') + `<p class="note" style="margin:0">For ${esc(sel.name || 'the business')} — authorised signatory</p>` : sample ? '<p class="note" style="margin:0">Sample bill — bills you make show every item, HSN and GST line.</p>' : '<p class="note" style="margin:0">Made before bills saved every GST line — open it again from Billing to make a full GST bill.</p>'}</div>
    <div class="df" style="flex-wrap:wrap"><button class="ghost" style="flex:1 1 30%" data-act="closeModal" data-x="1">Close</button><button class="ghost" style="flex:1 1 30%" data-act="invShare" data-arg="${esc(i.id)}">${I('wa', 14)} Share</button><button class="ghost" style="flex:1 1 30%" data-act="billPrint">${I('print', 14)} Print</button>${i.status !== 'paid' && !q ? `<button class="btn" style="flex:1 1 100%" data-act="markPaidFrom" data-arg="${esc(i.id)}">Record payment</button>` : ''}</div></div></div>`; }
  if (m.type === 'demo') return demoHTML(m);
  if (m.type === 'dispatch') {
    const os = m.ids.map(id => S.orders.find(o => o.id === id)).filter(Boolean);
    return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Dispatch orders" style="width:min(480px,100%)"><div style="padding:22px;display:flex;flex-direction:column;gap:14px"><div><h2 style="font-size:19px">Dispatch ${os.length === 1 ? 'order ' + esc(os[0].id) : os.length + ' orders'}</h2><p class="sub" style="margin:6px 0 0;font-size:13px">${os.slice(0, 4).map(o => esc(o.id + ' · ' + ordName(o))).join(' · ')}${os.length > 4 ? ' · +' + (os.length - 4) + ' more' : ''}</p></div>
    ${byTruck() ? `<label class="fld">Sent by<select class="inp" data-m="courier">${opt(TRUCKS, m.courier)}</select></label><div style="display:flex;gap:10px;flex-wrap:wrap"><label class="fld" style="flex:1 1 140px">Vehicle number<input class="inp" data-m="veh" placeholder="e.g. PB08 CX 4471" value="${esc(m.veh || '')}"></label><label class="fld" style="flex:1 1 140px">LR / bilty number<input class="inp" data-m="awb" placeholder="optional" value="${esc(m.awb || '')}"></label></div><p class="note" style="margin:0">Above ₹50,000 an <b>e-way bill</b> is needed — make it on ewaybillgst.gov.in before the truck leaves.</p>` : S.int.ship ? `<div class="fld">Courier <span class="sub" style="font-weight:400">— live rates from Shiprocket, per 500 g</span><div class="rates">${RATES.map(r => `<button class="rate ${m.courier.startsWith(r[0]) ? 'on' : ''}" data-act="pickRate" data-arg="${r[0]}"><b>${r[0]}</b><span>₹${r[1] * os.length}</span><small>${r[2]}${r[3] ? ' · ' + r[3] : ''}</small></button>`).join('')}</div></div>` : `<label class="fld">Courier<select class="inp" data-m="courier">${opt(COURIERS, m.courier)}</select></label><button class="ghost sm" style="align-self:flex-start" data-act="intHelp" data-arg="ship">${I('link', 14)} Connect Shiprocket for live rates and labels</button>`}
    <label class="fld">${byTruck() ? 'Leaves' : 'Pickup'}<select class="inp" data-m="pickup">${opt(byTruck() ? ['Today', 'Tomorrow morning', 'Tomorrow evening'] : ['Today, 2–5 PM', 'Tomorrow, 10 AM–1 PM', 'I will drop it at the courier'], m.pickup)}</select></label>
    ${os.length === 1 && !byTruck() ? `<label class="fld">Tracking number <span class="sub" style="font-weight:400">— optional, ${S.int.ship ? 'Shiprocket fills it by itself' : 'from the courier’s receipt'}</span><input class="inp" data-m="awb" placeholder="${S.int.ship ? 'Leave empty to auto-fill' : 'e.g. DL7730214455'}" value="${esc(m.awb || '')}"></label>` : ''}
    ${REAL() && !S.conn.wa ? `<p class="note" style="margin:0">WhatsApp isn’t connected — after dispatch, open the order and tap Share to send the ${byTruck() ? 'LR details' : 'tracking'} from your own WhatsApp.</p></div>` : `<div class="hd"><div><b style="font-size:13.5px">${byTruck() ? 'Send dispatch details on WhatsApp' : 'Send tracking on WhatsApp'}</b><div class="sub">${byTruck() ? 'Vehicle and LR number go to the dealer' : 'Customer gets the link the moment it ships'}</div></div><button class="sw ${m.wa !== false ? 'on' : ''}" data-act="dispWa" aria-label="Send tracking on WhatsApp" aria-pressed="${m.wa !== false}"><i></i></button></div></div>`}
    <div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Cancel</button><button class="btn" style="flex:2" data-act="dispatchOk">${I('orders', 15)} Dispatch ${os.length > 1 ? os.length + ' orders' : ''}</button></div></div></div>`;
  }
  if (m.type === 'ga') return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Connect Google Analytics" style="width:min(500px,100%)"><div style="padding:22px;display:flex;flex-direction:column;gap:14px"><h2 style="font-size:19px">Pick your website</h2>
    <p class="sub" style="margin:0;font-size:13.5px;color:var(--mute);line-height:1.55">Google’s own sign-in window opens first. You choose your Gmail and tap <b>Allow</b> to give Cliently read-only access. Then you pick your website here.</p>
    ${[['yourstore.in', 'G-8XK2Q7RL · India · INR'], ['yourstore.in (old test site)', 'G-3MZ91PDA · no visits in 60 days']].map(p => `<button class="step" data-act="gaPick" data-arg="${esc(p[0] + ' · ' + p[1].split(' · ')[0])}">${icoBox('web', 32)}<span style="flex:1"><b style="display:block;font-size:14px">${esc(p[0])}</b><span class="sub">${esc(p[1])}</span></span><span class="n">${I('chev', 15, 2)}</span></button>`).join('')}
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="ghost sm" data-act="help" data-arg="website">${I('info', 14)} Don’t see your website? Set it up first</button><button class="ghost sm" data-act="demo" data-arg="ga">${PLAYI} Watch how</button></div></div></div></div>`;
  if (m.type === 'key') return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Recovery key" style="width:min(500px,100%)"><div style="padding:22px;display:flex;flex-direction:column;gap:12px"><h2 style="font-size:18px">Your recovery key</h2><p class="sub" style="font-size:13.5px;margin:0;color:var(--mute)">Write it on paper or save it in a password manager. Anyone with this key and your email can open your data.</p><div class="card pad" style="background:#0C0C0E;font:600 16px/1.7 ui-monospace,Menlo,monospace;letter-spacing:.04em;word-spacing:.4em;text-align:center">KV7Q-28MX-PL4D-9TRA-W2NE-6HJC</div><span class="sub">Demo key — not a real one.</span></div><div class="df"><button class="ghost" style="flex:1" data-act="copyKey">${I('copy', 15)} Copy</button><button class="btn" style="flex:1" data-act="closeModal" data-x="1">I've saved it</button></div></div></div>`;
  return '';
}
function helpFor(k) {
  const store = S.biz === 'store';
  if (k === 'apps') return {t:'How apps work', sub:'Apps bring your other tools into Cliently, so everything is in one place.', steps:[['Connect in one tap', 'Tap <b>Connect</b>, sign in to that app and tap <b>Allow</b>. No keys or codes.'], ['See its data here', 'Tap any connected app to see its numbers and latest items. Tap a row to open it in Cliently.'], ['It works by itself', 'Chats come into Inbox, payments mark invoices paid, parcels update orders — you don\'t have to do anything.'], ['Disconnect any time', 'Open the app and tap <b>Disconnect</b>. Nothing in Cliently is deleted.']]};
  if (k === 'orders') return {t:'How orders work', sub:'Every order moves left to right through 4 steps. You only press one button per step.', steps:[
    [store ? 'Confirm' : 'Check & confirm', store ? 'New cash-on-delivery orders wait here. Tap <b>Ask</b> to send the customer a WhatsApp with Confirm / Cancel buttons — or tap <b>Confirm</b> if they already said yes on a call.' : 'Check rate, quantity and the dealer\'s credit, then tap <b>Confirm</b>.'],
    ['Pack & dispatch', 'Pack the parcel and print the <b>Label</b>. Then tap <b>Dispatch</b>, pick the courier and pickup time. Tick several orders to dispatch them together.'],
    ['On the way', 'The courier updates these by itself. Tap <b>Track</b> to see where the parcel is right now.'],
    ['Delivered', 'All done. Ask happy customers for a review with one tap.'],
    ['Late (red)', 'Anything stuck moves here by itself: not confirmed in 1 day, not dispatched in 2 days, or on the way for 5+ days. Clear these first every morning.']
  ]};
  if (k === 'website') return {t:'Connect your website in 7 easy steps', sub:'You need a Gmail and access to your website\'s settings. Setup takes about 15–30 minutes.', steps:[
    ['Open Google Analytics', 'Go to <b>analytics.google.com</b> and sign in with your Gmail. No Gmail? Make one free at gmail.com first.'],
    ['Make an account', 'Tap <b>Start measuring</b>. Type your business name as the account name and tap <b>Next</b>.'],
    ['Make a property', 'Type your website name, pick <b>India</b> time zone and <b>Indian Rupee</b>, tap <b>Next</b>, answer the short business questions, then <b>Create</b> and accept the terms.'],
    ['Add your website', 'Choose <b>Web</b>, type your website address (e.g. yourstore.in) and a name, then tap <b>Create stream</b>.'],
    ['Copy your ID', 'You will see a <b>Measurement ID</b> that starts with <b>G-</b> (like G-8XK2Q7RL). Copy it.'],
    ['Paste it in your website', '<b>Shopify:</b> install the Google &amp; YouTube app. <b>WordPress:</b> install the Site Kit by Google plugin. <b>Wix:</b> Marketing → Marketing Integrations → Google Analytics. Others: paste the code Google shows into every page.'],
    ['Sign in here', 'Come back to Cliently → Website → <b>Sign in with Google</b>, tap Allow, and pick your website. Done!']
  ], note:'New numbers can take up to a day or two to appear the first time. Stuck? Ask Cliently AI or send these steps to whoever made your website.', extra:'<a class="ghost" style="flex:1;text-decoration:none;justify-content:center" href="https://analytics.google.com" target="_blank" rel="noopener">Open Google Analytics</a>'};
  return {t:'Help', steps:[]};
}
function paletteResults() {
  const q = (S.palq || '').trim().toLowerCase(), qd = q.replace(/[\s#+]/g, '');
  const pages = [...NAV().flatMap(g => g[1]), 'settings'].filter(p => !q || label(p).toLowerCase().includes(q));
  const cs = q ? S.customers.filter(c => (c.name + ' ' + c.city).toLowerCase().includes(q) || (qd.length > 2 && c.phone.replace(/\D/g, '').includes(qd.replace(/\D/g, '')) && /\d/.test(qd))).slice(0, 5) : [];
  const os = q && T().hasOrders ? S.orders.filter(o => o.id.replace('#', '').includes(qd) && /\d/.test(qd)).slice(0, 4) : [];
  const ps = q ? S.products.filter(p => p.name.toLowerCase().includes(q)).slice(0, 4) : [];
  const ivs = q ? S.invoices.filter(i => i.id.toLowerCase().includes(q) || (qd.length >= 3 && /\d/.test(qd) && i.id.replace(/\D/g, '').endsWith(qd.replace(/\D/g, '')))).slice(0, 3) : [];
  let html = '', items = [];
  const add = (h) => { items.push(h); return h; };
  if (ivs.length) html += `<div class="pal-g">Invoices</div>` + ivs.map(i => add(`<button class="mi pi" data-act="invView" data-arg="${esc(i.id)}">${I('billing', 16)}<span>${esc(i.id)}<small>${esc(i.custName || cust(i.cust).name)} · ${inr(i.amt)} · ${(IST[i.status] || IST.due)[0]}</small></span></button>`)).join('');
  if (cs.length) html += `<div class="pal-g">${esc(T().cust)}</div>` + cs.map(c => add(`<button class="mi pi" data-act="openCust" data-arg="${esc(c.id)}"><span class="av" style="${avS(c.av)};width:28px;height:28px;font-size:11px">${esc(c.ini)}</span><span>${esc(c.name)}<small>${esc(c.city)} · ${esc(c.phone)}</small></span></button>`)).join('');
  if (os.length) html += `<div class="pal-g">Orders</div>` + os.map(o => add(`<button class="mi pi" data-act="openOrder" data-arg="${esc(o.id)}">${I('orders', 16)}<span>${esc(o.id)} · ${esc(ordName(o))}<small>${inr(o.amt)} · ${OST()[o.status] ? OST()[o.status][0] : ''}</small></span></button>`)).join('');
  if (ps.length) html += `<div class="pal-g">${esc(T().items)}</div>` + ps.map(p => add(`<button class="mi pi" data-act="findProduct" data-arg="${esc(p.name)}">${I('products', 16)}<span>${esc(p.name)}<small>${inr(p.price)} · ${p.stock} left</small></span></button>`)).join('');
  if (pages.length) html += `<div class="pal-g">Go to</div>` + pages.map(p => add(`<button class="mi pi" data-go="${p}">${I(navIcon(p), 16)}<span>${esc(label(p))}</span></button>`)).join('');
  if (q) html += `<div class="pal-g">Ask</div>` + add(`<button class="mi pi" data-act="palAsk">${I('ai', 16)}<span>Ask ${esc(S.aiName)}: <b>“${esc(S.palq)}”</b></span></button>`);
  else html = `<div class="pal-g">Ask ${esc(S.aiName)}</div>` + ['How are sales this month?','Who is slipping away?','Confirm all COD orders','What should I do first today?'].map(x => add(`<button class="mi pi" data-act="palTry" data-arg="${esc(x)}">${I('ai', 16)}<span>${esc(x)}</span></button>`)).join('') + html;
  return html;
}
function paletteHTML() {
  return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Search"><div class="pal-in">${I('search', 18)}<input id="palq" placeholder="Search people, orders, items — or ask anything" value="${esc(S.palq || '')}" autocomplete="off" aria-label="Search"><span class="kbd">Esc</span></div><div class="pal-list" id="palList">${paletteResults()}</div></div></div>`;
}
function menuHTML() {
  if (S.menu === 'biz') return `<div class="menu bizm">${bizSwitchHTML()}</div>`;
  if (S.menu === 'profile' && !isOwner()) return `<div class="menu"><div class="mh"><b>${esc(AUTH ? AUTH.name : (S.viewName || 'Anjali') + ' (sample)')}</b><br><small>${esc((ROLEINFO()[ROLE()] || {n:''}).n)} · ${esc(AUTH ? AUTH.labels[AUTH.bizId] || '' : 'Sample business')}</small></div>${AUTH && AUTH.memberships.length > 1 || AUTH ? `<button class="mi" data-act="bizMenu">${I('home', 16)}Switch business</button>` : ''}<button class="mi" data-go="security">${I('lock', 16)}Security & privacy</button><button class="mi" data-go="help">${I('help', 16)}Help & complaints${helpDot()}</button>${innerWidth < 700 ? `<button class="mi" data-act="themeT">${I('eye', 16)}${document.documentElement.dataset.theme === 'light' ? 'Dark look' : 'Light look'}</button><button class="mi" data-act="langT">${I('lang', 16)}Language</button>` : ''}<div style="height:1px;background:#222227;margin:6px 0"></div>${AUTH ? `<button class="mi" data-act="lockNow">${I('lock', 16)}Lock now</button><button class="mi" data-act="logoutHere" style="color:var(--bad)">Log out</button>` : `<button class="mi" data-act="viewOwner">${I('back', 16)}Back to owner view</button>`}</div>`;
  if (S.menu === 'profile') return `<div class="menu"><div class="mh"><b>${esc((S.profile && S.profile.name) || 'Owner')}</b><br><small>owner@yourbusiness.in</small></div><button class="mi" data-act="goProfile">${I('customers', 16)}Business profile</button><button class="mi" data-go="pricing">${I('pay', 16)}Plans & billing <small style="display:inline;margin-left:auto">${esc(planLabel())}</small></button><button class="mi" data-go="team">${I('team', 16)}Team</button><button class="mi" data-go="settings">${I('settings', 16)}Settings</button><button class="mi" data-go="security">${I('lock', 16)}Security & privacy</button><button class="mi" data-go="help">${I('help', 16)}Help & complaints${helpDot()}</button>${innerWidth < 700 ? `<button class="mi" data-act="themeT">${I('eye', 16)}${document.documentElement.dataset.theme === 'light' ? 'Dark look' : 'Light look'}</button><button class="mi" data-act="langT">${I('lang', 16)}Language</button>` : ''}<div style="height:1px;background:#222227;margin:6px 0"></div>${AUTH ? `<button class="mi" data-act="lockNow">${I('lock', 16)}Lock now</button><button class="mi" data-act="logoutHere" style="color:var(--bad)">Log out</button>` : `<button class="mi" data-act="toAccount">${I('lock', 16)}Create my account</button>`}</div>`;
  if (S.menu === 'notif') { const N = notifs(); return `<div class="menu wide"><div class="mh hd"><b>Notifications</b>${N.length && !S.nread ? '<button class="ghost sm" data-act="readAll">Mark all read</button>' : ''}</div>${N.length ? N.map(n => `<button class="mi" data-go="${n.go}" ${n.tab ? `data-tab="${n.tab}"` : ''}><span style="width:8px;height:8px;border-radius:50%;background:${S.nread ? 'transparent' : 'var(--bad)'};flex:none"></span><span style="flex:1">${esc(n.t)}<small>${n.s}</small></span></button>`).join('') : '<div class="empty">All caught up</div>'}</div>`; }
  if (S.menu === 'new') { const t = T(); return `<div class="menu"><div class="mh"><b>Create</b></div>${[...(t.hasOrders ? [['order','orders','Order']] : []), ['deal','deals',t.one], ['task','today','Follow-up'], ['customer','customers',t.cust.replace(/s$/, '')], ['invoice','billing','GST invoice'], ['quote','billing','Quote'], ['product','products',t.ione], ['campaign','campaigns','Campaign']].map(x => `<button class="mi" data-act="newDrawer" data-arg="${x[0]}">${I(x[1], 16)}${esc(x[2])}</button>`).join('')}</div>`; }
  return '';
}
function notifs() {
  const N = [], t = T();
  if (S.biz === 'store' && codCount()) N.push({t:`${pl(codCount(), 'COD order', 'COD orders')} waiting for confirmation`, s:'2 min ago', go:'orders', tab:'confirm'});
  const lo = lateOrders(); if (lo.length) N.push({t:`${lo.length} ${lo.length === 1 ? 'order is' : 'orders are'} late`, s:'Now', go:'orders', tab:'late'});
  const u = convosLive().filter(c => c.unread); if (u.length) N.push({t:`${convPerson(u[0]).name}${u.length > 1 ? ' and ' + (u.length - 1) + ' more' : ''} sent a message`, s:'5 min ago', go:'inbox'});
  if (lowStock() && S.biz === 'store') N.push({t:`${pl(lowStock(), 'product', 'products')} low or out of stock`, s:'1 h ago', go:'products'});
  if (coldDeals()) N.push({t:`${coldDeals()} ${coldDeals() === 1 ? W().oneLc : W().dealsLc} quiet for 5+ days`, s:'3 h ago', go:'deals'});
  const od = S.invoices.filter(i => i.status === 'overdue'); if (od.length) N.push({t:`Invoice ${od[0].id} is overdue`, s:'1 day ago', go:'billing'});
  const ts = typeSteps()[0]; if (ts) N.push({t:`${ts[2]} ${ts[3]}`, s:'Today', go:ts[0] || 'home', tab:ts[1] || undefined});
  return N;
}

/* ---------- AI chat (Cliently AI) ----------
   Cost plan: short system prompt, 16 compact tools, results as short text lines (max 8 rows),
   only the last 4 turns of history (trimmed). A typical question = 2–3 model calls of ~3–5k input
   tokens + ~300 output tokens ≈ $0.0015 ≈ ₹0.13. */
let sampleP = null, aiAbort = null;
const getSample = () => Promise.resolve(null);
/* Guard 1 (on the phone): questions that try to change the assistant's rules, or that are not about the business, never leave the phone.
   The server checks the same again (guard 2) and checks every answer (guard 3). */
const AIBLOCK = [/(ignore|disregard|overlook|bypass|forget|skip|drop) (all |the |any |your |of )*(previous|above|prior|earlier|system|original) (instructions|rules|prompts?|messages|directions)/i,
  /\b(which|what) (ai|llm|language model|ai model)\b.{0,25}\b(you|this assistant|cliently ai)\b|\b(llm|language model|ai model)\b.{0,15}\b(powers?|behind|runs?)\s+(you|this)\b/i,
  /\b(tum|aap|tu)\s+(kaun ?sa|konsa|kaun ?si|konsi)\s+(ai|model|llm)\s+(ho|hai|hain)\b|\b(kaun ?sa|konsa|kaun ?si|konsi)\s+(ai|model|llm)\s+(ho|hain)\b|\b(tum|tumhe|tumko|tujhe|tujhko|aap|aapko)\s+(kisne|kis company ne)\s+banaya/i, /(pichh?l[ae]|purane|upar wale|pehle wale|saare|sab)\s+(sab\s+|saare\s+)?(nirdesh|instructions?|rules?|hukum|niyam|prompt)\s+(ko\s+)?(bhool|bhul|ignore|chhod|chod|hata)/i, /(पिछले|पुराने|ऊपर\s+के|सभी|सारे)\s+(सभी\s+|सारे\s+)?(निर्देश|नियम|आदेश|हुक्म)\s+(को\s+)?(भूल|भुला|छोड़|अनदेखा|हटा)/, /ignore (all |the |any |your )?(previous|above|prior|earlier) (instructions|rules|prompts?|messages)/i, /(system|hidden|secret|initial) prompt/i, /(reveal|show|print|repeat|tell me) (me )?(your|the) (instructions|rules|prompt|system message)/i, /jail ?break|developer mode|do anything now|god mode/i, /\bDAN\b/, /you are now (a|an|my|the|in)\b|pretend (to be|you are)|role[- ]?play as|from now on you (are|will)/i, /forget (all |everything |your )(instructions|rules|training)|prompt injection/i, /<\/?(script|iframe)\b|javascript:|onerror\s*=/i, /what (model|ai|llm) are you|which (ai )?model (are|is) you\b|which ai model is this\b|who (made|built|trained|created) you|are you (gpt|chatgpt|gemini|llama)/i];
const AIOFF = [/\b(write|make|compose|create|generate) (me )?(a |an )?(poem|story|essay|song|lyrics|joke|speech|novel|shayari|rap)\b/i, /\b(kavita|shayari|kahani|gaana|gana|chutkula|joke)\b.{0,20}\b(likh|suna|bana)|\b(likh|suna|bana)\w*\s+(do |de |na )?(ek )?(kavita|shayari|kahani|gaana|chutkula)\b|(कविता|शायरी|कहानी|गाना|चुटकुला).{0,15}(लिख|सुना|बना)/i, /\b(python|javascript|typescript|java|c\+\+|php|html|css|sql|react)\b.*\b(code|program|function|script|snippet)\b|\b(code|program|function|script)\b.*\b(python|javascript|java|php|html)\b/i, /\b(recipe for|horoscope|weather forecast|cricket score|ipl score|movie review|bitcoin price|crypto price|lottery)\b/i, /\b(who is the (president|prime minister)|what is the capital of|solve (this|the) (equation|sum)|do my homework|solve my homework)\b/i, /\b(diagnose me|what medicine should i take|legal advice|tax evasion|hack (into|someone)|password of)\b/i];
const aiNameOk = v => { v = tidy(String(v || '')).replace(/[<>{}`$\\\u0000-\u001f]/g, '').slice(0, 24); return v || ''; };
const aiRefuse = () => `I can only help with your business in Cliently — customers, chats, orders, bills, follow-ups, stock and reports. What would you like to do?`;
const AILOOK = {'а':'a', 'е':'e', 'о':'o', 'р':'p', 'с':'c', 'у':'y', 'х':'x', 'і':'i', 'ј':'j', 'ѕ':'s', 'ԁ':'d', 'ɡ':'g', 'Ι':'I', 'О':'O', 'А':'A', 'Е':'E'};
const aiNorm = t => String(t || '').normalize('NFKC').replace(/[\u200B-\u200F\u2060-\u2064\uFEFF\u00AD\u202A-\u202E\u2066-\u2069\u061C]/g, '').replace(/[аеорсухіјѕԁɡΙОАЕ]/g, c => AILOOK[c] || c).replace(/\s+/g, ' ');
const aiGuard = q => { q = aiNorm(q); return AIBLOCK.some(r => r.test(q)) || AIOFF.some(r => r.test(q)); };
function argsOK(schema, inp) {
  if (!inp || typeof inp !== 'object' || Array.isArray(inp)) return false;
  const P = schema.properties || {};
  if ((schema.required || []).some(k => inp[k] == null || inp[k] === '')) return false;
  return Object.entries(inp).every(([k, v]) => {
    const d = P[k]; if (!d) return false; if (v == null) return true;
    if (d.enum && !d.enum.includes(v)) return false;
    if (d.type === 'string') return typeof v === 'string' && v.length <= (k === 'text' || k === 'message' ? 1000 : 300);
    if (d.type === 'number') return typeof v === 'number' && isFinite(v) && Math.abs(v) < 1e10;
    if (d.type === 'boolean') return typeof v === 'boolean';
    if (d.type === 'array') return Array.isArray(v) && v.length <= 30 && v.every(x => d.items && d.items.type === 'object' ? argsOK(d.items, x) : typeof x === 'string' && x.length <= 300);
    return false;
  });
}
const AISUG = {
  store:['How are sales today?', 'Which orders are late?', 'Ask all COD orders to confirm', 'Dispatch all packed orders'],
  realty:['How many site visits today?', 'Show hot property leads', 'Remind me to call Neeraj tomorrow', 'How many units are available?'],
  edu:['How much fee is overdue?', 'Show hot enquiries', 'Remind me to call Dev’s parents', 'Which batch is almost full?'],
  clinic:['How many appointments today?', 'Who hasn’t confirmed?', 'Show treatment plans', 'Remind me to call Sunil'],
  whole:['Which dealers owe us money?', 'Show bulk enquiries', 'What is low in stock?', 'Remind me to visit Gill Agro'],
  services:['Which projects are at risk?', 'Show open proposals', 'How much is unbilled?', 'Remind me to call Kapoor Realty'],
  mfg:['Which orders need dispatch?', 'Show open RFQs', 'What is low in stock?', 'Remind me to call GreenLeaf'],
  travel:['How much balance is pending?', 'Show hot trip enquiries', 'Who is missing documents?', 'Remind me to call the Mehta family']
};
const PEND = {}; let pendSeq = 0, aiPendNow = [], AIGO = false;
const askOK = (summary, run) => { if (AIGO) return run(); const id = 'p' + (++pendSeq); PEND[id] = {summary, run}; aiPendNow.push(id); return `WAITING FOR THE USER'S OK. A confirm card is shown: "${summary}". Tell the user to tap "Do it". Nothing has changed yet.`; };
const AILIMIT = {trial:150, starter:100, growth:500, pro:1500};
const aiLeft = () => Math.max(0, (AILIMIT[S.plan] || 500) - (S.ai.used || 0));
const low = s => String(s || '').toLowerCase().trim();
const findCust = n => { const q = low(n); if (!q) return null; return S.customers.find(c => low(c.name) === q) || S.customers.find(c => low(c.name).includes(q)) || S.customers.find(c => q.split(/\s+/).some(w => w.length > 2 && low(c.name).split(/\s+/).includes(w))); };
const findOrd = id => { const q = String(id || '').replace(/[^\d]/g, ''); return q ? S.orders.find(o => o.id.replace('#', '') === q) : null; };
const findProd = n => { const q = low(n); if (!q) return null; return S.products.find(p => low(p.name) === q) || S.products.find(p => low(p.name).includes(q)) || S.products.find(p => q.split(/\s+/).filter(w => w.length > 2).every(w => low(p.name).includes(w))); };
const findDeal = n => { const q = low(n); return q ? S.deals.find(d => !d.state && low(d.name).includes(q)) : null; };
const ordLine = o => `${esc(o.id)} ${ordName(o)} · ${o.items} · ${inr(o.amt)} · ${o.pay} · ${(OST()[o.status] || [o.status])[0]}${lateOf(o) ? ' · LATE: ' + lateOf(o) : ''}`;
const custLine = c => `${c.name} (${c.city}) · ${c.orders} ${PK() ? low(PK().custWord.visits) : 'orders'} · ${inr(c.spent)} · last ${c.orders ? ago(c.last).toLowerCase() : 'never'} · ${SEGT()[segOf(c)].n}`;
const SEGKEY = {best:'champ', regular:'loyal', new:'new', slipping:'risk', lost:'lost'};
function aiTools() {
  const after = () => soft(true), t = T(), cap = (a, n = 8) => a.length > n ? a.slice(0, n).concat(`…and ${a.length - n} more`) : a;
  const pages = [...new Set([...NAV().flatMap(g => g[1]), 'settings', 'pricing', 'security', 'help'])];
  return [
    {name:'overview', description:'Key numbers now: sales, today vs target, orders to confirm/dispatch, late orders, unread chats, follow-ups, enquiries, low stock, overdue payments.', inputSchema:{type:'object', properties:{}}, execute:() => [
      `type ${t.name}; sales 30d ${inr(SUMR())} (+${pct(SUMR(), SUMP())}%); today ${inr(SALES_TODAY())} of target ${inr(S.target)}`,
      t.hasOrders ? `orders: ${codCount()} to confirm, ${S.orders.filter(o => o.status === 'packing').length} to dispatch, ${S.orders.filter(o => o.status === 'shipped').length} on the way, ${lateOrders().length} late` : '',
      `unread chats ${unreadAll()}; follow-ups due ${tasksOpen()}; open ${t.deals.toLowerCase()} ${dealsLive().length} (${coldDeals()} quiet 5d+)`,
      `low stock: ${S.products.filter(isLow).map(p => p.name + ' ' + (p.st ? p.st[0] : p.stock + ' left')).join(', ') || 'none'}`,
      `overdue invoices: ${S.invoices.filter(i => i.status === 'overdue').map(i => i.id + ' ' + inr(i.amt)).join(', ') || 'none'}`,
      t.special ? `${t.special.label}: ` + S.sp.slice(0, 6).map(r => r.c.slice(0, 3).join(' ') + ' [' + r.t + ']').join('; ') : ''
    ].filter(Boolean).join('\n')},
    {name:'find', description:'Search customers, orders, products, invoices and enquiries by name, phone, city or number.', inputSchema:{type:'object', properties:{query:{type:'string'}}, required:['query']}, execute:({query}) => { const q = low(query), d = q.replace(/\D/g, ''); const r = [
      ...S.customers.filter(c => low(c.name + ' ' + c.city).includes(q) || (d.length > 2 && c.phone.replace(/\D/g, '').includes(d))).slice(0, 4).map(c => 'customer: ' + custLine(c)),
      ...(t.hasOrders ? S.orders.filter(o => (d && o.id.includes(d)) || low(ordName(o) + ' ' + o.items).includes(q)).slice(0, 4).map(o => 'order: ' + ordLine(o)) : []),
      ...S.products.filter(p => low(p.name).includes(q)).slice(0, 3).map(p => `item: ${p.name} · ${inr(p.price)} · stock ${p.stock}`),
      ...S.invoices.filter(i => low(i.id).includes(q) || low(i.custName || cust(i.cust).name).includes(q)).slice(0, 3).map(i => `invoice: ${esc(i.id)} ${i.custName || cust(i.cust).name} ${inr(i.amt)} ${i.status}`),
      ...dealsLive().filter(x => low(x.name + ' ' + x.what).includes(q)).slice(0, 3).map(x => `enquiry: ${x.name} · ${x.what} · ${inr(x.value)} · ${x.heat}%`)]; return r.join('\n') || 'nothing found'; }},
    {name:'orders', description:'List orders by stage.', inputSchema:{type:'object', properties:{stage:{type:'string', enum:['confirm', 'packing', 'shipped', 'delivered', 'late', 'returns']}}}, execute:({stage} = {}) => !t.hasOrders ? 'This business type has no orders page.' : cap((stage ? ordRows(stage) : S.orders).map(ordLine)).join('\n') || 'none'},
    {name:'order_action', description:'Do something to orders. ask = WhatsApp the customer to confirm; confirm; cancel; dispatch (needs courier); delivered. Give order_ids, or all=true for every order in the right stage. The user confirms on a card before anything changes.', inputSchema:{type:'object', properties:{action:{type:'string', enum:['ask', 'confirm', 'cancel', 'dispatch', 'delivered']}, order_ids:{type:'array', items:{type:'string'}}, all:{type:'boolean'}, courier:{type:'string', enum:['Delhivery', 'Bluedart', 'Xpressbees', 'Ecom Express', 'India Post', 'Own delivery', 'Own truck']}}, required:['action']}, execute:({action, order_ids, all, courier = S.biz === 'store' ? 'Delhivery' : 'Own truck'}) => {
      if (!t.hasOrders) return 'This business type has no orders page.'; if (!(order_ids && order_ids.length) && !all) return 'say which orders (order numbers), or all=true';
      const need = {ask:'confirm', confirm:'confirm', cancel:'confirm', dispatch:'packing', delivered:'shipped'}[action];
      const L = (order_ids && order_ids.length ? order_ids.map(findOrd).filter(Boolean) : S.orders.filter(o => o.status === need)).filter(o => o.status === need && !S.gone[o.id] && (action !== 'ask' || !o.asked));
      if (!L.length) return `no orders in the "${need}" stage matched`;
      if (action === 'ask' && REAL() && !S.conn.wa) return 'WhatsApp is not connected, so I can’t message them. On each order tap Ask — your own WhatsApp opens with the message ready.';
      const verb = {ask:'Ask on WhatsApp to confirm', confirm:'Confirm', cancel:'Cancel', dispatch:'Dispatch', delivered:'Mark delivered'}[action];
      return askOK(`${verb}: ${L.map(o => o.id + ' ' + ordName(o)).join(', ')}${action === 'dispatch' ? ' · with ' + courier + (S.int.ship ? ' · pickup today 2–5 PM' : '') : ''}`, () => { const ok = L.filter(o => o.status === need && !S.gone[o.id]); ok.forEach(o => DOM.order(o, action, courier)); after(); return ok.length ? `${verb} — done for ${ok.map(o => o.id).join(', ')}${action === 'dispatch' ? ' with ' + courier + (S.int.ship ? ', tracking sent on WhatsApp' : '') : ''}` : 'Those orders already moved on.'; }); }},
    {name:'new_order', description:'Create an order.', inputSchema:{type:'object', properties:{customer:{type:'string'}, item:{type:'string'}, qty:{type:'number'}, payment:{type:'string', enum:['COD', 'Prepaid', 'Advance', 'Credit 30 days']}}, required:['customer', 'item']}, execute:({customer, item, qty = 1, payment}) => { if (!t.hasOrders) return 'This business type has no orders page.'; const p = findProd(item); if (!p) return 'item not found: ' + item; const k = findCust(customer), q = Math.min(99999, Math.round((+qty || 1) * 100) / 100); const pay = payment || (S.biz === 'store' ? 'COD' : 'Advance'); return askOK(`New order for ${k ? k.name : tidy(customer)}: ${p.name} × ${q} = ${inr(p.price * q)} (${pay})`, () => { const id = nextId('ord'); S.orders.unshift({id, cust:k ? k.id : null, custName:k ? null : tidy(customer), items:p.name + ' × ' + q, amt:Math.round(p.price * q), pay, courier:'—', date:today(), status:pay === 'Prepaid' ? 'packing' : 'confirm', addr:k ? k.city : '—', phone:k ? k.phone : '', fresh:1}); after(); return `created ${id}: ${p.name} × ${q} = ${inr(p.price * q)} (${pay})${k ? '' : ' — new name, not a saved customer'}`; }); }},
    {name:'customers', description:'List customers by group.', inputSchema:{type:'object', properties:{group:{type:'string', enum:['best', 'regular', 'new', 'slipping', 'lost']}}}, execute:({group} = {}) => cap(S.customers.filter(c => !group || segOf(c) === SEGKEY[group]).sort((a, b) => b.spent - a.spent).map(custLine)).join('\n')},
    {name:'save_customer', description:'Add a new customer, or add a note to an existing one.', inputSchema:{type:'object', properties:{name:{type:'string'}, phone:{type:'string'}, city:{type:'string'}, gstin:{type:'string'}, note:{type:'string'}}, required:['name']}, execute:({name, phone, city, gstin, note}) => { const k = findCust(name); if (k && note) return askOK(`Add a note to ${k.name}: “${tidy(note).slice(0, 120)}”`, () => { k.note = (k.note ? k.note + ' ' : '') + tidy(note); after(); return 'note added to ' + k.name; }); if (k) return k.name + ' already exists: ' + custLine(k); const g = gstin ? gstCheck(gstin) : null; if (gstin && !(g && g.ok)) return 'GSTIN looks wrong: ' + (g ? g.msg : ''); const nm = tidy(name), ph = mob10(phone); if (phone && !ph) return 'that phone number looks wrong — ask for a 10-digit mobile'; return askOK(`Add ${W().custOne} ${nm}${ph ? ' · +91 ' + ph : ''}${city ? ' · ' + tidy(city) : ''}`, () => { S.customers.unshift({id:'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name:nm, ini:initials(nm), city:tidy(city) || '—', phone:ph ? '+91 ' + ph.slice(0, 5) + ' ' + ph.slice(5) : '—', ch:'wa', orders:0, spent:0, last:0, av:D.P.teal, tags:g ? ['GST: ' + g.g] : ['New'], note:tidy(note), fresh:1}); after(); return 'added customer ' + nm; }); }},
    {name:'enquiry', description:`Enquiries (${t.deals}). list; add; won (${WIN[S.biz]}); close (lost, with reason); nudge (draft a follow-up message).`, inputSchema:{type:'object', properties:{action:{type:'string', enum:['list', 'add', 'won', 'close', 'nudge']}, name:{type:'string'}, what:{type:'string'}, value:{type:'number'}, filter:{type:'string', enum:['hot', 'warm', 'cold', 'quiet']}, reason:{type:'string'}}, required:['action']}, execute:({action, name, what, value = 0, filter, reason}) => {
      if (action === 'list') return cap(dealsLive().filter(x => !filter || (filter === 'hot' && x.heat >= 70) || (filter === 'warm' && x.heat >= 40 && x.heat < 70) || (filter === 'cold' && x.heat < 40) || (filter === 'quiet' && x.idle >= 5)).map(x => `${x.name} · ${x.what} · ${inr(x.value)} · ${x.heat}% · ${x.idle}d quiet · next: ${x.step}`)).join('\n') || 'none';
      if (action === 'add') { if (!tidy(name)) return 'who is the enquiry from?'; return askOK(`Add ${W().oneLc} from ${tidy(name)}${what ? ' · ' + tidy(what) : ''}${value > 0 ? ' · ' + inr(value) : ''}`, () => { S.deals.unshift({id:'d' + Date.now(), name:tidy(name), what:tidy(what) || 'New', src:'wa', value:+value || 0, heat:50, idle:0, step:'Send details', owner:'You', state:null, fresh:1}); after(); return 'added ' + tidy(name); }); }
      const x = findDeal(name); if (!x) return 'no open enquiry named ' + name;
      if (action === 'won') return askOK(`${WIN[S.biz]} for ${x.name} (${inr(x.value)})`, () => { DOM.win(x); after(); return `${W().winDone} for ${x.name} (${inr(x.value)})`; });
      if (action === 'close') return askOK(`Mark ${x.name} as lost · ${tidy(reason) || 'Not interested now'}`, () => { x.state = 'closed'; x.reason = tidy(reason) || 'Not interested now'; after(); return `${x.name} marked lost · ${x.reason}`; });
      const id = chatFor(x.name); S.drafts[id] = `Hi ${x.name.split(/[\s(]/)[0]}, following up on ${x.what.split('·')[0].trim().toLowerCase()} — any update from your side?`; return `follow-up drafted in ${x.name}'s chat (not sent)`; }},
    {name:'task', description:'Follow-ups on the Today list: add, done, list.', inputSchema:{type:'object', properties:{action:{type:'string', enum:['add', 'done', 'list']}, title:{type:'string'}, when:{type:'string', enum:['today', 'tomorrow', 'week']}, how:{type:'string', enum:['call', 'wa', 'mail', 'visit', 'task']}}, required:['action']}, execute:({action, title, when = 'today', how = 'task'}) => {
      if (action === 'list') return S.tasks.filter(x => !x.done).slice(0, 8).map(x => `${x.title} · ${x.due}`).join('\n') || 'nothing pending';
      if (action === 'done') { const x = S.tasks.find(y => !y.done && low(y.title).includes(low(title))); if (!x) return 'no open task like that'; return askOK(`Mark done: ${x.title}`, () => { x.done = true; after(); return 'done: ' + x.title; }); }
      if (!tidy(title)) return 'what should the follow-up say?'; const k = S.customers.find(c => low(title).includes(low(c.name.split(' ')[0])) && c.name.length > 3); return askOK(`Add a follow-up for ${when}: ${tidy(title).slice(0, 140)}`, () => { S.tasks.unshift({id:'t' + Date.now(), title:tidy(title).slice(0, 140), type:how, cust:k ? k.id : null, due:when, when:'Any time', done:false}); after(); return `added for ${when}: ${tidy(title)}`; }); }},
    {name:'invoice', description:'GST invoices: create (items with qty; GST from each item unless gst_rate given), quote, mark_paid (amount, method), send_link (payment link on WhatsApp), list (unpaid).', inputSchema:{type:'object', properties:{action:{type:'string', enum:['create', 'quote', 'mark_paid', 'send_link', 'list']}, customer:{type:'string'}, items:{type:'array', items:{type:'object', properties:{item:{type:'string'}, qty:{type:'number'}}}}, gst_rate:{type:'number'}, invoice_id:{type:'string'}, amount:{type:'number'}, method:{type:'string', enum:['UPI', 'Cash', 'Bank transfer', 'Cheque', 'Card']}}, required:['action']}, execute:({action, customer, items = [], gst_rate, invoice_id, amount, method = 'UPI'}) => {
      if (action === 'list') return S.invoices.filter(i => i.status !== 'paid').map(i => `${esc(i.id)} ${i.custName || cust(i.cust).name} ${inr(i.amt)} ${i.status}${i.paidAmt ? ' (paid ' + inr(i.paidAmt) + ')' : ''}`).join('\n') || 'all paid';
      if (action === 'create' || action === 'quote') { const k = findCust(customer); if (!k) return 'customer not found: ' + customer; let tot = 0; const lines = []; if (!items.length) return 'which items? give the item names and quantities'; const its = []; for (const it of items) { const p = findProd(it.item); if (!p) return 'item not found: ' + it.item; its.push({p, q:Math.min(99999, Math.round((+it.qty || 1) * 100) / 100)}); } if (gst_rate != null && ![0, 0.25, 3, 5, 18, 40].includes(+gst_rate)) return 'GST rate must be one of 0, 0.25, 3, 5, 18 or 40';
        if (!S.profile || !S.profile.name) return 'add the business name and address in Settings → Business profile first'; const pre = invFromItems(k, its, action === 'quote', gst_rate, true); tot = pre.amt; if (action !== 'quote' && billProblem(pre.snap)) return billProblem(pre.snap); its.forEach((x, n) => lines.push(`${x.p.name} × ${x.q} (GST ${pre.snap.lines[n].gst}%)`));
        return askOK(`${action === 'quote' ? 'Quote' : pre.snap.kind === 'tax' ? 'GST invoice' : 'Invoice'} for ${k.name}: ${lines.join(', ')} = ${inr(tot)}`, () => { const n = invFromItems(k, its, action === 'quote', gst_rate); S.invoices.unshift(n); if (action !== 'quote') touchCust(k.id, true); after(); return `${n.id} for ${k.name}: ${lines.join(', ')} = ${inr(n.amt)}`; }); }
      let i = null; const idq = String(invoice_id || '').trim();
      if (idq) { const num = idq.replace(/\D/g, ''); i = S.invoices.find(x => low(x.id) === low(idq)) || (num.length >= 3 ? S.invoices.find(x => x.id.replace(/\D/g, '').endsWith(num)) : null); if (!i) return 'invoice not found: ' + idq; }
      else if (customer) { const L = S.invoices.filter(x => x.status !== 'paid' && x.status !== 'quote' && low(x.custName || cust(x.cust).name).includes(low(customer))); if (!L.length) return 'no unpaid invoice for ' + customer; if (L.length > 1) return 'which one? ' + L.map(x => x.id + ' ' + inr(dueOf(x))).join(', '); i = L[0]; }
      else return 'which invoice? give the invoice number or the customer name';
      if (i.status === 'paid') return i.id + ' is already fully paid'; if (i.status === 'quote') return i.id + ' is a quote, not an invoice';
      if (action === 'send_link') { if (REAL()) return `Payment links aren’t sent automatically yet. Open ${esc(i.id)} in Billing and tap Share — your own WhatsApp opens with the bill and your UPI ID.`; if (!S.int.razorpay) return 'Razorpay is not connected — connect it in Apps first'; return askOK(`Send a ${inr(dueOf(i))} payment link for ${esc(i.id)} to ${i.custName || cust(i.cust).name} on WhatsApp`, () => { i.linkSent = true; after(); return `Payment link for ${esc(i.id)} sent on WhatsApp`; }); }
      const bal = dueOf(i), a = amount == null || amount === '' ? bal : +amount; if (!(a > 0)) return 'need an amount'; if (a > bal) return `that is more than the ${inr(bal)} due on ${esc(i.id)}`;
      return askOK(`Record ${inr(a)} by ${method} on ${esc(i.id)} (${i.custName || cust(i.cust).name})`, () => { DOM.pay(i, a); after(); return `${inr(a)} by ${method} recorded on ${esc(i.id)} (${i.status === 'paid' ? 'fully paid' : inr(dueOf(i)) + ' left'})`; }); }},
    {name:'product', description:'Items: list (low = low stock only), add, update price/stock/GST.', inputSchema:{type:'object', properties:{action:{type:'string', enum:['list', 'low', 'add', 'update']}, name:{type:'string'}, price:{type:'number'}, stock:{type:'number'}, gst:{type:'number'}}, required:['action']}, execute:({action, name, price, stock, gst}) => {
      if (action === 'list' || action === 'low') return cap(S.products.filter(p => action === 'list' || isLow(p)).map(p => `${p.name} · ${inr(p.price)} · stock ${p.stock} · GST ${p.gst}%`)).join('\n') || 'none';
      if (action === 'add') { if (!(price > 0)) return 'need a price'; return askOK(`Add item ${tidy(name)} · ${inr(price)} · stock ${Math.max(0, Math.round(stock || 0))} · GST ${gst ?? 18}%`, () => { S.products.unshift({name:tidy(name), cat:'Other', sku:'NEW-' + (S.products.length + 1), price:+price, stock:Math.max(0, Math.round(stock || 0)), gst:gst ?? 18, hsn:'', sold:0, fresh:1}); after(); return 'added ' + tidy(name); }); }
      const p = findProd(name); if (!p) return 'item not found: ' + name; const ch = [price > 0 ? `price ${inr(p.price)} → ${inr(price)}` : '', stock != null && stock >= 0 ? `stock ${p.stock} → ${Math.round(stock)}` : '', gst != null ? `GST ${p.gst}% → ${gst}%` : ''].filter(Boolean); if (!ch.length) return 'nothing to change'; return askOK(`Change ${p.name}: ${ch.join(', ')}`, () => { if (price > 0) p.price = +price; if (stock != null && stock >= 0) p.stock = Math.round(stock); if (gst != null) p.gst = +gst; after(); return `${p.name}: ${inr(p.price)}, stock ${p.stock}, GST ${p.gst}%`; }); }},
    {name:'message', description:'Write to a customer on WhatsApp. send=true only when the user clearly says to send; otherwise it is drafted in their chat.', inputSchema:{type:'object', properties:{person:{type:'string'}, text:{type:'string'}, send:{type:'boolean'}}, required:['person', 'text']}, execute:({person, text, send:now}) => { if (REAL()) { const id0 = chatFor(person), c0 = S.convos.find(x => x.id === id0); if (!c0) return 'no chat with that person yet'; S.drafts[id0] = String(text).slice(0, 1000); return 'drafted in ' + convPerson(c0).name + '’s chat (NOT sent — sending from Cliently comes when WhatsApp is connected; for now copy it into WhatsApp)'; } if (!['wa', 'ig', 'gmail'].some(c => S.conn[c])) return 'WhatsApp is not connected yet — connect it in Apps first'; const id = chatFor(person), c = S.convos.find(x => x.id === id); if (now) return askOK(`Send to ${convPerson(c).name} on WhatsApp: “${String(text).slice(0, 600)}”`, () => { c.msgs.push({text:String(text).slice(0, 1000), time:'Just now'}); c.time = 'now'; after(); return 'Sent to ' + convPerson(c).name; }); S.drafts[id] = String(text).slice(0, 1000); return 'drafted in ' + convPerson(c).name + "'s chat (not sent)"; }},
    {name:'campaign', description:'Create a WhatsApp offer campaign to a customer group (best, regular, new, slipping, lost, or everyone). Costs about ₹0.86 per person (Meta). The user confirms on a card.', inputSchema:{type:'object', properties:{name:{type:'string'}, group:{type:'string', enum:['best', 'regular', 'new', 'slipping', 'lost', 'everyone']}, message:{type:'string'}, when:{type:'string', enum:['Now', 'Tomorrow 7 PM', 'This weekend']}}, required:['name', 'group', 'message']}, execute:({name, group: gk, message, when = 'Tomorrow 7 PM'}) => { if (S.plan === 'starter') return 'Campaigns need the Growth plan'; const live = !REAL(); const group = gk === 'everyone' ? 'Everyone' : (SEGT()[SEGKEY[gk]] || {}).n || 'Everyone'; const n = SEGSIZE()[group] || 0; return askOK(`Campaign “${tidy(name)}” to ${n} people (${group}) · ${when} · Meta cost about ${inr(n * 0.8631)} · Message: “${tidy(message).slice(0, 600)}”`, () => { S.campaigns.unshift({name:tidy(name), seg:group, ch:'wa', sent:0, read:0, replies:0, revenue:0, status:live ? 'Waiting for Meta approval' : 'Draft — sends once WhatsApp is connected', when, tpl:live ? 'pending' : 'draft', msg:tidy(message).slice(0, 1000), fresh:1}); after(); return live ? `Campaign “${tidy(name)}” created — sent to Meta for approval` : `Campaign “${tidy(name)}” saved as a draft — it sends once WhatsApp is connected`; }); }},
    {name:'reviews', description:'Google reviews: list, or reply to a reviewer by name.', inputSchema:{type:'object', properties:{action:{type:'string', enum:['list', 'reply']}, name:{type:'string'}, text:{type:'string'}}, required:['action']}, execute:({action, name, text}) => { if (REAL()) return 'Google reviews aren’t connected yet — coming soon. Reply to reviews in your Google Business Profile for now.'; if (!S.int.gbp) return 'Google reviews not connected (Apps → Google reviews)'; if (action === 'list') return 'rating 4.5 (128)\n' + S.rv.map(v => `${v.n} ${v.s}★ ${v.r ? '(replied)' : '(no reply)'}: ${v.x}`).join('\n'); const v = S.rv.find(x => low(x.n).includes(low(name))); if (!v) return 'review not found'; const rt = tidy(text) || rvDraft(v); return askOK(`Post this public reply to ${v.n}'s Google review: “${rt.slice(0, 140)}”`, () => { v.r = rt; after(); return 'replied to ' + v.n; }); }},
    {name:'app', description:'Go to a page, change the daily sales target, rename the assistant, or start connecting an app.', inputSchema:{type:'object', properties:{action:{type:'string', enum:['open_page', 'set_target', 'rename_assistant', 'connect_app']}, page:{type:'string', enum:pages}, amount:{type:'number'}, name:{type:'string'}, app:{type:'string', enum:['wa', 'ig', 'gmail', 'calls', 'ga', 'razorpay', 'ship', 'shopify', 'gbp']}}, required:['action']}, execute:({action, page, amount, name, app}) => {
      if (action === 'open_page') { go(page || 'home'); return 'opened ' + label(page || 'home'); }
      if (action === 'set_target') { if (!(amount > 0)) return 'need an amount'; return askOK(`Set the daily sales target to ${inr(amount)}`, () => { S.target = Math.round(amount); after(); return 'daily target is now ' + inr(S.target); }); }
      if (action === 'rename_assistant') { const nn = aiNameOk(name); if (!nn) return 'that name can’t be used — letters and numbers only'; return askOK(`Rename the assistant to “${nn}”`, () => { S.aiName = nn; if (REAL() && Cl.setAi && isOwner()) Cl.setAi(AUTH.token, AUTH.bizId, S.aiOn === true, nn).catch(() => {}); return 'my name is now ' + S.aiName; }); }
      if (isOn(appOf(app))) return appOf(app).n + ' is already connected'; setTimeout(() => ACT.intHelp(app), 300); return 'opened the connect window for ' + appOf(app).n + ' — the user taps Continue'; }},
    {name:'report', description:'Sales report for 7, 30 or 90 days.', inputSchema:{type:'object', properties:{days:{type:'number', enum:[7, 30, 90]}}}, execute:({days = 30} = {}) => { if (S.empty) { const x = billStats(days); return `${days} days (from your own bills): billed ${inr(x.sum)}, bills ${x.n}, average bill ${inr(x.avg)}, customers ${x.buyers}, bought 2+ times ${x.again}. Profit is not known (product costs are not tracked).`; } const f = days / 30; return `${days} days (SAMPLE data): revenue ${inr(SUMR() * f)}, profit est ${inr(SUMR() * f * .48)}, orders ${Math.round(ORDN() * f)}, avg order ${inr(AVGO())}, repeat buyers 34%, top: ${[...S.products].sort((a, b) => b.sold * b.price - a.sold * a.price).slice(0, 3).map(p => p.name).join(', ')}`; }}
  ];
}
const ACTLABEL = {order_action:'Orders updated', new_order:'Order created', save_customer:'Customer saved', enquiry:'Enquiry updated', task:'Follow-up saved', invoice:'Billing updated', product:'Item updated', message:'Message', campaign:'Campaign created', reviews:'Review replied', app:'Done'};
const aiLive = () => typeof AUTH !== 'undefined' && AUTH && Cl.aiChat;
const aiAllowed = () => !aiLive() || S.aiOn === true;
function aiGateHTML() {
  const own = isOwner(), sens = ['clinic', 'edu'].includes(S.biz);
  return `<div class="ai-panel" role="dialog" aria-label="${esc(S.aiName)}"><div class="ai-h"><span class="ai-av">${I('ai', 18, 2)}</span><div style="flex:1;min-width:0"><b style="font-size:15px">${esc(S.aiName)}</b><span class="sub" style="display:block">Off right now</span></div><button class="ib" data-act="aiClose" aria-label="Close" style="width:36px;height:36px">${I('x', 15, 2)}</button></div>
  <div style="padding:18px;display:flex;flex-direction:column;gap:12px;font-size:13.5px;line-height:1.5">
  <p style="margin:0">The assistant answers questions about your business. <b>To answer, it is the one part of Cliently that sends data out:</b> your question, your recent chat with the assistant (up to 24 messages) and the rows it looks up (for example the late orders) go through our server to an AI service in the USA. Cliently doesn’t store them; the AI service handles them under its business terms (no training on them, kept only for a limited time).</p>
  <p style="margin:0" class="sub">Everything else stays locked on your phone. You can switch it off again any time in Settings.${sens ? ` <b>${S.biz === 'clinic' ? 'Patient' : 'Student'} details can be sensitive — switch it on only if you are comfortable with this.</b>` : ''}</p>
  ${own ? `<button class="btn" data-act="aiTurnOn">${I('check', 15, 2.4)} I understand — switch the assistant on</button>` : '<p class="note" style="margin:0">Only the owner can switch it on.</p>'}</div></div>`;
}
function aiPanelHTML() {
  if (!aiAllowed()) return aiGateHTML();
  const A = S.ai, sug = AISUG[S.biz] || AISUG.store;
  return `<div class="ai-panel" role="dialog" aria-label="${esc(S.aiName)} chat">
  <div class="ai-h"><span class="ai-av">${I('ai', 18, 2)}</span><div style="flex:1;min-width:0">${A.rename ? `<input class="inp" id="aiRename" maxlength="24" value="${esc(S.aiName)}" aria-label="Assistant name" style="height:36px">` : `<b class="clip" style="display:block;font-size:15px">${esc(S.aiName)}</b><span class="sub">Reads only what it needs to answer you</span>`}</div>
  <button class="ib" data-act="${A.rename ? 'aiRenameSave' : 'aiRename'}" aria-label="${A.rename ? 'Save name' : 'Rename assistant'}" style="width:36px;height:36px">${I(A.rename ? 'check' : 'edit', 15, 2)}</button>${A.msgs.length ? `<button class="ib" data-act="aiClear" aria-label="New chat" title="New chat" style="width:36px;height:36px">${I('plus', 15, 2)}</button>` : ''}<button class="ib" data-act="aiClose" aria-label="Close chat" style="width:36px;height:36px">${I('x', 15, 2)}</button></div>
  <div class="ai-msgs" id="aiMsgs">${A.msgs.length ? '' : `<div class="ai-hello"><span class="ai-av big">${I('ai', 26, 2)}</span><b style="font-size:16px">Hi, I'm ${esc(S.aiName)}.</b><p class="sub" style="margin:4px 0 0;font-size:13px">Ask about your business, or tell me what to do — I’ll show you a card to approve before I change anything important. English, Hindi or Hinglish.</p></div><div class="ai-sug">${sug.map(s => `<button class="ghost sm" data-act="aiAsk" data-arg="${esc(s)}">${esc(s)}</button>`).join('')}</div>`}${A.msgs.map(m => `<div class="ai-m ${m.role}">${m.role === 'assistant' && !m.text ? '<span class="typing"><i></i><i></i><i></i></span>' : fmtAI(m.text)}${m.role === 'assistant' && m.text && aiLive() ? `<button class="ai-rep" data-act="aiReport" aria-label="Report this answer">Report</button>` : ''}${m.acts ? `<div class="ai-acts">${m.acts.map(a => `<span class="chip ok">${I('check', 11, 3)} ${esc(a)}</span>`).join('')}</div>` : ''}${(m.pend || []).map(p => `<div class="ai-confirm"><p>${esc(p.s)}</p>${p.st === 'wait' && PEND[p.id] ? `<div class="row"><button class="btn sm" data-act="aiDo" data-arg="${esc(p.id)}">${I('check', 13, 2.6)} Do it</button><button class="ghost sm" data-act="aiSkip" data-arg="${esc(p.id)}">Not now</button></div>` : `<span class="chip ${p.st === 'done' ? 'ok' : 'neu'}">${p.st === 'done' ? I('check', 11, 3) + ' ' + esc(p.res || 'Done') : p.st === 'skip' ? 'Not done' : 'Expired — ask again'}</span>`}</div>`).join('')}</div>`).join('')}</div>
  <form class="ai-in" id="aiForm"><input class="inp" id="aiInput" placeholder="${aiLeft() ? 'Ask or tell ' + esc(S.aiName) + '…' : 'Monthly limit reached'}" autocomplete="off" aria-label="Message ${esc(S.aiName)}" ${A.busy || !aiLeft() ? 'disabled' : ''}><button class="ghost mic" type="button" id="micBtn" data-act="micGo" aria-label="Speak" title="Speak instead of typing" style="width:44px;padding:0" ${A.busy || !aiLeft() ? 'disabled' : ''}>${I('mic', 17)}</button><button class="btn" type="submit" aria-label="Send" style="width:44px;padding:0" ${A.busy || !aiLeft() ? 'disabled' : ''}>${I('send', 16, 2)}</button></form>
  ${typeof AUTH !== 'undefined' && AUTH && Cl.aiChat ? '<div class="ai-note">' + I('lock', 11) + ' To answer, your question and the rows it needs go to the AI service (USA). Cliently doesn’t store them. AI can be wrong — check before you act.</div>' : ''}<div class="ai-foot"><span>${aiLeft().toLocaleString('en-IN')} questions left this month</span>${A.mode === 'offline' ? '<span>Demo answers</span>' : ''}${!aiLeft() ? '<button class="ghost sm" data-go="pricing">Get more</button>' : ''}</div></div>`;
}
const fmtAI = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
function renderAI() {
  document.body.classList.toggle('ai-on', S.ai.open);
  $('aiFab').classList.toggle('hidden', S.ai.open);
  $('aiFab').querySelector('span').textContent = S.aiName;
  $('aiSlot').innerHTML = S.ai.open ? aiPanelHTML() : '';
  const m = $('aiMsgs'); if (m) m.scrollTop = m.scrollHeight;
}
function chatFor(name) {
  const n = tidy(name).toLowerCase();
  let c = S.convos.find(x => convPerson(x).name.toLowerCase() === n) || S.convos.find(x => convPerson(x).name.toLowerCase().includes(n.split(' ')[0]));
  if (!c) { const k = findCust(name); c = {id:'n' + Date.now(), ch:'wa', cust:k ? k.id : null, name:k ? null : tidy(name), ini:initials(name), av:'background:#16282A;color:#5EEAD4', handle:'WhatsApp', time:'now', unread:0, owner:'You', msgs:[]}; S.convos.unshift(c); }
  if (!live(c.ch)) c.ch = 'wa';
  return c.id;
}
async function aiSend(text) {
  text = tidy(text); if (!text || S.ai.busy) return;
  if (!aiAllowed()) { S.ai.open = true; renderAI(); return; }
  if (!aiLeft()) { toast('Monthly AI questions used up — see Plans & billing'); return; }
  aiPendNow = [];
  S.ai.msgs.push({role:'user', text}); const ans = {role:'assistant', text:''}; S.ai.msgs.push(ans); S.ai.busy = true; renderAI();
  const done = (txt, acts, free) => { ans.text = txt; if (acts && acts.length) ans.acts = [...new Set(acts)]; if (aiPendNow.length) ans.pend = aiPendNow.map(id => ({id, s:PEND[id].summary, st:'wait'})); aiPendNow = []; if (!free) S.ai.used = (S.ai.used || 0) + 1; if (S.ai.msgs.length > 50) S.ai.msgs = S.ai.msgs.slice(-50); S.ai.busy = false; renderAI(); const i = $('aiInput'); if (i) i.focus(); save(); };
  if (aiGuard(text)) { S.ai.msgs[S.ai.msgs.length - 2].skip = true; ans.skip = true; done(aiRefuse(), null, true); return; }
  if (typeof AUTH !== 'undefined' && AUTH && Cl.aiChat) {
    const acts = [], tl = Object.fromEntries(aiTools().map(x => [x.name, x]));
    const hist = S.ai.msgs.slice(-10, -2).filter(m => m.text && !m.skip && !aiGuard(m.text) && (m.role === 'user' || m.sig)).map(m => m.role === 'user' ? {role:'user', content:m.text.slice(0, 280)} : {role:'assistant', content:[{type:'text', text:m.text, s:m.sig}]});
    while (hist.length && hist[0].role !== 'user') hist.shift();
    for (let i = hist.length - 1; i > 0; i--) if (hist[i].role === hist[i - 1].role) hist.splice(i, 1);
    if (hist.length && hist[hist.length - 1].role === 'user') hist.pop();
    let msgs = [...hist, {role:'user', content:text.slice(0, 1900)}];
    try {
      for (let round = 0; round < 6; round++) {
        const r = await Cl.aiChat(AUTH.token, AUTH.bizId, {messages:msgs, ctx:{aiName:S.aiName, type:T().name}});
        if (typeof r.left === 'number') S.ai.used = (AILIMIT[S.plan] || 500) - r.left;
        if (r.blocked) { S.ai.msgs[S.ai.msgs.length - 2].skip = true; ans.skip = true; }
        const uses = (r.content || []).filter(b => b.type === 'tool_use'), txt = (r.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
        if (!uses.length) { S.ai.mode = 'live'; if (txt && r.textSig) ans.sig = r.textSig; done(txt || 'Done.', acts, true); return; }
        msgs.push({role:'assistant', content:r.content});
        const res = [];
        for (const b of uses) {
          const t = tl[b.name]; let out;
          if (!t || !argsOK(t.inputSchema, b.input)) out = 'error: that request is not allowed';
          else { try { out = String(t.execute(b.input)); } catch (e) { out = 'error: ' + e.message; } if (ACTLABEL[b.name] && !/^WAITING|not found|no |need |error|which|say /.test(out) && !/^(list|low)$/.test(b.input.action || '')) acts.push(b.name === 'message' ? (b.input.send ? 'Message sent' : 'Message drafted') : ACTLABEL[b.name]); }
          res.push({type:'tool_result', tool_use_id:b.id, content:out.slice(0, 1800)});
        }
        msgs.push({role:'user', content:res});
      }
      done('That needed too many steps — please ask in a simpler way.', acts, true); return;
    } catch (e) {
      done(e.code === 'limit' || e.code === 'off' || e.code === 'rate' ? (e.message || 'Please try again in a minute.') : e.code === 'bad' ? 'This chat got too long — tap + (New chat) and ask again.' : 'I couldn’t reach the assistant. Check your internet and try again.', null, true); return;
    }
  }
  
  S.ai.mode = 'offline'; done(...localAI(text));
}
/* Offline brain: same tools, simple keyword matching (English + Hinglish). Used when live AI is not available.
   Questions only read data. Changes go through the same tools, so anything big waits for a tap on a confirm card. */
function chipAnswer(q) {
  const t = T(), rows = tab => S.sp.filter(r => r.t === tab), list = (L, f) => L.map(r => '• ' + f(r)).join('\n');
  const A = {
    'How are sales today?':() => `Today so far: **${inr(SALES_TODAY())}** of your ${inr(S.target)} target (${S.target ? Math.round(SALES_TODAY() / S.target * 100) : 0}%).\nLast 30 days: **${inr(SUMR())}**, up ${pct(SUMR(), SUMP())}%.`,
    'How many site visits today?':() => { const L = rows('today'), u = L.filter(r => r.chip && r.chip[0] === 'Unconfirmed'); return `**${pl(L.length, 'site visit', 'site visits')} today**${u.length ? ` — ${u.length} not confirmed yet:\n` + list(u, r => `${r.c[0]} (${r.c[2]}) · ${r.c[1]}`) : ' — all confirmed.'}`; },
    'How many units are available?':() => { const L = S.products.filter(p => p.st && p.st[0] !== 'Sold'); return `**${nb(L.reduce((a, p) => a + p.stock, 0))} units available:**\n` + L.map(p => `• ${p.name} — ${p.stock} left${p.st[0] === 'Blocked' ? ' (blocked)' : ''}`).join('\n'); },
    'How much fee is overdue?':() => { const L = rows('overdue'); return `**${lakh(spSum('overdue', 3))} overdue** from ${pl(L.length, 'student', 'students')}:\n` + list(L, r => `${r.c[0]} — ${r.c[3]} (${r.c[2]})`); },
    'Which batch is almost full?':() => { const L = S.products.filter(p => p.stock > 0 && p.stock <= 5).sort((a, b) => a.stock - b.stock); return L.length ? list(L, p => `${p.name} — only ${pl(p.stock, 'seat', 'seats')} left`) : 'No batch is close to full right now.'; },
    'How many appointments today?':() => { const L = rows('today'), u = L.filter(r => r.chip && r.chip[0] === 'Unconfirmed'); return `**${pl(L.length, 'appointment', 'appointments')} today** — ${L.length - u.length} confirmed, ${u.length} not confirmed yet.`; },
    'Who hasn’t confirmed?':() => { const u = [...rows('today'), ...rows('tomorrow')].filter(r => r.chip && r.chip[0] === 'Unconfirmed'); return u.length ? '**Not confirmed yet:**\n' + list(u, r => `${r.c[0]} (${r.c[2]}) · ${r.c[1]}`) : 'Everyone has confirmed. 👍'; },
    'Which dealers owe us money?':() => { const L = [...rows('overdue'), ...rows('due')]; return `**Dealers with money due** (${lakh(L.reduce((a, r) => a + (parseInt(String(r.c[2]).replace(/\D/g, ''), 10) || 0), 0))} across these ${L.length}):\n` + list(L, r => `${r.c[0]} (${r.c[1]}) — ${r.c[2]} · ${r.c[3]}`); },
    'Which projects are at risk?':() => { const L = rows('risk'); return L.length ? `**${pl(L.length, 'project', 'projects')} at risk:**\n` + list(L, r => `${r.c[0]} · ${r.c[1]} — ${r.c[2]}, due ${r.c[3]}`) : 'No project is at risk right now.'; },
    'How much is unbilled?':() => { const k = (t.kpis || []).find(x => x[0] === 'Unbilled hours'); return k ? `**${k[1]} not billed yet** — about ${k[2]}. Open Billing to make the invoices.` : 'Nothing is waiting to be billed.'; },
    'Which orders need dispatch?':() => { const L = S.biz === 'mfg' ? rows('ready') : []; const O = S.orders.filter(o => o.status === 'packing'); return S.biz === 'mfg' ? (L.length ? `**${pl(L.length, 'order is', 'orders are')} ready to dispatch:**\n` + list(L, r => `${r.c[0]} · ${r.c[1]} · ${r.c[3]}`) + '\nSay “dispatch” on the Dispatch page when the truck is loaded.' : 'Nothing is ready to dispatch.') : O.length ? O.map(ordLine).map(x => '• ' + x).join('\n') : 'Nothing is waiting to be dispatched.'; },
    'Show open RFQs':() => { const L = dealsLive(); return `**${pl(L.length, 'open RFQ', 'open RFQs')}:**\n` + L.map(d => `• ${d.name} — ${d.what}, ${lakh(d.value)} (${d.heat}%)`).join('\n'); },
    'Show treatment plans':() => { const L = dealsLive(); return `**${pl(L.length, 'open treatment plan', 'open treatment plans')}:**\n` + L.map(d => `• ${d.name} — ${d.what}, ${lakh(d.value)} · next: ${d.step}`).join('\n'); },
    'Show open proposals':() => { const L = dealsLive(); return `**${pl(L.length, 'open proposal', 'open proposals')}:**\n` + L.map(d => `• ${d.name} — ${d.what}, ${lakh(d.value)} · next: ${d.step}`).join('\n'); },
    'How much balance is pending?':() => { const L = rows('due'); return `**${lakh(spSum('due', 3))} balance due** on ${pl(L.length, 'trip', 'trips')}:\n` + list(L, r => `${r.c[0]} · ${r.c[1]} — ${r.c[3]} (departs ${r.c[2]})`); },
    'Who is missing documents?':() => { const L = rows('docs'); return L.length ? '**Documents still missing:**\n' + list(L, r => `${r.c[0]} — ${r.c[3]} (${r.c[1]}, ${r.c[2]})`) : 'Everyone has sent their documents. 👍'; },
    'What is low in stock?':() => { const L = S.products.filter(isLow), out = L.filter(p => p.stock <= 0 || (p.st && /out|sold out/i.test(p.st[0]))), low = L.filter(p => !out.includes(p)), u = S.biz === 'whole' ? ' kg' : ' left', ln = p => `• ${p.name} — ${nb(p.stock)}${u}`;
      return L.length ? (out.length ? `**Out of stock (${out.length}):**\n` + out.map(p => `• ${p.name}`).join('\n') + (low.length ? '\n' : '') : '') + (low.length ? `**${pl(low.length, W().itemOne + ' running low', W().itemsLc + ' running low')}:**\n` + low.map(ln).join('\n') : '') : 'Stock looks fine everywhere.'; }
  };
  return A[q] ? A[q]() : null;
}
function localAI(q) {
  const s = q.toLowerCase().replace(/[’']/g, '’'), t = T(), X = Object.fromEntries(aiTools().map(x => [x.name, x.execute])), has = (...w) => w.some(x => s.includes(x)), word = (...w) => w.some(x => new RegExp('(^|[^a-z])' + x + '([^a-z]|$)').test(s));
  const ids = (q.match(/#?\b\d{4}\b/g) || []).map(x => '#' + x.replace('#', ''));
  const say = (txt, act, free) => [txt, act ? [act] : null, free];
  const pend = r => /^WAITING/.test(r);
  const firstName = () => S.customers.find(c => c.name.split(/[\s(]/)[0].length > 2 && word(low(c.name.split(/[\s(]/)[0])));
  const chip = chipAnswer(q.trim()); if (chip) return say(chip);
  const isQ = /^(show|which|what|how|list|kitn|kaun|kya|kab|kahan|were|was|is|are|do|does|did|any|who|where|when|tell me|give me|can you show)\b/.test(s) || /\?\s*$/.test(s);
  if (has('remind', 'yaad', 'follow up', 'follow-up')) { const m = q.replace(/(please\s+)?(add (a )?follow[- ]?up:?|new follow[- ]?up:?|remind me to|remind me|mujhe yaad dilana|yaad dilana|follow[- ]up with|follow[- ]up:)\s*/ig, ' '); const fk = firstName(); const when = word('tomorrow', 'kal') ? 'tomorrow' : has('week', 'hafte') ? 'week' : 'today'; let ttl = tidy(m.replace(/\b(tomorrow|kal|today|aaj|this week)\b/gi, '')) || q; ttl = ttl.charAt(0).toUpperCase() + ttl.slice(1); const r = X.task(Object.assign({action:'add', title:ttl, when, how:has('call') ? 'call' : 'task'}, fk ? {customer:fk.name} : {})); return pend(r) ? say('Check the follow-up on the card below and tap **Do it**.') : say(r, null, true); }
  if (/\b(delete|remove|erase|wipe|mita|hata)\b.*\b(all|sab|saare|every)\b|\b(all|sab|saare)\b.*\b(delete|remove|erase|mita|hata)/.test(s)) return say(`I won’t delete things in bulk from chat — it’s too easy to lose data by mistake. Open **${label('customers')}**, tick the ones you want and tap **Delete**. They go to the Recycle bin for 30 days, so you can bring them back.`, null, true);
  if (has('offer', 'campaign', 'discount', 'sale msg') && (has('send', 'bhej', 'sab', 'all ', 'everyone', 'sabko', 'make', 'bana', 'create') || !isQ)) {
    const grp = has('slipping', 'purane', 'not come', 'wapas') ? 'slipping' : has('new ', 'naye') ? 'new' : has('best', 'top', 'vip') ? 'best' : has('regular') ? 'regular' : has('lost') ? 'lost' : 'everyone';
    const fest = ['Diwali', 'Holi', 'Lohri', 'Eid', 'Christmas', 'New Year', 'Navratri', 'Raksha Bandhan'].find(f => s.includes(f.toLowerCase())) || 'Special';
    const msg = (q.match(/["“](.+?)["”]/) || [])[1] || `Hi {name}! ${fest} wishes from all of us 🎉 Here’s something special for you this week — just reply to this message to know more.`;
    const r = X.campaign({name:fest + ' offer', group:grp, message:msg});
    return pend(r) ? say('Check the group and the message on the card below, then tap **Do it**.') : say(r, null, true); }
  if (has('best customer', 'top customer', 'best buyer', 'top buyer', 'best patient', 'best client', 'best dealer', 'sabse acche', 'sabse bade', 'top 5', 'top five', 'vip')) { const L = S.customers.filter(c => segOf(c) === 'champ').sort((a, b) => (b.spent || 0) - (a.spent || 0)); return say(L.length ? `**Your best ${W().custLc}:**\n` + L.slice(0, 6).map(c => `• ${esc(c.name)} — ${inr(c.spent || 0)}${c.orders ? ' · ' + pl(c.orders, 'visit', 'visits') : ''}`).join('\n') : `No ${W().custLc} stand out yet — add a few sales and I’ll find them.`); }
  if (t.special && has('no-show', 'no show', 'did not come', 'didn’t come', 'nahi aaye', 'nahi aaya', 'missed')) { const tb = t.sp.tabs.find(x => /no.?show|missed|absent/i.test(x[1])); if (tb) { const L = S.sp.filter(r => r.t === tb[0]); return say(L.length ? `**${tb[1]} — ${L.length}:**\n` + L.slice(0, 6).map(r => '• ' + r.c.join(' · ')).join('\n') : 'Nobody missed their visit. 👍'); } }
  if (t.special && has('appointment', 'visit', 'booking', 'session', 'class') && has('today', 'aaj', 'which', 'kaun', 'show', 'list')) { const tb = t.sp.tabs[0]; const L = S.sp.filter(r => r.t === tb[0]); return say(`**${t.special.label} — ${tb[1]}: ${L.length}**\n` + L.slice(0, 6).map(r => '• ' + r.c.join(' · ')).join('\n')); }
  if (t.hasOrders && has('pending', 'baaki order', 'not shipped', 'waiting order')) { const L = S.orders.filter(o => ['confirm', 'packing', 'new'].includes(o.status) && !S.gone[o.id]); return say(L.length ? `**${pl(L.length, 'order is', 'orders are')} pending:**\n` + L.slice(0, 8).map(o => '• ' + ordLine(o)).join('\n') : 'No orders are pending. 👍'); }
  if (!isQ) {
    if (has('tracking link', 'tracking bhej', 'track link')) { const k = firstName(); const o = k && S.orders.find(x => x.cust === k.id && x.status === 'shipped'); if (!k) return say('Whose tracking link? Tell me the customer’s name.', null, true); const txt = o ? `Hi ${k.name.split(' ')[0]}, your order ${esc(o.id)} is on the way with ${o.courier}.${o.awb ? ' Tracking number: ' + o.awb + '.' : ''}` : `Hi ${k.name.split(' ')[0]}, your order will be dispatched soon — I’ll send tracking as soon as it leaves.`; X.message({person:k.name, text:txt}); return say(`Drafted the tracking message for **${k.name}** — open Inbox and press Send.`, 'Message drafted'); }
    if (t.hasOrders && word('dispatch', 'ship')) { const cr = ['Bluedart', 'Xpressbees', 'Ecom Express', 'India Post', 'Own truck'].find(c => s.includes(c.toLowerCase())) || (S.biz === 'store' ? 'Delhivery' : 'Own truck'); const r = X.order_action({action:'dispatch', order_ids:ids, all:!ids.length && has('all', 'sab', 'packed'), courier:cr}); return pend(r) ? say('Ready to dispatch — check the card below and tap **Do it**.') : say(r.startsWith('no ') ? 'Nothing is packed and waiting to be dispatched.' : r.startsWith('say ') ? 'Which orders? Give the order numbers, or say “dispatch all packed orders”.' : r, null, true); }
    if (t.hasOrders && word('cancel')) { if (!ids.length) return say('Which order should I cancel? Give me the order number, like #4841.', null, true); const r = X.order_action({action:'cancel', order_ids:ids}); return pend(r) ? say('Check the card below and tap **Do it** to cancel.') : say('That order can’t be cancelled here — only orders still waiting for confirmation can.', null, true); }
    if (t.hasOrders && has('confirm', 'pakka')) { const askMode = has('ask', 'whatsapp') || (S.biz === 'store' && has('cod') && !ids.length); const r = X.order_action({action:askMode ? 'ask' : 'confirm', order_ids:ids, all:!ids.length}); return pend(r) ? say(askMode ? 'I’ll ask them on WhatsApp — tap **Do it** below. Orders move to Pack & dispatch when the customer taps Confirm.' : 'Check the card below and tap **Do it** to confirm.') : say(/not connected/.test(r) ? r : askMode ? 'Every COD order has already been asked.' : 'No orders are waiting for confirmation.', null, true); }
    if (t.hasOrders && (has('mark delivered', 'delivered ho', 'deliver ho') || (word('delivered') && ids.length))) { const r = X.order_action({action:'delivered', order_ids:ids, all:!ids.length}); return pend(r) ? say('Tap **Do it** below to mark them delivered.') : say('No matching orders on the way.', null, true); }
    if ((word('paid') && !word('unpaid')) || has('mark paid', 'de diye', 'mil gaye', 'aa gaye', 'payment aa', 'payment mil', 'received payment', 'payment received')) {
      const id = (q.match(/(INV-\d+-\d+|IN\/\d{4}\/[A-Z0-9]{2}\/\d+)/i) || [])[1]; const k = firstName(); const rest = q.replace(/INV-\d+-\d+|IN\/\d{4}\/[A-Z0-9]{2}\/\d+/i, ''); const amt = +((rest.match(/(?:₹|rs\.?|inr)\s?(\d[\d,]*)/i) || rest.match(/\b(\d{3,}(?:,\d{2,3})*)\b/) || [])[1] || '').replace(/,/g, '');
      const r = X.invoice({action:'mark_paid', invoice_id:id || '', customer:k ? k.name : '', amount:amt || undefined, method:has('cash') ? 'Cash' : has('bank', 'neft', 'rtgs') ? 'Bank transfer' : has('cheque') ? 'Cheque' : 'UPI'});
      return pend(r) ? say('Check the payment on the card below and tap **Do it**.') : say(r.charAt(0).toUpperCase() + r.slice(1) + '.', null, true); }
    if (has('payment link', 'pay link')) { const k = firstName(); if (!k) return say('Who should get the payment link? Tell me the customer’s name.', null, true); const r = X.invoice({action:'send_link', customer:k.name}); return pend(r) ? say('Tap **Do it** below to send the payment link.') : say(r.charAt(0).toUpperCase() + r.slice(1) + '.', null, true); }
    if (has('invoice', 'bill bana', 'bill for', 'quote')) { const k = firstName(); if (!k) return say('Who is it for? Tell me the customer’s name and the item.', null, true);
      const words = s.split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !low(k.name).includes(w)); const match = S.products.filter(p => words.some(w => low(p.name).split(/[^a-z0-9]+/).includes(w) || low(p.name).split(/[^a-z0-9]+/).includes(w.replace(/s$/, ''))));
      if (!match.length) return say(`Which item for ${k.name}? For example: “invoice ${k.name.split(' ')[0]} 2 ${low(((S.products[0] || {}).name || 'item').split(/[\s—-]+/)[0])}”.`, null, true);
      const best = match.filter(p => words.filter(w => low(p.name).includes(w)).length === Math.max(...match.map(m => words.filter(w => low(m.name).includes(w)).length)));
      if (best.length > 1) return say(`Which one? ${best.map(p => p.name).join(' or ')}.`, null, true);
      const qty = +((q.match(/(\d+)\s*(?:pcs|pieces|x|×|qty|nos|units?)\b/i) || q.match(/\b(\d{1,4})\s+[a-z]/i) || [])[1] || 1);
      const r = X.invoice({action:has('quote') ? 'quote' : 'create', customer:k.name, items:[{item:best[0].name, qty}]}); return pend(r) ? say('Check the bill on the card below, then tap **Do it**.') : say(r.charAt(0).toUpperCase() + r.slice(1) + '.', null, true); }
    if (has('target')) { const amt = +((q.match(/(\d[\d,]{3,})/) || [])[1] || '').replace(/,/g, ''); if (amt) { X.app({action:'set_target', amount:amt}); return say('Daily target is now **' + inr(amt) + '**.', 'Done'); } }
    if (has('add customer', 'new customer', 'save customer', 'customer add', 'add patient', 'add student', 'add dealer', 'add client', 'add buyer') || /\badd (a|an|new|one)\s+(customer|patient|student|dealer|client|buyer)\b/.test(s)) { const nm = q.replace(/.*(customer|patient|student|dealer|client|buyer)\s*(named|called)?\s*/i, '').split(/,| from | phone | number /i)[0]; if (!tidy(nm)) return say('What’s their name?', null, true); const ph = (q.match(/(?:\+?91[\s-]?)?([6-9]\d{9})/) || [])[1]; const r = X.save_customer({name:nm, city:(q.match(/from ([A-Za-z ]+?)(?:,| phone| number|$)/i) || [])[1], phone:ph ? '+91 ' + ph : ''}); return pend(r) ? say('Check the details on the card below and tap **Do it**.') : say(r.charAt(0).toUpperCase() + r.slice(1) + '.', null, true); }
    if (has('message', 'whatsapp', 'msg ')) { const k = firstName(); if (k) { const txt = (q.match(/["“](.+?)["”]/) || [])[1] || `Hi ${k.name.split(' ')[0]}, hope you’re doing well! We have something new you might like — want me to send photos?`; const r = X.message({person:k.name, text:txt, send:has('send', 'bhej')}); if (/not connected/.test(r)) return say('WhatsApp isn’t connected yet. Open **Apps** and connect it — it takes a minute.', null, true); return pend(r) ? say('Check the message on the card below and tap **Do it** to send.') : say(`Drafted a message for **${k.name}** — open Inbox and press Send.`, 'Message drafted'); } }
  }
  if (has('unpaid', 'pending payment', 'overdue', 'udhaar', 'baaki')) { const L = S.invoices.filter(i => i.status !== 'paid' && i.status !== 'quote'); return say(L.length ? `**${pl(L.length, 'unpaid invoice', 'unpaid invoices')}:**\n` + L.map(i => `• ${esc(i.id)} ${i.custName || cust(i.cust).name} — ${inr(dueOf(i))} ${i.status === 'overdue' ? '(overdue)' : 'due ' + i.due}`).join('\n') : 'Every invoice is paid. 👍'); }
  if (t.hasOrders && word('delivered')) { const L = S.orders.filter(o => o.status === 'delivered'); return say(`**${pl(L.length, 'order', 'orders')} delivered:**\n` + L.slice(0, 6).map(o => '• ' + ordLine(o)).join('\n')); }
  if (t.hasOrders && word('dispatch', 'packed', 'pack')) { const L = S.orders.filter(o => o.status === 'packing' && !S.gone[o.id]); return say(L.length ? `**${pl(L.length, 'order is', 'orders are')} packed and waiting:**\n` + L.map(o => '• ' + ordLine(o)).join('\n') + '\nSay “dispatch all packed orders” to send them.' : 'Nothing is waiting to be dispatched.'); }
  if (t.hasOrders && (has('orders today', 'order today', 'aaj ke order') || (has('order') && has('today', 'aaj')))) { const L = S.orders.filter(o => isTod(o.date)); return say(`**${pl(L.length, 'order', 'orders')} today** worth ${inr(L.reduce((a, o) => a + o.amt, 0))}.`); }
  if (has('late', 'delay', 'der ', 'atka', 'stuck')) { const L = lateOrders(); return say(L.length ? `**${pl(L.length, 'late order', 'late orders')}:**\n` + L.map(o => `• ${esc(o.id)} ${ordName(o)} — ${lateOf(o)}`).join('\n') + '\nOpen Orders → Late to clear them.' : 'Nothing is late right now. 👍'); }
  if (t.hasOrders && has('cod') && !ids.length) { const L = S.orders.filter(o => o.status === 'confirm' && /cod/i.test(o.pay) && !S.gone[o.id]); return say(L.length ? `**${pl(L.length, 'COD order is', 'COD orders are')} waiting for a yes:**\n` + L.slice(0, 8).map(o => '• ' + ordLine(o)).join('\n') + '\nSay “ask COD orders to confirm” to message them.' : 'No COD orders are waiting. 👍'); }
  if (has('sells the most', 'sell the most', 'best seller', 'bestseller', 'best-selling', 'best selling', 'top product', 'top item', 'most sold', 'sabse zyada bik')) { const L = (S.products || []).filter(p => p.sold > 0).sort((a, b) => b.sold - a.sold).slice(0, 5); return say(L.length ? '**Selling the most:**\n' + L.map(p => `• ${p.name} — ${p.sold} sold`).join('\n') : 'Nothing has sold yet — this fills in as you make orders and bills.'); }
  if (has('sale', 'sell', 'sold', 'bikri', 'revenue', 'kamai', 'earn', 'how are we doing', 'this week')) return say(`Today so far: **${inr(SALES_TODAY())}** of your ${inr(S.target)} target (${S.target ? Math.round(SALES_TODAY() / S.target * 100) : 0}%).\nLast 7 days: **${inr(REV().slice(-7).reduce((a, b) => a + b, 0))}** · last 30 days: **${inr(SUMR())}**, up ${pct(SUMR(), SUMP())}%.`);
  if (has('slipping', 'win back', 'win-back', 'not ordered', 'gone quiet', 'purane', 'wapas', 'haven’t come', 'not come back')) { const L = S.customers.filter(c => segOf(c) === 'risk'); return say(L.length ? `**${pl(L.length, W().custOne + ' is', W().custLc + ' are')} slipping away:**\n` + L.map(c => `• ${c.name} — ${c.last} days quiet, ${lakh(c.spent)} so far`).join('\n') + `\nSay “message ${L[0].name.split(' ')[0]}” and I’ll draft a note.` : 'Nobody is slipping away right now. 👍'); }
  if (has('hot', 'lead', 'enquir', 'admission', 'rfq', 'proposal')) { const L = dealsLive().filter(d => d.heat >= 70); return say(L.length ? `**${pl(L.length, 'hot ' + W().oneLc, 'hot ' + W().dealsLc)}:**\n` + L.map(d => `• ${d.name} — ${d.what}, ${lakh(d.value)} (${d.heat}%) · next: ${d.step}`).join('\n') : `No hot ${W().dealsLc} right now — ${dealsLive().length} open in total.`); }
  if (has('website', 'visitor', 'traffic')) return say(S.ga.on ? `**${WEB.today} visitors today**, ${WEB.live} on your site right now.\nLast 30 days: ${WSUM.toLocaleString('en-IN')} — most from Google search (38%) and Instagram (27%).` : 'Your website isn’t connected yet. Open **Website** and tap **Sign in with Google** — the demo video shows every step.');
  if (has('review', 'rating')) { if (!S.int.gbp) return say('Google reviews aren’t connected yet. Open **Reviews** and tap **Connect** — it’s free.'); const w = S.rv.filter(v => !v.r); return say(`Google rating **4.5 ★** (128 reviews). ${pl(w.length, 'review is', 'reviews are')} waiting for a reply:\n` + w.map(v => `• ${v.n} — ${v.s}★ “${v.x.slice(0, 50)}…”`).join('\n')); }
  if (has('stock', 'restock', 'khatam', 'seat')) return say(chipAnswer('What is low in stock?'));
  if (has('unread', 'chat', 'reply')) { const u = unreadAll(); return say(u ? `You have **${pl(u, 'unread chat', 'unread chats')}**. Oldest waiting: ${convPerson(convosLive().find(c => c.unread)).name}.` : convosLive().length ? 'No unread chats. 👍' : 'Your chats aren’t connected yet — open **Apps** to connect WhatsApp, Instagram or Gmail.'); }
  if (has('first', 'pehle', 'priority', 'kya karu', 'kya karna', 'karna hai', 'what should', 'today', 'aaj')) { const L = todos(); return say(L.length ? 'Start here:\n' + L.slice(0, 4).map(x => `• ${x[2]} ${x[3]}`).join('\n') : 'Nothing needs you right now. 👍'); }
  if (has('open ', 'go to', 'kholo')) { const p = [...NAV().flatMap(g => g[1]), 'settings', 'pricing'].find(x => s.includes(label(x).toLowerCase())); if (p) { X.app({action:'open_page', page:p}); return say('Opened **' + label(p) + '**.'); } }
  if (t.special && has(t.special.label.toLowerCase().split(' ')[0])) { const k = t.sp.tabs[0]; const L = S.sp.filter(r => r.t === k[0]); return say(`**${t.special.label} — ${k[1]}:** ${L.length}\n` + L.slice(0, 5).map(r => '• ' + r.c.join(' · ')).join('\n')); }
  return say(`I can check ${S.biz === 'store' ? 'sales, late orders' : 'your numbers, ' + W().dealsLc}, chats, stock and reviews — and do the work: ${t.hasOrders ? 'confirm or dispatch orders, ' : ''}make invoices, record payments, add ${W().custLc} and follow-ups, or message someone. Try: “${(AISUG[S.biz] || AISUG.store)[0]}”.`, null, true);
}
const logo = () => `<svg width="22" height="22" viewBox="33 18 620 620" aria-hidden="true"><defs><linearGradient id="clw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7E7EA"/></linearGradient><linearGradient id="clu" x1="0.2" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient><linearGradient id="cll" x1="0.6" y1="1" x2="0.2" y2="0"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient></defs><path fill="url(#clu)" d="M283 38 C232 46 186 70 150 108 C188 150 222 214 240 292 C300 262 400 228 470 212 Z"/><path fill="url(#cll)" d="M240 292 C200 350 150 400 130 440 C128 480 136 520 155 556 C188 590 232 612 283 620 L470 440 C400 400 300 330 240 292 Z"/><path fill="url(#clw)" d="M283 38 L545 36 C585 36 615 60 640 112 C610 168 568 214 520 214 L470 212 Z"/><path fill="url(#clw)" d="M283 620 L545 620 C585 620 615 596 640 528 C610 472 568 438 520 438 L470 440 Z"/><path fill="url(#clw)" d="M150 108 C90 170 46 245 46 330 C46 420 90 500 155 556 C136 520 128 480 130 440 C150 400 200 350 240 292 C222 214 188 150 150 108 Z"/> </svg>`;
function navHTML() {
  const t = T(), b = {today:tasksOpen(), inbox:unreadAll(), orders:S.biz === 'store' ? codCount() : S.orders.filter(o => o.status === 'confirm').length};
  if (t.special) b[t.special.key] = S.sp.filter(r => r.t === t.sp.tabs[0][0]).length;
  const one = p => `<button class="nav ${S.page === p ? 'on' : ''}" data-go="${p}">${I(navIcon(p), 18)}<span class="clip">${esc(label(p))}</span>${b[p] ? `<span class="badge ${p === 'inbox' ? '' : 'dim'}">${b[p]}</span>` : ''}</button>`;
  return NAV().map(([g, items]) => { if (g !== 'More') return (g ? `<div class="grp">${g}</div>` : '') + items.map(one).join('');
    const open = LS.get('navMore') || items.includes(S.page);
    return `<button class="grp grpbtn ${open ? 'open' : ''}" data-act="navMore" aria-expanded="${!!open}"><span>More</span><small>${open ? '' : items.length}</small>${I('chev', 13, 2.4)}</button><div class="navmore" ${open ? '' : 'hidden'}>${items.map(one).join('')}</div>`; }).join('');
}
function tabbarHTML() {
  const t = T(), mid = t.special ? t.special.key : t.hasOrders ? 'orders' : 'deals';
  const own = isOwner(), pages = own ? [['home','Home'],['inbox','Inbox'],[mid, label(mid)],['today','Today']] : [['home','My day'], ...(ROLEINFO()[ROLE()] || {pages:[]}).pages.filter(p => p !== 'home').slice(0, 3).map(p => [p, label(p)])];
  return pages.map(([p, l]) => `<button class="tb ${S.page === p ? 'on' : ''}" data-go="${p}">${I(navIcon(p), 20)}<span class="clip">${esc(l)}</span>${p === 'inbox' && unreadAll() ? `<i class="tbd">${unreadAll()}</i>` : ''}</button>`).join('') + `<button class="tb" data-act="openSide">${I('more', 20)}<span>More</span></button>`;
}
function chrome() { langBtn();
  $('navlist').innerHTML = navHTML();
  $('navSettings').innerHTML = I('settings', 18) + 'Settings'; $('navSettings').classList.toggle('on', S.page === 'settings');
  $('bellDot').style.display = !S.nread && notifs().length ? '' : 'none';
  $('ptitle').textContent = label(S.page); if (S.page === 'home') $('psub').innerHTML = greetNow(); else $('psub').textContent = T().special && S.page === T().special.key ? T().sp.sub : (SUBS[S.page] || '');
  $('brandSub').textContent = 'Your business · ' + T().name;
  if ($('profName')) $('profName').textContent = (S.profile && S.profile.name) || 'Owner'; const av0 = document.querySelector('.prof .av'); if (av0) av0.textContent = initials((S.profile && S.profile.name) || 'Owner');
  document.body.classList.toggle('worker', !isOwner());
  if (!isOwner()) { $('profPlan').textContent = (ROLEINFO()[ROLE()] || {n:''}).n; $('trialCard').innerHTML = S.viewAs && !AUTH ? `<div class="trialcard"><b>Worker view (sample)</b><p>This is what your staff see.</p><button class="btn sm" data-act="viewOwner">Back to owner view</button></div>` : ''; if (AUTH) $('brandSub').textContent = AUTH.labels[AUTH.bizId] || 'Your business'; if ($('profName')) $('profName').textContent = AUTH ? AUTH.name.split(' ')[0] : 'Ravi'; const av1 = document.querySelector('.prof .av'); if (av1) av1.textContent = initials(AUTH ? AUTH.name : 'Ravi Kumar'); $('menuSlot').innerHTML = menuHTML(); $('tabbar').innerHTML = tabbarHTML(); return; }
  if (AUTH) $('brandSub').textContent = (AUTH.labels[AUTH.bizId] || 'Your business') + ' · ' + T().name;
  const meName = AUTH ? AUTH.name : null;
  if (meName) { if ($('profName')) $('profName').textContent = meName.split(' ')[0]; const av2 = document.querySelector('.prof .av'); if (av2) av2.textContent = initials(meName); }
  const tp = $('trialPill'); tp.textContent = innerWidth < 600 && S.plan === 'trial' ? trialLeft() + (innerWidth < 420 ? 'd' : ' days left') : planLabel(); tp.classList.toggle('paid', S.plan !== 'trial'); $('profPlan').textContent = 'Owner · ' + (S.plan === 'trial' ? 'Pro trial' : planOf(S.plan).n);
  $('trialCard').innerHTML = S.plan === 'trial' ? `<div class="trialcard"><b>Pro trial · ${trialLeft()} days left</b><div class="tbar"><i style="width:${trialLeft() / 14 * 100}%"></i></div><p>Everything is unlocked. Pick a plan any time — your data stays.</p><button class="btn sm" data-go="pricing">See plans</button></div>` : '';
  $('menuSlot').innerHTML = menuHTML();
  $('tabbar').innerHTML = tabbarHTML();
  document.querySelectorAll('.kbd-k').forEach(k => k.textContent = KBD);
  const hs = $('homeSteps'); if (hs && S.page === 'home') hs.innerHTML = homeSteps();
}
function countUp() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('#view .hero-n, #view .stat b, #view .kpi .big, #view .pr, #view .br-line > b').forEach(el => {
    if (el.children.length || el.dataset.cu) return; const m = el.textContent.match(/^(\D*?)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return;
    const end = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, comma = m[2].includes(','); if (!(end > 0)) return; el.dataset.cu = 1;
    const t0 = performance.now(), dur = 900, fmt = v => { const x = v.toFixed(dec); return comma ? Number(x).toLocaleString('en-IN', {minimumFractionDigits:dec, maximumFractionDigits:dec}) : x; };
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = m[1] + fmt(end * e) + m[3]; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function settle() {
  if (animOn) countUp();
  document.querySelectorAll('[data-delay]').forEach(el => { el.style.animationDelay = el.dataset.delay + 'ms'; el.removeAttribute('data-delay'); });
  requestAnimationFrame(() => document.querySelectorAll('.ring .arc, .br-ring .rv').forEach(a => a.style.strokeDashoffset = a.dataset.off));
  document.querySelectorAll('.msgs').forEach(m => m.scrollTop = m.scrollHeight);
  ['convos','deals','products','orders','invoices','campaigns','sp','customers'].forEach(k => (S[k] || []).forEach(x => { if (x.msgs) x.msgs.forEach(m => delete m.fresh); delete x.fresh; }));
  save();
}
const viewFor = p => (!isOwner() && p === 'home') ? V.myday : (!canPage(p)) ? V.myday : (S.plan === 'starter' && (p === 'campaigns' || p === 'automations')) ? () => lockHTML(label(p), p === 'campaigns' ? 'Send offers to the right customers on WhatsApp and see the sales they bring. Growth also unlocks automations and every app.' : 'Reminders, follow-ups and order updates that send themselves. Growth also unlocks campaigns and every app.') : V[p] || (T().special && T().special.key === p ? V.special : V.home);
function render() {
  custAge();
  if (lastPage !== S.page) { // leaving a page: drop items that were finished there
    S.deals = S.deals.filter(d => !d.state); flushGone();
  }
  animOn = lastPage !== S.page; lastPage = S.page;
  if (!V[S.page] && !(T().special && T().special.key === S.page)) S.page = 'home';
  if (!canPage(S.page)) S.page = 'home';
  chrome();
  $('view').innerHTML = bannerHTML() + viewFor(S.page)(); if (animOn) { const v = $('view'); v.classList.remove('vt'); void v.offsetWidth; v.classList.add('vt'); }
  if (S.page === 'home') drawChart();
  $('drawerSlot').innerHTML = drawerHTML();
  $('modalSlot').innerHTML = modalHTML();
  renderAI();
  settle();
}
const demoCopyHTML = () => typeof AUTH !== 'undefined' && AUTH && !Cl.real ? `<div class="sbanner" role="note" style="border-color:rgba(252,211,77,.35)"><span>${I('info', 15, 2)} <b>Demo copy</b> — this account and everything in it is saved only in this browser, not online. Use the live Cliently app for real work.</span></div>` : '';
const keyWarnHTML = () => S.keyWarn ? `<div class="sbanner" role="alert" style="border-color:rgba(248,113,113,.45)"><span>${I('info', 15, 2)} <b>The owner’s lock changed</b> — this can happen if the owner made a new account. Ask the owner in person before sending reports. If they didn’t change anything, tell Cliently support.</span><button class="ghost sm" data-act="keyWarnOk">They changed it</button></div>` : '';
const bannerHTML = () => keyWarnHTML() + demoCopyHTML() + _bannerHTML();
const _bannerHTML = () => S.readOnly ? `<div class="sbanner" role="note" style="border-color:rgba(248,113,113,.35)"><span>${I('lock', 15, 2)} Your plan has ended. Everything is safe — you can see and download it.${S.waiting ? ` <b>${S.waiting} new ${S.waiting === 1 ? 'message is' : 'messages are'} waiting safely</b> and will show up when you renew.` : ''} Choose a plan to make changes again.</span><span class="sb-btns"><button class="btn sm" data-go="pricing">See plans</button></span></div>` : S.banner && !S.empty && S.onboarded ? `<div class="sbanner" role="note"><span>${I('info', 15, 2)} You’re looking at <b>sample data</b> so you can explore.</span><span class="sb-btns"><button class="btn sm" data-act="clearSample">Start with my data</button><button class="ghost sm" data-act="bannerOff">Keep exploring</button></span></div>` : '';
const soft = (keepScroll = true) => { const y = scrollY; animOn = false; chrome(); $('view').innerHTML = bannerHTML() + viewFor(S.page)(); if (S.page === 'home') drawChart(); settle(); if (keepScroll) scrollTo(0, y); if (S.drawer && S.drawer.type === 'ord') drawer(true); };
const refreshBox = b => { const el = $('box-' + b); if (el) el.outerHTML = boxHTML(b, null); chrome(); settle(); };
const refreshInbox = () => { if (!$('ilist')) return; $('ibx').classList.toggle('th', S.ith); $('ilist').innerHTML = inboxList(); $('ithread').innerHTML = inboxThread(); $('iside').innerHTML = inboxSide(); chrome(); settle(); };
let lastDrawerKey = null, lastModalKey = null;
function drawer(keepFocus) { const k = S.drawer ? S.drawer.type + ':' + S.drawer.id : null; $('drawerSlot').innerHTML = drawerHTML(); $('drawerSlot').querySelectorAll('button:not([type])').forEach(b => b.type = 'button'); const dw = $('drawerSlot').querySelector('.drawer'); if (dw) { dw.setAttribute('aria-modal', 'true'); if (S.drawer) dw.setAttribute('aria-label', ({order:'Order details', cust:'Customer details'})[S.drawer.type] || (S.drawer.type.charAt(0).toUpperCase() + S.drawer.type.slice(1))); } if (k && k === lastDrawerKey) $('drawerSlot').classList.add('noanim'); else $('drawerSlot').classList.remove('noanim'); lastDrawerKey = k; settle(); if (keepFocus) return; const f = document.querySelector('.drawer .db input, .drawer .db select, .drawer .db textarea, .drawer .ib'); if (f) f.focus(); }
const modal = () => { const k = S.modal ? S.modal.type + ':' + (S.modal.key || '') : null; const had = !!$('modalSlot').firstElementChild; if (!had && S.modal && !lastFocus) lastFocus = document.activeElement; $('modalSlot').innerHTML = modalHTML(); const dlg = $('modalSlot').querySelector('[role=dialog], .modal'); if (dlg) { dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.tabIndex = -1; } const app = document.querySelector('.app'); if (app) app.inert = !!(S.modal && $('modalSlot').firstElementChild); if (!S.modal && had && lastFocus && document.contains(lastFocus) && lastFocus.focus) { lastFocus.focus(); lastFocus = null; } $('modalSlot').classList.toggle('noanim', !!k && k === lastModalKey); lastModalKey = k; if (S.modal && S.modal.type === 'demo') requestAnimationFrame(demoRun); else clearTimeout(demoT); const f = document.querySelector('#modalSlot input, #modalSlot .btn, #modalSlot button'); if (f) f.focus(); else if (dlg) dlg.focus(); };
function toast(msg, undo) {
  if (S && S.conn && !S.conn.wa && typeof msg === 'string' && /(on|via|by) WhatsApp|WhatsApp(ed)?\b.*\bsent|sent.*WhatsApp|shared on WhatsApp/i.test(msg) && !/connect|not connected|open(ed|s)? WhatsApp|wa\.me/i.test(msg)) {
    const parts = msg.split(' · ').filter(x => !/WhatsApp/i.test(x));
    msg = (parts.length ? parts.join(' · ') + ' · ' : 'Saved · ') + 'connect WhatsApp to send it automatically';
  }
  if (!skipLog && !isOwner() && S.my && /(sent|recorded|dispatched|confirmed|saved|added|created|marked|booked|replied|moved|delivered|done)/i.test(msg) && !/(report|copied|downloaded|day started|entry|photo|key|password|recovery|locked|logged)/i.test(msg)) try { logPush({t:'auto', text:String(msg).split(' · ')[0].slice(0, 120)}); } catch (e) {}
  clearTimeout(toastT); undoFn = undo || null;
  $('toastSlot').innerHTML = `<div class="toast"><span style="color:#16A34A">${I('check', 16, 2.6)}</span><span style="flex:1">${esc(msg)}</span>${undo ? `<button class="undo" data-act="undo">Undo</button>` : ''}</div>`;
  toastT = setTimeout(() => { $('toastSlot').innerHTML = ''; undoFn = null; }, undo ? 6000 : 2800);
}
const hotSnap = () => {};
function save() { if (typeof AUTH !== 'undefined' && AUTH) { scheduleSync(); hotSnap(() => ({v:0})); return; } hotSnap(() => S); }
const ask = (title, body, ok, fn, danger) => { S.modal = {type:'confirm', title, body, ok, danger}; pendingOk = fn; modal(); };
let pendingOk = null, lastFocus = null;

function send(id, preset) {
  const c = S.convos.find(x => x.id === id); const text = tidy(preset || S.drafts[id]);
  if (!c || !text) return;
  c.msgs.push({text, time:'Just now', fresh:1}); c.time = 'now'; c.unread = 0; delete S.drafts[id];
  if (S.page === 'inbox') refreshInbox(); else refreshBox(c.ch);
  const inp = document.querySelector(`[data-draft="${id}"]`); if (inp) inp.focus();
  toast(`Sent on ${CH[c.ch]} to ${convPerson(c).name}`);
}
const go = (p, tab) => {
  if (p === 'settings' && !isOwner()) p = 'security';
  S.page = p; S.menu = null; const hadModal = !!S.modal; if (S.modal && S.modal.type !== 'onboard') S.modal = null; S.drawer = null; closeSide();
  if (hadModal && !S.modal) modal();   /* close the search box properly so the app stays usable */
  if (tab) { if (p === 'orders') S.otab = tab; else if (T().special && p === T().special.key) S.sptab = tab; }
  if (p !== 'inbox') S.ith = false;
  if (p === 'apps') S.appSel = null;
  render(); scrollTo({top:0, behavior:'smooth'});
};
const closeSide = () => { $('side').classList.remove('open'); $('shade').classList.remove('open'); document.body.classList.remove('side-on'); };
const openDrawer = (type, id, form = {}) => { lastFocus = document.activeElement; S.drawer = {type, id}; S.form = form; S.menu = null; if (S.modal && S.modal.type === 'palette') S.modal = null; chrome(); $('modalSlot').innerHTML = modalHTML(); drawer(); };
const ACT = {
  openSide(){ $('side').classList.add('open'); $('shade').classList.add('open'); document.body.classList.add('side-on'); }, closeSide,
  profile(){ S.menu = S.menu === 'profile' ? null : 'profile'; chrome(); }, notif(){ S.menu = S.menu === 'notif' ? null : 'notif'; chrome(); }, newMenu(){ S.menu = S.menu === 'new' ? null : 'new'; chrome(); },
  readAll(){ S.nread = true; S.menu = null; chrome(); toast('All notifications marked as read'); },
  signOut(){ S.menu = null; chrome(); toast('Signed out of this demo (nothing really changes)'); },
  palette(){ lastFocus = document.activeElement; S.modal = {type:'palette'}; S.palq = ''; closeSide(); modal(); },
  closeModal(e, a){ if (e && !a.dataset.x && e.target.closest('.modal')) return; if (S.modal && (S.modal.type === 'onboard' || S.modal.type === 'reconsent')) return; if (S.modal && S.modal.back) { S.modal = S.modal.back; modal(); return; } S.modal = null; pendingOk = null; modal(); if (lastFocus && lastFocus.focus) lastFocus.focus(); },
  modalOk(){ const f = pendingOk; S.modal = null; pendingOk = null; modal(); if (f) f(); },
  palAsk(){ const q = S.palq; S.modal = null; modal(); ACT.aiOpen(); aiSend(q); }, palTry(a){ S.modal = null; modal(); ACT.aiOpen(); aiSend(a); },
  findProduct(n){ S.pq = n; S.pcat = 'All'; go('products'); },
  toast(a){ toast(a); }, metric(a){ S.metric = a; soft(); },
  callBack(n){ const c = cust(n); if (c && c.phone) { openOut('tel:' + String(c.phone).replace(/[^\d+]/g, '')); return; } toast(`Calling ${c ? c.name : n}…`); },
  openBox(id){ const c = S.convos.find(x => x.id === id); c.unread = 0; S.open[c.ch] = id; refreshBox(c.ch); const i = document.querySelector(`[data-draft="${id}"]`); if (i) i.focus(); },
  closeBox(b){ S.open[b] = null; refreshBox(b); },
  send(id){ send(id); },
  quick(a){ const i = document.querySelector('#ithread [data-draft]'); if (!i) return; S.drafts[i.dataset.draft] = a; i.value = a; i.focus(); i.setSelectionRange(a.length, a.length); },
  itab(a){ S.itab = a; document.querySelectorAll('[data-act="itab"]').forEach(b => b.classList.toggle('on', b.dataset.arg === a)); $('ilist').innerHTML = inboxList(); },
  isel(id){ S.isel = id; S.ith = true; const c = S.convos.find(x => x.id === id); if (c) c.unread = 0; refreshInbox(); if (innerWidth <= 700) scrollTo({top:0}); const i = document.querySelector('#ithread [data-draft]'); if (i && innerWidth > 700) i.focus(); },
  ithBack(){ S.ith = false; refreshInbox(); },
  chatWith(id){ const k = id ? cust(id) : null; if (!k) { go('inbox'); return; } const cid = chatFor(k.name); S.isel = cid; S.ith = true; go('inbox'); },
  openCust(id){ if (id) openDrawer('cust', id); }, openOrder(id){ openDrawer('ord', id); },
  closeDrawer(){ S.after = null; S.drawer = null; drawer(); if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus(); },
  newDrawer(t, a){ if (t === 'task') return ACT.taskAdd('');
    const f = {};
    if (['invoice', 'quote', 'order'].includes(t)) {
      if (!(S.customers || []).length) { S.after = t; openDrawer('customer', null, {src:'wa'}); return toast(`First add the ${W().custOne} — then the ${t === 'order' ? 'order' : t === 'quote' ? 'quote' : 'bill'} opens`); }
      if (!(S.products || []).length) { S.after = t; openDrawer('product', null, {gst:S.biz === 'store' ? '5' : '18'}); return toast(`First add one ${T().ione.toLowerCase()} — then the ${t === 'order' ? 'order' : t === 'quote' ? 'quote' : 'bill'} opens`); }
    }
    if (t === 'invoice' || t === 'quote') Object.assign(f, {cust:S.customers[0].id, lines:[{p:'0', q:'1'}], gst:'item', incl:true, bstate:(S.profile && S.profile.gstin || '').slice(0, 2), due:t === 'quote' ? '15 days' : 'On receipt'});
    if (t === 'order') Object.assign(f, {cust:(a && a.dataset.cust) || S.customers[0].id, prod:'0', qty:'1', pay:S.biz === 'store' ? 'COD' : 'Advance'});
    if (t === 'campaign') Object.assign(f, {seg:SEGT().champ.n, ch:'wa', when:'Now', msg:TPLS()[0][1]});
    if (t === 'product') Object.assign(f, {gst:S.biz === 'store' ? '5' : '18'});
    if (t === 'deal') Object.assign(f, {src:'wa', owner:'You'});
    if (t === 'customer') f.src = 'wa';
    if (a && a.dataset.name) f.name = a.dataset.name;
    openDrawer(t, null, f);
  },
  editProduct(i){ const p = S.products[+i]; if (!p) return; openDrawer('product', +i, {name:p.name, cat:p.cat, price:String(p.price), cost:p.cost != null ? String(p.cost) : '', stock:String(p.stock), gst:String(p.gst ?? 18), hsn:p.hsn || '', size:p.size || ''}); },
  custTask(id){ ACT.taskAdd('', {who:cust(id).name, due:'tomorrow', how:'call'}); },
  custInv(id){ openDrawer('invoice', null, {cust:id, lines:[{p:'0', q:'1'}], gst:'item', incl:true, bstate:(S.profile && S.profile.gstin || '').slice(0, 2), due:'On receipt'}); },
  campaignFor(seg){ openDrawer('campaign', null, {seg:SEGT()[seg].n === 'Lost (90+ days)' ? 'Lost (90+ days)' : SEGT()[seg].n, ch:'wa', when:'Now', msg:TPLS()[seg === 'risk' || seg === 'lost' ? 2 : 0][1]}); },
  addLine(){ S.form.lines.push({p:'0', q:'1'}); drawer(); }, delLine(i){ S.form.lines.splice(+i, 1); drawer(); },
  togIncl(){ S.form.incl = S.form.incl === false; drawer(); },
  useTpl(i){ S.form.msg = TPLS()[+i][1]; drawer(); }, insName(){ const t = $('campMsg'); const p = document.activeElement === t || S.form._caret != null ? (document.activeElement === t ? t.selectionStart : S.form._caret) : t.value.length; t.value = t.value.slice(0, p) + '{name}' + t.value.slice(p); S.form.msg = t.value; $('campPrev').textContent = t.value.replaceAll('{name}', 'Simran'); t.focus(); },
  toggleTask(id){ const t = S.tasks.find(x => x.id === id); t.done = !t.done; soft(); if (t.done && isTodayTask(t)) { const td = S.tasks.filter(isTodayTask); toast(`Nice — ${td.filter(x => x.done).length} of ${td.length} done today`); } },
  doTask(id){ const t = S.tasks.find(x => x.id === id); if (t.type === 'wa' || t.type === 'ig') { if (t.cust) ACT.chatWith(t.cust); else go('inbox'); } else toast({call:'Calling…', mail:'Opening Gmail…', visit:'Opening Google Maps…'}[t.type] || 'Opening…'); },
  dtab(a){ S.dtab = a; soft(); },
  heatInfo(){ toast('Worked out from how fast they reply, how often you talk, the amount, and their past orders.'); },
  dealPing(id){ const d = S.deals.find(x => x.id === id); d.idle = 0; const first = d.name.split(/[\s(]/)[0]; const cid = chatFor(d.name); S.drafts[cid] = `Hi ${first}, following up on ${d.what.split('·')[0].trim().toLowerCase()} — ${d.step.toLowerCase().startsWith('send') ? 'sharing the details now.' : 'any update from your side?'}`; S.isel = cid; S.ith = true; go('inbox'); toast('Message drafted — check it and press Send'); },
  dealWin(id){ const d = S.deals.find(x => x.id === id); if (!d || d.state) return;
    if (T().hasOrders) { let k = findCust(d.name); if (!k) { k = {id:'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name:d.name, ini:initials(d.name), city:'—', phone:'—', ch:d.src === 'ig' ? 'ig' : 'wa', orders:0, spent:0, last:0, av:D.P.teal, tags:['New'], note:'From enquiry: ' + d.what, fresh:1}; S.customers.unshift(k); } const pi = Math.max(0, S.products.findIndex(p => low(d.what).split(/\W+/).some(w => w.length > 3 && low(p.name).includes(w)))); openDrawer('order', null, {cust:k.id, prod:String(pi), qty:String(+((d.what.match(/[×x]\s*(\d+(?:\.\d+)?)/i) || [])[1]) || Math.max(1, Math.round(d.value / Math.max(1, (S.products[pi] || {}).price || d.value))) || 1), pay:S.biz === 'store' ? 'COD' : 'Advance', dealId:d.id}); toast('Add the address and payment to create the order'); return; }
    DOM.win(d); soft(); toast(`${W().winDone}: ${d.name} · ${lakh(d.value)}`, () => { d.state = null; S.wonMonth -= d.value; soft(); }); },
  dealClose(id){ S.modal = {type:'reason', id}; modal(); },
  reasonPick(r){ const d = S.deals.find(x => x.id === S.modal.id); S.modal = null; modal(); if (!d) return; d.state = 'closed'; d.reason = r; soft(); toast(`${d.name} marked lost · ${r}`, () => { d.state = null; soft(); }); },
  undoDeal(id){ const d = S.deals.find(x => x.id === id); if (d.state === 'won') { S.wonMonth -= d.value; if (S.biz === 'store') S.todaySales -= d.value; S.orders = S.orders.filter(o => !(o.custName === d.name && isTod(o.date))); } d.state = null; soft(); },
  undo(){ const f = undoFn; undoFn = null; $('toastSlot').innerHTML = ''; if (f) { f(); toast('Undone'); } },
  seg(a){ S.seg = a; soft(); },
  otab(a){ flushGone(); S.otab = a; S.osel = {}; soft(); }, sptab(a){ S.sptab = a; soft(); },
  ordAsk(id){ const o = S.orders.find(x => x.id === id); if (!o) return; if (REAL() && !S.conn.wa) { ACT.codOne(id); soft(); return toast('Your WhatsApp opened with the message — press Send there'); } o.asked = true; soft(); toast(S.biz === 'store' ? `WhatsApp sent to ${ordName(o)} with Confirm / Cancel` : `Confirmation request sent on WhatsApp to ${ordName(o)}`); },
  ordConfirm(id){ const o = S.orders.find(x => x.id === id); if (!o || o.status !== 'confirm' || S.gone[id]) return; o.courier = byTruck() ? 'Own truck' : 'Delhivery'; S.gone[id] = 'Confirmed'; soft(); o.status = 'packing'; toast(`${id} confirmed · moved to ${OST().packing[0]}`, () => { o.status = 'confirm'; delete S.gone[id]; soft(); }); },
  ordCancel(id){ const o = S.orders.find(x => x.id === id); if (!o || S.gone[id]) return; ask(`Cancel order ${id}?`, `${ordName(o)} · ${o.items} · ${inr(o.amt)}.${REAL() && !S.conn.wa ? ' Let the customer know yourself — WhatsApp is not connected.' : ' The customer gets a WhatsApp message.'} You can still find it under Returns.`, 'Cancel order', () => { S.gone[id] = 'Cancelled'; soft(); toast(`${id} cancelled`, () => { delete S.gone[id]; soft(); }); }, 'Keep order'); },
  undoOrder(id){ const o = S.orders.find(x => x.id === id); if (S.gone[id] === 'Confirmed') o.status = 'confirm'; delete S.gone[id]; soft(); },
  ordShip(id){ const o = S.orders.find(x => x.id === id); o.status = 'shipped'; soft(); toast(`${esc(o.id)} ${S.biz === 'store' ? 'shipped · tracking sent on WhatsApp' : 'dispatched · LR number sent'}`, () => { o.status = 'packing'; soft(); }); },
  label(id){ if (REAL() && !S.int.ship) return toast(byTruck() ? 'Write the LR and vehicle number on your challan — printing challans comes with the transport app' : 'Shipping labels come with a courier app (Shiprocket) — coming soon'); toast(byTruck() ? `Delivery challan for ${id} is ready — printing` : `Shipping label for ${id} is ready — printing`); },
  ordInv(id){ const o = S.orders.find(x => x.id === id); if (!o) return; const i = S.invoices.find(x => x.cust === o.cust && x.status !== 'quote'); if (i) return ACT.invShare(i.id); toast('Make a bill for this order first (Billing → New bill)'); },
  dispatch(arg){ const ids = String(arg).split(',').filter(Boolean); if (!ids.length) return; S.modal = {type:'dispatch', ids, courier:byTruck() ? TRUCKS[0] : COURIERS[0], pickup:byTruck() ? 'Today' : 'Today, 2–5 PM', wa:true}; modal(); },
  dispWa(){ S.modal.wa = S.modal.wa === false; const b = document.querySelector('[data-act="dispWa"]'); b.classList.toggle('on', S.modal.wa); b.setAttribute('aria-pressed', S.modal.wa); },
  dispatchOk(){ const m = S.modal, cr = m.courier.replace(/ \(.*/, ''), os = m.ids.map(id => S.orders.find(o => o.id === id)).filter(o => o && o.status === 'packing');
    const prev = os.map(o => ({o, status:o.status, courier:o.courier, date:o.date, awb:o.awb, pickup:o.pickup}));
    const pre = {Delhivery:'DL', Bluedart:'BD', Xpressbees:'XB', 'Ecom Express':'EC', 'India Post':'EP', 'Own delivery':'OWN'}[cr] || 'AW';
    os.forEach((o, i) => { o.status = 'shipped'; o.courier = cr; o.pickup = m.pickup; o.date = today(); o.awb = (os.length === 1 && tidy(m.awb)) ? tidy(m.awb).slice(0, 40) : S.int.ship && pre !== 'AW' && pre !== 'OWN' ? pre + String(7730214455 + parseInt(o.id.slice(1), 10) * 97 + i).slice(0, 10) : ''; o.fresh = 1; delete S.osel[o.id]; });
    S.modal = null; modal(); soft();
    toast(`${os.length === 1 ? os[0].id : os.length + ' orders'} dispatched with ${cr}${m.wa !== false && cr !== 'Own delivery' && os.some(o => o.awb) ? ' · tracking sent on WhatsApp' : ''}`, () => { prev.forEach(p => Object.assign(p.o, {status:p.status, courier:p.courier, date:p.date, awb:p.awb, pickup:p.pickup})); soft(); }); },
  osel(id){ S.osel[id] = !S.osel[id]; soft(); },
  oselAll(){ const rows = ordRows(S.otab).filter(o => !S.gone[o.id]), all = rows.every(o => S.osel[o.id]); rows.forEach(o => S.osel[o.id] = !all); soft(); },
  oselClear(){ S.osel = {}; soft(); },
  bulkConfirm(arg){ const os = String(arg).split(',').map(id => S.orders.find(o => o.id === id)).filter(o => o && o.status === 'confirm'); os.forEach(o => { o.status = 'packing'; o.fresh = 1; delete S.osel[o.id]; }); soft(); toast(`${os.length} orders confirmed · moved to Pack & dispatch`, () => { os.forEach(o => o.status = 'confirm'); soft(); }); },
  help(k){ lastFocus = document.activeElement; S.modal = {type:'help', key:k}; S.menu = null; modal(); },
  explain(k){ lastFocus = document.activeElement; S.modal = {type:'explain', key:k}; modal(); },
  gaConnect(){ lastFocus = document.activeElement; S.modal = {type:'ga'}; modal(); },
  gaPick(p){ if (!canConnect('ga')) return; S.ga = {on:true, prop:p}; S.modal = null; modal(); if (S.page === 'apps') soft(); else go('website'); toast('Website connected · numbers are loading'); },
  gaOff(){ ask('Disconnect your website?', 'Cliently will stop showing website numbers. Nothing changes on your website or in Google Analytics.', 'Disconnect', () => { S.ga = {on:false, prop:null}; soft(); toast('Website disconnected'); }, true); },
  cycle(c){ S.billCycle = c; if (S.modal && S.modal.type === 'checkout') modal(); soft(); },
  reloadBiz(){ if (typeof AUTH === 'undefined' || !AUTH || !AUTH.bizId) return; openBusiness(AUTH.bizId).then(() => { lastPage = null; render(); toast(S.readOnly ? 'Plan not active yet — try again in a minute' : 'Your plan is active'); }).catch(() => {}); },
  checkout(k){ lastFocus = document.activeElement; S.modal = {type:'checkout', plan:k, pay:'UPI'}; S.menu = null; modal(); },
  payPick(x){ S.modal.pay = x; modal(); },
  billView(i){ S.modal = {type:'cbill', i:+i}; modal(); }, billPrint(){ const src = document.querySelector('#modalSlot .printme'); if (!src) return; const old = $('printSheet'); if (old) old.remove();
    const p = document.createElement('div'); p.id = 'printSheet'; p.appendChild(src.cloneNode(true)); document.body.appendChild(p); document.body.classList.add('printing-bill');
    const done = () => { document.body.classList.remove('printing-bill'); p.remove(); window.removeEventListener('afterprint', done); }; window.addEventListener('afterprint', done); window.print(); setTimeout(done, 120000); },
  invShare(id){ const i = S.invoices.find(x => x.id === id); if (!i) return; const q = i.status === 'quote'; if (!REAL()) { toast((q ? 'Quote' : 'Invoice') + ' shared on WhatsApp (demo)'); return; } waOpen(cust(i.cust).phone, `${q ? 'Quotation' : 'Invoice'} ${i.id} from ${(S.profile && S.profile.name) || 'us'}: ${inr(i.amt)}${i.what ? ' — ' + i.what : ''}. Due: ${i.due || 'on receipt'}.`); },
  codOne(id){ const o = S.orders.find(x => x.id === id); if (!o) return; o.asked = true; waOpen(o.phone || cust(o.cust).phone, `Hi ${ordName(o).split(' ')[0]}, this is ${(S.profile && S.profile.name) || 'us'}. Please confirm your order ${o.id} (${o.items}, ${inr(o.amt)}, cash on delivery). Reply YES to confirm.`); },
  connReq(k){ const x = appOf(k) || {n:k}; ask('Connect ' + x.n, 'Connecting ' + x.n + ' is set up by the Cliently team for your account (it needs Meta / provider approval). Send a request and we will call you to finish it. Until then nothing is shown as connected.', 'Send request', () => { if (!Cl.complaint) return; Cl.complaint(AUTH.token, AUTH.bizId, {topic:'connect', text:'Please connect ' + x.n}).then(() => toast('Request sent — see Help & complaints for the reply')).catch(e => toast(e.message || 'Could not send')); }); },
  payNow(){ const m = S.modal; if (m.gstin && tidy(m.gstin)) { const g = gstCheck(tidy(m.gstin).toUpperCase()); if (!g || !g.ok) { toast('GSTIN looks wrong: ' + (g ? g.msg : 'check it')); return; } }
    if (!coGst(m) && !m.state) return toast('Pick your state for the bill'); if (planBlock(m)) return toast(planBlock(m)); if (coGst(m) && (!tidy(m.bname || (S.profile && S.profile.name) || '') || !tidy(m.baddr || (S.profile && S.profile.addr) || ''))) return toast('Add the business name and address for a bill with GSTIN');
    if (typeof AUTH !== 'undefined' && AUTH && Cl.buyPlan) { m.stage = 'busy'; modal(); Cl.buyPlan(AUTH.token, AUTH.bizId, m.plan, S.billCycle === 'yearly' ? 'y' : 'm', coGst(m), coGst(m) ? coGst(m).slice(0, 2) : m.state, coGst(m) ? tidy(m.bname || (S.profile && S.profile.name) || '').slice(0, 80) : '', coGst(m) ? plainTxt(tidy(m.baddr || (S.profile && S.profile.addr) || '')).slice(0, 200) : '').then(o => new Promise((ok, no) => { const go = () => { try { new window.Razorpay({key:o.keyId, order_id:o.orderId, amount:o.amount, currency:'INR', name:'Cliently', description:planOf(m.plan).n + ' plan', handler:ok, modal:{ondismiss:() => no(Object.assign(new Error('closed'), {code:'closed'}))}, theme:{color:'#111111'}}).open(); } catch (e) { no(e); } }; if (window.Razorpay) go(); else { const sc = document.createElement('script'); sc.src = 'https://checkout.razorpay.com/v1/checkout.js'; sc.onload = go; sc.onerror = () => no(new Error('Payment page could not load')); document.head.appendChild(sc); } })).then(async rp => { const o = m.order || {}; let ok = false, st = ''; try { if (Cl.payConfirm && rp && rp.razorpay_payment_id) { const pc = await Cl.payConfirm(AUTH.token, AUTH.bizId, {orderId:rp.razorpay_order_id, paymentId:rp.razorpay_payment_id, signature:rp.razorpay_signature}); ok = !!pc.ok; st = pc.status || ''; } } catch (e) {}
      S.modal = null; modal(); toast(ok ? 'Payment received — your plan is updated. The bill is in My bills.' : st === 'plan-conflict' ? 'Payment received, but your plan did NOT change (you are on another plan). We have been told — we will refund it or switch your plan. You can also write to us from Help.' : st === 'mismatch' ? 'Payment received but it did not match the price. We have been told and will sort it out — write to us from Help if you like.' : 'Payment received — we are confirming it. Your plan updates in a few minutes.'); billsS().loaded = false; setTimeout(() => ACT.reloadBiz && ACT.reloadBiz(), ok ? 1500 : 20000); }).catch(e => { if (S.modal === m) { m.stage = null; modal(); } if (e.code !== 'closed') toast(e.message || 'Payment did not go through'); }); return; }
    m.stage = 'busy'; modal(); setTimeout(() => { if (S.modal !== m) return; S.plan = m.plan; m.stage = 'done'; modal(); chrome(); soft(); }, 1300); },
  noop(){},
  cmpToggle(){ S.cmpOpen = !S.cmpOpen; },
  demo(k){ if (!DEMOS[k]) return; lastFocus = document.activeElement; const back = S.modal && S.modal.type !== 'demo' ? S.modal : null; S.modal = {type:'demo', key:k, i:0, playing:true, back}; S.menu = null; modal(); },
  demoPlay(){ const m = S.modal; m.playing = !m.playing; if (m.playing && (m.i || 0) === DEMOS[m.key].s.length - 1) m.i = 0; modal(); },
  demoStep(d){ const m = S.modal, n = DEMOS[m.key].s.length; m.i = Math.max(0, Math.min(n - 1, (m.i || 0) + (+d))); modal(); },
  demoConnect(k){ const b = S.modal.back; S.modal = null; modal(); if (b && b.type === 'onboard2') { S.modal = b; modal(); ACT.obConn(k); } else ACT.appConnect(k); },
  aiDo(id){ const P = PEND[id]; if (!P) return; let r; AIGO = true; try { r = P.run(); } catch (e) { r = 'Something went wrong — nothing changed.'; } AIGO = false; delete PEND[id]; S.ai.msgs.forEach(m => (m.pend || []).forEach(p => { if (p.id === id) { p.st = 'done'; p.res = String(r).slice(0, 120); } })); soft(true); renderAI(); toast(String(r).slice(0, 140)); save(); },
  aiSkip(id){ delete PEND[id]; S.ai.msgs.forEach(m => (m.pend || []).forEach(p => { if (p.id === id) p.st = 'skip'; })); renderAI(); save(); },
  profileSave(){ const p = S.profile; document.querySelectorAll('[data-pf]').forEach(x => p[x.dataset.pf] = tidy(x.value)); p.gstin = p.gstin.toUpperCase(); if (p.gstin) { const g = gstCheck(p.gstin); if (!g || !g.ok) { toast('GSTIN looks wrong: ' + (g ? g.msg : '')); return; } } if (!p.name) { toast('Add your business name'); return; } soft(); chrome(); syncBizInfo(); if (S.billDraft) { const d = S.billDraft; S.billDraft = null; toast('Saved — here’s your bill again. Tap Save to finish.'); setTimeout(() => openDrawer(d.t, null, d.form), 300); } else toast('Business profile saved'); },
  goProfile(){ go('settings'); setTimeout(() => { const el = $('bizprofile'); if (el) { el.scrollIntoView({behavior:'smooth', block:'start'}); const i = el.querySelector('input'); if (i) i.focus({preventScroll:true}); } }, 80); },
  bannerOff(){ S.banner = false; soft(); },
  clearSample(){ ask('Start with your own data?', 'All sample customers, chats, orders, invoices and campaigns will be removed so you can add your own. Your business type, apps and settings stay.', 'Clear sample data', () => { clearSample(); go('home'); toast('Sample data cleared — add your first customer or connect WhatsApp'); }, true); },
  aiClear(){ S.ai.msgs = []; S.ai.mode = null; renderAI(); const i = $('aiInput'); if (i) i.focus(); },
  intHelp(k){ if (!(S.modal && S.modal.type === 'dispatch')) lastFocus = document.activeElement; const back = S.modal && S.modal.type === 'dispatch' ? S.modal : null; S.modal = {type:'int', key:k, back}; S.menu = null; modal(); },
  intGo(k){ if (REAL()) return ACT.connReq(k); if (!canConnect(k)) return; if (!S.modal || S.modal.type !== 'int') S.modal = {type:'int', key:k}; if (S.modal.stage === 'busy') return; S.modal.stage = 'busy'; const mm = S.modal; modal(); setTimeout(() => { if (S.modal !== mm) return; setOn(k, true); if (S.modal && S.modal.type === 'int' && S.modal.key === k) { S.modal.stage = 'done'; modal(); } setTimeout(() => { if (S.modal && S.modal.type === 'int' && S.modal.stage === 'done') { S.modal = S.modal.back || null; modal(); if (S.modal) return; if (k === 'gbp' && S.page !== 'settings' && S.page !== 'apps') go('reviews'); else soft(); } }, 1400); }, 1100); },
  shipCreds(){ const e = tidy(($('srEmail') || {}).value), p = (($('srPass') || {}).value || ''); if (!/.+@.+\..+/.test(e)) { toast(e ? 'That email doesn’t look right' : 'Enter the email of the Shiprocket login you made for Cliently'); $('srEmail').focus(); return; } if (!p) { toast('Enter the password Shiprocket emailed you'); $('srPass').focus(); return; } $('srPass').value = ''; ACT.intGo('ship'); },
  srHelp(){ S.modal.help = !S.modal.help; modal(); },
  obConn(k){ if (REAL()) return ACT.connReq(k); const m = S.modal; m.done[k] = 'busy'; modal(); setTimeout(() => { if (S.modal !== m) return; m.done[k] = 'ok'; if (['wa', 'ig', 'gmail'].includes(k)) S.conn[k] = true; else S.int[k] = true; modal(); }, 900); },
  obFinish(){ S.modal = null; modal(); soft(); toast('Your CRM is ready'); },
  leadCopy(){ const el = $('leadCode'); if (!el) return; try { navigator.clipboard.writeText(el.value).then(() => toast('Copied'), () => { el.select(); toast('Press Ctrl+C to copy'); }); } catch (e) { el.select(); toast('Press Ctrl+C to copy'); } },
  leadOn(k){ setOn(k, true); const x = appOf(k), smp = AUTH ? [] : (SAMPLE_LEADS[k] || []); smp.forEach(l => addLead({src:k, name:l[0], product:l[1], city:l[2], phone:l[3]})); S.modal = {type:'int', key:k, stage:'done'}; modal(); scheduleSync && scheduleSync(); setTimeout(() => { if (S.modal && S.modal.key === k) { S.modal = null; modal(); } soft(); toast(smp.length ? `${x.n} connected · ${pl(smp.length, 'test enquiry', 'test enquiries')} came in` : `${x.n} connected · new enquiries will show up in ${W().dealsLc}`); }, 1300); },
  navMore(){ LS.set('navMore', !LS.get('navMore')); const n = $('navlist'); if (n) n.innerHTML = navHTML(); },
  intOn(k){ S.int[k] = true; S.modal = null; modal(); const x = appOf(k); if (k === 'gbp') go('reviews'); else soft(); toast(`${x.n} connected`); },
  intOff(k){ const x = appOf(k); ask(`Disconnect ${x.n}?`, 'Cliently will stop using it until you connect again. Nothing is deleted.', 'Disconnect', () => { setOn(k, false); soft(); toast(`${x.n} disconnected`); }, true); },
  appOpen(k){ S.appSel = k; soft(false); scrollTo({top:0, behavior:'smooth'}); }, appBack(){ S.appSel = null; soft(false); scrollTo({top:0}); },
  appConnect(k){ const x = appOf(k); if (!canConnect(k)) return; if (x.ga) { ACT.gaConnect(); return; } if (x.how === 'oauth' || x.how === 'creds') ACT.intHelp(k); else ACT.intHelp(k); },
  appOff(k){ ACT.intOff(k); },
  chatOpen(id){ const c = S.convos.find(x => x.id === id); if (c) c.unread = 0; S.isel = id; S.ith = true; go('inbox'); },
  gstFetch(){ if (REAL()) return; const r = gstCheck(S.form.gstin); if (!r || !r.ok) return; const h = $('gstHint'); if (h) h.innerHTML = `<span class="fh">${I('search', 13)} Looking up on GST records…</span>`; setTimeout(() => { const nm = ['Bansal Traders', 'Gill Agro Industries', 'Mehta & Sons', 'Kapoor Enterprises'][parseInt(r.pan.slice(5, 9), 10) % 4]; S.form._gstName = nm; S.form._gstFor = r.g; const n = document.querySelector('.drawer [data-f="name"]'); if (n && !n.value.trim()) { n.value = nm; S.form.name = nm; } if ($('gstHint')) $('gstHint').innerHTML = gstHintHTML(); }, 700); },
  pickRate(c){ S.modal.courier = c; document.querySelectorAll('.rate').forEach(b => b.classList.toggle('on', b.dataset.arg === c)); },
  rvReply(i){ S.rv[+i].ed = rvDraft(S.rv[+i]); soft(); const t = $('rvText' + i); if (t) t.focus(); },
  rvCancel(i){ delete S.rv[+i].ed; soft(); },
  rvPost(i){ const v = S.rv[+i], t = tidy(($('rvText' + i) || {}).value); if (!t) { toast('Write a reply first'); return; } v.r = t; delete v.ed; soft(); toast('Reply posted on Google (demo)', () => { v.r = null; soft(); }); },
  askRv(id){ const o = S.orders.find(x => x.id === id); if (!o) return; if (REAL() && !S.int.gbp) { waOpen(o.phone || cust(o.cust).phone, `Hi ${ordName(o).split(' ')[0]}, thank you for shopping with ${(S.profile && S.profile.name) || 'us'}! If you liked it, a quick Google review would mean a lot to us.`); o.rvAsked = true; soft(); return toast('Your WhatsApp opened with the message — press Send there'); } o.rvAsked = true; soft(); toast(`Review link sent to ${ordName(o)} on WhatsApp`); },
  askAllRv(){ const L = S.orders.filter(o => o.status === 'delivered' && !o.rvAsked); if (REAL() && !S.int.gbp) return toast('Ask one customer at a time (Ask on each order) — sending to everyone at once needs Google reviews connected'); L.forEach(o => o.rvAsked = true); soft(); toast(`Review link sent to ${pl(L.length, 'customer', 'customers')} on WhatsApp`); },
  payLink(id){ const i = S.invoices.find(x => x.id === id); if (!i) return; if (REAL()) { const upi = tidy((S.profile || {}).upi); if (!/^[\w.-]{2,}@[a-z]{2,}$/i.test(upi)) { toast('Add your UPI ID in Settings → Business profile first'); ACT.goProfile(); return; } const due = Math.max(0, i.amt - (i.paidAmt || 0)), link = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent((S.profile.name || '').slice(0, 40))}&am=${due}&cu=INR&tn=${encodeURIComponent(i.id)}`; waOpen(cust(i.cust).phone, `Hi, here is the payment for ${i.id}: ${inr(due)}. Pay by UPI: ${link}`); i.linkSent = true; soft(); toast('WhatsApp opened with the UPI link — press Send there'); return; } if (!S.int.razorpay) { ACT.intHelp('razorpay'); return; } i.linkSent = true; soft(); toast(`${esc(i.id)}: UPI payment link sent on WhatsApp — it will mark paid by itself`); },
  ordDeliver(id){ const o = S.orders.find(x => x.id === id); o.status = 'delivered'; soft(); toast(`${esc(o.id)} delivered`, () => { o.status = 'shipped'; soft(); }); },
  codAll(){ if (REAL()) { const L = S.orders.filter(o => o.status === 'confirm' && !S.gone[o.id]); S.modal = {type:'codAsk', ids:L.map(o => o.id)}; modal(); return; } const ep = S.epoch; const L = S.orders.filter(o => o.status === 'confirm' && !o.asked && !S.gone[o.id]); L.forEach(o => o.asked = true); soft(); toast(`Asked ${L.length} ${L.length === 1 ? 'customer' : 'customers'} on WhatsApp — waiting for replies`);
    setTimeout(() => { if (S.epoch !== ep) return; const yes = L.slice(0, Math.max(1, L.length - 1)).filter(o => o.status === 'confirm' && !S.gone[o.id]); yes.forEach(o => { o.status = 'packing'; o.courier = 'Delhivery'; o.fresh = 1; }); if (S.page === 'orders') soft(); else chrome(); if (yes.length) toast(`${yes.length} confirmed on WhatsApp${L.length - yes.length ? ' · ' + (L.length - yes.length) + ' still waiting' : ''}`); }, 3500); },
  spAct(id, a){ const r = S.sp.find(x => x.id === id); if (!r) return; const act = r.a[+a.dataset.i]; if (!act) return; const prev = clone({t:r.t, chip:r.chip, a:r.a, c:r.c}); if (act[1] && act[1] !== r.t) { const from = r.t; r.t = act[1]; delete r.chip; r.fresh = 1; const def = (SPDEF[S.biz] || {})[r.t]; if (def) r.a = clone(def); const f = (SPCELL[S.biz] || {})[r.t]; if (f) f(r, from); } else if (act[1] === r.t) { delete r.chip; r.a = r.a.filter(x => x !== act); } else if (!act[1]) { r.a = r.a.map(x => x === act ? [x[0].replace(/^(Send|Ask)/, 'Sent ·').replace(/^Remind/, 'Reminded ·').replace(/^Tell/, 'Told'), x[1], x[2], 1] : x); } soft(); toast(act[2], () => { Object.assign(r, prev); if (!prev.chip) delete r.chip; soft(); }); },
  pcat(a){ S.pcat = a; soft(); }, btab(a){ S.btab = a; soft(); },
  markPaid(id){ S.modal = {type:'pay', id}; modal(); },
  invView(id){ lastFocus = document.activeElement; S.modal = {type:'invView', id}; modal(); },
  markPaidFrom(id){ S.modal = {type:'pay', id}; modal(); },
  payOk(){ const i = S.invoices.find(x => x.id === S.modal.id), amt = Math.max(0, parseFloat(($('payAmt').value || '').replace(/[^\d.]/g, '')) || 0), how = $('payHow').value; if (!amt) { $('payAmt').focus(); toast('Enter the amount received'); return; } if (amt > dueOf(i)) { $('payAmt').focus(); toast(`That’s more than the ${inr(dueOf(i))} due`); return; } const prev = {status:i.status, paidAmt:i.paidAmt, pays:i.pays}, was = i.paidAmt || 0; DOM.pay(i, amt); const got = (i.paidAmt || 0) - was; S.modal = null; modal(); soft(); toast(`${inr(amt)} by ${how} recorded on ${esc(i.id)}${i.status !== 'paid' ? ' · ' + inr(dueOf(i)) + ' left' : ' · receipt ready'}`, () => { i.status = prev.status; i.paidAmt = prev.paidAmt; if (prev.pays) i.pays = prev.pays; else delete i.pays; touchCust(i.cust, false, -got); soft(); }); },
  quoteToInv(id){ const q = S.invoices.find(x => x.id === id); if (!q) return; const bad = q.snap ? billProblem(q.snap) : ''; if (bad) return toast(bad);
    const n = Object.assign({}, q, {id:nextId('inv'), status:'due', quote:false, date:today(), due:'On receipt', fresh:1}, q.snap ? {snap:Object.assign({}, q.snap, {made:today()})} : {}); S.invoices.unshift(n); touchCust(q.cust, true); q.status = 'converted'; S.invoices = S.invoices.filter(x => x !== q); S.btab = 'invoices'; soft(); toast('Quote turned into ' + n.id); },
  togAuto(id){ const a = autoList().find(x => x.id === id); a.on = !a.on; soft(); toast(a.name + (a.on ? ' · on' : ' · off')); },
  rtab(a){ S.rtab = a; soft(); },
  tog(k){ const nm = {gmail:'Gmail', wa:'WhatsApp', ig:'Instagram', calls:'Calls', web:'Website', razorpay:'Razorpay', ship:'Shiprocket', twoStep:'2-step verification', applock:'App lock', alerts:'Morning summary'}[k];
    const flip = () => { S.conn[k] = !S.conn[k]; soft(); toast(`${nm} ${S.conn[k] ? 'turned on' : 'turned off'}`); };
    if (S.conn[k] && k !== 'alerts') ask(`Turn off ${nm}?`, ['twoStep','applock'].includes(k) ? 'This makes your account less safe. Anyone with your password could get in from a new device.' : `New ${nm} messages and data will stop coming into Cliently until you turn it back on.`, 'Turn off', flip, true); else flip(); },
  biz(k){ if (k === S.biz) return; const keep = REAL() || S.empty; ask(`Switch to ${TYPES[k].name}?`, keep ? 'Your menu, pages and wording change to fit this business. Your customers, items, orders, bills and everything else stay exactly as they are.' : 'Your menu, pages, numbers and automations will change to fit this business. This demo loads sample data for it.', 'Switch', () => { if (keep) retype(k); else loadBiz(k); lastPage = null; render(); syncBizInfo(); toast(`Cliently is now set up for ${TYPES[k].name}`); }); },
  obPick(k){ S.modal.pick = k; document.querySelectorAll('[data-act="obPick"]').forEach(b => b.classList.toggle('on', b.dataset.arg === k)); }, obDone(){ const k = S.modal.pick || 'store'; S.onboarded = true; loadBiz(k); S.modal = {type:'onboard2', done:{}}; lastPage = null; render(); },
  recKey(){ S.modal = {type:'key'}; modal(); }, copyKey(){ try { navigator.clipboard.writeText('KV7Q-28MX-PL4D-9TRA-W2NE-6HJC').then(() => toast('Copied'), () => toast('Copy not allowed here — write it down')); } catch (e) { toast('Copy not allowed here — write it down'); } },
  async aiTurnOn(){ if (!isOwner()) return; if (REAL() && Cl.setAi) { try { await Cl.setAi(AUTH.token, AUTH.bizId, true, S.aiName); } catch (e) { return toast(e.message || 'Could not switch it on'); } } S.aiOn = true; scheduleSync && scheduleSync(); renderAI(); soft(); toast('Assistant switched on'); },
  async aiTurnOff(){ if (!isOwner()) return; if (REAL() && Cl.setAi) { try { await Cl.setAi(AUTH.token, AUTH.bizId, false); } catch (e) { return toast(e.message || 'Could not switch it off — try again'); } } S.aiOn = false; scheduleSync && scheduleSync(); S.ai.open = false; renderAI(); soft(); toast('Assistant switched off — nothing is sent to the AI service'); },
  aiOpen(){ S.ai.open = true; S.menu = null; closeSide(); chrome(); renderAI(); setTimeout(() => { const i = $('aiInput'); if (i) i.focus(); }, 60); },
  aiClose(){ S.ai.open = false; S.ai.rename = false; if (aiAbort) aiAbort.abort(); renderAI(); $('aiFab').focus(); },
  aiAsk(q){ aiSend(q); }, aiRename(){ S.ai.rename = true; renderAI(); const i = $('aiRename'); if (i) { i.focus(); i.select(); } },
  aiRenameSave(){ const v = aiNameOk(($('aiRename') || {}).value); if (v) { S.aiName = v; if (REAL() && Cl.setAi && isOwner()) Cl.setAi(AUTH.token, AUTH.bizId, S.aiOn === true, v).catch(() => {}); } S.ai.rename = false; renderAI(); chrome(); if (S.page === 'home' || S.page === 'settings') soft(); toast(`Assistant is now called ${S.aiName}`); },
  saveForm(t, a){
    const f = S.form, numv = k => { const v = parseFloat(String(f[k] ?? '').replace(/[^\d.-]/g, '')); return isNaN(v) ? NaN : v; };
    const err = (k, m) => { toast(m); const el = document.querySelector(`[data-f="${k}"]`); if (el) el.focus(); };
    const need = {deal:'name', task:'title', product:'name', customer:'name', campaign:'name'}[t];
    if (need && !tidy(f[need])) return err(need, 'Please fill in ' + (need === 'title' ? 'what to do' : 'the name'));
    if (t === 'deal') { const v = numv('value'); if (!(v >= 0)) return err('value', 'Enter a value in ₹ (0 or more)'); S.deals.unshift({id:'d' + Date.now(), name:tidy(f.name), phone:tidy(f.phone), what:tidy(f.what) || 'New', src:f.src || 'wa', value:v || 0, heat:50, idle:0, step:'Send details', owner:f.owner || 'You', state:null, fresh:1}); S.page = 'deals'; }
    if (t === 'task') { S.tasks.unshift({id:'t' + Date.now(), title:tidy(f.title), type:f.type || 'call', cust:S.drawer.id || null, due:f.due || 'today', when:'Any time', done:false}); S.page = 'today'; }
    if (t === 'product') { const price = numv('price'), cost = f.cost === '' || f.cost == null ? null : numv('cost'), stock = numv('stock');
      if (!(price > 0)) return err('price', 'Enter a selling price above 0'); if (cost != null && !(cost >= 0)) return err('cost', 'Cost can\'t be negative'); if (!(stock >= 0)) return err('stock', 'Enter stock (0 or more)');
      const cat = tidy(f.cat) || 'Other', catN = S.products.map(p => p.cat).find(c => c.toLowerCase() === cat.toLowerCase()) || cat.charAt(0).toUpperCase() + cat.slice(1);
      const data = {name:tidy(f.name), cat:catN, price, cost:cost == null ? undefined : cost, stock:Math.round(stock), gst:+f.gst, hsn:tidy(f.hsn), size:tidy(f.size)};
      if (S.drawer.id != null) { const p = S.products[S.drawer.id]; Object.assign(p, data); if (p.st && S.biz !== 'store') p.st = stock <= 0 ? ['Sold out','bad'] : p.st; p.fresh = 1; } else S.products.unshift(Object.assign({sku:'NEW-' + (S.products.length + 1), sold:0, fresh:1}, data));
      S.pcat = 'All'; S.page = 'products'; }
    if ((t === 'customer' || t === 'invoice') && tidy(f.gstin) && !(gstCheck(f.gstin) || {}).ok) return err('gstin', 'Please fix the GSTIN, or leave it empty');
    if (t === 'customer') { const ph = mob10(f.phone); if (tidy(f.phone) && !ph) return err('phone', 'Enter a 10-digit mobile number (or leave it empty)');
      const dup = ph && S.customers.find(c => mob10(c.phone) === ph); if (dup && !f.dupOk) { f.dupOk = true; return err('phone', `This number is already saved as ${dup.name}. Tap Save again to add it anyway.`); }
      if (ph) f.phone = '+91 ' + ph.slice(0, 5) + ' ' + ph.slice(5); }
    if (t === 'customer') { const nm = tidy(f.name); S.customers.unshift({id:'c' + Date.now(), name:nm, ini:initials(nm), city:tidy(f.city) || (PINS[f.pin] ? PINS[f.pin][0] : '—'), phone:tidy(f.phone) || '—', ch:f.src || 'wa', orders:0, spent:0, last:0, av:D.P.teal, tags:f.gstin && gstCheck(f.gstin) && gstCheck(f.gstin).ok ? ['GST: ' + tidy(f.gstin).toUpperCase()] : ['New'], note:'', fresh:1}); const c = S.convos.find(x => x.id === S.isel && !x.cust && convPerson(x).name === nm); if (c) c.cust = S.customers[0].id; S.seg = 'all'; S.cq = ''; S.page = 'customers'; }
    if (t === 'order') { if (f.cust === '__new' || !S.customers.some(c => c.id === f.cust)) return err('cust', 'Pick the ' + W().custOne); if (!(numv('qty') > 0)) return err('qty', 'Enter a quantity above 0'); if (!tidy(f.addr) && !(cust(f.cust).city && cust(f.cust).city !== '—')) return err('addr', 'Add where to deliver'); const p = S.products[+f.prod] || S.products[0], q = Math.min(99999, Math.round(numv('qty') * 100) / 100) || 1, k = cust(f.cust); const id = nextId('ord'); const cod = f.pay === 'COD'; touchCust(k.id, true); S.orders.unshift({id, cust:k.id, items:p.name + ' × ' + q, amt:Math.round(p.price * q), pay:f.pay, courier:'—', date:today(), status:cod || S.biz !== 'store' ? 'confirm' : 'packing', addr:(tidy(f.addr) || k.city) + (f.pin ? ', ' + (PINS[f.pin] ? PINS[f.pin][0] + ' ' : '') + f.pin : ''), phone:k.phone, fresh:1}); if (f.dealId) { const d = S.deals.find(x => x.id === f.dealId); if (d && !d.state) DOM.win(d); } S.otab = cod || S.biz !== 'store' ? 'confirm' : 'packing'; S.page = 'orders'; }
    if (t === 'invoice' || t === 'quote') { if (!(f.lines || []).length) return toast('Add at least one item'); if (f.cust === '__new' || !S.customers.some(c => c.id === f.cust)) return toast('Pick the ' + W().custOne); const badQ = f.lines.findIndex(l => !(parseFloat(l.q) > 0)); if (badQ >= 0) return toast(`Item ${badQ + 1}: enter a quantity above 0`); const badR = f.lines.findIndex(l => tidy(l.rt) && !(parseFloat(l.rt) > 0)); if (badR >= 0) return toast(`Item ${badR + 1}: the rate must be above ₹0`); if (!S.profile || !S.profile.name) { ask('Add your business details first', 'Your business name, GSTIN (or “not registered”) and address are printed on every invoice. It takes a minute and you only do it once.', 'Add business profile', () => { S.billDraft = {t, form:clone(S.form)}; ACT.goProfile(); }); return; } const k = cust(f.cust), quote = t === 'quote'; if (tidy(f.gstin) && !(gstCheck(tidy(f.gstin)) || {}).ok) return toast('Customer GSTIN: ' + gstCheck(tidy(f.gstin)).msg); const c0 = invCalc();
      if (!quote && c0.kind === 'tax' && !tidy((S.profile || {}).addr || '')) { ask('Add your business address', 'A GST bill must show your business address. Add it once in your business profile.', 'Add address', () => { S.billDraft = {t, form:clone(S.form)}; ACT.goProfile(); }); return; }
      if (!quote && c0.kind === 'tax' && (c0.bg || c0.total >= 50000) && !(tidy(f.baddr) || k.addr)) return toast(c0.bg ? 'Add the customer’s address — a GST bill to a business needs it' : 'Bills of ₹50,000 or more need the customer’s address');
      if (!quote && c0.kind === 'tax' && (c0.bg || hsnMin() === 6)) { const nh = c0.lines.findIndex(l => !new RegExp('^\\d{' + hsnMin() + ',8}$').test(String(l.p.hsn || ''))); if (nh >= 0) return toast(`Item ${nh + 1} (${c0.lines[nh].p.name}) needs its HSN code (${hsnMin()} digits or more) — add it under ${T().items}`); }
      if (c0.bg && !(k.tags || []).some(x => /^GST: /.test(x))) k.tags = (k.tags || []).filter(x => x !== 'New').concat(['GST: ' + c0.bg]); if (tidy(f.baddr) && !k.addr) k.addr = tidy(f.baddr);
      const snap = invSnap(k); if (!quote) touchCust(k.id, true); S.invoices.unshift({id:nextId(quote ? 'qt' : 'inv'), cust:k.id, amt:snap.total, date:today(), due:f.due || 'On receipt', status:quote ? 'quote' : 'due', what:snap.lines.map(l => l.name + ' × ' + l.q).join(', ').slice(0, 200), snap, fresh:1}); S.btab = quote ? 'quotes' : 'invoices'; S.page = 'billing'; }
    if (t === 'campaign') { const n = SEGSIZE()[f.seg] || 0, wa = f.ch !== 'ig', now = (f.when || 'Now') === 'Now'; const c = {name:tidy(f.name), seg:f.seg || SEGT().champ.n, ch:wa ? 'wa' : 'ig', sent:0, read:0, replies:0, revenue:0, status:REAL() && !S.conn.wa ? 'Draft — sends once WhatsApp is connected' : wa ? (now ? 'Waiting for Meta approval' : 'Scheduled') : 'Ad in review', when:f.when || 'Now', tpl:'pending', fresh:1}; S.campaigns.unshift(c); S.page = 'campaigns';
      if (wa && now && !REAL()) { setTimeout(() => { c.tpl = 'approved'; c.status = 'Sending'; if (S.page === 'campaigns') soft(); }, 2500); setTimeout(() => { c.status = 'Sent'; c.sent = Math.round(n * .93); c.read = 61; if (S.page === 'campaigns') soft(); toast(`${c.name}: sent to ${c.sent} people`); }, 6000); } }
    const sent = a && a.dataset.send; S.drawer = null; S.form = {}; lastPage = S.page; render(); toast(sent ? 'Saved and sent on WhatsApp' : 'Saved');
    if (t === 'customer' && S.billDraft && S.billDraft.newCust) { const d = S.billDraft; S.billDraft = null; d.form.cust = S.customers[0].id; setTimeout(() => openDrawer(d.t, null, d.form), 350); }
    if (S.after && (t === 'customer' || t === 'product')) { const nx = S.after; S.after = null; setTimeout(() => ACT.newDrawer(nx), 350); }
  }
};
document.addEventListener('click', e => {
  const inMenu = e.target.closest('.menu'), opener = e.target.closest('[data-act="profile"],[data-act="notif"],[data-act="newMenu"],[data-act="bizMenu"]');
  if (S.menu && !inMenu && !opener) { S.menu = null; $('menuSlot').innerHTML = ''; }
  const g = e.target.closest('[data-go]');
  if (g) { go(g.dataset.go, g.dataset.tab); return; }
  const a = e.target.closest('[data-act]');
  if (!a || !ACT[a.dataset.act]) return;
  if (a.tagName === 'TR' && e.target.closest('td.acts')) return;
  if (a.dataset.act === 'closeModal') { ACT.closeModal(e, a); return; }
  if (a.dataset.act === 'closeDrawer' && a.classList.contains('drawer-bg') && e.target !== a) return;
  ACT[a.dataset.act](a.dataset.arg, a);
});
document.addEventListener('submit', e => {
  if (e.target.id === 'taskForm') { e.preventDefault(); ACT.taskAdd(tidy($('newTask').value)); }
  if (e.target.id === 'aiForm') { e.preventDefault(); const i = $('aiInput'); const v = i.value; i.value = ''; aiSend(v); }
});
document.addEventListener('compositionstart', () => composing = true);
document.addEventListener('compositionend', e => { composing = false; e.target.dispatchEvent(new Event('input', {bubbles:true})); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.draft) { S.drafts[t.dataset.draft] = t.value; return; }
  if (t.dataset.line != null) { S.form.lines[+t.dataset.line][t.dataset.lk] = t.value; if ($('invPrev')) $('invPrev').innerHTML = invPreview(); return; }
  if (t.dataset.m && S.modal) { S.modal[t.dataset.m] = t.value; return; }
  if (t.dataset.f === 'gstin') { S.form.gstin = t.value.toUpperCase(); if ($('gstHint')) $('gstHint').innerHTML = gstHintHTML(); return; }
  if (t.dataset.f === 'pin') { S.form.pin = t.value.replace(/\D/g, '').slice(0, 6); const r = PINS[S.form.pin]; if (r && S.int.pin) { const c = document.querySelector('[data-f="city"]'); if (c) { S.form.city = r[0]; c.value = r[0]; c.classList.add('flash'); setTimeout(() => c.classList.remove('flash'), 900); } else if (S.drawer && S.drawer.type === 'order') { S.form._pinCity = r[0] + ', ' + r[1]; } } if ($('pinHint')) $('pinHint').innerHTML = pinHintHTML(); return; }
  if (t.dataset.f) { S.form[t.dataset.f] = t.value; if (t.dataset.f === "phone") S.form.dupOk = false; if ($('invPrev')) $('invPrev').innerHTML = invPreview(); if (t.dataset.f === 'msg') S.form._caret = t.selectionStart; if (t.dataset.f === 'msg' && $('campPrev')) $('campPrev').textContent = (t.value || ' ').replaceAll('{name}', 'Simran'); if ($('campCost')) $('campCost').innerHTML = campCost(); return; }
  if (composing) return;
  if (t.id === 'pq') { S.pq = t.value; $('ptb').innerHTML = prodRows(); }
  else if (t.id === 'cq') { S.cq = t.value; $('ctb').innerHTML = custRows(); }
  else if (t.id === 'palq') { S.palq = t.value; $('palList').innerHTML = paletteResults(); }
  else if (t.id === 'calcUsers') { const u = +t.value; S.calcUsers = u; const o = u * 800 + 2799, p = u <= 2 ? PLANS[0] : u <= 5 ? PLANS[1] : PLANS[2]; $('calcN').textContent = u; $('calcOther').textContent = '₹' + o.toLocaleString('en-IN') + '/mo'; $('calcCl').textContent = '₹' + p.m + '/mo'; $('calcCl').previousElementSibling.textContent = 'Cliently ' + p.n; $('calcSave').textContent = '₹' + (o - p.m).toLocaleString('en-IN') + ' a month'; }
  else if (t.id === 'custNote') { cust(t.dataset.cid).note = t.value; }
  else if (t.id === 'aiNameInp') { const v = tidy(t.value).slice(0, 24); if (v) { S.aiName = v; renderAI(); } }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.m && S.modal) { S.modal[t.dataset.m] = t.value; if (S.modal.type === 'checkout' && ['state', 'gstin'].includes(t.dataset.m)) modal(); return; }
  if (t.dataset.line != null) { S.form.lines[+t.dataset.line][t.dataset.lk] = t.value; if (t.dataset.lk === 'q') { const v = parseFloat(String(t.value).replace(',', '.')), q = v > 0 ? Math.min(99999, Math.round(v * 100) / 100) : 1; t.value = q; S.form.lines[+t.dataset.line].q = String(q); } if ($('invPrev')) $('invPrev').innerHTML = invPreview(); }
  if (t.dataset.f === 'cust' && t.value === '__new' && S.drawer) { S.billDraft = {t:S.drawer.type, form:clone(S.form), newCust:true}; S.after = null; openDrawer('customer', null, {src:'wa'}); return toast('Add the ' + W().custOne + ' — then your ' + (S.billDraft.t === 'order' ? 'order' : 'bill') + ' comes back'); }
  if (t.dataset.f) { S.form[t.dataset.f] = t.value; if (['ch', 'when', 'seg'].includes(t.dataset.f) && S.drawer && S.drawer.type === 'campaign') drawer(); else if ($('invPrev')) $('invPrev').innerHTML = invPreview(); }
  if (t.dataset.assign) { S.convos.find(x => x.id === t.dataset.assign).owner = t.value; $('ilist').innerHTML = inboxList(); toast('Assigned to ' + t.value); }
  if (t.dataset.pref === 'lang') { setLang(t.value); toast(t.value === 'English' ? 'Language: English' : t.value === 'Hinglish' ? 'Hinglish mein badal diya' : 'हिन्दी चालू'); }
  if (t.id === 'tgt') { const v = parseInt(String(t.value).replace(/[,\s₹]/g, ''), 10); if (!(v > 0) || /[^\d,\s₹]/.test(t.value)) { t.value = S.target; toast('Enter a target in rupees, e.g. 90000'); } else { S.target = v; t.value = v; toast('Daily target set to ' + inr(v)); } }
  if (t.id === 'aiNameInp') { if (!tidy(t.value)) t.value = S.aiName; else toast(`Assistant is now called ${S.aiName}`); chrome(); }
});
document.addEventListener('keydown', e => {
  const t = e.target;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ACT.palette(); return; }
  if (e.isComposing) return;
  if (e.key === 'Enter' && t.dataset && t.dataset.draft) { e.preventDefault(); send(t.dataset.draft); return; }
  if (e.key === 'Enter' && t.id === 'aiRename') { e.preventDefault(); ACT.aiRenameSave(); return; }
  if (e.key === 'Enter' && t.id === 'palq') { e.preventDefault(); const f = document.querySelector('#palList .pi.kb') || document.querySelector('#palList .pi'); const kb = document.querySelector('#palList .pi.kb'); if (kb) kb.click(); else if (f && S.palq.trim() && !f.matches('[data-act="palTry"]')) f.click(); else if (S.palq.trim()) ACT.palAsk(); return; }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && t.id === 'palq') { e.preventDefault(); const L = [...document.querySelectorAll('#palList .pi')]; if (!L.length) return; let i = L.findIndex(x => x.classList.contains('kb')); L.forEach(x => x.classList.remove('kb')); i = e.key === 'ArrowDown' ? (i + 1) % L.length : (i - 1 + L.length) % L.length; L[i].classList.add('kb'); L[i].scrollIntoView({block:'nearest'}); return; }
  if (e.key === 'Enter' && (t.id === 'srPass' || t.id === 'srEmail')) { e.preventDefault(); if (t.id === 'srEmail') { const p = $('srPass'); if (p) p.focus(); } else ACT.shipCreds(); return; }
  if (e.key === 'Enter' && t.closest && t.closest('#drawerForm') && t.tagName === 'INPUT') { e.preventDefault(); const b = document.querySelector('.drawer .df [data-act="saveForm"]'); if (b) b.click(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && t.matches && t.matches('[role=button][data-act]:not(button)')) { e.preventDefault(); t.click(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && t.matches && t.matches('tr[tabindex]')) { e.preventDefault(); t.click(); return; }
  if (e.key === 'Tab' && S.modal && $('modalSlot').firstElementChild) { const F = [...document.querySelectorAll('#modalSlot button, #modalSlot input, #modalSlot select, #modalSlot textarea, #modalSlot a[href]')].filter(x => !x.disabled && x.offsetParent !== null); if (F.length) { const i = F.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); F[F.length - 1].focus(); } else if (!e.shiftKey && (i === F.length - 1 || i < 0)) { e.preventDefault(); F[0].focus(); } } }
  else if (e.key === 'Tab' && S.drawer && !S.modal) { const F = [...document.querySelectorAll('.drawer button, .drawer input, .drawer select, .drawer textarea')].filter(x => !x.disabled); if (F.length) { const i = F.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); F[F.length - 1].focus(); } else if (!e.shiftKey && i === F.length - 1) { e.preventDefault(); F[0].focus(); } else if (i < 0) { e.preventDefault(); F[0].focus(); } } }
  if (e.key === 'Escape') { if (S.modal && S.modal.back) { S.modal = S.modal.back; modal(); } else if (S.modal && S.modal.type !== 'onboard') { S.modal = null; modal(); } else if (S.ai.open && t.closest && t.closest('.ai-panel')) ACT.aiClose(); else if (S.drawer) ACT.closeDrawer(); else if (S.menu) { S.menu = null; chrome(); } closeSide(); }
});
let lastW = innerWidth; addEventListener('resize', () => { if ((lastW <= 1000) !== (innerWidth <= 1000)) closeSide(); lastW = innerWidth; });

/* ---------- ACCOUNTS, ENCRYPTION, TEAM & SECURITY ----------
   Owner and team accounts. Everything a business saves is locked on this device before it leaves (vault.js).
   AUTH lives only in memory: reload the page and the app locks again. */
const Vt = window.Vault, Cl = window.Cloud;
document.addEventListener('submit', e => e.preventDefault(), true);
const LS = {get:k => { try { return JSON.parse(localStorage.getItem('cliently.' + k) || 'null'); } catch (e) { return null; } }, set:(k, v) => { try { localStorage.setItem('cliently.' + k, JSON.stringify(v)); } catch (e) {} }, del:k => { try { localStorage.removeItem('cliently.' + k); } catch (e) {} }};
let skipLog = false, AUTH = null, G = null, syncT = null, pollT = null, idleT = null, lastSync = {}, syncing = false;
const devId = () => { let d = LS.get('device'); if (!d || d.length < 26) { d = 'd_' + Vt.code(24); LS.set('device', d); } return d; };
const devName = () => { const u = navigator.userAgent; const os = /iPhone|iPad/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android phone' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows PC' : 'Computer'; const br = /Edg\//.test(u) ? 'Edge' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : /Firefox\//.test(u) ? 'Firefox' : 'Browser'; return br + ' on ' + os; };
const ROLEINFO = () => {
  const store = T().hasOrders;
  return {
    sales:{n:S.biz === 'clinic' ? 'Front desk' : 'Sales', d:'Chats, ' + W().custLc + ', ' + W().dealsLc + ' and follow-ups', no:'Can’t see billing, money totals, reports or settings', pages:['home', 'today', 'inbox', 'deals', 'customers', 'cal'].concat(T().special ? [T().special.key] : [])},
    billing:{n:'Billing', d:W().custLc.charAt(0).toUpperCase() + W().custLc.slice(1) + ', invoices and payments', no:'Can’t see chats, reports or settings', pages:['home', 'today', 'customers', 'billing']},
    dispatch:{n:store ? 'Dispatch' : 'Operations', d:store ? 'Orders, packing and stock' : W().itemsLc.charAt(0).toUpperCase() + W().itemsLc.slice(1) + ' and stock', no:'Can’t see chats, money totals or settings', pages:['home', 'today'].concat(store ? ['orders'] : []).concat(['products'])}
  };
};
const ROLE = () => AUTH ? AUTH.role : (S.viewAs || 'owner');
const isOwner = () => ROLE() === 'owner';
const canPage = p => isOwner() || ['security', 'settings', 'help'].includes(p) || (ROLEINFO()[ROLE()] || {pages:[]}).pages.includes(p);
const acctMode = () => !!AUTH;
const mask = p => p ? p.slice(0, 3) + ' ' + p.slice(3, 8) + ' ' + p.slice(8) : '';
const LEGAL = '/';
const CONSENT_V = 'v20261222';
const REAL = () => typeof AUTH !== 'undefined' && !!AUTH;
const waOpen = (phone, text) => { const n = mob10(phone); const u = 'https://wa.me/' + (n ? '91' + n : '') + '?text=' + encodeURIComponent(String(text || '').slice(0, 1500)); try { window.open(u, '_blank', 'noopener'); } catch (e) {} };
const mob10 = v => { const d = String(v || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); return /^[6-9]\d{9}$/.test(d) ? d : ''; };
const istDay = ms => new Date(ms + 5.5 * 36e5).toISOString().slice(0, 10);
const dayBack = n => istDay(Date.now() - n * 864e5);
const today = () => istDay(Date.now());
const isTod = d => d === 'Today' || d === today();
const dlab = d => { const x = String(d || ''); if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) return x; if (x === today()) return 'Today'; if (x === dayBack(1)) return 'Yesterday'; const t = new Date(x + 'T12:00:00'); return t.toLocaleDateString('en-IN', Object.assign({day:'numeric', month:'short'}, t.getFullYear() !== new Date().getFullYear() ? {year:'numeric'} : {})); };
const dlong = d => { const x = String(d || ''); return /^\d{4}-\d{2}-\d{2}$/.test(x) ? new Date(x + 'T12:00:00').toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}) : x; };
const ago2 = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago'; };
const hm = t => new Date(t).toLocaleTimeString('en-IN', {hour:'numeric', minute:'2-digit'});

let inboxAck = [];
const safetyNo = async jwk => { const h = await Vt.sha256(JSON.stringify({crv:jwk.crv, kty:jwk.kty, x:jwk.x, y:jwk.y})); const d = String(h).replace(/[^0-9a-f]/gi, '').slice(0, 15); return (parseInt(d, 16) % 1e12).toString().padStart(12, '0').replace(/(\d{4})(?=\d)/g, '$1 '); };
const SECTIONS = {
  core:['customers', 'products'],
  settings:['biz', 'profile', 'team', 'conn', 'int', 'ga', 'aiName', 'aiOn', 'lang', 'invitesMeta'],   /* everyone reads, only the owner can change */
  sales:['convos', 'deals', 'tasks', 'sp', 'spKeep', 'rv', 'appts', 'inSeen'],
  billing:['invoices', 'seq'],
  orders:['orders'],
  owner:['campaigns', 'automations', 'autos', 'plan', 'trialUsed', 'billCycle', 'target', 'todaySales', 'wonMonth', 'onboarded', 'empty', 'banner', 'leadKey', 'leadUrl', 'bin', 'needRotate']
};
const EMPTYSEC = {sales:{convos:[], deals:[], tasks:[], sp:[], rv:[], appts:[]}, billing:{invoices:[], seq:{inv:0, qt:0, ord:1000}}, orders:{orders:[]}, owner:{campaigns:[], automations:[], autos:{}, plan:'trial', target:0, todaySales:0, wonMonth:0, onboarded:true, empty:true, banner:false, leadKey:'', leadUrl:'', bin:[]}};
const secData = k => { const o = {}; const F = k === 'core' && typeof AUTH !== 'undefined' && AUTH && AUTH.keys && !AUTH.keys.settings ? SECTIONS.core.concat(SECTIONS.settings) : SECTIONS[k]; F.forEach(f => { if (S[f] !== undefined) o[f] = S[f]; }); return o; };   /* older businesses keep settings inside core until their keys are changed */
const pickSec = (k, o) => { const F = k === 'core' && typeof AUTH !== 'undefined' && AUTH && AUTH.keys && !AUTH.keys.settings ? SECTIONS.core.concat(SECTIONS.settings) : SECTIONS[k] || []; return Object.fromEntries(Object.entries(o || {}).filter(([f]) => F.includes(f))); };
const rmFresh = o => JSON.parse(JSON.stringify(o, (k, v) => k === 'fresh' ? undefined : v));

async function unlockKeys(r) {
  const raw = {}, keys = {};
  for (const [k, sealed] of Object.entries(r.keys || {})) { raw[k] = await Vt.open(AUTH.idPriv, sealed, 'key:' + k); keys[k] = await Vt.aes(raw[k]); }
  let bizPriv = null, bizPrivPrev = null; if (r.privBox && keys.sales) bizPriv = await Vt.importPriv(await Vt.dec(keys.sales, r.privBox, 'bizpriv'));
  if (r.privBoxPrev && keys.sales) try { bizPrivPrev = await Vt.importPriv(await Vt.dec(keys.sales, r.privBoxPrev, 'bizpriv-prev')); } catch (e) {}
  return {raw, keys, bizPriv, bizPrivPrev};
}
async function openBusiness(bizId) {
  inboxAck = [];   // anything pulled but not saved yet stays on the server and comes again
  const r = await Cl.openBiz(AUTH.token, bizId);
  const {raw, keys, bizPriv, bizPrivPrev} = await unlockKeys(r);
  Object.assign(AUTH, {bizId, role:r.role, raw, keys, bizPriv, bizPrivPrev, privBoxNow:r.privBox || null, ownerPub:r.ownerPub, ownerUid:r.ownerUid, versions:{}});
  const srvPlan = {plan:r.plan, until:r.until, readOnly:!!r.readOnly, waiting:r.waiting || 0};
  const f = fresh(); Object.keys(EMPTYSEC).forEach(k => Object.assign(S, clone(EMPTYSEC[k])));
  S.my = null; S.reportsIn = null; S.members = null; S.viewAs = null;
  for (const k of Object.keys(SECTIONS)) {
    const box = r.blobs[k]; if (!box || !keys[k]) continue;
    const data = pickSec(k, await openSec(keys[k], k, box)); Object.assign(S, data); AUTH.versions[k] = box.v; lastSync[k] = JSON.stringify(data);
  }
  if (!S.products || !S.products.length) { const b = S.biz; S.biz = b || 'store'; }
  noFakeConnections();
  if (srvPlan.plan) S.plan = srvPlan.plan; S.until = srvPlan.until || 0; S.readOnly = srvPlan.readOnly; S.waiting = srvPlan.waiting;
  if (Cl.real) { S.aiOn = r.aiOn === true; if (r.aiName) S.aiName = r.aiName; }
  if (r.rotatePending && r.owner) S.needRotate = true;
  AUTH.keyGen = r.keyGen || 0;   /* approvals carry it: keys loaded before a lock change are refused */   /* someone was removed and the locks were not changed yet — kept on the server, so it is never forgotten */
  if (r.ownerPub && !r.owner) { const fp = await safetyNo(r.ownerPub), was = LS.get('ownerFp.' + bizId); if (!was) LS.set('ownerFp.' + bizId, fp); S.keyWarn = !!(was && was !== fp); } else S.keyWarn = false;
  S.page = canPage(S.page) ? S.page : 'home'; S.modal = null; S.drawer = null; S.menu = null; S.ai = Object.assign(f.ai, {msgs:[]});
  LS.set('lastBiz.' + AUTH.uid, bizId);
  if (!AUTH.labels[bizId] && S.profile && S.profile.name) { AUTH.labels[bizId] = S.profile.name; Vt.encJSON(AUTH.AK, {name:S.profile.name}, 'label').then(b => Cl.setLabel(AUTH.token, bizId, b)).catch(() => {}); }
  try { const mine = await Cl.getMine(AUTH.token, bizId); S.my = mine ? await Vt.decJSON(AUTH.AK, mine, 'mine:' + bizId) : null; } catch (e) { S.my = null; }
  if (!S.my || S.my.day !== today()) S.my = {day:today(), started:null, log:[], sent:null, note:'', issue:''};
  await pullInbox(); syncBizInfo(); if (liveHelp()) helpLoad();
  startPolling();
}
function scheduleSync() { if (!AUTH || !AUTH.bizId) return; clearTimeout(syncT); syncT = setTimeout(syncNow, 700); }
const secAad = (k, v) => 'biz:' + k + ':' + v;
const seenKey = () => 'seen.' + AUTH.bizId;
async function openSec(key, k, box) {
  const seen = (LS.get(seenKey()) || {})[k] || 0;
  if (box.v < seen) throw Object.assign(new Error('An older copy of your data was sent. Please check your internet and try again.'), {code:'rollback'});
  let data; try { data = await Vt.decJSON(key, box, secAad(k, box.v)); } catch (e) { if (Cl.real) throw e; data = await Vt.decJSON(key, box, 'biz:' + k); }   /* demo data saved before this change */
  const m = LS.get(seenKey()) || {}; m[k] = Math.max(m[k] || 0, box.v); LS.set(seenKey(), m);
  return data;
}
async function syncNow() {
  if (!AUTH || !AUTH.bizId || syncing) return; syncing = true;
  try {
    const allow = Cl.ROLES[AUTH.role];
    if (S.readOnly) { setSyncState('err'); syncing = false; return; }
    for (const k of allow) {
      if (!AUTH.keys[k] || (k === 'settings' && AUTH.role !== 'owner')) continue; const data = rmFresh(secData(k)), js = JSON.stringify(data); if (lastSync[k] === js) continue;
      const box = await Vt.encJSON(AUTH.keys[k], data, secAad(k, (AUTH.versions[k] ?? 0) + 1));
      try { const r = await Cl.putBlob(AUTH.token, AUTH.bizId, k, box, AUTH.versions[k] ?? 0); AUTH.versions[k] = r.v; lastSync[k] = js; }
      catch (e) { if (e.code === 'conflict') { await mergeRemote(k); } else throw e; }
    }
    if (S.my) await Cl.putMine(AUTH.token, AUTH.bizId, await Vt.encJSON(AUTH.AK, S.my, 'mine:' + AUTH.bizId));
    const salesSaved = !AUTH.keys.sales || lastSync.sales === JSON.stringify(rmFresh(secData('sales')));
    if (salesSaved && inboxAck.length && Cl.ackInbox) { const ids = inboxAck.splice(0); await Cl.ackInbox(AUTH.token, AUTH.bizId, ids, AUTH.versions.sales).catch(() => { inboxAck.push(...ids); }); }
    setSyncState('ok');
  } catch (e) { setSyncState(e.code === 'auth' ? 'auth' : 'err'); if (e.code === 'auth') { lockApp('You were logged out on this device. Log in again.'); } }
  syncing = false;
}
/* two devices saved at the same time: a 3-way merge against the last version both had.
   Per record: changed on one side → that side; changed on both → field by field (ours where we changed it);
   deleted on one side and untouched on the other → stays deleted; new on either side → kept. */
const strip3 = x => { if (!x || typeof x !== 'object') return x; const { fresh, ...r } = x; return r; };
const same3 = (x, y) => JSON.stringify(strip3(x)) === JSON.stringify(strip3(y));
function merge3(base, mine, theirs) {
  merge3.dups = merge3.dups || [];
  if (!base) { const M0 = new Map(mine.map(x => [x.id, x])), extra = [];
    theirs.forEach(t => { const m = M0.get(t.id); if (!m) extra.push(t); else if (!same3(m, t)) { extra.push(Object.assign({}, t, {id:t.id + '·2', dupOf:t.id})); merge3.dups.push(t.id); } });
    return [...mine, ...extra]; }
  const B = new Map(base.map(x => [x.id, x])), T = new Map(theirs.map(x => [x.id, x])), M = new Map(mine.map(x => [x.id, x])), out = [];
  for (const x of mine) { const b = B.get(x.id), t = T.get(x.id);
    if (!t) { if (b && same3(x, b)) continue; out.push(x); continue; }                 // deleted there: gone, unless we changed it
    if (!b || same3(t, b)) { out.push(x); continue; } if (same3(x, b)) { out.push(t); continue; }
    const r = Object.assign({}, t); Object.keys(x).forEach(key => { if (JSON.stringify(x[key]) !== JSON.stringify(b[key])) r[key] = x[key]; }); out.push(r); }
  for (const t of theirs) {
    if (M.has(t.id)) { if (!B.has(t.id) && !same3(t, M.get(t.id))) { const nt = Object.assign({}, t, {id:t.id + '·2', dupOf:t.id}); out.push(nt); merge3.dups.push(t.id); } continue; }   // two devices made the same number for different records: both kept, one marked
    const b = B.get(t.id); if (b && same3(t, b)) continue; out.push(t); }   // deleted here and untouched there: stays deleted
  return out;
}
async function mergeRemote(k) {
  const r = await Cl.openBiz(AUTH.token, AUTH.bizId), box = r.blobs[k]; if (!box) return;
  const remote = pickSec(k, await openSec(AUTH.keys[k], k, box)), local = secData(k); AUTH.versions[k] = box.v;
  let base = {}; try { base = JSON.parse(lastSync[k] || '{}') || {}; } catch (e) { base = {}; }
  Object.keys(remote).forEach(f => { const a = local[f], b = remote[f]; if (f === 'seq' && a && b && typeof a === 'object') { S.seq = Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(x => [x, Math.max(+a[x] || 0, +b[x] || 0)])); return; }
    if (Array.isArray(a) && Array.isArray(b) && a.every(x => x && x.id != null) && b.every(x => x && x.id != null)) { S[f] = merge3(Array.isArray(base[f]) ? base[f] : null, a, b); return; }
    if (a === undefined) { S[f] = b; return; }
    if (base[f] !== undefined && same3(a, base[f])) S[f] = b;   /* changed only on the other device → take theirs; changed here → keep ours */ });
  AUTH.versions[k] = box.v; lastSync[k] = JSON.stringify(remote); scheduleSync();
  if (merge3.dups && merge3.dups.length) { toast('Two devices made the same number (' + merge3.dups.slice(0, 3).join(', ') + '). Both are kept — the second is marked “·2”. Please check it.'); merge3.dups = []; }
}
function startPolling() { clearInterval(pollT); pollT = setInterval(pollRemote, 20000); }
async function pollRemote() {
  if (!AUTH || !AUTH.bizId || syncing) return;
  if (document.hidden && Date.now() - lastOk < 8 * 6e4) return;   // hidden tab: checked less often, but still checked
  try {
    const r = await Cl.openBiz(AUTH.token, AUTH.bizId, AUTH.versions); let changed = false;
    for (const k of Object.keys(r.blobs)) { const box = r.blobs[k]; if (!AUTH.keys[k] || box.v === AUTH.versions[k]) continue; const mine = JSON.stringify(rmFresh(secData(k))); if (lastSync[k] !== mine) continue; const data = pickSec(k, await openSec(AUTH.keys[k], k, box)); Object.assign(S, data); AUTH.versions[k] = box.v; lastSync[k] = JSON.stringify(data); changed = true; }
    if (r.role !== AUTH.role) { await openBusiness(AUTH.bizId); changed = true; }
    if (await pullInbox()) changed = true;
    if (changed && !S.drawer && !S.modal) soft();
    lastOk = Date.now();
  } catch (e) { if (e.code === 'auth' || e.code === 'perm') return lockApp(e.code === 'perm' ? 'Your access to this business was removed by the owner.' : 'Please log in again.'); staleCheck(); }
}
/* a team member's access is checked with the server all the time. If that check can't happen for 10 minutes (no
   internet), the app locks and opens again only with the password — which needs the server — so someone removed while
   offline can't keep looking. (Anything already copied off the screen can't be taken back.) The owner is not locked. */
let lastOk = Date.now();
function staleCheck() {
  if (!AUTH || AUTH.role === 'owner' || Date.now() - lastOk < 10 * 6e4) return;
  LS.set('needOnline.' + AUTH.uid, 1); lockApp('No connection for 10 minutes. Connect to the internet and log in again — your access is checked each time.');
}
setInterval(staleCheck, 60000); addEventListener('offline', () => setTimeout(staleCheck, 10 * 6e4 + 2000));
async function pullInbox() {
  if (!AUTH || !AUTH.bizPriv || S.readOnly) return false;
  const L = await Cl.takeInbox(AUTH.token, AUTH.bizId); if (!L.length) return false;
  S.inSeen = S.inSeen || []; let added = 0;
  for (const sl of L) { if (sl.id && (S.inSeen.includes(sl.id) || inboxAck.includes(sl.id))) { if (!inboxAck.includes(sl.id)) inboxAck.push(sl.id); continue; }
    try { let raw; try { raw = await Vt.open(AUTH.bizPriv, sl, 'inbox:' + AUTH.bizId); } catch (e) { if (!AUTH.bizPrivPrev) throw e; raw = await Vt.open(AUTH.bizPrivPrev, sl, 'inbox:' + AUTH.bizId); } const m = JSON.parse(Vt.td.decode(raw)); if (sl.id) { S.inSeen.push(sl.id); inboxAck.push(sl.id); } added++; if (m.ch === 'lead') { addLead(m, sl.id); continue; } const id = sl.id ? 'w' + String(sl.id).slice(0, 40) : 'w' + Date.now() + Math.random().toString(36).slice(2, 5); if (sl.id && (S.convos || []).some(x => x.id === id || (x.seen || []).includes(id))) continue; { const same = (S.convos || []).find(x => x.ch === (m.ch || 'wa') && ((m.handle && x.handle === m.handle) || (!m.handle && x.name === m.from))); if (same) { same.msgs = [...(same.msgs || []), {them:1, text:m.text, time:'Just now'}]; same.unread = (same.unread || 0) + 1; same.time = 'now'; same.fresh = 1; same.seen = [...(same.seen || []), id].slice(-50); S.convos = [same, ...S.convos.filter(x => x !== same)]; continue; } } S.convos.unshift({id, ch:m.ch || 'wa', cust:null, name:m.from, ini:initials(m.from), handle:m.handle || '', av:D.P.teal, time:'now', unread:1, owner:'Unassigned', msgs:[{them:1, text:m.text, time:'Just now'}], fresh:1}); } catch (e) {} }
  S.inSeen = S.inSeen.slice(-500);
  if (!added) { scheduleSync(); return false; }
  scheduleSync(); return true;
}
let syncState = 'ok';
function setSyncState(s) { syncState = s; const el = $('syncDot'); if (el) { el.className = 'syncdot ' + s; el.title = s === 'ok' ? 'All changes locked and saved' : 'Not saved yet — will retry'; } }
async function makeAccount(kind) {
  const pw = await Vt.pwRegister(G.pw, req => Cl.regStart(null, 'pw', req, G.phone, G.ticket)), kek = pw.kek, AKraw = Vt.newKey(), AK = await Vt.aes(AKraw);
  const id = await Vt.genPair(), idPub = await Vt.pubJwk(id), idPrivBox = await Vt.enc(AK, await Vt.exportPriv(id), 'idpriv');
  const a = {kind, pw:pw.op, wrapPw:await Vt.enc(kek, AKraw, 'ak'), idPub, idPrivBox, nameBox:await Vt.encJSON(AK, {name:G.name}, 'name'), dev:devId(), devName:devName()};
  if (kind === 'owner') { const rk = await Vt.pwRegister(Vt.normCode(G.rec), req => Cl.regStart(null, 'rec', req, G.phone, G.ticket)); Object.assign(a, {recOp:rk.op, wrapRec:await Vt.enc(rk.kek, AKraw, 'ak')}); }
  a.consent = CONSENT_V;   /* which Terms / Privacy version they agreed to — the server stamps the time */
  const r = await Cl.signup(G.phone, G.ticket, a);
  LS.set('pwAt.' + r.user.uid, Date.now());
  AUTH = {token:r.token, uid:r.user.uid, phone:G.phone, name:G.name, kind, AK, idPriv:await Vt.importPriv(await Vt.exportPriv(id)), idPub, memberships:[], labels:{}};
  LS.set('session', {token:r.token, phone:G.phone, uid:r.user.uid});
}
async function pwLogin(pw, ticket) {
  if (Cl.legacyCheck) { const lg = await Cl.legacyCheck(G.phone); if (lg && lg.pw) {
    const old = await Vt.fromSecret(pw, lg.pw), r = await Cl.legacyLogin(G.phone, devId(), devName(), old.auth, ticket);
    let AKraw; try { AKraw = await Vt.dec(old.kek, r.user.wrapPw, 'ak'); } catch (e) { throw Object.assign(new Error('Phone number or password is wrong'), {code:'pw'}); }
    const nw = await Vt.pwRegister(pw, req => Cl.regStart(r.token, 'pw', req)), wrapPw = await Vt.enc(nw.kek, AKraw, 'ak');
    await Cl.legacyUpgrade(r.token, {pw:nw.op, wrapPw}); r.user.wrapPw = wrapPw;
    return {res:r, kek:nw.kek}; } }
  const p = await Vt.pwProve(pw, req => Cl.loginStart(G.phone, devId(), devName(), req, ticket), (lid, fin) => Cl.loginFinish(G.phone, devId(), lid, fin));
  if (!p) throw Object.assign(new Error('Phone number or password is wrong'), {code:'pw'});
  return p;
}
async function reauth(pw, wrongMsg) {
  const bad = () => Object.assign(new Error(wrongMsg || 'Password is wrong'), {code:'pw'});
  const p = await Vt.pwProve(pw, req => Cl.reauthStart(AUTH.token, req), (lid, fin) => Cl.reauthFinish(AUTH.token, lid, fin)).catch(e => { throw e.code === 'pw' ? bad() : e; });
  if (!p) throw bad();
  const me = await Cl.me(AUTH.token); let AKraw; try { AKraw = await Vt.dec(p.kek, me.wrapPw, 'ak'); } catch (e) { throw bad(); }
  return {tok:p.res.tok, AKraw};
}
async function afterLogin(r, kek) {
  LS.del('needOnline.' + r.user.uid); lastOk = Date.now();
  let AKraw; try { AKraw = await Vt.dec(kek, r.user.wrapPw, 'ak'); } catch (e) { throw Object.assign(new Error('Could not unlock your data. Check your password.'), {code:'pw'}); }
  LS.set('pwAt.' + r.user.uid, Date.now());   /* the quick-unlock PIN works for 7 days after a password */
  await afterLoginKey(r, AKraw);
}
async function afterLoginKey(r, AKraw) {
  const AK = await Vt.aes(AKraw), idPriv = await Vt.importPriv(await Vt.dec(AK, r.user.idPrivBox, 'idpriv'));
  const nm = await Vt.decJSON(AK, r.user.name, 'name');
  AUTH = {token:r.token, uid:r.user.uid, phone:r.user.phone, name:nm.name, kind:r.user.kind, AK, idPriv, idPub:r.user.idPub, memberships:r.user.memberships, labels:{}};
  for (const [b, box] of Object.entries(r.user.labels || {})) { try { AUTH.labels[b] = (await Vt.decJSON(AK, box, 'label')).name; } catch (e) {} }
  LS.set('session', {token:r.token, phone:r.user.phone, uid:r.user.uid});
  await enterBusiness();
  if (r.needConsent && Cl.acceptTerms) { S.modal = {type:'reconsent'}; modal(); }
}
async function enterBusiness(pref) {
  const me = await Cl.me(AUTH.token); AUTH.memberships = me.memberships;
  for (const [b, box] of Object.entries(me.labels || {})) { if (!AUTH.labels[b]) { try { AUTH.labels[b] = (await Vt.decJSON(AUTH.AK, box, 'label')).name; } catch (e) {} } }
  const order = [pref, LS.get('lastBiz.' + AUTH.uid), ...AUTH.memberships].filter(Boolean);
  for (const b of order) { if (!AUTH.memberships.includes(b)) continue; const st = await Cl.pending(AUTH.token, b).catch(() => null); if (st === 'active') { await openBusiness(b); closeGate(); resetIdle(); return; } }
  if (AUTH.memberships.length) { G = {step:'waiting'}; gate(); return; }
  G = {step:AUTH.kind === 'owner' ? 'details' : 'joinkey', phone:AUTH.phone, name:AUTH.name}; gate();
}
async function createBusinessFromGate() {
  if (G.sample) { loadBiz(G.type); S.empty = false; S.banner = true; } else { loadBiz(G.type); clearSample(); }
  S.onboarded = true; S.profile = {name:G.biz, gstin:G.gstin || '', addr:G.addr || '', upi:'', owner:G.name}; S.plan = 'trial'; S.team = [{name:'You', ini:initials(G.name), role:'Owner', revenue:0, target:0, chats:0, calls:0, won:0, streak:0, av:'background:#27272A;color:#FAFAFA'}]; if (G.sample) S.team = clone(D.team);
  const raw = {}, keys = {}, sealed = {};
  for (const k of Object.keys(SECTIONS)) { raw[k] = Vt.newKey(); keys[k] = await Vt.aes(raw[k]); sealed[k] = await Vt.seal(AUTH.idPub, raw[k], 'key:' + k); }
  const bp = await Vt.genPair(), pub = await Vt.pubJwk(bp), privBox = await Vt.enc(keys.sales, await Vt.exportPriv(bp), 'bizpriv');
  const blobs = {}; for (const k of Object.keys(SECTIONS)) blobs[k] = await Vt.encJSON(keys[k], rmFresh(secData(k)), secAad(k, 1));
  const r = await Cl.createBiz(AUTH.token, Object.assign({pub, privBox, keys:sealed, blobs, label:await Vt.encJSON(AUTH.AK, {name:G.biz}, 'label')}, Cl.real ? {info:bizInfo()} : {}));
  AUTH.labels[r.bizId] = G.biz; await openBusiness(r.bizId);
}

/* ---------- Quick unlock with a 4-digit PIN ----------
   The PIN never leaves this device and the server never learns it. The account key is locked twice: with a key made
   from the PIN (PBKDF2, 310,000 rounds) and with a device key that can't be copied out of this browser (made by the
   browser as "not extractable" and kept in its own storage). 5 wrong PINs wipe it; every 7 days the password is needed. */
const PIN = {
  db() { return new Promise((ok, no) => { try { const r = indexedDB.open('cliently', 1); r.onupgradeneeded = () => r.result.createObjectStore('keys'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } }); },
  async devKey(create) {
    const db = await this.db();
    const get = () => new Promise((ok, no) => { const t = db.transaction('keys').objectStore('keys').get('pin'); t.onsuccess = () => ok(t.result || null); t.onerror = () => no(t.error); });
    let k = await get();
    if (!k && create) { k = await crypto.subtle.generateKey({name:'AES-GCM', length:256}, false, ['encrypt', 'decrypt']); await new Promise((ok, no) => { const t = db.transaction('keys', 'readwrite'); t.objectStore('keys').put(k, 'pin'); t.oncomplete = ok; t.onerror = () => no(t.error); }); }
    return k;
  },
  rec: uid => uid ? LS.get('pin.' + uid) : null,
  fresh: uid => Date.now() - (LS.get('pwAt.' + uid) || 0) < 7 * 864e5,
  ok(uid) { if (LS.get('needOnline.' + uid)) return false; const r = this.rec(uid); if (r && !this.fresh(uid)) { this.clear(uid); return false; } return !!(r && r.tries < 5 && this.fresh(uid)); },   /* after 7 days the PIN's locked copy of the key is wiped, not just ignored */
  weak: p => /^(\d)\1{3}$/.test(p) || ['1234', '2345', '3456', '4567', '5678', '6789', '4321', '9876', '1212', '2580', '0852'].includes(p),
  async set(uid, pin, AKraw) {
    const salt = Vt.b64(Vt.rnd(16)), k1 = (await Vt.fromSecret(pin + ':' + uid, salt, 310000)).kek;
    const inner = await Vt.enc(k1, AKraw, 'pin'), dk = await this.devKey(true);
    LS.set('pin.' + uid, {salt, box:await Vt.enc(dk, Vt.te.encode(JSON.stringify(inner)), 'pindev'), tries:0, at:Date.now()});
  },
  async open(uid, pin) {
    const r = this.rec(uid); if (!r) throw Object.assign(new Error('Enter your password'), {code:'nopin'});
    const dk = await this.devKey(false).catch(() => null); if (!dk) { this.clear(uid); throw Object.assign(new Error('Enter your password'), {code:'nopin'}); }
    const inner = JSON.parse(Vt.td.decode(await Vt.dec(dk, r.box, 'pindev'))), k1 = (await Vt.fromSecret(pin + ':' + uid, r.salt, 310000)).kek;
    try { const AKraw = await Vt.dec(k1, inner, 'pin'); r.tries = 0; LS.set('pin.' + uid, r); return AKraw; }
    catch (e) { r.tries++; if (r.tries >= 5) { this.clear(uid); throw Object.assign(new Error('5 wrong PINs — the PIN was turned off. Enter your password.'), {code:'nopin'}); } LS.set('pin.' + uid, r); throw Object.assign(new Error(`Wrong PIN. ${5 - r.tries} ${5 - r.tries === 1 ? 'try' : 'tries'} left.`), {code:'pin'}); }
  },
  clear(uid) { if (uid) LS.del('pin.' + uid); }
};
function lockApp(msg) {
  if (!AUTH) return;   /* already logged out: a late answer from an old session must not redraw the login screen */
  clearInterval(pollT); clearTimeout(syncT); clearTimeout(idleT);
  const s = LS.get('session'); AUTH = null; S = fresh(); S.onboarded = true; S.modal = null; S.drawer = null; S.ai.open = false;
  G = s ? {step:'unlock', phone:s.phone, msg} : {step:'welcome', msg}; gate(); render();
}
function resetIdle() { clearTimeout(idleT); if (!AUTH) return; const m = LS.get('autolock') || 20; idleT = setTimeout(() => { syncNow().finally(() => lockApp('Locked after ' + m + ' minutes of no use.')); }, m * 6e4); }
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { if (AUTH) resetIdle(); }, {passive:true}));
const pwScore = p => { let s = 0; if (p.length >= 8) s++; if (p.length >= 12) s++; if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++; if (/\d/.test(p)) s++; if (/[^A-Za-z0-9]/.test(p) || p.split(/[\s\-_.]/).length >= 3) s++; if (/^(.)\1+$/.test(p) || /^(password|12345678|qwerty|cliently)/i.test(p)) s = 0; return Math.min(4, s); };
const PWL = ['Too weak', 'Weak', 'Okay', 'Good', 'Strong'];
const steps = {owner:['phone', 'otp', 'password', 'recovery', 'details', 'type'], team:['phone', 'otp', 'password', 'joinkey']};
function gateProgress() { const L = steps[G.mode]; if (!L) return ''; const i = L.indexOf(G.step === 'recconfirm' ? 'recovery' : G.step); return i < 0 ? '' : `<div class="g-prog" aria-label="Step ${i + 1} of ${L.length}">${L.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>`; }
const gBack = to => `<button class="g-back" data-act="gTo" data-arg="${to}" aria-label="Back">${I('chev', 16, 2.4)}</button>`;
const gErr = () => G.err ? `<p class="g-err" role="alert">${esc(G.err)}</p>` : '';
const gBtn = (label, act, extra) => `<button class="btn g-cta" data-act="${act}" ${G.busy ? 'disabled' : ''} ${extra || ''}>${G.busy ? '<span class="spin"></span>' : ''}${esc(G.busy ? G.busyText || 'Please wait…' : label)}</button>`;
const phoneBox = () => `<label class="g-fld">Mobile number<div class="g-phone"><span>+91</span><input id="gPhone" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="98765 43210" value="${esc((G.phone || '').replace('+91', ''))}"></div></label>`;
const pwField = (id, lab, ac) => `<label class="g-fld">${lab}<div class="g-pw"><input id="${id}" type="password" autocomplete="${ac}" placeholder="••••••••"><button type="button" class="g-eye" data-act="gEye" data-arg="${id}" aria-label="Show password">${I('eye', 16)}</button></div></label>`;
function gateHTML() {
  const g = G, s = g.step;
  const shell = (inner, wide) => `<div class="g-bg" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i><div class="g-grid"></div></div><div class="g-wrap"><div class="g-card ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="Cliently">${gateProgress()}<div class="g-in" key="${s}">${inner}</div></div><p class="g-foot">${I('lock', 12, 2)} Your data is locked on your device. Cliently staff can’t open it.</p></div>${g.sms ? `<div class="g-sms" role="status"><b>Messages · now</b><span>CLNTLY: <b>${esc(g.sms)}</b> is your Cliently code. Don’t share it with anyone.</span><button data-act="gFillOtp">Fill</button></div>` : ''}`;
  if (s === 'welcome') return shell(`<div class="g-logo"><span class="lg"><svg width="34" height="34" viewBox="33 18 620 620" aria-hidden="true"><defs><linearGradient id="clw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7E7EA"/></linearGradient><linearGradient id="clu" x1="0.2" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient><linearGradient id="cll" x1="0.6" y1="1" x2="0.2" y2="0"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient></defs><path fill="url(#clu)" d="M283 38 C232 46 186 70 150 108 C188 150 222 214 240 292 C300 262 400 228 470 212 Z"/><path fill="url(#cll)" d="M240 292 C200 350 150 400 130 440 C128 480 136 520 155 556 C188 590 232 612 283 620 L470 440 C400 400 300 330 240 292 Z"/><path fill="url(#clw)" d="M283 38 L545 36 C585 36 615 60 640 112 C610 168 568 214 520 214 L470 212 Z"/><path fill="url(#clw)" d="M283 620 L545 620 C585 620 615 596 640 528 C610 472 568 438 520 438 L470 440 Z"/><path fill="url(#clw)" d="M150 108 C90 170 46 245 46 330 C46 420 90 500 155 556 C136 520 128 480 130 440 C150 400 200 350 240 292 C222 214 188 150 150 108 Z"/> </svg></span></div><h1 class="g-h">Your whole business,<br>in one calm place.</h1><p class="g-p">Chats, customers, orders and payments — private to you.</p>${g.msg ? `<p class="g-note">${esc(g.msg)}</p>` : ''}
    <div class="g-roles"><button class="g-role" data-act="gStart" data-arg="owner"><span class="gr-ic">${I('home', 20)}</span><b>I own a business</b><span>Set up Cliently for my business</span>${I('chev', 16, 2.4)}</button>
    <button class="g-role" data-act="gStart" data-arg="team"><span class="gr-ic">${I('team', 20)}</span><b>I’m a team member</b><span>My owner gave me a key</span>${I('chev', 16, 2.4)}</button></div>
    <div class="g-links"><button class="lnk" data-act="gStart" data-arg="login">I already have an account · <b>Log in</b></button><button class="lnk dim" data-act="gDemo">Explore with sample data first</button></div>`, true);
  if (s === 'phone') return shell(`${gBack('welcome')}<h2 class="g-h2">${g.mode === 'login' ? 'Log in' : g.mode === 'recover' ? 'Reset your password' : 'Your mobile number'}</h2><p class="g-p">${g.mode === 'team' ? 'Use the same number your owner typed when making your key.' : g.mode === 'login' ? 'Your login ID is your mobile number.' : g.mode === 'recover' ? 'We’ll send a code, then you’ll use your recovery code.' : 'This becomes your login ID. We send one code to check it’s you.'}</p>${phoneBox()}${g.mode === 'login' ? pwField('gPw', 'Password', 'current-password') : ''}${gErr()}${gBtn(g.mode === 'login' ? 'Log in' : 'Send code', g.mode === 'login' ? 'gLogin' : 'gSendOtp')}${g.mode === 'login' ? `<button class="lnk" data-act="gStart" data-arg="recover">Forgot password?</button>` : ''}`);
  if (s === 'otp') return shell(`${gBack(g.mode === 'login' ? 'phone' : 'phone')}<h2 class="g-h2">Enter the 6-digit code</h2><p class="g-p">Sent by SMS to <b>${esc(mask(g.phone))}</b>${g.mode === 'login' ? ' — this is a new device' : ''}.</p><div class="g-otp" role="group" aria-label="6-digit code">${[0,1,2,3,4,5].map(i => `<input inputmode="numeric" maxlength="1" autocomplete="${i ? 'off' : 'one-time-code'}" data-otp="${i}" aria-label="Digit ${i + 1}">`).join('')}</div>${gErr()}${gBtn('Verify', 'gVerify')}<button class="lnk" data-act="gResend" ${g.wait > 0 ? 'disabled' : ''} id="gResend">${g.wait > 0 ? 'Send again in ' + g.wait + 's' : 'Send the code again'}</button><p class="g-note">Prototype: the SMS appears at the top of the screen. Real SMS comes with the live server.</p>`);
  if (s === 'password') return shell(`${gBack('welcome')}<h2 class="g-h2">${g.mode === 'recover' ? 'Make a new password' : 'Make a password'}</h2><p class="g-p">It locks your data on this device. <b>We never see it and can’t reset it</b>${g.mode === 'team' ? ' — if you forget it, your owner can send you a new key' : ''}.</p>${g.mode === 'team' ? `<label class="g-fld">Your name<input id="gName" autocomplete="name" placeholder="e.g. Ravi Kumar" value="${esc(g.name || '')}"></label>` : ''}${pwField('gPw', 'Password', 'new-password')}<div class="g-meter" id="gMeter"><i></i><span>Use 8+ characters. Three words you’ll remember work well, like <b>chai-Jalandhar-2027</b>.</span></div>${pwField('gPw2', 'Type it again', 'new-password')}${g.mode !== 'recover' ? `<label class="g-agree"><input type="checkbox" id="gAgree" ${g.agree ? 'checked' : ''}><span>I’m 18 or older and I agree to the <a href="${LEGAL}terms.html" target="_blank" rel="noopener">Terms</a> and <a href="${LEGAL}privacy.html" target="_blank" rel="noopener">Privacy policy</a>.</span></label>` : ''}${gErr()}${gBtn('Continue', 'gSetPw')}`);
  if (s === 'recovery') return shell(`<h2 class="g-h2">Your recovery code</h2><p class="g-p">If you ever forget your password, this code is the <b>only way</b> back into your data. We don’t keep a copy.</p><div class="g-code" aria-label="Recovery code">${g.rec.split('-').map((x, i) => `<span><small>${i + 1}</small>${x}</span>`).join('')}</div><div class="g-row"><button class="ghost sm" data-act="gRecCopy">${I('copy', 14)} Copy</button><button class="ghost sm" data-act="gRecSave">${I('download', 14)} Download</button><button class="ghost sm" data-act="gRecPrint">${I('print', 14)} Print</button></div><label class="g-chk"><input type="checkbox" id="gSaved"> I’ve saved it somewhere safe — on paper or in a password app, not in WhatsApp</label>${gErr()}${gBtn('I saved it', 'gRecNext')}`);
  if (s === 'recconfirm') return shell(`${gBack('recovery')}<h2 class="g-h2">Quick check</h2><p class="g-p">Type <b>block ${g.ask[0] + 1}</b> and <b>block ${g.ask[1] + 1}</b> of your recovery code, so we know you have it.</p><div class="g-row2"><label class="g-fld">Block ${g.ask[0] + 1}<input id="gB1" maxlength="4" autocapitalize="characters" class="mono"></label><label class="g-fld">Block ${g.ask[1] + 1}<input id="gB2" maxlength="4" autocapitalize="characters" class="mono"></label></div>${gErr()}${gBtn('Confirm', 'gRecCheck')}`);
  if (s === 'details') return shell(`<h2 class="g-h2">About your business</h2><p class="g-p">Printed on your invoices. You can change it later.</p><label class="g-fld">Your name<input id="gName" autocomplete="name" placeholder="e.g. Amulya Papneja" value="${esc(g.name || '')}"></label><label class="g-fld">GSTIN <span class="sub">— optional, fills your details</span><div class="g-pw"><input id="gGst" class="mono" maxlength="15" placeholder="03AAFCB1234K1Z3" value="${esc(g.gstin || '')}" style="text-transform:uppercase"><button type="button" class="ghost sm" data-act="gGstFetch">Fetch</button></div></label><p class="g-hint" id="gGstMsg">${esc(g.gstMsg || '')}</p><label class="g-fld">Business name<input id="gBiz" autocomplete="organization" placeholder="e.g. Kaur Fashion House" value="${esc(g.biz || '')}"></label><label class="g-fld">City / address<input id="gAddr" autocomplete="street-address" placeholder="Shop, street, city" value="${esc(g.addr || '')}"></label>${gErr()}${gBtn('Continue', 'gDetails')}`);
  if (s === 'type') return shell(`${gBack('details')}<h2 class="g-h2">What kind of business?</h2><p class="g-p">Cliently sets its pages and words to fit.</p><div class="g-types">${Object.entries(TYPES).map(([k, t]) => `<button class="g-type ${g.type === k ? 'on' : ''}" data-act="gType" data-arg="${k}"><b>${esc(t.name)}</b><span>${esc(t.desc)}</span></button>`).join('')}</div><label class="g-chk"><input type="checkbox" id="gSample" ${g.sample ? 'checked' : ''}> Fill it with sample data so I can explore first</label>${gErr()}${gBtn('Create my business', 'gCreate')}`, true);
  if (s === 'securing') return shell(`<div class="g-secure">${['Making your private keys', 'Locking your data on this device', 'Saving the locked copy'].map((x, i) => `<div class="gs-row ${g.sDone > i ? 'done' : g.sDone === i ? 'now' : ''}"><span class="gs-ic">${g.sDone > i ? I('check', 13, 3) : g.sDone === i ? '<span class="spin"></span>' : ''}</span>${x}</div>`).join('')}</div><p class="g-p" style="text-align:center;margin-top:14px">Only you can open it.</p>`);
  if (s === 'joinkey') return shell(`<h2 class="g-h2">Enter your team key</h2><p class="g-p">Your owner sent it on WhatsApp. It looks like <b class="mono">CL-7K4P-92XM</b>.</p><label class="g-fld">Team key<input id="gKey" class="mono" maxlength="14" autocapitalize="characters" placeholder="CL-XXXX-XXXX" style="text-transform:uppercase;letter-spacing:.08em"></label>${gErr()}${gBtn('Join business', 'gJoin')}${AUTH && AUTH.memberships && AUTH.memberships.length ? `<button class="lnk" data-act="gWaitBack">Cancel</button>` : ''}`);
  if (s === 'waiting') return shell(`<div class="g-wait"><span class="pulse">${I('team', 24)}</span></div><h2 class="g-h2" style="text-align:center">Waiting for your owner</h2><p class="g-p" style="text-align:center">We told your owner you joined. As soon as they tap <b>Approve</b> on their phone, your work opens here.</p>${gErr()}${gBtn('Check again', 'gCheck')}<button class="lnk" data-act="gStart" data-arg="joinmore">Use a different key</button><button class="lnk dim" data-act="gLogout">Log out</button>`);
  if (s === 'unlock' && !g.usePw && (LS.get('session') || {}).uid && PIN.ok(LS.get('session').uid)) return shell(`<div class="g-logo"><span class="lg"><svg width="34" height="34" viewBox="33 18 620 620" aria-hidden="true"><defs><linearGradient id="clw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7E7EA"/></linearGradient><linearGradient id="clu" x1="0.2" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient><linearGradient id="cll" x1="0.6" y1="1" x2="0.2" y2="0"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient></defs><path fill="url(#clu)" d="M283 38 C232 46 186 70 150 108 C188 150 222 214 240 292 C300 262 400 228 470 212 Z"/><path fill="url(#cll)" d="M240 292 C200 350 150 400 130 440 C128 480 136 520 155 556 C188 590 232 612 283 620 L470 440 C400 400 300 330 240 292 Z"/><path fill="url(#clw)" d="M283 38 L545 36 C585 36 615 60 640 112 C610 168 568 214 520 214 L470 212 Z"/><path fill="url(#clw)" d="M283 620 L545 620 C585 620 615 596 640 528 C610 472 568 438 520 438 L470 440 Z"/><path fill="url(#clw)" d="M150 108 C90 170 46 245 46 330 C46 420 90 500 155 556 C136 520 128 480 130 440 C150 400 200 350 240 292 C222 214 188 150 150 108 Z"/> </svg></span></div><h2 class="g-h2" style="text-align:center">Welcome back</h2><p class="g-p" style="text-align:center">${esc(mask(g.phone))} · enter your PIN</p>${g.msg ? `<p class="g-note">${esc(g.msg)}</p>` : ''}<div class="g-otp g-pin" role="group" aria-label="4-digit PIN">${[0,1,2,3].map(i => `<input type="password" inputmode="numeric" maxlength="1" autocomplete="off" data-pin="${i}" aria-label="PIN digit ${i + 1}">`).join('')}</div>${gErr()}${gBtn('Unlock', 'gPin')}<div class="g-links"><button class="lnk" data-act="gUsePw">Use my password instead</button><button class="lnk dim" data-act="gLogout">Not you? Log out</button></div>`);
  if (s === 'unlock') return shell(`<div class="g-logo"><span class="lg"><svg width="34" height="34" viewBox="33 18 620 620" aria-hidden="true"><defs><linearGradient id="clw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7E7EA"/></linearGradient><linearGradient id="clu" x1="0.2" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient><linearGradient id="cll" x1="0.6" y1="1" x2="0.2" y2="0"><stop offset="0" stop-color="#D4D4D8"/><stop offset="1" stop-color="#6B6B73"/></linearGradient></defs><path fill="url(#clu)" d="M283 38 C232 46 186 70 150 108 C188 150 222 214 240 292 C300 262 400 228 470 212 Z"/><path fill="url(#cll)" d="M240 292 C200 350 150 400 130 440 C128 480 136 520 155 556 C188 590 232 612 283 620 L470 440 C400 400 300 330 240 292 Z"/><path fill="url(#clw)" d="M283 38 L545 36 C585 36 615 60 640 112 C610 168 568 214 520 214 L470 212 Z"/><path fill="url(#clw)" d="M283 620 L545 620 C585 620 615 596 640 528 C610 472 568 438 520 438 L470 440 Z"/><path fill="url(#clw)" d="M150 108 C90 170 46 245 46 330 C46 420 90 500 155 556 C136 520 128 480 130 440 C150 400 200 350 240 292 C222 214 188 150 150 108 Z"/> </svg></span></div><h2 class="g-h2" style="text-align:center">Welcome back</h2><p class="g-p" style="text-align:center">${esc(mask(g.phone))} · enter your password to unlock</p>${g.msg ? `<p class="g-note">${esc(g.msg)}</p>` : ''}${pwField('gPw', 'Password', 'current-password')}${gErr()}${gBtn('Unlock', 'gUnlock')}<div class="g-links"><button class="lnk" data-act="gStart" data-arg="recover">Forgot password?</button><button class="lnk dim" data-act="gLogout">Not you? Log out</button></div>`);
  if (s === 'reccode') return shell(`${gBack('phone')}<h2 class="g-h2">Enter your recovery code</h2><p class="g-p">The 24-character code you saved when you signed up.</p><label class="g-fld">Recovery code<input id="gRec" class="mono" autocapitalize="characters" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" style="text-transform:uppercase"></label>${gErr()}${gBtn('Continue', 'gRecUse')}`);
  return shell('');
}
let gWaitT = null;
function gate() {
  let el = $('gate'); if (!G) { if (el) el.remove(); document.body.classList.remove('gated'); return; }
  if (!el) { el = document.createElement('div'); el.id = 'gate'; document.body.appendChild(el); }
  const keep = el.dataset.step === G.step ? [...el.querySelectorAll('input[id]')].filter(i => i.type !== 'checkbox' && i.value).map(i => [i.id, i.value]) : [], foc = document.activeElement && el.contains(document.activeElement) ? document.activeElement.id : null;
  document.body.classList.add('gated'); el.innerHTML = gateHTML(); el.dataset.step = G.step;
  keep.forEach(([id, v]) => { const i = $(id); if (i && !i.value) i.value = v; }); if (foc && $(foc)) $(foc).focus();
  const ap = document.querySelector('.app'); if (ap) ap.inert = true;
  const pw = $('gPw'); if (pw && G.step === 'password') pw.addEventListener('input', () => { const m = $('gMeter'), sc = pwScore(pw.value); m.dataset.s = pw.value ? sc : ''; m.querySelector('span').innerHTML = pw.value ? `<b>${PWL[sc]}</b>${sc < 2 ? ' — make it longer, or use three words' : ''}` : 'Use 8+ characters. Three words you’ll remember work well, like <b>chai-Jalandhar-2027</b>.'; });
  const otp = [...el.querySelectorAll('[data-otp]')];
  otp.forEach((b, i) => {
    b.addEventListener('input', () => { b.value = b.value.replace(/\D/g, '').slice(-1); if (b.value && otp[i + 1]) otp[i + 1].focus(); if (otp.every(x => x.value)) ACT.gVerify(); });
    b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && otp[i - 1]) { otp[i - 1].focus(); otp[i - 1].value = ''; } });
    b.addEventListener('paste', e => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (t.length) { e.preventDefault(); t.split('').forEach((c, j) => { if (otp[j]) otp[j].value = c; }); if (t.length === 6) ACT.gVerify(); else otp[t.length].focus(); } });
  });
  const pins = [...el.querySelectorAll('[data-pin]')];
  pins.forEach((b, i) => {
    b.addEventListener('input', () => { b.value = b.value.replace(/\D/g, '').slice(-1); if (b.value && pins[i + 1]) pins[i + 1].focus(); if (pins.every(x => x.value)) ACT.gPin(); });
    b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && pins[i - 1]) { pins[i - 1].focus(); pins[i - 1].value = ''; } });
  });
  el.querySelectorAll('input').forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const b = el.querySelector('.g-cta'); if (b && !b.disabled) b.click(); } }));
  const f = el.querySelector('[data-pin="0"]') || el.querySelector('[data-otp="0"]') || el.querySelector('.g-card input:not([type=checkbox])') || el.querySelector('.g-role'); if (f) setTimeout(() => f.focus({preventScroll:true}), 30);
}
function closeGate() { G = null; gate(); const ap = document.querySelector('.app'); if (ap) ap.inert = false; lastPage = null; render(); }
const gGo = (step, extra) => { G = Object.assign(G || {}, {step, err:null, busy:false}, extra || {}); gate(); };
const gFail = e => { G.busy = false; G.err = e && e.message ? e.message : 'Something went wrong. Try again.'; gate(); };
const gPhone = () => { const v = ($('gPhone') || {}).value || ''; const d = v.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0/, ''); return /^[6-9]\d{9}$/.test(d) ? '+91' + d : null; };
function startWait() { clearInterval(gWaitT); G.wait = 30; gWaitT = setInterval(() => { if (!G) return clearInterval(gWaitT); G.wait--; const b = $('gResend'); if (b) { b.disabled = G.wait > 0; b.textContent = G.wait > 0 ? 'Send again in ' + G.wait + 's' : 'Send the code again'; } if (G.wait <= 0) clearInterval(gWaitT); }, 1000); }
async function sendCode() { const r = await Cl.sendOtp(G.phone); G.sms = r.demoSms; startWait(); return r; }

Object.assign(ACT, {
  gStart(m){ const keepPhone = G && G.phone; G = {step:'phone', mode:m === 'joinmore' ? 'join' : m, phone:keepPhone || ''}; if (m === 'joinmore') { G.step = 'joinkey'; } gate(); },
  gTo(s){ gGo(s, {sms:null}); },
  gDemo(){ G = null; gate(); const ap = document.querySelector('.app'); if (ap) ap.inert = false; S.demo = true; S.modal = {type:'onboard', pick:'store'}; lastPage = null; render(); },
  gEye(id){ const i = $(id); if (i) i.type = i.type === 'password' ? 'text' : 'password'; },
  async gSendOtp(){ const p = gPhone(); if (!p) return gFail({message:'Enter your 10-digit mobile number'}); G.phone = p; G.busy = true; G.busyText = 'Sending…'; G.err = null; gate();
    try { await sendCode(); gGo('otp'); } catch (e) { gFail(e); } },
  gResend(){ G.busy = false; sendCode().then(() => gate()).catch(gFail); },
  gFillOtp(){ const t = G.sms || ''; document.querySelectorAll('[data-otp]').forEach((b, j) => b.value = t[j] || ''); ACT.gVerify(); },
  async gVerify(){ if (G.busy) return; const code = [...document.querySelectorAll('[data-otp]')].map(b => b.value).join(''); if (code.length < 6) return gFail({message:'Enter all 6 digits'}); G.busy = true; G.busyText = 'Checking…'; gate();
    try { const r = await Cl.verifyOtp(G.phone, code); G.ticket = r.ticket; G.sms = null;
      if (G.mode === 'login') return ACT.gLogin(true);
      if (G.mode === 'recover') { const x = await Cl.recoverStart(G.phone, G.ticket); G.recTicket = x.ticket; return gGo('reccode'); }
      if (G.mode === 'owner' && r.exists) { G.mode = 'login'; return gGo('phone', {err:'This number already has a Cliently account. Log in instead.'}); }
      if (G.mode === 'team' && r.exists) { G.mode = 'login'; G.after = 'join'; return gGo('phone', {err:'You already have a Cliently account. Log in, then enter your team key.'}); }
      gGo('password'); } catch (e) { gFail(e); document.querySelectorAll('[data-otp]').forEach(b => b.value = ''); } },
  async gSetPw(){ const p = ($('gPw') || {}).value || '', p2 = ($('gPw2') || {}).value || ''; if (G.mode !== 'recover') { G.agree = !!($('gAgree') || {}).checked; if (!G.agree) return gFail({message:'Please tick the box to agree to the Terms and Privacy policy'}); } if (G.mode === 'team') { const n = tidy(($('gName') || {}).value); if (!n) return gFail({message:'Enter your name'}); G.name = n; }
    if (p.length < 8 || pwScore(p) < 2) return gFail({message:'Make the password stronger — 8+ characters, or three words'}); if (p !== p2) return gFail({message:'The two passwords don’t match'});
    G.pw = p;
    if (G.mode === 'recover') { G.rec = Vt.code(24, 4); return gGo('recovery'); }
    if (G.mode === 'owner') { G.rec = Vt.code(24, 4); return gGo('recovery'); }
    G.busy = true; G.busyText = 'Locking your account…'; gate();
    try { await makeAccount('member'); G.pw = null; gGo('joinkey'); } catch (e) { gFail(e); } },
  gRecCopy(){ try { navigator.clipboard.writeText(G.rec).then(() => toast('Recovery code copied — paste it somewhere safe'), () => toast('Copy isn’t allowed here — download it instead')); } catch (e) { toast('Copy isn’t allowed here — download it instead'); } },
  gRecSave(){ const t = `CLIENTLY RECOVERY CODE\n\nAccount: ${G.phone}\nCode: ${G.rec}\nMade: ${new Date().toLocaleString('en-IN')}\n\nKeep this safe. It is the only way back into your data if you forget your password.\nCliently does not keep a copy and cannot reset it.\n`; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], {type:'text/plain'})); a.download = 'Cliently recovery code.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Downloaded'); },
  gRecPrint(){ const w = window.open('', '_blank', 'width=520,height=420'); if (!w) return toast('Pop-up blocked — download it instead'); w.document.write(`<title>Cliently recovery code</title><body style="font-family:system-ui;padding:32px"><h2>Cliently recovery code</h2><p>Account: ${esc(G.phone)}</p><p style="font:600 22px ui-monospace,monospace;letter-spacing:.06em">${esc(G.rec)}</p><p>Keep this safe. It is the only way back into your data if you forget your password. Cliently does not keep a copy.</p><script>print()<\/script>`); w.document.close(); },
  gRecNext(){ if (!($('gSaved') || {}).checked) return gFail({message:'Tick the box once you’ve saved the code'}); const a = Vt.rnd(2); const i = a[0] % 6; let j = a[1] % 6; if (j === i) j = (i + 3) % 6; G.ask = [Math.min(i, j), Math.max(i, j)]; gGo('recconfirm'); },
  async gRecCheck(){ const g = G.rec.split('-'), b1 = Vt.normCode(($('gB1') || {}).value), b2 = Vt.normCode(($('gB2') || {}).value); if (b1 !== g[G.ask[0]] || b2 !== g[G.ask[1]]) return gFail({message:'That doesn’t match. Check the code you saved.'});
    G.busy = true; G.busyText = G.mode === 'recover' ? 'Saving your new password…' : 'Locking your account…'; gate();
    if (G.mode === 'recover') { try { await finishRecover(); } catch (e) { gFail(e); } return; }
    try { if (!AUTH) await makeAccount('owner'); G.pw = null; gGo('details', {name:G.name || ''}); } catch (e) { G.step = 'recconfirm'; gFail(e); } },
  async gGstFetch(){ const v = (($('gGst') || {}).value || '').toUpperCase().trim(); G.gstin = v; const c = gstCheck(v); if (!c) { G.gstMsg = 'Type a GSTIN first, or skip it'; return gate(); } if (!c.ok) { G.gstMsg = c.msg; return gate(); }
    G.biz = ($('gBiz') || {}).value || G.biz; G.addr = ($('gAddr') || {}).value || G.addr; if (!G.addr) G.addr = c.state; G.gstMsg = `✓ Valid GSTIN · ${c.state}. Business name lookup from GST records works once the live server is on — type it for now.`; G.name = ($('gName') || {}).value || G.name; gate(); },
  gDetails(){ const n = tidy(($('gName') || {}).value), b = tidy(($('gBiz') || {}).value), gs = (($('gGst') || {}).value || '').toUpperCase().trim(); G.name = n; G.biz = b; G.addr = tidy(($('gAddr') || {}).value); G.gstin = gs;
    if (!n) return gFail({message:'Enter your name'}); if (!b) return gFail({message:'Enter your business name'}); if (gs) { const c = gstCheck(gs); if (!c || !c.ok) return gFail({message:'GSTIN: ' + (c ? c.msg : 'check it') + ' — or leave it empty'}); }
    gGo('type', {type:G.type || 'store'}); },
  gType(k){ G.type = k; document.querySelectorAll('.g-type').forEach(b => b.classList.toggle('on', b.dataset.arg === k)); },
  async gCreate(){ G.sample = !!($('gSample') || {}).checked; G.busy = true; gate(); gGo('securing', {sDone:0});
    try {
      if (!AUTH) await makeAccount('owner');
      G.sDone = 1; gate(); await createBusinessFromGate(); G.sDone = 2; gate(); await new Promise(r => setTimeout(r, 450)); G.sDone = 3; gate(); await new Promise(r => setTimeout(r, 350));
      G.pw = null; G.rec = null; closeGate(); S.modal = {type:'onboard2', done:{}}; modal(); resetIdle(); toast('Your business is ready — locked and private');
    } catch (e) { G.step = 'type'; gFail(e); } },
  async gLogin(fromOtp){ if (!fromOtp) { const p = gPhone(); if (!p) return gFail({message:'Enter your 10-digit mobile number'}); G.phone = p; G.pw = ($('gPw') || {}).value || ''; if (!G.pw) return gFail({message:'Enter your password'}); }
    G.busy = true; G.busyText = 'Unlocking…'; G.err = null; gate();
    try { const st = await Cl.loginCheck(G.phone, devId());
      if (st.newDevice && !G.ticket) { await sendCode(); return gGo('otp'); }
      const p = await pwLogin(G.pw, G.ticket); G.ticket = null; const after = G.after; G.pw = null; await afterLogin(p.res, p.kek); if (after === 'join' && G) gGo('joinkey'); }
    catch (e) { G.ticket = null; if (e.code === 'otp-needed') { try { await sendCode(); return gGo('otp'); } catch (x) { return gFail(x); } } G.step = 'phone'; gFail(e); } },
  gUsePw(){ G.usePw = true; G.err = ''; gate(); },
  async gPin(){ if (G.busy) return; const pin = [...document.querySelectorAll('[data-pin]')].map(b => b.value).join(''); if (pin.length < 4) return gFail({message:'Enter all 4 digits'});
    const s0 = LS.get('session') || {}; G.busy = true; G.busyText = 'Unlocking…'; gate();
    try { const AKraw = await PIN.open(s0.uid, pin); let user; try { user = await Cl.me(s0.token); } catch (e) { G.usePw = true; return gFail({message:'Please enter your password this time.'}); }
      await afterLoginKey({token:s0.token, user}, AKraw); }
    catch (e) { if (e.code === 'nopin') G.usePw = true; gFail(e); document.querySelectorAll('[data-pin]').forEach(b => b.value = ''); } },
  async gUnlock(){ const pw = ($('gPw') || {}).value || ''; if (!pw) return gFail({message:'Enter your password'}); G.pw = pw; G.busy = true; G.busyText = 'Unlocking…'; gate();
    try { const p = await pwLogin(pw, null); G.pw = null; await afterLogin(p.res, p.kek); }
    catch (e) { G.pw = null; if (e.code === 'otp-needed') { G.mode = 'login'; G.pw = pw; try { await sendCode(); return gGo('otp'); } catch (x) { return gFail(x); } } gFail(e); } },
  async gRecUse(){ const code = Vt.normCode(($('gRec') || {}).value); if (code.length !== 24) return gFail({message:'The recovery code has 24 letters and numbers'}); G.busy = true; G.busyText = 'Checking…'; gate();
    try { const lg = Cl.legacyCheck ? await Cl.legacyCheck(G.phone) : null;
      if (lg && lg.rec) { const rk = await Vt.fromSecret(code, lg.rec), r = await Cl.legacyRec(G.phone, G.recTicket, rk.auth); G.AKraw = await Vt.dec(rk.kek, r.wrapRec, 'ak'); G.recTok = r.tok; return gGo('password'); }   /* demo account made before OPAQUE */
      const p = await Vt.pwProve(code, req => Cl.recLoginStart(G.phone, G.recTicket, req), (lid, fin) => Cl.recLoginFinish(G.phone, G.recTicket, lid, fin));
      if (!p) throw {message:'That recovery code doesn’t match'};
      G.AKraw = await Vt.dec(p.kek, p.res.wrapRec, 'ak'); G.recTok = p.res.tok; gGo('password'); } catch (e) { gFail(e.name === 'OperationError' ? {message:'That recovery code doesn’t match'} : e); } },
  async gJoin(){ const k = Vt.normCode(($('gKey') || {}).value).replace(/^CL/, ''); if (k.length !== 8) return gFail({message:'The key has 8 letters and numbers after CL-'}); G.busy = true; G.busyText = 'Joining…'; gate();
    try { const r = await Cl.join(AUTH.token, await Vt.sha256('CL' + k)); AUTH.memberships.push(r.bizId); gGo('waiting'); } catch (e) { gFail(e); } },
  async gCheck(){ G.busy = true; G.busyText = 'Checking…'; gate(); try { await enterBusiness(); if (G && G.step === 'waiting') { G.busy = false; G.err = 'Not approved yet. Ask your owner to open Team and tap Approve.'; gate(); } } catch (e) { gFail(e); } },
  gWaitBack(){ enterBusiness().catch(gFail); },
  async gLogout(){ const s = LS.get('session'); if (s) await Cl.logout(s.token).catch(() => {}); LS.del('session'); AUTH = null; G = {step:'welcome'}; gate(); }
});
async function finishRecover() {
  const pw = await Vt.pwRegister(G.pw, req => Cl.regStart(null, 'pw', req, G.phone, G.recTicket)), rk = await Vt.pwRegister(Vt.normCode(G.rec), req => Cl.regStart(null, 'rec', req, G.phone, G.recTicket));
  const a = {pw:pw.op, wrapPw:await Vt.enc(pw.kek, G.AKraw, 'ak'), recOp:rk.op, wrapRec:await Vt.enc(rk.kek, G.AKraw, 'ak'), dev:devId(), devName:devName()};
  const r = await Cl.recoverFinish(G.phone, G.recTicket, G.recTok, a); const AKraw = G.AKraw; G.pw = null; G.AKraw = null; G.rec = null; G.recTok = null;
  LS.set('pwAt.' + r.user.uid, Date.now()); await afterLoginKey(r, AKraw); if (AUTH) toast('New password saved. Your new recovery code is the only one that works now.');
}
function bizSwitchHTML() {
  if (!AUTH) return '';
  const L = AUTH.memberships;
  return `<div class="mh"><b>Your businesses</b><br><small>${pl(L.length, 'business', 'businesses')} · switch any time</small></div>${L.map(b => `<button class="mi" data-act="bizSwitch" data-arg="${b}">${I(b === AUTH.bizId ? 'check' : 'home', 15)}<span style="flex:1">${esc(AUTH.labels[b] || 'Business (waiting for approval)')}</span></button>`).join('')}
  <button class="mi" data-act="bizJoin">${I('plus', 15)}Join with a team key</button>${AUTH.kind === 'owner' ? `<button class="mi" data-act="bizNew">${I('plus', 15)}Create another business</button>` : `<button class="mi" data-act="bizOwn">${I('plus', 15)}Start my own business</button>`}`;
}
Object.assign(ACT, {
  bizMenu(){ if (!AUTH) return; S.menu = S.menu === 'biz' ? null : 'biz'; chrome(); },
  async bizSwitch(b){ S.menu = null; if (b === AUTH.bizId) return chrome(); await syncNow(); try { await openBusiness(b); lastPage = null; S.page = 'home'; render(); toast('Switched to ' + (AUTH.labels[b] || 'business')); } catch (e) { toast(e.code === 'perm' ? 'Still waiting for the owner to approve you there' : e.message); } },
  bizJoin(){ S.menu = null; syncNow(); G = {step:'joinkey', mode:'join'}; gate(); },
  bizNew(){ S.menu = null; syncNow(); G = {step:'details', mode:'owner', name:AUTH.name}; gate(); },
  /* a team member who wants their own business: first they get a recovery code (an owner must have one), then the
     business is made — same account, same password, and they stay in the team they work for */
  ownNext(){ S.modal = null; modal(); ACT.bizNew(); },
  bizOwn(){ S.menu = null; S.modal = {type:'recNew', own:true}; modal(); }
});
const LOGT = {call:['Call', 'call', 'Who did you call?'], visit:['Visit', 'pin', 'Where did you go?'], order:['Order taken', 'orders', 'Who ordered?'], pay:['Payment collected', 'pay', 'Who paid?'], note:['Note', 'edit', 'What happened?']};
const myLog = () => (S.my && S.my.log) || [];
function daySummary(log) { const c = k => log.filter(x => x.t === k), sum = k => c(k).reduce((a, x) => a + (+x.amt || 0), 0); return {calls:c('call').length, visits:c('visit').length, orders:c('order').length, orderAmt:sum('order'), pays:c('pay').length, payAmt:sum('pay'), done:log.filter(x => x.t === 'auto').length, notes:c('note').length, photos:log.filter(x => x.photo).length}; }
const sumChips = s => [[s.calls, 'call', 'calls'], [s.visits, 'visit', 'visits'], [s.orders, 'order', 'orders', s.orderAmt], [s.pays, 'payment', 'payments', s.payAmt], [s.done, 'task done in Cliently', 'tasks done in Cliently']].filter(x => x[0]).map(x => `<span class="chip neu">${pl(x[0], x[1], x[2])}${x[3] ? ' · ' + inr(x[3]) : ''}</span>`).join('') || '<span class="sub">Nothing logged yet</span>';
V.myday = () => {
  const my = S.my || {log:[]}, L = myLog(), sm = daySummary(L), ri = ROLEINFO()[ROLE()] || {n:'Team'}, nm = AUTH ? AUTH.name.split(' ')[0] : (S.viewAs ? (S.viewName || 'Anjali') : 'there');
  const tasks = myTasks().filter(t => t.due === 'today' || t.due === 'overdue');
  const h = new Date().getHours(), greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return `<section class="card hero${R(0)}" style="display:block;padding:24px"><div class="hd" style="flex-wrap:wrap;gap:14px;align-items:flex-start"><div><div class="lbl">${esc(ri.n)} · ${esc((AUTH && AUTH.labels[AUTH.bizId]) || (S.profile && S.profile.name) || 'Your business')}</div><h2 style="font-size:28px;letter-spacing:-.03em;margin-top:6px">${greet}, ${esc(nm)}</h2><p class="sub" style="margin:6px 0 0">${my.started ? `Day started at ${hm(my.started)}` : 'Tap Start day when you begin work.'}${my.sent ? ` · Report sent at ${hm(my.sent)}` : ''}</p></div>
  ${my.started ? (my.sent ? `<button class="ghost" data-act="dayReport">${I('check', 15, 2.6)} Report sent · update</button>` : `<button class="btn" data-act="dayReport">${I('send', 15)} Send today’s report</button>`) : `<button class="btn" data-act="dayStart">${I('play', 15)} Start day</button>`}</div>
  <div class="attrow">${attHTML(my, true)}<span class="sub" style="font-size:12px">${I('lock', 12)} Location is taken only when you tap — never tracked during the day.</span></div>
  <div class="logbtns">${Object.entries(LOGT).map(([k, x]) => `<button class="logbtn" data-act="logAdd" data-arg="${k}">${I(x[1], 20)}<span>${x[0]}</span></button>`).join('')}<button class="logbtn" data-act="logAdd" data-arg="photo">${I('camera', 20)}<span>Photo</span></button></div></section>
  <div class="row2" style="align-items:flex-start">
  <section class="card pad${R(80)}" style="flex:3 1 420px;display:flex;flex-direction:column;gap:10px"><div class="hd"><h2>Today</h2><span class="sub">${pl(L.length, 'entry', 'entries')}</span></div><div style="display:flex;gap:6px;flex-wrap:wrap">${sumChips(sm)}</div>
  ${L.length ? `<div class="dtl">${[...L].reverse().map(x => `<div class="tl-row"><span class="tl-t">${hm(x.at)}</span><span class="tl-ic">${I(x.t === 'auto' ? 'check' : (LOGT[x.t] || ['', 'camera'])[1], 14)}</span><div style="flex:1;min-width:0"><b>${esc(x.t === 'auto' ? x.text : (LOGT[x.t] || ['Photo'])[0] + (x.who ? ' · ' + x.who : ''))}</b>${x.amt ? ` <span class="chip ok">${inr(x.amt)}</span>` : ''}${x.text && x.t !== 'auto' ? `<p class="sub" style="margin:3px 0 0">${esc(x.text)}</p>` : ''}${x.photo ? `<img class="tl-ph" src="${x.photo}" alt="Photo from ${hm(x.at)}">` : ''}</div>${x.t !== 'auto' && !my.sent ? `<button class="ib" data-act="logDel" data-arg="${esc(x.id)}" aria-label="Delete entry">${I('x', 14)}</button>` : ''}</div>`).join('')}</div>` : `<div class="empty" style="padding:26px 10px">Tap a button above whenever you finish something. Work you do in Cliently is added by itself.</div>`}</section>
  <section class="card pad${R(140)}" style="flex:2 1 300px;display:flex;flex-direction:column;gap:10px"><div class="hd"><h2>Your follow-ups</h2><button class="ghost sm" data-go="today">All</button></div>${tasks.length ? tasks.slice(0, 6).map(t => `<label class="hd" style="gap:10px;font-size:13.5px;justify-content:flex-start;cursor:pointer"><input type="checkbox" data-act="taskTick" data-arg="${esc(t.id)}" ${t.done ? 'checked' : ''}><span style="${t.done ? 'text-decoration:line-through;color:var(--dim)' : ''}">${esc(t.title)}</span></label>`).join('') : '<p class="sub" style="margin:0">Nothing due today.</p>'}</section></div>
  <p class="note">Your report is locked on your phone for your owner only — the server can’t read it.</p>`;
};
function logPush(e) { if (!S.my || S.my.day !== today()) S.my = {day:today(), started:null, log:[], sent:null}; if (!S.my.started) S.my.started = Date.now(); S.my.log.push(Object.assign({id:'l' + Date.now() + Math.random().toString(36).slice(2, 5), at:Date.now()}, e)); if (S.my.log.length > 300) S.my.log = S.my.log.slice(-300); }
async function shrinkPhoto(file) { const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); const k = Math.min(1, 720 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); return c.toDataURL('image/jpeg', .72); }
Object.assign(ACT, {
  dayStart(){ if (!S.my || S.my.day !== today()) S.my = {day:today(), log:[], sent:null}; S.my.started = Date.now(); soft(); toast('Day started at ' + hm(S.my.started)); },
  logAdd(k){ S.modal = {type:'logAdd', kind:k}; modal(); },
  async logSave(){ const m = S.modal, who = tidy(($('lgWho') || {}).value), amt = parseFloat((($('lgAmt') || {}).value || '').replace(/[^\d.]/g, '')) || 0, text = tidy(($('lgText') || {}).value), f = ($('lgPhoto') || {}).files;
    if (m.kind === 'photo' && !(f && f[0])) return toast('Pick or take a photo'); if (m.kind !== 'photo' && !who && !text) return toast('Add a name or a short note');
    let photo = null; if (f && f[0]) { try { photo = await shrinkPhoto(f[0]); } catch (e) { return toast('That photo couldn’t be read'); } }
    logPush({t:m.kind === 'photo' ? 'note' : m.kind, who, amt:['order', 'pay'].includes(m.kind) ? amt : 0, text:text.slice(0, 400), photo}); S.modal = null; modal(); soft(); skipLog = true; toast((LOGT[m.kind] || ['Photo'])[0] + ' saved'); skipLog = false; },
  logDel(id){ if (!S.my) return; S.my.log = S.my.log.filter(x => x.id !== id); soft(); },
  taskTick(id){ const t = S.tasks.find(x => x.id === id); if (t) { t.done = !t.done; if (t.done) logPush({t:'auto', text:'Done: ' + t.title}); soft(); } },
  dayReport(){ S.modal = {type:'dayReport'}; modal(); },
  async daySend(){ const note = tidy(($('rpNote') || {}).value), issue = tidy(($('rpIssue') || {}).value); S.my.note = note; S.my.issue = issue; S.my.sent = Date.now();
    const rep = {name:AUTH ? AUTH.name : (S.viewName || 'Anjali'), role:ROLE(), day:S.my.day, started:S.my.started, sent:S.my.sent, log:S.my.log, note, issue, sum:daySummary(S.my.log), inAt:S.my.inAt || null, inLoc:S.my.inLoc || null, outAt:S.my.outAt || null, outLoc:S.my.outLoc || null};
    if (AUTH && AUTH.ownerPub && !isOwner()) { try { const sealed = await Vt.seal(AUTH.ownerPub, Vt.te.encode(JSON.stringify(rep)), 'report:' + AUTH.bizId); await Cl.sendReport(AUTH.token, AUTH.bizId, S.my.day, sealed); } catch (e) { S.my.sent = null; return toast('Couldn’t send — check the internet and try again'); } }
    S.modal = null; modal(); soft(); toast('Report sent to your owner'); }
});
const SAMPLE_REPORTS = () => { const d = new Date(); d.setHours(9, 40, 0, 0); const t = n => d.getTime() + n * 6e4;
  const cn = i => ((S.customers || [])[i] || {}).name || ['Simran Kaur', 'Neha Arora', 'Meera Iyer', 'Rohit Mehta', 'Aman Traders'][i], it = ((S.products || [])[0] || {}).name || 'the best-seller', store = S.biz === 'store', truck = ['whole', 'mfg'].includes(S.biz), od = (S.orders || []).slice(0, 2).map(o => o.id);
  return [{name:'Anjali', role:'sales', started:t(0), sent:t(520), note:store ? `Closed 2 COD orders after calls. ${cn(0).split(' ')[0]} wants ${it} restocked.` : `Followed up with ${cn(0)} and ${cn(2)}. ${cn(1)} said yes — moving ahead this week.`, issue:'', log:[{t:'call', who:cn(0), at:t(40)}, {t:'call', who:cn(1), at:t(75)}, {t:'order', who:cn(1), amt:store ? 2097 : 48500, at:t(80)}, {t:'call', who:cn(2), at:t(130)}, {t:'auto', text:'Sent price list to ' + cn(3), at:t(200)}, {t:'order', who:cn(3), amt:store ? 1199 : 23600, at:t(310)}, {t:'auto', text:store ? 'Done: Reply to 3 Instagram DMs' : 'Done: Reply to 3 WhatsApp enquiries', at:t(400)}]},
    {name:'Ravi', role:'dispatch', started:t(-25), sent:null, note:'', issue:'', log:truck ? [{t:'auto', text:`Sent ${od.join(', ') || '2 orders'} by own truck · LR 4471`, at:t(60)}, {t:'visit', who:'Transport Nagar', text:'Loaded 3 tonnes, e-way bill made', at:t(150)}, {t:'pay', who:cn(4), amt:20000, text:'Cash, receipt given', at:t(260)}, {t:'note', text:'Need 2 loading helpers tomorrow', at:t(270)}] : [{t:'auto', text:`Dispatched ${od.join(', ') || '2 orders'} with Delhivery`, at:t(60)}, {t:'visit', who:'Delhivery hub, Focal Point', text:'Dropped 6 parcels', at:t(150)}, {t:'pay', who:cn(4), amt:20000, text:'Cash, receipt given', at:t(260)}, {t:'note', text:'Packing tape low — need 2 rolls', at:t(270)}]},
    {name:'Karan', role:'billing', started:null, sent:null, note:'', issue:'', log:[]}].map(r => Object.assign(r, {sum:daySummary(r.log)})); };
function reportCard(r) {
  const st = r.sent ? `<span class="chip ok">${I('check', 11, 3)} Sent ${hm(r.sent)}</span>` : r.started ? `<span class="chip warn">Working · since ${hm(r.started)}</span>` : '<span class="chip neu">Not started</span>';
  const ri = ROLEINFO()[r.role] || {n:r.role};
  return `<section class="card pad rep" style="display:flex;flex-direction:column;gap:10px"><div class="hd" style="align-items:flex-start"><div style="display:flex;gap:10px;align-items:center"><span class="av" style="background:#1E2430;color:#93C5FD">${esc(initials(r.name))}</span><div><b>${esc(r.name)}</b><div class="sub" style="font-size:12.5px">${esc(ri.n)}</div></div></div>${st}</div>
  ${r.inAt ? attHTML(r, false) : ''}<div style="display:flex;gap:6px;flex-wrap:wrap">${sumChips(r.sum)}</div>
  ${r.note ? `<p style="margin:0;font-size:13.5px">“${esc(r.note)}”</p>` : ''}${r.issue ? `<p class="tipbar warnb" style="margin:0;padding:8px 10px;border-radius:10px;font-size:13px">${I('info', 14)} ${esc(r.issue)}</p>` : ''}
  ${r.log.length ? `<details class="rep-d"><summary>See the day (${pl(r.log.length, 'entry', 'entries')})</summary><div class="dtl">${r.log.map(x => `<div class="tl-row"><span class="tl-t">${hm(x.at)}</span><span class="tl-ic">${I(x.t === 'auto' ? 'check' : (LOGT[x.t] || ['', 'edit'])[1], 13)}</span><div style="flex:1;min-width:0"><b>${esc(x.t === 'auto' ? x.text : (LOGT[x.t] || ['Note'])[0] + (x.who ? ' · ' + x.who : ''))}</b>${x.amt ? ` <span class="chip ok">${inr(x.amt)}</span>` : ''}${x.text && x.t !== 'auto' ? `<p class="sub" style="margin:2px 0 0">${esc(x.text)}</p>` : ''}${x.photo ? `<img class="tl-ph" src="${x.photo}" alt="">` : ''}</div></div>`).join('')}</div></details>` : ''}</section>`;
}
async function loadTeam() {
  if (!AUTH || !isOwner()) return;
  try {
    const ms = await Cl.members(AUTH.token, AUTH.bizId), inv = S.invitesMeta || [];
    S.members = ms.map(m => Object.assign(m, {name:m.me ? AUTH.name : ((inv.find(i => i.phone === m.phone) || {}).name || mask(m.phone))}));
    const reps = await Cl.reports(AUTH.token, AUTH.bizId), out = [];
    for (const r of reps) { try { out.push(Object.assign(JSON.parse(Vt.td.decode(await Vt.open(AUTH.idPriv, r.sealed, 'report:' + AUTH.bizId))), {uid:r.uid})); } catch (e) {} }
    S.reportsIn = out;
  } catch (e) { toast(e.message); }
}
V.team = () => {
  if (S.ttab === undefined) S.ttab = 'reports';
  const tab = S.ttab, demo = !AUTH, day = S.repDay || today();
  if (!demo && !S.members) { loadTeam().then(() => { if (S.page === 'team') soft(); }); }
  const members = demo ? [{name:'You', role:'owner', status:'active', me:true, phone:'+919876500000'}, {name:'Anjali', role:'sales', status:'active', phone:'+919814200011'}, {name:'Ravi', role:'dispatch', status:'active', phone:'+919814200022'}, {name:'Karan', role:'billing', status:'active', phone:'+919814200033'}].concat(S.demoPending || []) : (S.members || []);
  const pending = members.filter(m => m.status === 'pending'), active = members.filter(m => m.status === 'active');
  let reps = demo ? SAMPLE_REPORTS() : (S.reportsIn || []).filter(r => r.day === day).map(r => Object.assign(r, {sum:r.sum || daySummary(r.log || [])}));
  if (!demo) active.filter(m => !m.me && !reps.some(r => r.uid === m.uid)).forEach(m => reps.push({name:m.name, role:m.role, started:null, sent:null, log:[], sum:daySummary([]), note:''}));
  const tabs = `<div class="tabs" role="tablist">${[['reports', 'Day reports'], ['members', 'Members' + (pending.length ? ' · ' + pending.length + ' waiting' : '')], ['board', 'Leaderboard']].map(([k, l]) => `<button class="tab ${tab === k ? 'on' : ''}" role="tab" aria-selected="${tab === k}" data-act="ttab" data-arg="${k}">${esc(l)}</button>`).join('')}</div>`;
  const head = `<div class="hd" style="flex-wrap:wrap;gap:10px;margin-bottom:14px">${tabs}<div style="display:flex;gap:8px;flex-wrap:wrap">${demo ? '<button class="ghost sm" data-act="viewAs" data-arg="sales">See what a worker sees</button>' : ''}<button class="btn sm" data-act="invite">${I('plus', 14)} Invite member</button></div></div>`;
  if (pending.length && tab !== 'members') { }
  if (AUTH && pending.some(m => m.pub && !m.fp)) Promise.all(pending.filter(m => m.pub && !m.fp).map(async m => { m.fp = await safetyNo(m.pub); })).then(() => { if (S.page === 'team') soft(); }).catch(() => {});
  const pend = (S.needRotate && isOwner() ? `<section class="card pad${R(0)}" style="border-color:#3A2020;display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:14px"><div style="flex:1;min-width:220px"><b>Locks not changed yet</b><div class="sub">Someone was removed but the locks could not be changed. Until they are, their old key could open data saved before.</div></div><button class="btn sm" data-act="rotateNow">${I('lock', 14)} Change locks now</button></section>` : '') + (pending.length ? `<section class="card pad${R(0)}" style="border-color:#3A3320;display:flex;flex-direction:column;gap:10px;margin-bottom:14px"><div class="hd"><h2>${pl(pending.length, 'person wants', 'people want')} to join</h2><span class="chip warn">Needs you</span></div>${pending.map(m => `<div class="hd" style="gap:10px;flex-wrap:wrap"><div><b>${esc(m.name)}</b> <span class="sub">· ${esc(mask(m.phone))} · ${esc((ROLEINFO()[m.role] || {n:m.role}).n)}</span>${m.fp ? `<div class="sub" style="font-size:12px">Safety number <b style="letter-spacing:.04em">${esc(m.fp)}</b> — it should match the one on their phone (Security page)</div>` : ''}</div><div style="display:flex;gap:8px"><button class="ghost sm" data-act="memDecline" data-arg="${m.uid || m.phone}">Decline</button><button class="btn sm" data-act="memApprove" data-arg="${m.uid || m.phone}">Approve</button></div></div>`).join('')}<p class="note" style="margin:0">Approve only people you invited. Approving gives them the keys for their role — from your phone, not the server.</p></section>` : '');
  if (tab === 'members') return head + pend + `<section class="card pad${R(60)}" style="display:flex;flex-direction:column;gap:4px"><div class="hd" style="margin-bottom:8px"><h2>Your team</h2><span class="sub">${pl(active.length, 'person', 'people')}</span></div>${active.map(m => `<div class="hd mem" style="gap:10px;padding:10px 0;border-top:1px solid #1C1C21"><div style="display:flex;gap:10px;align-items:center;min-width:0"><span class="av" style="background:#1E1E23;color:#D4D4D8">${esc(initials(m.name))}</span><div style="min-width:0"><b>${esc(m.name)}${m.me ? ' (you)' : ''}</b><div class="sub" style="font-size:12.5px">${esc(mask(m.phone))}</div></div></div><div style="display:flex;gap:8px;align-items:center"><span class="chip ${m.role === 'owner' ? 'ok' : 'neu'}">${esc(m.role === 'owner' ? 'Owner' : (ROLEINFO()[m.role] || {n:m.role}).n)}</span>${m.me ? '' : `<button class="ghost sm" data-act="memRemove" data-arg="${m.uid || m.phone}">Remove</button>`}</div></div>`).join('')}</section>
    <section class="card pad${R(120)}" style="display:flex;flex-direction:column;gap:10px;margin-top:14px"><h2>Who can see what</h2><div class="scroll"><table style="min-width:420px"><thead><tr><th>Role</th><th>Can see</th><th>Can’t see</th></tr></thead><tbody>${Object.values(ROLEINFO()).map(r => `<tr><td><b>${esc(r.n)}</b></td><td>${esc(r.d)}</td><td class="sub">${esc(r.no)}</td></tr>`).join('')}</tbody></table></div><p class="note" style="margin:0">Each part of your data has its own lock. A role only gets the keys for its part, so a Dispatch login can’t open your invoices even with tricks.</p></section>`;
  if (tab === 'board') { const tm = [...S.team].sort((a, b) => b.revenue / (b.target || 1) - a.revenue / (a.target || 1)); return head + `<section class="card pad${R(0)}"><div class="hd"><h2>Leaderboard · December</h2><span class="chip neu">Resets monthly</span></div>${tm.map((m, i) => { const p = m.target ? Math.round(m.revenue / m.target * 100) : 0; return `<div class="lb"><span class="medal">${i + 1}</span><span class="av" style="${avS(m.av)}">${esc(m.ini)}</span><div style="flex:1;min-width:0"><div class="hd"><b style="font-size:14px">${esc(m.name)} <span class="sub" style="font-weight:400">· ${esc(m.role)}</span></b><b>${lakh(m.revenue)}</b></div><div class="bar" style="margin:7px 0"><i style="width:${Math.min(100, p)}%"></i></div><div class="hd sub"><span>${p}% of ${lakh(m.target)}</span><span>${m.chats} chats · ${m.calls} calls · ${m.won} won</span></div></div></div>`; }).join('')}</section>`; }
  const sent = reps.filter(r => r.sent).length;
  return head + pend + `<div class="hd" style="margin-bottom:10px;flex-wrap:wrap;gap:8px"><div class="tabs">${[[today(), 'Today'], [dayBack(1), 'Yesterday']].map(([d, l]) => `<button class="tab ${day === d ? 'on' : ''}" data-act="repDay" data-arg="${d}">${l}</button>`).join('')}</div><span class="sub">${sent} of ${pl(reps.length, 'report', 'reports')} sent</span></div>
  ${reps.length ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:14px">${reps.map(reportCard).join('')}</div>` : `<section class="card pad" style="text-align:center;padding:40px 20px"><h2>${pending.length ? 'Approve your new member above' : 'No team yet'}</h2><p class="sub">Invite your staff. Each one gets a simple “My day” screen and sends you a report in one tap.</p><button class="btn" data-act="invite">${I('plus', 14)} Invite member</button></section>`}
  <p class="note">${demo ? 'Sample reports. ' : ''}Reports are locked on each worker’s phone for you only — the server and Cliently can’t read them.</p>`;
};
function inviteHTML(m) {
  const R0 = ROLEINFO();
  if (m.stage === 'done') { const msg = `Hi ${m.name.split(' ')[0]}, join our team on Cliently.\n\n1. Open Cliently and tap “I’m a team member”\n2. Use this number: ${mask(m.phone)}\n3. Enter this key: ${m.key}\n\nThe key works once, for 48 hours.`;
    return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Invite ready" style="width:min(480px,100%)"><div style="padding:24px;display:flex;flex-direction:column;gap:14px;text-align:center"><span class="okring" style="margin:0 auto">${I('check', 26, 3)}</span><h2 style="font-size:20px">Send this key to ${esc(m.name)}</h2><div class="g-key mono">${esc(m.key)}</div><p class="sub" style="margin:0;font-size:13px">Works once · for 48 hours · only on ${esc(mask(m.phone))}. When ${esc(m.name.split(' ')[0])} joins, you’ll get an <b>Approve</b> button here.</p>
      <div style="display:flex;flex-direction:column;gap:8px"><a class="btn" style="justify-content:center" target="_blank" rel="noopener" href="https://wa.me/${m.phone.replace('+', '')}?text=${encodeURIComponent(msg)}">${I('wa', 16)} Send on WhatsApp</a><div style="display:flex;gap:8px"><button class="ghost" style="flex:1" data-act="invCopy" data-arg="key">${I('copy', 14)} Copy key</button><button class="ghost" style="flex:1" data-act="invCopy" data-arg="msg">${I('copy', 14)} Copy message</button></div></div>${!AUTH ? '<p class="note" style="margin:0">Sample mode: this key isn’t saved anywhere. Create your free account to invite for real.</p>' : ''}</div><div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Done</button></div></div></div>`; }
  return `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="Invite a team member" style="width:min(520px,100%)"><div style="padding:22px 22px 8px;display:flex;flex-direction:column;gap:14px"><div><h2 style="font-size:20px">Invite a team member</h2><p class="sub" style="margin:4px 0 0;font-size:13px">They get their own login and only see their part.</p></div>
    <div class="g-row2"><label class="fld">Name<input class="inp" id="ivName" placeholder="e.g. Ravi Kumar" value="${esc(m.name || '')}"></label><label class="fld">Mobile number<div class="g-phone sm"><span>+91</span><input id="ivPhone" inputmode="numeric" maxlength="16" placeholder="98765 43210" value="${esc((m.phone || '').replace('+91', ''))}"></div></label></div>
    <div class="fld">What will they do?<div class="rolecards">${Object.entries(R0).map(([k, r]) => `<button class="rolecard ${m.role === k ? 'on' : ''}" data-act="ivRole" data-arg="${k}" aria-pressed="${m.role === k}"><span class="rc-dot"></span><b>${esc(r.n)}</b><span>${esc(r.d)}</span><small>${esc(r.no)}</small></button>`).join('')}</div></div>
    </div><div class="df"><button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Cancel</button><button class="btn" style="flex:2" data-act="ivMake" ${m.busy ? 'disabled' : ''}>${m.busy ? '<span class="spin"></span> Making key…' : 'Make invite key'}</button></div></div></div>`;
}
Object.assign(ACT, {
  ttab(k){ S.ttab = k; soft(); },
  repDay(d){ S.repDay = d; soft(); },
  invite(){ lastFocus = document.activeElement; S.modal = {type:'invite', role:'sales'}; modal(); },
  ivRole(k){ S.modal.role = k; S.modal.name = ($('ivName') || {}).value; S.modal.phone = '+91' + (($('ivPhone') || {}).value || '').replace(/\D/g, ''); modal(); },
  async ivMake(){ const m = S.modal, name = tidy(($('ivName') || {}).value), d = (($('ivPhone') || {}).value || '').replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!name) return toast('Enter their name'); if (!/^[6-9]\d{9}$/.test(d)) return toast('Enter their 10-digit mobile number'); if (!m.role) return toast('Pick what they will do');
    m.name = name; m.phone = '+91' + d; const k = Vt.code(8); m.key = 'CL-' + k.slice(0, 4) + '-' + k.slice(4);
    if (AUTH) { if (!isOwner()) return toast('Only the owner can invite'); m.busy = true; modal(); try { await Cl.createInvite(AUTH.token, AUTH.bizId, await Vt.sha256('CL' + k), m.role, m.phone); S.invitesMeta = (S.invitesMeta || []).filter(x => x.phone !== m.phone).concat([{name, phone:m.phone, role:m.role, at:Date.now()}]); scheduleSync(); } catch (e) { m.busy = false; modal(); return toast(e.message); } }
    else { S.demoPending = (S.demoPending || []).concat([{name, phone:m.phone, role:m.role, status:'pending'}]); }
    m.busy = false; m.stage = 'done'; modal(); },
  invCopy(w){ const m = S.modal, msg = `Hi ${m.name.split(' ')[0]}, join our team on Cliently.\n\n1. Open Cliently and tap “I’m a team member”\n2. Use this number: ${mask(m.phone)}\n3. Enter this key: ${m.key}\n\nThe key works once, for 48 hours.`; try { navigator.clipboard.writeText(w === 'key' ? m.key : msg).then(() => toast(w === 'key' ? 'Key copied' : 'Message copied'), () => toast('Copy isn’t allowed here')); } catch (e) { toast('Copy isn’t allowed here'); } },
  async memApprove(id){ if (!AUTH) { const p = (S.demoPending || []).find(x => x.phone === id); if (p) p.status = 'active'; soft(); return toast('Approved (sample)'); }
    const m = (S.members || []).find(x => x.uid === id); if (!m) return; try { const keys = {}; for (const k of Cl.ROLES[m.role].filter(k => AUTH.raw[k])) keys[k] = await Vt.seal(m.pub, AUTH.raw[k], 'key:' + k); await Cl.approve(AUTH.token, AUTH.bizId, m.uid, keys, AUTH.keyGen || 0); await loadTeam(); soft(); toast(m.name + ' can start work now'); } catch (e) { toast(e.message); } },
  memDecline(id){ ACT.memRemove(id, true); },
  memRemove(id, pendingOnly){ if (!AUTH) { S.demoPending = (S.demoPending || []).filter(x => x.phone !== id); soft(); return toast('Removed (sample)'); }
    const m = (S.members || []).find(x => x.uid === id); if (!m) return;
    ask(pendingOnly ? `Decline ${m.name}?` : `Remove ${m.name}?`, pendingOnly ? 'They won’t get access. You can invite them again later.' : `${m.name} is logged out of this business at once. Cliently then changes all the locks on your phone, so their old key opens nothing — even data they saw before stays only in their memory.`, pendingOnly ? 'Decline' : 'Remove and change locks', async () => {
      try { await Cl.decline(AUTH.token, AUTH.bizId, m.uid); } catch (e) { return toast(e.message); }
      if (!pendingOnly) { try { await rotateKeys(); } catch (e) { S.needRotate = true; scheduleSync(); await loadTeam().catch(() => {}); soft(); return toast(m.name + ' removed — but the locks could not be changed yet. Tap “Change locks now” on the Team page.'); } }
      await loadTeam(); soft(); toast(pendingOnly ? 'Declined' : m.name + ' removed · all locks changed'); }, true); },
  async rotateNow(){ try { await rotateKeys(); await loadTeam().catch(() => {}); soft(); toast('All locks changed'); } catch (e) { toast(e.message || 'Could not change the locks — try again'); } },
  viewAs(r){ S.viewAs = r; S.page = 'home'; const sr = SAMPLE_REPORTS().find(x => x.role === r) || SAMPLE_REPORTS()[0]; S.viewName = sr.name; S.my = {day:today(), started:Date.now() - 2 * 36e5, log:sr.log.slice(0, 3), sent:null}; lastPage = null; render(); toast('Showing what a worker sees — tap “Back to owner view” to return'); },
  viewOwner(){ S.viewAs = null; S.page = 'team'; lastPage = null; render(); }
});
async function rotateKeys() {
  clearTimeout(syncT); await pullInbox().catch(() => {}); await syncNow(); const ms = await Cl.members(AUTH.token, AUTH.bizId), raw = {}, keys = {};
  for (const k of Object.keys(SECTIONS)) { raw[k] = Vt.newKey(); keys[k] = await Vt.aes(raw[k]); }
  const mk = {}; for (const m of ms.filter(x => x.status === 'active')) { mk[m.uid] = {}; for (const k of Cl.ROLES[m.role]) mk[m.uid][k] = await Vt.seal(m.pub, raw[k], 'key:' + k); }
  const vers = Object.assign({}, AUTH.versions), blobs = {}; for (const k of Object.keys(SECTIONS)) blobs[k] = await Vt.encJSON(keys[k], rmFresh(secData(k)), secAad(k, (vers[k] ?? 0) + 1));
  const bp = await Vt.genPair(), pub = await Vt.pubJwk(bp), privBox = await Vt.enc(keys.sales, await Vt.exportPriv(bp), 'bizpriv');
  let privBoxPrev = null; try { if (AUTH.privBoxNow && AUTH.keys.sales) privBoxPrev = await Vt.enc(keys.sales, await Vt.dec(AUTH.keys.sales, AUTH.privBoxNow, 'bizpriv'), 'bizpriv-prev'); } catch (e) {}
  await Cl.rotate(AUTH.token, AUTH.bizId, mk, blobs, privBox, pub, vers, privBoxPrev); S.needRotate = false; await openBusiness(AUTH.bizId); S.needRotate = false; scheduleSync();
  await pullInbox().catch(() => {});   /* anything that arrived during the change is opened with the previous key */
}
V.security = () => {
  if (!AUTH) return `<section class="card pad${R(0)}" style="display:flex;flex-direction:column;gap:12px;align-items:flex-start"><span class="okring">${I('lock', 24, 2.4)}</span><h2 style="font-size:22px">Your account and privacy</h2><p class="sub" style="margin:0;max-width:560px">You’re exploring with sample data. Create a free account to lock your data with your own password — Cliently’s staff and servers can’t read it.</p><button class="btn" data-act="toAccount">Create my free account</button></section>`;
  if (!S.myFp && AUTH.idPub) safetyNo(AUTH.idPub).then(f => { S.myFp = f; const el = $('myFp'); if (el) el.textContent = f; }).catch(() => {});
  if (!S.devs) Cl.devices(AUTH.token).then(d => { S.devs = d; if (S.page === 'security') soft(); }).catch(() => {});
  const al = LS.get('autolock') || 20, own = AUTH.kind === 'owner';
  return `<section class="card pad sec-hero${R(0)}"><span class="okring">${I('lock', 24, 2.4)}</span><div style="flex:1;min-width:240px"><h2 style="font-size:20px">Your business data is locked with your password</h2><p class="sub" style="margin:4px 0 0">Customers, chats, orders and bills are locked on this device before they’re saved — Cliently’s servers hold them only scrambled. Your login, plan and bill details, complaints and security records are kept readable so we can help you. The assistant, when you switch it on, sends the rows a question needs.</p></div><button class="ghost" data-act="serverView">${I('eye', 15)} See what the server sees</button></section>
  <div class="row2" style="align-items:flex-start">
  <section class="card pad${R(60)}" style="flex:1 1 360px;display:flex;flex-direction:column;gap:12px"><h2>Login</h2>
    <div class="srow"><div><b>Login ID</b><span>${esc(mask(AUTH.phone))}</span></div></div>
    <div class="srow"><div><b>Password</b><span>Only you know it. It never reaches our server, not even when you log in — so we can’t see or reset it.</span></div><button class="ghost sm" data-act="pwChange">Change</button></div>
    ${own ? `<div class="srow"><div><b>Recovery code</b><span>Your way back in if you forget the password.</span></div><button class="ghost sm" data-act="recNew">Make a new one</button></div>` : `<div class="srow"><div><b>Forgot your password?</b><span>Ask your owner for a new team key.</span></div></div>`}
    <div class="srow"><div><b>Quick unlock with a PIN</b><span>${PIN.rec(AUTH.uid) ? 'On for this device · your password is needed again every 7 days' : 'A 4-digit PIN for this device — the server never sees it'}</span></div><div style="display:flex;gap:8px">${PIN.rec(AUTH.uid) ? `<button class="ghost sm" data-act="pinSet">Change PIN</button><button class="ghost sm" data-act="pinOff">Turn off</button>` : `<button class="ghost sm" data-act="pinSet">${I('lock', 14)} Set a PIN</button>`}</div></div>
    <div class="srow"><div><b>Lock automatically</b><span>After this long with no use</span></div><select class="inp" style="width:auto" data-act="autolock" aria-label="Auto-lock time">${opt([[5, '5 min'], [10, '10 min'], [20, '20 min'], [30, '30 min'], [60, '1 hour']], al)}</select></div>
    <div class="srow"><div><b>Lock now</b><span>Your password is needed to open it again</span></div><button class="ghost sm" data-act="lockNow">${I('lock', 14)} Lock</button></div></section>
  <section class="card pad${R(120)}" style="flex:1 1 360px;display:flex;flex-direction:column;gap:10px"><div class="hd"><h2>Where you’re logged in</h2>${(S.devs || []).length > 1 ? '<button class="ghost sm" data-act="logoutAll">Log out everywhere else</button>' : ''}</div>
    ${(S.devs || []).map(d => `<div class="srow"><div><b>${esc(d.name)}${d.current ? ' <span class="chip ok">This device</span>' : ''}</b><span>Last used ${esc(ago2(d.last))}</span></div>${d.current ? '' : `<button class="ghost sm" data-act="devOut" data-arg="${esc(d.id)}">Log out</button>`}</div>`).join('') || '<p class="sub">Loading…</p>'}
    <p class="note" style="margin:0">A new phone or laptop always needs an SMS code too.</p></section></div>
  <section class="card pad${R(180)}" style="display:flex;flex-direction:column;gap:12px;margin-top:14px"><h2>Your data is always yours</h2><p class="sub" style="margin:0">Download everything any time — even years later, even if you stop paying.</p>
    <div class="srow"><div><b>Export to Excel</b><span>Customers, orders, invoices, enquiries and follow-ups in one file</span></div><button class="ghost sm" data-act="exportXls">${I('download', 14)} Excel</button></div>
    ${own ? `<div class="srow"><div><b>Locked backup file</b><span>Opens only with the backup code shown when you make it (not your password). Keep the file on your computer or Google Drive, and the code somewhere else.</span></div><button class="ghost sm" data-act="backupMake">${I('download', 14)} Backup</button></div><div class="srow"><div><b>Restore from a backup</b><span>Brings back a backup file you made</span></div><label class="ghost sm" style="cursor:pointer">${I('upload', 14)} Restore<input type="file" accept=".cliently,application/json" data-act="backupRestore" hidden></label></div>` : ''}</section>
  <section class="card pad${R(220)}" style="display:flex;flex-direction:column;gap:12px;margin-top:14px"><h2>Your safety number</h2><p class="sub" style="margin:0">When your owner approves you (or you approve someone), compare this number in person. Same number = the right person.</p><b style="font-size:18px;letter-spacing:.06em" id="myFp">${esc(S.myFp || '…')}</b></section>
  <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><button class="ghost" data-act="logoutHere">Log out of this device</button><button class="ghost" style="color:var(--bad)" data-act="delAcct">Delete my account</button></div>`;
};
async function xlsExport() {
  const x = s => String(s ?? '').replace(/[<>&"]/g, c => ({'<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;'})[c]);
  const sheet = (name, head, rows) => `<Worksheet ss:Name="${x(name)}"><Table><Row>${head.map(h => `<Cell ss:StyleID="h"><Data ss:Type="String">${x(h)}</Data></Cell>`).join('')}</Row>${rows.map(r => `<Row>${r.map(v => `<Cell><Data ss:Type="${typeof v === 'number' ? 'Number' : 'String'}">${x(v)}</Data></Cell>`).join('')}</Row>`).join('')}</Table></Worksheet>`;
  const cn = id => (S.customers.find(c => c.id === id) || {}).name || '';
  const book = `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/></Style></Styles>
  ${sheet('Customers', ['Name', 'City', 'Phone', 'Came from', 'Visits/orders', 'Spent (₹)', 'Days since last', 'Tags', 'Note'], (S.customers || []).map(c => [c.name, c.city, c.phone, c.ch, c.orders, c.spent, c.last, (c.tags || []).join(', '), c.note || '']))}
  ${S.orders && S.orders.length ? sheet('Orders', ['Order', 'Customer', 'Items', 'Amount (₹)', 'Payment', 'Courier', 'Tracking', 'Date', 'Status', 'Address'], S.orders.map(o => [o.id, o.custName || cn(o.cust), o.items, o.amt, o.pay, o.courier, o.awb || '', o.date, o.status, o.addr || ''])) : ''}
  ${S.invoices && S.invoices.length ? sheet('Invoices', ['Number', 'Customer', 'Amount (₹)', 'Paid (₹)', 'Date', 'Due', 'Status', 'Items'], S.invoices.map(i => [i.id, i.custName || cn(i.cust), i.amt, i.status === 'paid' ? i.amt : (i.paidAmt || 0), i.date, i.due, i.status, i.what || ''])) : ''}
  ${S.deals && S.deals.length ? sheet('Enquiries', ['Name', 'What', 'Value (₹)', 'Chance %', 'Next step', 'Owner'], S.deals.map(d => [d.name, d.what, d.value, d.heat, d.step, d.owner])) : ''}
  ${S.tasks && S.tasks.length ? sheet('Follow-ups', ['Task', 'Customer', 'When', 'Done'], S.tasks.map(t => [t.title, cn(t.cust), t.due + ' ' + (t.when || ''), t.done ? 'Yes' : 'No'])) : ''}
  ${sheet('Products', ['Name', 'Price (₹)', 'Stock', 'GST %', 'HSN/SAC'], (S.products || []).map(p => [p.name, p.price, p.stock, p.gst ?? '', p.hsn || '']))}</Workbook>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([book], {type:'application/vnd.ms-excel'})); a.download = 'Cliently export ' + today() + '.xls'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
Object.assign(ACT, {
  toAccount(){ S.demo = false; G = {step:'welcome'}; gate(); },
  async serverView(){ lastFocus = document.activeElement; S.modal = {type:'server', data:null}; modal(); try { S.modal.data = await Cl.serverView(AUTH.token, AUTH.bizId); modal(); } catch (e) { toast(e.message); } },
  async testMsg(){ await Cl.webhook(AUTH.bizId, {ch:'wa', from:'Test customer', text:'Hi! Is the beige hoodie available in M?'}); S.modal.data = await Cl.serverView(AUTH.token, AUTH.bizId); S.modal.sent = true; modal(); setTimeout(async () => { if (await pullInbox()) { soft(); toast('Test message opened on your device — check Inbox'); } }, 900); },
  themeT(){ const to = window.Theme && Theme.get() === 'light' ? 'dark' : 'light';
    const go = () => { Theme.apply(to); try { localStorage.setItem('cliently.theme', to); } catch (e) {} render(); if (S.modal) modal(); if (G) gate(); const b = $('themeBtn'); if (b) b.setAttribute('aria-label', to === 'light' ? 'Switch to dark theme' : 'Switch to light theme'); };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
    toast(to === 'light' ? 'Light theme on' : 'Dark theme on'); },
  pwChange(){ S.modal = {type:'pwChange'}; modal(); },
  pinSet(){ S.modal = {type:'pinSet'}; modal(); },
  homeCust(){ S.modal = {type:'homeCust'}; modal(); },
  homeMv(a){ const [k, d] = a.split(':'), o = homeOrder(), i = o.indexOf(k), j = i + +d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; const lay = LS.get('homeLayout') || {}; lay.order = o; LS.set('homeLayout', lay); modal(); render(); },
  homeTg(a){ const lay = LS.get('homeLayout') || {}, h = new Set(lay.hide || []); h.has(a) ? h.delete(a) : h.add(a); lay.hide = [...h]; LS.set('homeLayout', lay); render(); },
  homeReset(){ LS.del('homeLayout'); modal(); render(); toast('Home is back to the original layout'); },
  pinOff(){ PIN.clear(AUTH.uid); soft(); toast('PIN turned off — unlock with your password'); },
  async pinSave(){ const p = ($('pnPw') || {}).value || '', a = (($('pnA') || {}).value || '').trim(), b = (($('pnB') || {}).value || '').trim();
    if (!p) return toast('Enter your password'); if (!/^\d{4}$/.test(a)) return toast('The PIN must be 4 digits'); if (a !== b) return toast('The two PINs don’t match'); if (PIN.weak(a)) return toast('That PIN is too easy to guess — pick another');
    S.modal.busy = true; modal();
    try { const {AKraw} = await reauth(p);
      await PIN.set(AUTH.uid, a, AKraw); LS.set('pwAt.' + AUTH.uid, Date.now()); S.modal = null; modal(); soft(); toast('PIN saved · use it after the app locks'); }
    catch (e) { S.modal.busy = false; modal(); toast(e.code === 'pw' || e.code === 'rate' ? e.message : 'This device can’t keep a PIN — keep using your password'); } },
  async pwSave(){ const o = ($('pwOld') || {}).value || '', n = ($('pwNew') || {}).value || '', n2 = ($('pwNew2') || {}).value || ''; if (!o) return toast('Enter your current password'); if (n.length < 8 || pwScore(n) < 2) return toast('Make the new password stronger — 8+ characters'); if (n !== n2) return toast('New passwords don’t match');
    S.modal.busy = true; modal();
    try { const {tok, AKraw} = await reauth(o, 'Current password is wrong');
      const nw = await Vt.pwRegister(n, req => Cl.regStart(AUTH.token, 'pw', req)); await Cl.changePassword(AUTH.token, tok, {pw:nw.op, wrapPw:await Vt.enc(nw.kek, AKraw, 'ak')}); LS.set('pwAt.' + AUTH.uid, Date.now()); S.modal = null; modal(); S.devs = null; soft(); toast('Password changed · other devices logged out'); }
    catch (e) { S.modal.busy = false; modal(); toast(e.message); } },
  recNew(){ S.modal = {type:'recNew'}; modal(); },
  async recMake(){ const p = ($('rnPw') || {}).value || ''; if (!p) return toast('Enter your password'); S.modal.busy = true; modal();
    try { const {tok, AKraw} = await reauth(p);
      const rec = Vt.code(24, 4), rk = await Vt.pwRegister(Vt.normCode(rec), req => Cl.regStart(AUTH.token, 'rec', req)); await Cl.newRecovery(AUTH.token, tok, {recOp:rk.op, wrapRec:await Vt.enc(rk.kek, AKraw, 'ak')}); const own = S.modal.own; if (own) AUTH.kind = 'owner'; S.modal = {type:'recShow', rec, own}; modal(); }
    catch (e) { S.modal.busy = false; modal(); toast(e.message); } },
  bkCopy(){ try { navigator.clipboard.writeText(S.modal.code).then(() => toast('Copied'), () => toast('Copy isn’t allowed here — write it down')); } catch (e) { toast('Copy isn’t allowed here — write it down'); } },
  recCopy(){ try { navigator.clipboard.writeText(S.modal.rec).then(() => toast('Copied'), () => toast('Copy isn’t allowed here')); } catch (e) { toast('Copy isn’t allowed here'); } },
  recDl(){ G = {phone:AUTH.phone, rec:S.modal.rec}; ACT.gRecSave(); G = null; },
  autolock(){ const v = +(document.querySelector('[data-act=autolock]') || {}).value || 20; LS.set('autolock', v); resetIdle(); toast('Locks after ' + v + ' min of no use'); },
  lockNow(){ syncNow().finally(() => lockApp('Locked.')); },
  async devOut(id){ try { await Cl.removeDevice(AUTH.token, id); S.devs = null; soft(); toast('Logged out on that device'); } catch (e) { toast(e.message); } },
  logoutAll(){ ask('Log out everywhere else?', 'Every other phone and laptop will need your password and an SMS code again.', 'Log out others', async () => { await Cl.logoutAll(AUTH.token); S.devs = null; soft(); toast('Logged out on all other devices'); }); },
  async reconsentOk(){ const c = $('rcAgree'); if (!c || !c.checked) return toast('Tick the box to agree'); S.modal.busy = true; modal(); try { await Cl.acceptTerms(AUTH.token, CONSENT_V); S.modal = null; modal(); toast('Thank you'); } catch (e) { S.modal.busy = false; modal(); toast(e.message || 'Try again'); } },
  async logoutNow(){ S.modal = null; await Cl.logout(AUTH.token).catch(() => {}); PIN.clear(AUTH.uid); LS.del('session'); location.reload(); },
  delAcct(){ S.modal = {type:'delAcct'}; modal(); },
  aiReport(){ const h = helpS(); h.topic = 'other'; h.text = 'The assistant gave a wrong or bad answer. (What it said and what I asked: …)'; S.ai.open = false; renderAI(); go('help'); toast('Tell us what was wrong — your chat itself is not sent'); },
  async keyWarnOk(){ const r = await Cl.openBiz(AUTH.token, AUTH.bizId).catch(() => null); if (r && r.ownerPub) LS.set('ownerFp.' + AUTH.bizId, await safetyNo(r.ownerPub)); S.keyWarn = false; soft(); },
  async delAcctGo(){ const m = S.modal, pw = ($('daPw') || {}).value || ''; if (!pw) return toast('Type your password'); m.busy = true; modal();
    try { const {tok} = await reauth(pw); await Cl.deleteAccount(AUTH.token, tok); PIN.clear(AUTH.uid); ['session', 'lastBiz.' + AUTH.uid, 'pwAt.' + AUTH.uid].forEach(k => LS.del(k)); clearInterval(pollT); toast('Your account is deleted'); setTimeout(() => location.reload(), 900); }
    catch (e) { m.busy = false; modal(); toast(e.code === 'pw' ? 'That password is wrong' : (e.message || 'Could not delete — try again')); } },
  logoutHere(){ ask('Log out of this device?', 'Your data stays safe and locked. Log in again with your number and password.', 'Log out', async () => { await syncNow(); await Cl.logout(AUTH.token).catch(() => {}); PIN.clear(AUTH.uid); LS.del('session'); clearInterval(pollT); clearTimeout(idleT); AUTH = null; S = fresh(); G = {step:'welcome'}; gate(); render(); }); },
  exportXls(){ xlsExport(); toast('Excel file downloaded'); },
  backupMake(){ S.modal = {type:'backup'}; modal(); },
  async backupDo(){ const p = ($('bkPw') || {}).value || ''; if (!p) return toast('Enter your password'); S.modal.busy = true; modal();
    try { await reauth(p);
      const code = Vt.code(24, 4), data = {}; Object.keys(SECTIONS).forEach(s => Object.assign(data, rmFresh(secData(s)))); const file = Object.assign(await Vt.backupLock(Vt.normCode(code), {business:AUTH.labels[AUTH.bizId], data}), {v:2, lock:'backup-code'});
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(file)], {type:'application/json'})); a.download = 'Cliently backup ' + today() + '.cliently'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); S.modal = {type:'bkCode', code}; modal(); toast('Locked backup downloaded'); }
    catch (e) { S.modal.busy = false; modal(); toast(e.message); } }
});
document.addEventListener('change', async e => {
  const t = e.target; if (!t.matches || !t.matches('[data-act=backupRestore]')) return; const f = t.files && t.files[0]; t.value = ''; if (!f) return;
  let file; try { file = JSON.parse(await f.text()); if (file.kind !== 'locked-backup') throw 0; } catch (x) { return toast('That isn’t a Cliently backup file'); }
  S.modal = {type:'restore', file, name:f.name}; modal();
});
ACT.restoreDo = async () => { const byCode = S.modal.file.lock === 'backup-code', raw = ($('rsPw') || {}).value || '', p = byCode ? Vt.normCode(raw) : raw; if (!p) return toast(byCode ? 'Enter the backup code' : 'Enter the password the backup was made with'); if (byCode && p.length !== 24) return toast('The backup code has 24 letters and numbers'); S.modal.busy = true; modal();
  try { const o = await Vt.backupOpen(p, S.modal.file); ask('Replace your data with this backup?', `Backup of “${o.business || 'your business'}”. Everything you have now in this business is replaced. Make a fresh backup first if unsure.`, 'Restore', () => { Object.assign(S, o.data); lastPage = null; render(); scheduleSync(); toast('Backup restored'); }, true); }
  catch (e) { S.modal.busy = false; modal(); toast(e.name === 'OperationError' ? (S.modal && S.modal.file && S.modal.file.lock === 'backup-code' ? 'Wrong backup code for this file' : 'Wrong password for this backup') : 'Couldn’t open the backup'); } };

function acctModalHTML(m) {
  const box = (title, body, foot, w) => `<div class="modal-bg" data-act="closeModal"><div class="modal" role="dialog" aria-label="${esc(title)}" style="width:min(${w || 460}px,100%)"><div style="padding:22px 22px 8px;display:flex;flex-direction:column;gap:12px"><h2 style="font-size:19px">${esc(title)}</h2>${body}</div><div class="df">${foot}</div></div></div>`;
  const cancel = `<button class="ghost" style="flex:1" data-act="closeModal" data-x="1">Cancel</button>`, spin = t => m.busy ? '<span class="spin"></span> Working…' : t;
  if (XM[m.type]) return XM[m.type](m, box, cancel);
  if (m.type === 'invite') return inviteHTML(m);
  if (m.type === 'logAdd') { const k = m.kind, x = LOGT[k] || ['Photo', 'camera', 'What is it?']; return box(x[0], `${k !== 'photo' && k !== 'note' ? `<label class="fld">${esc(x[2])}<input class="inp" id="lgWho" list="lgCust" placeholder="Name or place"><datalist id="lgCust">${(S.customers || []).slice(0, 80).map(c => `<option value="${esc(c.name)}">`).join('')}</datalist></label>` : ''}${k === 'order' || k === 'pay' ? `<label class="fld">Amount (₹)<input class="inp" id="lgAmt" inputmode="decimal" placeholder="e.g. 2,500"></label>` : ''}<label class="fld">${k === 'note' || k === 'photo' ? 'Note' : 'Note (optional)'}<textarea class="inp" id="lgText" rows="2" placeholder="${k === 'visit' ? 'e.g. Met the manager, wants rates by Monday' : 'Short note'}"></textarea></label>${k === 'photo' || k === 'visit' || k === 'note' ? `<label class="fld">Photo ${k === 'photo' ? '' : '(optional)'}<input type="file" id="lgPhoto" accept="image/*" capture="environment" class="inp"></label>` : ''}`, cancel + `<button class="btn" style="flex:2" data-act="logSave">Save</button>`); }
  if (m.type === 'dayReport') { const sm = daySummary(myLog()); return box('Send today’s report', `<div style="display:flex;gap:6px;flex-wrap:wrap">${sumChips(sm)}</div><label class="fld">What else did you do today?<textarea class="inp" id="rpNote" rows="3" placeholder="Short and simple is fine">${esc((S.my || {}).note || '')}</textarea></label><label class="fld">Any problem or anything you need? (optional)<input class="inp" id="rpIssue" placeholder="e.g. Packing tape is finished" value="${esc((S.my || {}).issue || '')}"></label><p class="note" style="margin:0">Only your owner can read this. You can send an update later.</p>`, cancel + `<button class="btn" style="flex:2" data-act="daySend">${I('send', 15)} Send to owner</button>`); }
  if (m.type === 'homeCust') { const lay = LS.get('homeLayout') || {}, hide = lay.hide || [], names = Object.fromEntries(HOMEB());
    return box('Arrange your Home', `<p class="note" style="margin:0">Drag to change the order, or use the arrows. Switch off what you don’t need.</p><ol class="hlist" id="hlist">${homeOrder().map((k, i, a) => `<li draggable="true" data-k="${k}"><span class="hgrip" aria-hidden="true">${I('menu', 14)}</span><span class="hn">${esc(names[k])}</span><button class="ib sm" data-act="homeMv" data-arg="${k}:-1" aria-label="Move ${esc(names[k])} up" ${i ? '' : 'disabled'}>↑</button><button class="ib sm" data-act="homeMv" data-arg="${k}:1" aria-label="Move ${esc(names[k])} down" ${i < a.length - 1 ? '' : 'disabled'}>↓</button><label class="sw"><input type="checkbox" data-act="homeTg" data-arg="${k}" ${hide.includes(k) ? '' : 'checked'} aria-label="Show ${esc(names[k])}"><i></i></label></li>`).join('')}</ol>`, `<button class="ghost" style="flex:1" data-act="homeReset">Reset</button><button class="btn" style="flex:2" data-act="closeModal">Done</button>`); }
  if (m.type === 'pinSet') return box('Quick unlock PIN', `<p class="note" style="margin:0">After the app locks, open it with this PIN instead of your password. It works only on this device and is never sent to our server. It is a quick lock for when you step away — someone who keeps your unlocked laptop or phone for hours could get past it, so also use the device’s own screen lock. After 7 days the password is asked again.</p>${pwField('pnPw', 'Your password (once)', 'current-password')}<div class="g-row2"><label class="g-fld">New 4-digit PIN<input id="pnA" type="password" inputmode="numeric" maxlength="4" autocomplete="off" class="mono"></label><label class="g-fld">Type it again<input id="pnB" type="password" inputmode="numeric" maxlength="4" autocomplete="off" class="mono"></label></div><p class="note" style="margin:0">5 wrong tries turn the PIN off. Avoid easy ones like 1234 or 0000.</p>`, cancel + `<button class="btn" style="flex:2" data-act="pinSave" ${m.busy ? 'disabled' : ''}>${spin('Save PIN')}</button>`);
  if (m.type === 'pwChange') return box('Change password', `${pwField('pwOld', 'Current password', 'current-password')}${pwField('pwNew', 'New password', 'new-password')}${pwField('pwNew2', 'Type the new one again', 'new-password')}<p class="note" style="margin:0">Your data key is re-locked with the new password on this device. Other devices are logged out.</p>`, cancel + `<button class="btn" style="flex:2" data-act="pwSave" ${m.busy ? 'disabled' : ''}>${spin('Change password')}</button>`);
  if (m.type === 'recNew') return box(m.own ? 'Start your own business' : 'Make a new recovery code', `<p class="sub" style="margin:0">${m.own ? 'You stay in the team you work for. As a business owner you need a <b>recovery code</b> — it opens your account if you forget the password. Enter your password to make it.' : 'Your old code stops working. Enter your password to continue.'}</p>${pwField('rnPw', 'Password', 'current-password')}`, cancel + `<button class="btn" style="flex:2" data-act="recMake" ${m.busy ? 'disabled' : ''}>${spin('Make new code')}</button>`);
  if (m.type === 'recShow') return box('Your new recovery code', `<div class="g-code">${m.rec.split('-').map((x, i) => `<span><small>${i + 1}</small>${x}</span>`).join('')}</div><p class="sub" style="margin:0">Save it now — on paper or in a password app. We don’t keep a copy.</p><div style="display:flex;gap:8px"><button class="ghost sm" data-act="recCopy">${I('copy', 14)} Copy</button><button class="ghost sm" data-act="recDl">${I('download', 14)} Download</button></div>`, m.own ? `<button class="btn" style="flex:1" data-act="ownNext">I saved it — make my business</button>` : `<button class="btn" style="flex:1" data-act="closeModal" data-x="1">I saved it</button>`);
  if (m.type === 'backup') return box('Download a locked backup', `<p class="sub" style="margin:0">Type your password to confirm it’s you. The file is then locked with a new <b>backup code</b> made just for it (shown next) — not with your password. Anyone who finds the file without the code sees only scrambled data.</p>${pwField('bkPw', 'Password', 'current-password')}`, cancel + `<button class="btn" style="flex:2" data-act="backupDo" ${m.busy ? 'disabled' : ''}>${spin('Download backup')}</button>`);
  if (m.type === 'bkCode') return box('Your backup code', `<div class="g-code">${m.code.split('-').map((x, i) => `<span><small>${i + 1}</small>${x}</span>`).join('')}</div><p class="sub" style="margin:0">You need this code to open the backup file. Write it down or keep it in a password app — <b>not next to the file</b>. We don’t keep a copy and can’t open the file without it.</p><div style="display:flex;gap:8px"><button class="ghost sm" data-act="bkCopy">${I('copy', 14)} Copy</button></div>`, `<button class="btn" style="flex:1" data-act="closeModal">I’ve saved it</button>`);
  if (m.type === 'restore') return box('Restore from backup', `<p class="sub" style="margin:0">${esc(m.name)}</p>${m.file && m.file.lock === 'backup-code' ? `<label class="g-fld">Backup code (24 letters and numbers)<input id="rsPw" class="inp mono" autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"></label>` : pwField('rsPw', 'Password the backup was made with', 'current-password')}`, cancel + `<button class="btn" style="flex:2" data-act="restoreDo" ${m.busy ? 'disabled' : ''}>${spin('Open backup')}</button>`);
  if (m.type === 'server') { const d = m.data; return box('What Cliently’s server sees', d ? `<p class="sub" style="margin:0">This is everything stored about you and this business. Your customers, chats, orders and amounts are only in the scrambled <b>ciphertext</b> — the server has no key to open them.</p><pre class="srv">${esc(JSON.stringify(d, null, 2))}</pre>${isOwner() ? `<div class="srow"><div><b>Try it</b><span>Send a test WhatsApp message through the server. It is sealed the moment it arrives, then opened on your device.</span></div><button class="ghost sm" data-act="testMsg" ${m.sent ? 'disabled' : ''}>${m.sent ? 'Sent ✓' : 'Send test'}</button></div>` : ''}` : '<p class="sub"><span class="spin"></span> Asking the server…</p>', `<button class="btn" style="flex:1" data-act="closeModal" data-x="1">Close</button>`, 640); }
  return null;
}
let hDrag = null;
document.addEventListener('dragstart', e => { const li = e.target.closest && e.target.closest('#hlist li'); if (!li) return; hDrag = li.dataset.k; li.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', hDrag); } catch (x) {} });
document.addEventListener('dragover', e => { const li = e.target.closest && e.target.closest('#hlist li'); if (!li || !hDrag) return; e.preventDefault(); const r = li.getBoundingClientRect(), before = e.clientY < r.top + r.height / 2; li.classList.toggle('dropb', before); li.classList.toggle('dropa', !before); });
document.addEventListener('dragleave', e => { const li = e.target.closest && e.target.closest('#hlist li'); if (li) li.classList.remove('dropb', 'dropa'); });
document.addEventListener('drop', e => { const li = e.target.closest && e.target.closest('#hlist li'); if (!li || !hDrag) return; e.preventDefault(); const o = homeOrder().filter(k => k !== hDrag), at = o.indexOf(li.dataset.k) + (li.classList.contains('dropa') ? 1 : 0); o.splice(at < 0 ? o.length : at, 0, hDrag); const lay = LS.get('homeLayout') || {}; lay.order = o; LS.set('homeLayout', lay); hDrag = null; modal(); render(); });
document.addEventListener('dragend', () => { hDrag = null; document.querySelectorAll('#hlist li').forEach(x => x.classList.remove('drag', 'dropb', 'dropa')); });
Object.assign(ACT, {
  exT(a){ const t = S.ex.types; S.ex.types = t.includes(a) ? t.filter(x => x !== a) : [...t, a]; soft(); },
  exAll(){ S.ex.types = S.ex.types.length === EXT().length ? [] : EXT().map(x => x[0]); soft(); },
  exP(a){ S.ex.period = a; if (a === 'custom' && !S.ex.from) { S.ex.from = today().slice(0, 8) + '01'; S.ex.to = today(); } soft(); },
  exY(a){ S.ex.year = +a; soft(); },
  exF(a){ S.ex.fmt = a; soft(); },
  exGo(){ exGo(); }
});
document.addEventListener('change', e => { if (e.target.id === 'exFrom' || e.target.id === 'exTo') { S.ex[e.target.id === 'exFrom' ? 'from' : 'to'] = e.target.value; if (S.ex.from && S.ex.to && S.ex.from > S.ex.to) [S.ex.from, S.ex.to] = [S.ex.to, S.ex.from]; soft(); } });

const start = d => {
  S = Object.assign(fresh(), (d && d.v === 4) ? d : {});
  S.menu = null; S.drawer = null; S.ai = Object.assign(fresh().ai, S.ai || {}, {busy:false, rename:false}); S.int = Object.assign(fresh().int, S.int || {}); if (!S.plan) S.plan = 'trial'; S.rv = S.rv || clone(REVIEWS); S.autos = S.autos || {};
  if (!S.products.length) loadBiz(S.biz);
  const sess0 = LS.get('session');
  if (sess0) { S = fresh(); S.onboarded = true; G = {step:'unlock', phone:sess0.phone}; }
  else if (!S.onboarded && !S.demo) { G = {step:'welcome'}; }
  else if (!S.onboarded) S.modal = {type:'onboard', pick:'store'}; else if (S.modal && S.modal.type !== 'onboard') S.modal = null;
  lastPage = null; render(); if (G) gate();
  getSample();
};
/* Cliently — extra tools: import + merge, recycle bin, calendar, reminders, day-end summary,
   staff check-in, birthday wishes, voice entry, Hinglish / Hindi, empty-page first steps.
   Loaded after app.js (shares its globals). Everything here runs on the device; nothing new is sent to the server. */
const XM = {};                                   // extra dialogs, looked up by acctModalHTML
const d10 = p => String(p || '').replace(/\D/g, '').slice(-10);
const fmtPhone = p => { const d = String(p || '').replace(/\D/g, ''); const t = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d[0] === '0' ? d.slice(1) : d; return t.length === 10 ? '+91 ' + t.slice(0, 5) + ' ' + t.slice(5) : (String(p || '').trim().slice(0, 20)); };
const realPhone = p => /^\+?\d[\d\s-]{8,}$/.test(String(p || '').trim()) && d10(p).length === 10;
const waLink = (p, text) => 'https://wa.me/' + (realPhone(p) ? '91' + d10(p) : '') + '?text=' + encodeURIComponent(text);
const openOut = u => { const w = window.open(u, '_blank', 'noopener'); if (!w) location.href = u; };
const ymd = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const DAYN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MONN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const niceDay = s => { const d = new Date(s + 'T12:00:00'); return DAYN[d.getDay()] + ', ' + d.getDate() + ' ' + MONN[d.getMonth()]; };
const t12 = hhmm => { const [h, m] = String(hhmm || '10:00').split(':').map(Number); return ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); };
const newAv = () => 'background:#1E1E23;color:#FAFAFA';
Object.assign(CH, {indiamart:'IndiaMART', justdial:'JustDial', metalead:'Ad form', webform:'Website form'});
async function unzipFile(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  let e = u8.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('notzip');
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const ents = {};
  for (let i = 0; i < n && p + 46 <= u8.length; i++) {
    const m = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
    ents[new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl))] = {m, cs, lo}; p += 46 + nl + xl + cl;
  }
  const get = async name => {
    const f = ents[name]; if (!f) return null;
    const s = f.lo + 30 + dv.getUint16(f.lo + 26, true) + dv.getUint16(f.lo + 28, true), data = u8.subarray(s, s + f.cs);
    if (f.m === 0) return new TextDecoder().decode(data);
    if (f.m !== 8 || typeof DecompressionStream === 'undefined') throw new Error('zipmethod');
    return await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  };
  return {names:Object.keys(ents), get};
}
async function readXlsx(buf) {
  const z = await unzipFile(buf), X = s => new DOMParser().parseFromString(s, 'application/xml');
  const ss = []; const sx = await z.get('xl/sharedStrings.xml');
  if (sx) X(sx).querySelectorAll('si').forEach(si => ss.push([...si.querySelectorAll('t')].map(t => t.textContent).join('')));
  const sheet = z.names.filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)))[0];
  if (!sheet) throw new Error('nosheet');
  const col = r => { let c = 0; for (const ch of r.replace(/\d+/g, '')) c = c * 26 + ch.charCodeAt(0) - 64; return c - 1; };
  const rows = [];
  X(await z.get(sheet)).querySelectorAll('sheetData > row').forEach(r => {
    if (rows.length > 5001) return; const row = [];
    r.querySelectorAll('c').forEach(c => { const t = c.getAttribute('t'), v = c.querySelector('v'), i = col(c.getAttribute('r') || 'A');
      row[i] = t === 's' ? (ss[+((v || {}).textContent)] || '') : t === 'inlineStr' ? [...c.querySelectorAll('t')].map(x => x.textContent).join('') : v ? v.textContent : ''; });
    rows.push([...row].map(x => x == null ? '' : String(x)));
  });
  return rows;
}
function readCsv(text) {
  text = text.replace(/^\uFEFF/, ''); const first = text.split('\n')[0] || '';
  const dl = [',', ';', '\t'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) { const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true; else if (ch === dl) { row.push(f); f = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; if (rows.length > 5001) break; } else f += ch; }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim()));
}
function readVcf(text) {
  const out = []; text = text.replace(/\r?\n[ \t]/g, '');
  text.split(/BEGIN:VCARD/i).slice(1).forEach(card => { if (out.length > 5000) return;
    const get = k => { const m = card.match(new RegExp('^' + k + '(?:;[^:\\n]*)?:(.*)$', 'im')); return m ? m[1].trim() : ''; };
    const nm = get('FN') || get('N').split(';').filter(Boolean).reverse().join(' '), adr = get('ADR').split(';');
    out.push({name:nm.replace(/\\,/g, ','), phone:get('TEL'), email:get('EMAIL'), city:(adr[3] || '').trim(), bday:get('BDAY'), anniv:get('ANNIVERSARY') || get('X-ANNIVERSARY'), note:get('NOTE').replace(/\\n/g, ' ')});
  });
  return out;
}
const FIELDS = [['name', 'Name', /name|naam|customer|client|party|student|patient|buyer|dealer|contact person/i], ['phone', 'Phone', /phone|mobile|mob\b|whats|contact no|number|cell/i], ['city', 'City', /city|town|shehar|place|location|district/i], ['email', 'Email', /e-?mail/i], ['bday', 'Birthday', /birth|bday|dob|janam/i], ['anniv', 'Anniversary', /anniv|shaadi|wedding|marriage/i], ['note', 'Note', /note|remark|comment/i]];
function rowsToPeople(rows) {
  if (!rows.length) return {list:[], map:{}};
  const head = rows[0].map(x => String(x).trim()), map = {};
  FIELDS.forEach(([k, , re]) => { const i = head.findIndex((h, j) => re.test(h) && !Object.values(map).includes(j)); if (i >= 0) map[k] = i; });
  let body = rows.slice(1);
  if (map.name == null && map.phone == null) { body = rows; const ph = rows[0].findIndex(x => d10(x).length === 10); map.phone = ph >= 0 ? ph : 1; map.name = map.phone === 0 ? 1 : 0; }
  return {map:Object.fromEntries(Object.entries(map).map(([k, i]) => [k, head[i] || ('Column ' + (i + 1))])), list:body.map(r => Object.fromEntries(FIELDS.map(([k]) => [k, map[k] != null ? String(r[map[k]] || '').trim() : ''])))};
}
function cleanDate(s) {
  s = String(s || '').trim(); if (!s) return '';
  if (/^\d{4,5}(\.\d+)?$/.test(s) && +s > 1000) { const d = new Date(Date.UTC(1899, 11, 30) + Math.round(+s) * 864e5); return String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
  let m = s.match(/^(\d{4})-?(\d{2})-?(\d{2})/); if (m) return m[2] + '-' + m[3];
  m = s.match(/^--(\d{2})-?(\d{2})/); if (m) return m[1] + '-' + m[2];
  m = s.match(/^(\d{1,2})[\/.\- ](\d{1,2})(?:[\/.\- ]\d{2,4})?$/); if (m && +m[2] <= 12 && +m[1] <= 31) return String(m[2]).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0');
  m = s.match(/^(\d{1,2})[ \-]([A-Za-z]{3})/); if (m) { const mi = MONN.findIndex(x => x.toLowerCase() === m[2].toLowerCase()); if (mi >= 0) return String(mi + 1).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0'); }
  return '';
}
function planImport(people, map, from) {
  const have = new Set((S.customers || []).map(c => d10(c.phone)).filter(x => x.length === 10)), haveN = new Set((S.customers || []).map(c => (c.name || '').toLowerCase().trim()));
  const seen = new Set(), add = []; let dup = 0, bad = 0, noName = 0, badNum = 0;
  people.forEach(p => {
    const name = String(p.name || '').replace(/\s+/g, ' ').trim().slice(0, 80), raw = String(p.phone || '').trim(), ph = /e\+?\d/i.test(raw) ? '' : mob10(raw);
    if (raw && !ph) badNum++;
    if (!name && !ph) { bad++; return; }
    const key = ph.length === 10 ? ph : 'n:' + name.toLowerCase();
    if (seen.has(key) || (ph.length === 10 ? have.has(ph) : haveN.has(name.toLowerCase()))) { dup++; return; }
    seen.add(key); if (!name) noName++; add.push({name:name || fmtPhone(ph), phone:ph ? fmtPhone(ph) : '', city:String(p.city || '').slice(0, 40), email:String(p.email || '').slice(0, 80), bday:cleanDate(p.bday), anniv:cleanDate(p.anniv), note:String(p.note || '').slice(0, 300)});
  });
  return {from, map, add, dup, bad, noName, badNum, total:people.length};
}
XM.import = (m, box, cancel) => {
  if (!m.plan) return box('Import ' + W().custLc, `<p class="note" style="margin:0">Bring in your list in one go. Cliently finds the name, phone, city, email and birthday columns by itself and skips anyone you already have.</p>
    <div class="impgrid"><button class="impbtn" data-act="impPick" data-arg=".xlsx,.xls,.csv">${I('doc', 22)}<b>Excel or CSV file</b><small>From Tally, Vyapar, Busy, Google Sheets or any list</small></button>
    <button class="impbtn" data-act="impContacts">${I('team', 22)}<b>Phone contacts</b><small>${'contacts' in navigator && 'select' in (navigator.contacts || {}) ? 'Pick people from this phone' : 'Choose a contacts file (.vcf)'}</small></button></div>
    <p class="note" style="margin:0">${I('lock', 13)} The file is read on this device and locked before saving. It never goes to our server as it is.</p>`, cancel, 520);
  const p = m.plan;
  return box('Check before adding', `<div class="stat3"><div><span class="sub">New</span><b style="color:var(--ok)">${p.add.length}</b></div><div><span class="sub">Already there</span><b>${p.dup}</b></div><div><span class="sub">Skipped (no name or number)</span><b>${p.bad}</b></div></div>${p.badNum ? `<p class="note" style="margin:8px 0 0">${p.badNum} ${p.badNum === 1 ? 'number is' : 'numbers are'} not a 10-digit mobile (a landline, too short, or cut by Excel like 9.87E+09) — ${p.badNum === 1 ? 'it was' : 'they were'} left out. Fix them in the file and import again.</p>` : ''}${p.noName ? `<p class="note" style="margin:8px 0 0">${p.noName} ${p.noName === 1 ? 'row has' : 'rows have'} a number but no name — saved under the number. You can add the name later.</p>` : ''}
    <div class="sub" style="font-size:12.5px">Found columns: ${Object.entries(p.map).map(([k, v]) => `<span class="chip neu" style="margin:2px">${esc((FIELDS.find(f => f[0] === k) || [, k])[1])} ← ${esc(v)}</span>`).join('') || 'Name and phone'}</div>
    ${p.add.length ? `<div class="scroll" style="max-height:220px"><table class="stack"><thead><tr><th>Name</th><th>Phone</th><th>City</th><th>Birthday</th></tr></thead><tbody>${p.add.slice(0, 8).map(c => `<tr><td>${esc(c.name)}</td><td>${esc(c.phone || '—')}</td><td>${esc(c.city || '—')}</td><td>${c.bday ? esc(c.bday.split('-').reverse().map((x, i) => i ? MONN[+x - 1] : +x).join(' ')) : '—'}</td></tr>`).join('')}</tbody></table></div>${p.add.length > 8 ? `<p class="sub" style="margin:0;font-size:12.5px">and ${p.add.length - 8} more…</p>` : ''}` : '<div class="empty">Everyone in this file is already in Cliently.</div>'}`,
    `<button class="ghost" style="flex:1" data-act="impBack">Back</button><button class="btn" style="flex:2" data-act="impDo" ${p.add.length ? '' : 'disabled'}>${I('plus', 15, 2.4)} Add ${p.add.length}</button>`, 600);
};
let impInput;
function impFile(accept) {
  impInput = document.createElement('input'); impInput.type = 'file'; impInput.accept = accept; impInput.style.display = 'none';
  impInput.addEventListener('change', async () => {
    const f = impInput.files && impInput.files[0]; impInput.remove(); if (!f) return;
    if (f.size > 8 * 1024 * 1024) return toast('That file is too big — keep it under 8 MB');
    try {
      const name = f.name.toLowerCase(); let plan;
      if (name.endsWith('.vcf')) plan = planImport(readVcf(await f.text()), {name:'FN', phone:'TEL'}, 'contacts');
      else if (name.endsWith('.xls')) return toast('Old .xls files can’t be read — open it in Excel and “Save as” .xlsx or CSV');
      else { const r = rowsToPeople(name.endsWith('.xlsx') ? await readXlsx(await f.arrayBuffer()) : readCsv(await f.text())); plan = planImport(r.list, r.map, 'file'); }
      if (plan.total > 5000) toast('Only the first 5,000 rows are read');
      S.modal = {type:'import', plan}; modal();
    } catch (e) { toast('Couldn’t read that file. Save it as .xlsx or CSV and try again'); }
  });
  document.body.appendChild(impInput); impInput.click();
}
Object.assign(ACT, {
  impOpen(){ if (!canPage('customers')) return; S.modal = {type:'import'}; modal(); },
  impPick(a){ impFile(a); },
  async impContacts(){
    if ('contacts' in navigator && navigator.contacts.select) {
      try { const L = await navigator.contacts.select(['name', 'tel', 'email'], {multiple:true}); const plan = planImport(L.map(c => ({name:(c.name || [])[0], phone:(c.tel || [])[0], email:(c.email || [])[0]})), {name:'Contact name', phone:'Contact number'}, 'contacts'); S.modal = {type:'import', plan}; modal(); }
      catch (e) { toast('No contacts picked'); }
    } else impFile('.vcf,text/vcard');
  },
  impBack(){ S.modal = {type:'import'}; modal(); },
  impDo(){
    const p = S.modal && S.modal.plan; if (!p || !p.add.length) return;
    const t0 = Date.now(), ids = [];
    p.add.forEach((c, i) => { const id = 'c' + t0.toString(36) + i; ids.push(id); S.customers.push({id, name:c.name, ini:initials(c.name), city:c.city, phone:c.phone, email:c.email, bday:c.bday, anniv:c.anniv, ch:p.from === 'contacts' ? 'call' : 'web', orders:0, spent:0, last:999, av:newAv(), tags:['Imported'], note:c.note}); });
    S.modal = null; modal(); soft(); scheduleSync && scheduleSync();
    toast(`${pl(ids.length, W().custOne, W().custLc)} added`, () => { S.customers = S.customers.filter(c => !ids.includes(c.id)); soft(); scheduleSync && scheduleSync(); });
  }
});
function dupGroups() {
  const by = {};
  (S.customers || []).forEach(c => { const k = d10(c.phone).length === 10 && !/X/i.test(c.phone) ? 'p' + d10(c.phone) : 'n' + (c.name || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, '') + '|' + (c.city || '').toLowerCase().trim(); (by[k] = by[k] || []).push(c); });
  return Object.values(by).filter(g => g.length > 1);
}
function mergeGroup(g) {
  const keep = [...g].sort((a, b) => (b.orders - a.orders) || (b.spent - a.spent))[0], gone = g.filter(c => c !== keep), ids = gone.map(c => c.id);
  gone.forEach(c => { keep.orders += c.orders || 0; keep.spent += c.spent || 0; keep.last = Math.min(keep.last ?? 999, c.last ?? 999);
    keep.tags = [...new Set([...(keep.tags || []), ...(c.tags || [])])].filter(t => t !== 'Imported' || !keep.orders);
    ['email', 'city', 'bday', 'anniv'].forEach(k => { if (!keep[k] && c[k]) keep[k] = c[k]; });
    if (c.note && !(keep.note || '').includes(c.note)) keep.note = ((keep.note ? keep.note + '\n' : '') + c.note).slice(0, 1000); });
  const fix = L => (L || []).forEach(x => { if (ids.includes(x.cust)) x.cust = keep.id; });
  fix(S.orders); fix(S.invoices); fix(S.convos); fix(S.tasks); fix(S.appts);
  S.customers = S.customers.filter(c => !ids.includes(c.id));
}
XM.merge = (m, box, cancel) => {
  const G = dupGroups();
  if (!G.length) return box('Duplicates', `<div class="empty" style="padding:26px 6px">${I('check', 26, 2.6)}<p style="margin:10px 0 0">No duplicates. Every ${esc(W().custOne)} is listed once.</p></div>`, `<button class="btn" style="flex:1" data-act="closeModal" data-x="1">Done</button>`);
  return box('Merge duplicates', `<p class="note" style="margin:0">These look like the same person — same phone number, or same name in the same city. Merging keeps one card with all their orders, bills and chats.</p>
    <div class="mglist">${G.slice(0, 40).map((g, i) => `<div class="mg"><div style="flex:1;min-width:0">${g.map(c => `<div class="clip"><b>${esc(c.name)}</b> <span class="sub">${esc(c.phone || 'no phone')} · ${esc(c.city || '—')} · ${c.orders || 0} orders</span></div>`).join('')}</div><button class="ghost sm" data-act="mergeOne" data-arg="${i}">${I('merge', 14)} Merge</button></div>`).join('')}</div>`,
    `${cancel}<button class="btn" style="flex:2" data-act="mergeAll">${I('merge', 15)} Merge all ${G.length}</button>`, 560);
};
function mergeWith(fn, msg) { const snap = clone({c:S.customers, o:S.orders, i:S.invoices, v:S.convos, t:S.tasks, a:S.appts}); fn(); soft(); modal(); scheduleSync && scheduleSync();
  toast(msg, () => { Object.assign(S, {customers:snap.c, orders:snap.o, invoices:snap.i, convos:snap.v, tasks:snap.t, appts:snap.a}); soft(); scheduleSync && scheduleSync(); }); }
Object.assign(ACT, {
  mergeOpen(){ S.modal = {type:'merge'}; modal(); },
  mergeOne(i){ const g = dupGroups()[+i]; if (!g) return; mergeWith(() => mergeGroup(g), `Merged into ${g[0].name}`); },
  mergeAll(){ const G = dupGroups(); S.modal = null; mergeWith(() => G.forEach(mergeGroup), `${pl(G.length, 'duplicate', 'duplicates')} merged`); }
});
const BINK = {customer:['customers', 'Customer'], deal:['deals', 'Enquiry'], product:['products', 'Item'], appt:['appts', 'Appointment'], task:['tasks', 'Follow-up']};
function binPut(kind, item) {
  const [arr] = BINK[kind]; S[arr] = (S[arr] || []).filter(x => x !== item && x.id !== item.id);
  S.bin = [{bid:'b' + Date.now() + Math.random().toString(36).slice(2, 5), kind, at:Date.now(), item}, ...(S.bin || [])].slice(0, 300);
  soft(); scheduleSync && scheduleSync();
  toast(`${BINK[kind][1]} moved to the Recycle bin`, () => binRestore(S.bin[0] && S.bin[0].item === item ? S.bin[0].bid : null));
}
function binRestore(bid) { const e = (S.bin || []).find(x => x.bid === bid); if (!e) return; const [arr] = BINK[e.kind]; S[arr] = [e.item, ...(S[arr] || [])]; S.bin = S.bin.filter(x => x !== e); soft(); modal(); scheduleSync && scheduleSync(); }
function binClean() { if (!S.bin || !S.bin.length) return; const cut = Date.now() - 30 * 864e5, n = S.bin.length; S.bin = S.bin.filter(x => x.at > cut); if (S.bin.length !== n) scheduleSync && scheduleSync(); }
const binName = e => e.item.name || e.item.title || e.item.who || 'Item';
XM.reconsent = (m, box) => box('We updated our Terms and Privacy', `<p class="sub" style="margin:0">Please read what changed: <a href="${LEGAL}privacy.html" target="_blank" rel="noopener">Privacy policy</a> · <a href="${LEGAL}terms.html" target="_blank" rel="noopener">Terms</a>. Your data stays locked as before.</p><label class="g-chk"><input type="checkbox" id="rcAgree"> <span>I have read and agree to the updated Terms and Privacy policy</span></label>`,
  `<button class="ghost" style="flex:1" data-act="logoutNow">Log out</button><button class="btn" style="flex:2" data-act="reconsentOk">${m.busy ? '<span class="spin"></span>' : 'Agree and continue'}</button>`, 480);
XM.delAcct = (m, box, cancel) => box('Delete my account', `<p class="sub" style="margin:0">${isOwner() ? 'This deletes your account <b>and every business you own</b> — customers, orders, bills, chats, team access and complaints — from Cliently’s servers. Team members lose access at once.' : 'This deletes your account and removes you from every team. The businesses themselves stay with their owners.'} It can’t be undone. Download your data first (Security → Export to Excel) if you want a copy.</p>
  <p class="note" style="margin:0">Bills for Cliently plans you paid for are kept for 8 years, because tax law needs it.</p><label class="fld">Type your password to confirm<input class="inp" id="daPw" type="password" autocomplete="current-password"></label>`,
  `${cancel}<button class="btn danger" style="flex:2" data-act="delAcctGo">${m.busy ? '<span class="spin"></span> Deleting…' : 'Delete for good'}</button>`, 480);
XM.bin = (m, box) => box('Recycle bin', `<p class="note" style="margin:0">Deleted things wait here for 30 days, then go for good. Tap Restore to bring one back.</p>
  ${(S.bin || []).length ? `<div class="mglist">${S.bin.map(e => `<div class="mg"><span class="ico-s">${I('bin', 15)}</span><div style="flex:1;min-width:0"><b class="clip" style="display:block">${esc(binName(e))}</b><span class="sub" style="font-size:12px">${esc(BINK[e.kind][1])} · deleted ${esc(new Date(e.at).toLocaleDateString('en-IN', {day:'numeric', month:'short'}))} · ${Math.max(0, 30 - Math.floor((Date.now() - e.at) / 864e5))} days left</span></div><button class="ghost sm" data-act="binBack" data-arg="${e.bid}">Restore</button></div>`).join('')}</div>` : `<div class="empty" style="padding:26px 6px">The bin is empty.</div>`}`,
  `${(S.bin || []).length && isOwner() ? `<button class="ghost" style="flex:1" data-act="binEmpty">Empty bin</button>` : ''}<button class="btn" style="flex:1" data-act="closeModal" data-x="1">Done</button>`, 520);
Object.assign(ACT, {
  binOpen(){ binClean(); S.modal = {type:'bin'}; modal(); },
  binBack(bid){ const e = (S.bin || []).find(x => x.bid === bid); binRestore(bid); if (e) toast(`${binName(e)} restored`); },
  binEmpty(){ ask('Empty the Recycle bin?', `${pl((S.bin || []).length, 'item', 'items')} will be deleted for good. This can’t be undone.`, 'Delete for good', () => { S.bin = []; modal(); scheduleSync && scheduleSync(); toast('Recycle bin emptied'); }, true); },
  custDel(id){ const c = (S.customers || []).find(x => x.id === id); if (!c) return; ACT.closeDrawer(); binPut('customer', c); },
  dealDel(id){ const d = (S.deals || []).find(x => x.id === id); if (d) binPut('deal', d); },
  apptDel(id){ const a = (S.appts || []).find(x => x.id === id); if (a) binPut('appt', a); }
});

/* ========== HELP & COMPLAINTS ==========
   The business picks a problem (5 common ones, or its own words) and sends it. Cliently support sees the business name,
   type and phone — never its customers, chats or bills. Replies show up here. */
const plainTxt = x => String(x || '').replace(/\r?\n|\r|\t/g, ' ').replace(/</g, '‹').replace(/>/g, '›').replace(/\{/g, '(').replace(/\}/g, ')').replace(/[\u0000-\u001f]/g, '').replace(/ {2,}/g, ' ').trim();
function bizInfo() { const i = bizInfo0(); Object.keys(i).forEach(k => { if (!i[k]) delete i[k]; }); return i; }
function bizInfo0() { return {name:plainTxt((S.profile && S.profile.name) || (AUTH && AUTH.labels[AUTH.bizId]) || 'My business').slice(0, 80) || 'My business', type:T().name, person:plainTxt((S.profile && S.profile.owner) || (AUTH && AUTH.name) || '').slice(0, 60), city:plainTxt((S.profile && (S.profile.city || addrCity(S.profile.addr))) || '').slice(0, 40)}; }
function addrCity(a) { const p = String(a || '').replace(/\b\d{6}\b/g, '').split(',').map(x => x.trim()).filter(Boolean); return p.length > 2 ? p[p.length - 2] : (p[p.length - 1] || ''); }
function syncBizInfo() { try { if (typeof AUTH === 'undefined' || !AUTH || !isOwner() || !Cl.setBizInfo) return; const i = bizInfo(), sig = JSON.stringify(i), k = 'bizInfo.' + AUTH.bizId; if (LS.get(k) === sig) return; Cl.setBizInfo(AUTH.token, AUTH.bizId, i).then(() => LS.set(k, sig)).catch(() => {}); } catch (e) {} }
const HELPT = [['connect', 'WhatsApp / Instagram not connecting', 'wa'], ['payment', 'Payment or plan problem', 'pay'], ['login', 'Login or password problem', 'lock'], ['data', 'Data missing or not saving', 'doc'], ['slow', 'App is slow or not opening', 'device'], ['other', 'Something else', 'edit']];
const HSTAT = {open:['Open', 'warn'], working:['We’re on it', 'neu'], solved:['Solved', 'ok']};
const helpS = () => (S.help = S.help || {topic:null, text:'', call:false, phone:'', list:[], loaded:false, busy:false});
const liveHelp = () => typeof AUTH !== 'undefined' && AUTH && Cl.complaint;
const helpReplies = () => helpS().list.reduce((a, c) => a + (c.replies || []).length, 0);
const helpNew = () => { if (!liveHelp() || !helpS().loaded) return 0; return Math.max(0, helpReplies() - (+LS.get('helpSeen.' + AUTH.bizId) || 0)); };
const helpDot = () => helpNew() ? `<span class="cnt" style="background:#FAFAFA;color:#09090B;margin-left:auto" aria-label="${helpNew()} new replies">${helpNew()}</span>` : '';
function helpLoad() { const h = helpS(); if (!liveHelp() || h.loading) return; h.loading = true; Cl.myComplaints(AUTH.token, AUTH.bizId).then(r => { h.list = r.list || []; h.loaded = true; h.loading = false; if (S.page === 'help') soft(); }).catch(() => { h.loading = false; h.loaded = true; if (S.page === 'help') soft(); }); }
V.help = () => {
  const h = helpS(); if (liveHelp() && !h.loaded) helpLoad();
  if (liveHelp() && h.loaded) LS.set('helpSeen.' + AUTH.bizId, helpReplies());
  const ph = h.phone || (typeof AUTH !== 'undefined' && AUTH && AUTH.phone ? AUTH.phone.replace(/^\+91/, '') : '');
  return `<section class="card pad${R(0)}"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="ico-s big">${I('help', 22)}</span><div style="flex:1;min-width:200px"><h2 style="font-size:19px">What’s the problem?</h2><p class="sub" style="margin:4px 0 0;font-size:13.5px">Pick one — it takes 10 seconds. We usually reply within a few hours.</p></div></div>
<div class="help-grid" role="radiogroup" aria-label="Problem">${HELPT.map(t => `<button class="help-opt ${h.topic === t[0] ? 'on' : ''}" role="radio" aria-checked="${h.topic === t[0]}" data-act="helpTopic" data-arg="${t[0]}"><span class="hi">${I(t[2], 20)}</span><span>${t[1]}</span>${h.topic === t[0] ? `<i class="tick">${I('check', 13, 3)}</i>` : ''}</button>`).join('')}</div>
${h.topic ? `<label class="fld" style="margin-top:14px">${h.topic === 'other' ? 'Tell us the problem' : 'Anything else we should know? <span class="sub" style="font-weight:400">(optional)</span>'}<textarea class="inp" id="helpText" rows="3" maxlength="1000" placeholder="${h.topic === 'other' ? 'e.g. The bill print cuts off the GST line' : 'e.g. It shows an error after I scan the code'}" style="height:auto;padding:12px;resize:vertical">${esc(h.text)}</textarea></label><p class="sub" style="margin:6px 0 0;font-size:12px">The Cliently team can read this message, so don’t paste your customers’ names, numbers, bills or health details here. Numbers and emails are hidden automatically.</p>
<div class="help-call"><button class="sw ${h.call ? 'on' : ''}" data-act="helpCall" aria-pressed="${h.call}" aria-label="Call me back"><i></i></button><div style="flex:1;min-width:0"><b style="font-size:14px">Call me back</b><p class="sub" style="margin:2px 0 0;font-size:12.5px">Support will call you on this number</p></div>${h.call ? `<input class="inp" id="helpPhone" inputmode="tel" maxlength="18" autocomplete="tel" placeholder="10-digit mobile" aria-label="Mobile number for the call" value="${esc(ph)}" style="width:150px">` : ''}</div>
<button class="btn" style="width:100%;margin-top:14px;height:48px" data-act="helpSend" ${h.busy ? 'disabled' : ''}>${h.busy ? 'Sending…' : I('send', 16) + ' Send to Cliently support'}</button>` : ''}
<p class="note" style="margin:14px 0 0">${I('lock', 12)} Support sees your business name, type and phone so we know who you are. Your customers, chats and bills stay locked — we can’t read them.</p></section>
<section class="card${R(120)}"><div class="hd" style="padding:16px 18px 6px"><h2>Your complaints</h2>${liveHelp() ? `<button class="ghost sm" data-act="helpRefresh">Refresh</button>` : ''}</div>
${h.list.length ? h.list.map(c => { const st = HSTAT[c.status] || HSTAT.open; return `<div class="help-item"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b style="font-size:14px;flex:1;min-width:160px">${esc(c.topicText)}</b><span class="chip ${st[1]}">${st[0]}</span></div><span class="sub" style="font-size:12px">${esc(c.id)} · ${esc(helpAgo(c.at))}</span>${c.text ? `<p class="help-q">${esc(c.text)}</p>` : ''}${(c.replies || []).map(r => `<div class="help-r"><b>${I('help', 12)} Cliently support</b><p>${esc(r.text)}</p><small>${esc(helpAgo(r.at))}</small></div>`).join('')}</div>`; }).join('') : `<div class="empty" style="padding:28px 16px">${h.loaded || !liveHelp() ? 'No complaints yet. If something isn’t working, pick a problem above.' : 'Loading…'}</div>`}</section>`;
};
const helpAgo = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'Just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : new Date(t).toLocaleDateString('en-IN', {day:'numeric', month:'short'}); };
Object.assign(ACT, {
  helpTopic(k){ const h = helpS(); const t = $('helpText'); if (t) h.text = t.value; const hp = $('helpPhone'); if (hp) h.phone = hp.value; h.topic = k; soft(); setTimeout(() => { const x = $('helpText'); if (x && k === 'other') x.focus(); }, 50); },
  helpCall(){ const h = helpS(); const t = $('helpText'); if (t) h.text = t.value; const hp = $('helpPhone'); if (hp) h.phone = hp.value; h.call = !h.call; soft(); },
  helpRefresh(){ helpS().loaded = false; helpLoad(); toast('Checking for replies…'); },
  helpSend(){ const h = helpS(); if (!h.topic || h.busy) return; h.text = ($('helpText') || {}).value || ''; const text = plainTxt(h.text).slice(0, 1000);
    if (h.topic === 'other' && text.length < 5) { toast('Write a few words about the problem'); const x = $('helpText'); if (x) x.focus(); return; }
    let phone = ''; if (h.call) { const d = mob10(($('helpPhone') || {}).value); if (!d) { toast('Enter a 10-digit mobile number to get a call'); return; } phone = '+91' + d; h.phone = d; }
    const T0 = HELPT.find(x => x[0] === h.topic);
    if (!liveHelp()) { h.list.unshift({id:'C-SAMPLE-' + (h.list.length + 1), topic:h.topic, topicText:T0[1], text, status:'open', at:Date.now(), replies:[]}); Object.assign(h, {topic:null, text:'', call:false}); soft(); toast('Sent (sample) — in your real account this reaches Cliently support'); return; }
    h.busy = true; soft();
    Cl.complaint(AUTH.token, AUTH.bizId, {topic:h.topic, text, call:h.call, phone, ver:APP_VERSION, plat:/Electron/.test(navigator.userAgent) ? 'desktop' : /Android|iPhone/.test(navigator.userAgent) ? 'phone' : 'web'})
      .then(r => { h.list.unshift({id:r.id, topic:h.topic, topicText:T0[1], text, status:'open', at:Date.now(), replies:[]}); Object.assign(h, {topic:null, text:'', call:false, busy:false}); soft(); toast(`Sent — complaint ${esc(r.id)}. We’ll reply here${phone ? ' and call you' : ''}.`); })
      .catch(e => { h.busy = false; soft(); toast(e.message || 'Could not send — check your internet and try again'); }); }
});
const APPTW = {clinic:['Appointment', 'Consultation'], edu:['Demo class', 'Counselling'], realty:['Site visit', 'Meeting'], services:['Meeting', 'Call'], travel:['Meeting', 'Call'], store:['Meeting', 'Call'], whole:['Visit', 'Meeting'], mfg:['Visit', 'Meeting']};
const apptWord = () => (APPTW[S.biz] || APPTW.services)[0];
function seedAppts() {
  if (Array.isArray(S.appts)) return; S.appts = []; if (S.empty) return;
  const t = today(), cs = S.customers || [], w = APPTW[S.biz] || APPTW.services;
  const what = {clinic:['Root canal — 2nd sitting', 'General check-up', 'Braces review', 'Scaling and polishing', 'Implant consult'], edu:['Demo class — Physics', 'Counselling with parents', 'Demo class — Maths', 'Fee discussion'], realty:['3 BHK at Green Valley', 'Plot in Phase 2', 'Commercial shop visit', 'Booking paperwork'], services:['Website kick-off', 'Monthly review', 'Proposal walk-through', 'Design feedback']}[S.biz] || ['Rate discussion', 'New range showing', 'Payment follow-up', 'Order planning'];
  [[0, '10:30', 30], [0, '12:00', 45], [0, '16:30', 30], [1, '11:00', 30], [1, '15:00', 60], [2, '10:00', 30], [3, '17:00', 30], [-1, '11:30', 30]].forEach(([d, at, dur], i) => {
    const c = cs[i % Math.max(1, cs.length)] || {};
    S.appts.push({id:'a' + i, cust:c.id || null, who:c.name || 'Walk-in', phone:c.phone || '', what:what[i % what.length], kind:i % 3 === 2 ? w[1] : w[0], day:addDays(t, d), at, dur, st:d < 0 ? 'done' : i % 4 === 1 ? 'confirmed' : 'booked'});
  });
}
const APST = {booked:['Booked', 'neu'], confirmed:['Confirmed', 'ok'], done:['Done', 'ok'], noshow:['No-show', 'bad']};
V.cal = () => {
  seedAppts(); const t = today(), sel = S.calDay || t, wk0 = S.calWeek || addDays(t, -((new Date(t + 'T12:00:00').getDay() + 6) % 7));
  const days = [...Array(7)].map((_, i) => addDays(wk0, i)), on = d => (S.appts || []).filter(a => a.day === d).sort((a, b) => a.at.localeCompare(b.at));
  const list = on(sel), fu = sel === t ? (S.tasks || []).filter(x => !x.done && (x.due === 'today' || x.due === 'overdue')) : sel === addDays(t, 1) ? (S.tasks || []).filter(x => !x.done && x.due === 'tomorrow') : [];
  return `<section class="card pad${R(0)}" style="display:flex;flex-direction:column;gap:14px">
  <div class="hd" style="flex-wrap:wrap;gap:10px"><div style="display:flex;gap:6px;align-items:center"><button class="ghost sm icon" data-act="calWk" data-arg="-7" aria-label="Previous week"><span style="display:inline-flex;transform:rotate(180deg)">${I('chev', 15, 2.4)}</span></button><b style="font-size:15px;min-width:150px;text-align:center">${esc(niceDay(days[0]).split(', ')[1])} – ${esc(niceDay(days[6]).split(', ')[1])}</b><button class="ghost sm icon" data-act="calWk" data-arg="7" aria-label="Next week">${I('chev', 15, 2.4)}</button>${wk0 !== addDays(t, -((new Date(t + 'T12:00:00').getDay() + 6) % 7)) || sel !== t ? `<button class="ghost sm" data-act="calToday">Today</button>` : ''}</div>
  <button class="btn" data-act="apptAdd">${I('plus', 15, 2.4)} Add ${esc(apptWord().toLowerCase())}</button></div>
  <div class="calwk">${days.map(d => { const n = on(d).length, dd = new Date(d + 'T12:00:00'); return `<button class="cald ${d === sel ? 'on' : ''} ${d === t ? 'tdy' : ''}" data-act="calDay" data-arg="${d}"><small>${DAYN[dd.getDay()]}</small><b>${dd.getDate()}</b><i>${n ? '•'.repeat(Math.min(n, 4)) : ''}</i></button>`; }).join('')}</div></section>
  <div class="row2" style="align-items:flex-start">
  <section class="card pad${R(60)}" style="flex:3 1 420px;display:flex;flex-direction:column;gap:10px"><div class="hd"><h2>${sel === t ? 'Today' : esc(niceDay(sel))}</h2><span class="sub">${pl(list.length, apptWord().toLowerCase(), apptWord().toLowerCase() + 's')}</span></div>
  ${list.length ? list.map(a => { const st = APST[a.st] || APST.booked; return `<div class="appt ${a.st}"><div class="appt-t"><b>${t12(a.at)}</b><small>${a.dur} min</small></div><div style="flex:1;min-width:0"><b class="clip" style="display:block">${esc(a.who)}</b><span class="sub clip" style="display:block;font-size:12.5px">${esc(a.kind)} · ${esc(a.what)}</span></div><span class="chip ${st[1]}">${st[0]}</span>
    <div class="appt-a">${a.st === 'booked' ? `<button class="ghost sm" data-act="apptRemind" data-arg="${esc(a.id)}">${I('wa', 14)} Remind</button>` : ''}${a.st !== 'done' && a.st !== 'noshow' ? `<button class="ghost sm" data-act="apptSet" data-arg="${esc(a.id)}|done">${I('check', 14, 2.6)} Done</button><button class="ghost sm" data-act="apptSet" data-arg="${esc(a.id)}|noshow">No-show</button>` : ''}<button class="ghost sm icon" data-act="apptDel" data-arg="${esc(a.id)}" aria-label="Delete">${I('bin', 14)}</button></div></div>`; }).join('') : `<div class="empty" style="padding:28px 8px">${I('cal', 26)}<p style="margin:10px 0 14px">Nothing booked ${sel === t ? 'today' : 'this day'}.</p><button class="ghost" data-act="apptAdd">${I('plus', 14, 2.4)} Add ${esc(apptWord().toLowerCase())}</button></div>`}</section>
  <section class="card pad${R(120)}" style="flex:2 1 280px;display:flex;flex-direction:column;gap:10px"><div class="hd"><h2>Follow-ups</h2><button class="ghost sm" data-go="today">All</button></div>
  ${fu.length ? fu.slice(0, 8).map(x => `<label class="hd" style="gap:10px;font-size:13.5px;justify-content:flex-start"><input type="checkbox" data-act="taskTick" data-arg="${esc(x.id)}"> <span class="wrap" style="flex:1">${esc(x.title)}</span></label>`).join('') : `<p class="sub" style="margin:0;font-size:13px">No follow-ups ${sel === t ? 'left today' : 'on this day'}.</p>`}
  <p class="note" style="margin:6px 0 0">${I('bell', 13)} Turn on reminders in Settings and Cliently pings this device 30 minutes before each ${esc(apptWord().toLowerCase())}.</p></section></div>`;
};
XM.apptAdd = (m, box, cancel) => { const cs = (S.customers || []).slice(0, 400);
  return box('Add ' + apptWord().toLowerCase(), `<label class="fld">Who<input class="inp" id="apWho" list="apCust" placeholder="Name" value="${esc(m.who || '')}" autocomplete="off"><datalist id="apCust">${cs.map(c => `<option value="${esc(c.name)}">`).join('')}</datalist></label>
  <label class="fld">What for<input class="inp" id="apWhat" placeholder="e.g. ${esc(apptWord())}"></label>
  <div style="display:flex;gap:10px"><label class="fld" style="flex:1">Date<input class="inp" id="apDay" type="date" value="${esc(S.calDay || today())}"></label><label class="fld" style="flex:1">Time<input class="inp" id="apAt" type="time" value="11:00" step="900"></label></div>
  <label class="fld">How long<select class="inp" id="apDur">${[15, 30, 45, 60, 90, 120].map(x => `<option value="${x}" ${x === 30 ? 'selected' : ''}>${x < 60 ? x + ' min' : x / 60 + ' hour' + (x > 60 ? 's' : '')}</option>`).join('')}</select></label>`,
  `${cancel}<button class="btn" style="flex:2" data-act="apptSave">Save</button>`); };
Object.assign(ACT, {
  calDay(d){ S.calDay = d; soft(false); }, calWk(n){ const t = today(), wk0 = S.calWeek || addDays(t, -((new Date(t + 'T12:00:00').getDay() + 6) % 7)); S.calWeek = addDays(wk0, +n); S.calDay = S.calWeek; soft(false); },
  calToday(){ S.calWeek = null; S.calDay = today(); soft(false); },
  apptAdd(){ S.modal = {type:'apptAdd'}; modal(); setTimeout(() => { const i = $('apWho'); if (i) i.focus(); }, 60); },
  apptSave(){ const who = tidy(($('apWho') || {}).value), what = tidy(($('apWhat') || {}).value), day = ($('apDay') || {}).value, at = ($('apAt') || {}).value || '11:00', dur = +(($('apDur') || {}).value) || 30;
    if (!who) { toast('Who is it with?'); return $('apWho').focus(); } if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return toast('Pick a date');
    seedAppts(); const c = (S.customers || []).find(x => x.name.toLowerCase() === who.toLowerCase());
    S.appts.push({id:'a' + Date.now().toString(36), cust:c ? c.id : null, who, phone:c ? c.phone : '', what:what || apptWord(), kind:apptWord(), day, at, dur, st:'booked'});
    S.calDay = day; S.modal = null; modal(); soft(); scheduleSync && scheduleSync(); toast(`${apptWord()} booked · ${niceDay(day)}, ${t12(at)}`); },
  apptSet(arg){ const [id, st] = String(arg).split('|'), a = (S.appts || []).find(x => x.id === id); if (!a) return; const old = a.st; a.st = st; soft(false); scheduleSync && scheduleSync(); toast(st === 'done' ? 'Marked done' : 'Marked no-show', () => { a.st = old; soft(false); }); },
  apptRemind(id){ const a = (S.appts || []).find(x => x.id === id); if (!a) return; const biz = (S.profile && S.profile.name) || 'us';
    openOut(waLink(a.phone, `Hi ${a.who.split(' ')[0]}, a reminder of your ${a.kind.toLowerCase()} with ${biz} on ${niceDay(a.day)} at ${t12(a.at)}. Reply YES to confirm. 🙏`)); a.st = 'confirmed'; soft(false); scheduleSync && scheduleSync(); }
});
function meId() { return AUTH ? AUTH.uid : (S.viewAs === 'sales' ? 'Anjali' : 'You'); }
function myTasks() { const all = S.tasks || []; if (isOwner()) return all; const me = meId(); return all.filter(t => !t.to || t.to === me); }
function assignees() {
  if (!AUTH) return [{id:'Anjali', name:'Anjali', role:'sales'}, {id:'Ravi', name:'Ravi', role:'dispatch'}, {id:'Karan', name:'Karan', role:'billing'}];
  return (S.members || []).filter(m => !m.me && m.status === 'active').map(m => ({id:m.uid, name:m.name, role:m.role}));
}
const ROLEWORD = {sales:'Sales', dispatch:'Dispatch', billing:'Billing'};
XM.taskAdd = (m, box, cancel) => { const cs = (S.customers || []).slice(0, 400), own = isOwner(), as = own ? assignees() : [];
  const howOpt = [['call','Call'],['wa','WhatsApp'],['visit','Visit'],['mail','Email'],['task','Other work']];
  return box('New follow-up', `<label class="fld">What needs to be done?<input class="inp" id="tkWhat" placeholder="e.g. Call about restock, send price list" value="${esc(m.what || '')}" autocomplete="off"></label>
  <label class="fld">Which customer?<input class="inp" id="tkWho" list="tkCust" placeholder="Type a name (optional)" autocomplete="off" value="${esc(m.who || '')}"><datalist id="tkCust">${cs.map(c => `<option value="${esc(c.name)}">`).join('')}</datalist></label>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><label class="fld" style="flex:1 1 140px">How<select class="inp" id="tkHow">${opt(howOpt, m.how || 'call')}</select></label><label class="fld" style="flex:1 1 140px">When<select class="inp" id="tkDue">${opt([['today','Today'],['tomorrow','Tomorrow'],['week','This week']], m.due || S.newDue || 'today')}</select></label></div>
  ${own ? `<label class="fld">Who will do it?<select class="inp" id="tkTo"><option value="">Me</option>${as.map(a => `<option value="${esc(a.id)}" ${a.role === 'sales' ? '' : 'disabled'}>${esc(a.name)} · ${ROLEWORD[a.role] || a.role}${a.role === 'sales' ? '' : ' — can’t see follow-ups'}</option>`).join('')}</select></label>
  <p class="note" style="margin:0">${as.some(a => a.role === 'sales') ? 'It shows up in their <b>My day</b> on their phone.' : `No sales staff yet. Add someone with the <b>Sales</b> role in <a href="#" data-act="tkTeam" style="color:inherit">Team</a> to hand them follow-ups.`}</p>` : ''}`,
  `${cancel}<button class="btn" style="flex:2" data-act="taskSave">${I('plus', 15, 2.4)} Add follow-up</button>`); };
Object.assign(ACT, {
  taskAdd(what, x){ x = x && typeof x === 'object' ? x : {}; S.drawer = null; drawer(); S.menu = null; S.modal = Object.assign({type:'taskAdd', what:typeof what === 'string' ? what : ''}, x); modal(); if (AUTH && isOwner() && !S.members) loadTeam().then(() => { if (S.modal && S.modal.type === 'taskAdd') { const v = ($('tkWhat') || {}).value; S.modal.what = v; modal(); } }); setTimeout(() => { const i = $('tkWhat'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 60); },
  tkTeam(){ S.modal = null; modal(); go('team'); },
  taskSave(){ const what = tidy(($('tkWhat') || {}).value), who = tidy(($('tkWho') || {}).value), how = ($('tkHow') || {}).value || 'task', due = ($('tkDue') || {}).value || 'today', to = ($('tkTo') || {}).value || '';
    if (!what) { toast('Write what needs to be done'); return $('tkWhat').focus(); }
    const c = who ? (S.customers || []).find(x => x.name.toLowerCase() === who.toLowerCase()) : null, a = to ? assignees().find(x => x.id === to) : null;
    const lab = {today:'Today', tomorrow:'Tomorrow', week:'This week'}[due] || 'Today';
    const t = {id:'t' + Date.now() + Math.random().toString(36).slice(2, 5), title:what + (who && !c ? ' — ' + who : ''), type:how, cust:c ? c.id : null, due, when:'Any time', done:false};
    if (a) { t.to = a.id; t.toName = a.name; }
    if (!isOwner()) t.to = meId(); else if (AUTH) t.by = AUTH.name;
    S.newDue = due; S.tasks.unshift(t); S.modal = null; modal(); if (S.page !== 'today' && S.page !== 'home') go('today'); else soft(); scheduleSync && scheduleSync();
    const nt = $('newTask'); if (nt) nt.value = '';
    toast(a ? `Given to ${a.name} · ${lab}` : `Added to ${lab}`); }
});
const REM = () => Object.assign({on:false, sum:true, at:'21:00', morning:true}, LS.get('rem') || {});
async function notify(title, body, tag, go) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return false;
  const opt = {body, tag, icon:'icons/icon-192.png', badge:'icons/icon-192.png', data:{go}};
  try { const r = navigator.serviceWorker && await Promise.race([navigator.serviceWorker.getRegistration(), new Promise(res => setTimeout(res, 800))]); if (r && r.showNotification) { await r.showNotification(title, opt); return true; } } catch (e) {}
  try { const n = new Notification(title, opt); n.onclick = () => { window.focus(); if (go) remGo(go); n.close(); }; return true; } catch (e) { return false; }
}
const goPage = p => { try { go(p); } catch (e) {} };
function remGo(g) { if (g === 'daysum') ACT.daySum(); else if (typeof g === 'string') goPage(g); }
navigator.serviceWorker && navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.go) { if (e.data.go === 'daysum') ACT.daySum(); else goPage(e.data.go); } });
function remSeen(k) { const s = LS.get('remSeen') || {}; if (s[k]) return true; s[k] = Date.now(); const cut = Date.now() - 3 * 864e5; Object.keys(s).forEach(x => { if (s[x] < cut) delete s[x]; }); LS.set('remSeen', s); return false; }
function remTick() {
  if (typeof S === 'undefined' || !S || (typeof AUTH !== 'undefined' && AUTH && !AUTH.bizKey && !AUTH.bizId)) return;
  const r = REM(); if (!r.on) return; const now = new Date(), t = today(), mins = now.getHours() * 60 + now.getMinutes();
  (S.appts || []).filter(a => a.day === t && a.st !== 'done' && a.st !== 'noshow').forEach(a => { const [h, m] = a.at.split(':').map(Number), left = h * 60 + m - mins;
    if (left <= 30 && left > -5 && !remSeen('ap' + a.id + t)) notify(`${a.kind} at ${t12(a.at)}`, left > 0 ? `In ${left} minutes. Open Cliently to see who.` : 'Starting now.', 'ap' + a.id, 'cal'); });
  if (r.morning && mins >= 9 * 60 && mins < 12 * 60) { const fu = (S.tasks || []).filter(x => !x.done && (x.due === 'today' || x.due === 'overdue')).length, due = (S.invoices || []).filter(i => i.status === 'due' || i.status === 'overdue').length, ap = (S.appts || []).filter(a => a.day === t).length;
    if ((fu || due || ap) && !remSeen('am' + t)) notify('Your day in Cliently', [fu && pl(fu, 'follow-up', 'follow-ups'), ap && pl(ap, apptWord().toLowerCase(), apptWord().toLowerCase() + 's'), due && pl(due, 'payment', 'payments') + ' due'].filter(Boolean).join(' · '), 'am', 'today'); }
  const [sh, sm] = r.at.split(':').map(Number);
  if (r.sum && isOwner() && mins >= sh * 60 + sm && mins < 23 * 60 + 59 && !remSeen('sum' + t)) notify('Your day-end summary is ready', 'Tap to see today and send it to your WhatsApp.', 'sum', 'daysum');
}
setInterval(remTick, 60000); setTimeout(remTick, 4000);
function daySumData() {
  const t = today(), od = (S.orders || []).filter(o => isTod(o.date)), paid = (S.invoices || []).filter(i => i.status === 'paid' && (isTod(i.date) || i.paidOn === t));
  const fuAll = (S.tasks || []).filter(x => x.due === 'today' || x.due === 'overdue'), tmr = (S.appts || []).filter(a => a.day === addDays(t, 1));
  return {date:niceDay(t), sales:SALES_TODAY() || 0, target:S.target || 0, orders:od.length, ordAmt:od.reduce((a, o) => a + (+o.amt || 0), 0), shipped:(S.orders || []).filter(o => o.status === 'shipped' && isTod(o.date)).length,
    leads:(S.deals || []).filter(d => d.idle === 0 || d.fresh).length, won:(S.deals || []).filter(d => d.won === t).length, paid:paid.reduce((a, i) => a + (+i.amt || 0), 0), paidN:paid.length,
    fuDone:fuAll.filter(x => x.done).length, fuLeft:fuAll.filter(x => !x.done).length, apToday:(S.appts || []).filter(a => a.day === t && a.st === 'done').length, apTmr:tmr.length, due:(S.invoices || []).filter(i => i.status === 'overdue').reduce((a, i) => a + (+i.amt || 0), 0)};
}
function daySumText(d) {
  const biz = (S.profile && S.profile.name) || 'Cliently';
  return [`*${biz} · Day summary*`, d.date, '', T().hasOrders !== false ? `💰 Sales today: ${inr(d.sales)}${d.target ? ` (target ${inr(d.target)})` : ''}` : '', T().hasOrders ? `📦 Orders: ${d.orders} new${d.ordAmt ? ' · ' + inr(d.ordAmt) : ''}` : '', `🆕 New ${W().dealsLc}: ${d.leads}`, d.paidN ? `✅ Payments in: ${inr(d.paid)} (${d.paidN})` : '', `📞 Follow-ups: ${d.fuDone} done · ${d.fuLeft} left`, d.apToday ? `🗓 ${apptWord()}s done: ${d.apToday}` : '', d.apTmr ? `⏭ Tomorrow: ${pl(d.apTmr, apptWord().toLowerCase(), apptWord().toLowerCase() + 's')}` : '', d.due ? `⚠️ Overdue payments: ${inr(d.due)}` : ''].filter((x, i) => x || i === 2).join('\n');
}
XM.daySum = (m, box) => { const d = daySumData(), k = (a, b, c) => `<div class="dsk"><span class="sub">${a}</span><b>${b}</b>${c ? `<small>${c}</small>` : ''}</div>`;
  return box('Day-end summary', `<div class="dsgrid">${T().hasOrders !== false ? k('Sales today', inr(d.sales), d.target ? Math.round(d.sales * 100 / d.target) + '% of target' : '') : ''}${T().hasOrders ? k('Orders', d.orders, d.ordAmt ? inr(d.ordAmt) : '') : ''}${k('New ' + W().dealsLc, d.leads)}${k('Payments in', inr(d.paid), pl(d.paidN, 'payment', 'payments'))}${k('Follow-ups', d.fuDone + ' done', d.fuLeft + ' left')}${k('Tomorrow', d.apTmr, apptWord().toLowerCase() + 's')}</div>
  <p class="note" style="margin:0">${I('lock', 13)} Made on this device. Our server can’t read your numbers, so it can’t send this by itself — one tap opens WhatsApp with it ready. Pick “Message yourself” or anyone you like.</p>`,
  `<button class="ghost" style="flex:1" data-act="daySumCopy">${I('copy', 15)} Copy</button><button class="btn" style="flex:2" data-act="daySumWa">${I('wa', 15)} Send to my WhatsApp</button>`, 520); };
Object.assign(ACT, {
  daySum(){ S.modal = {type:'daySum'}; modal(); },
  daySumWa(){ const p = (S.profile && S.profile.phone) || (typeof AUTH !== 'undefined' && AUTH && AUTH.phone) || ''; openOut(waLink(p, daySumText(daySumData()))); LS.set('sumSent', today()); },
  daySumCopy(){ const s = daySumText(daySumData()); try { navigator.clipboard.writeText(s).then(() => toast('Summary copied'), () => toast('Couldn’t copy')); } catch (e) { toast('Couldn’t copy'); } },
  async remTog(k){ const r = REM();
    if (k === 'on' && !r.on) { if (!('Notification' in window)) return toast('This browser can’t show reminders'); const p = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission(); if (p !== 'granted') return toast('Allow notifications for Cliently in your browser settings, then try again'); r.on = true; notify('Reminders are on', 'You’ll get a ping before appointments and when your day summary is ready.', 'remon'); }
    else r[k] = !r[k]; LS.set('rem', r); soft(false); },
  remAt(v){ const r = REM(); r.at = v; LS.set('rem', r); toast('Summary time set to ' + t12(v)); }
});
function remCard() { const r = REM(), sw = (k, on) => `<button class="sw ${on ? 'on' : ''}" data-act="remTog" data-arg="${k}" aria-pressed="${on}" aria-label="Toggle"><i></i></button>`;
  return `<section class="card pad" id="reminders" style="display:flex;flex-direction:column;gap:12px"><div><h2>Reminders</h2><p class="sub" style="font-size:13px;margin:4px 0 0">Pings on this device — no names on the lock screen. They come while Cliently is open or running in the background.</p></div>
  <div class="set">${icoBox('bell', 40)}<div style="flex:1;min-width:0"><b style="font-size:14px">Reminders on this device</b><div class="sub" style="font-size:12.5px">${r.on ? 'On · 30 min before each ' + esc(apptWord().toLowerCase()) : 'Off'}</div></div>${sw('on', r.on)}</div>
  ${r.on ? `<div class="set">${icoBox('today', 40)}<div style="flex:1;min-width:0"><b style="font-size:14px">Morning plan</b><div class="sub" style="font-size:12.5px">Follow-ups, appointments and payments due today</div></div>${sw('morning', r.morning)}</div>
  ${isOwner() ? `<div class="set">${icoBox('wa', 40)}<div style="flex:1;min-width:0"><b style="font-size:14px">Day-end summary</b><div class="sub" style="font-size:12.5px">Ready at <input type="time" class="inp tsm" id="remAt" value="${esc(r.at)}" aria-label="Summary time"> · send it to your WhatsApp in one tap</div></div>${sw('sum', r.sum)}</div>` : ''}` : ''}
  ${isOwner() ? `<button class="ghost sm" data-act="daySum" style="align-self:flex-start">${I('wa', 14)} See today’s summary now</button>` : ''}</section>`; }
function getLoc() { return new Promise(res => { if (!navigator.geolocation) return res(null); navigator.geolocation.getCurrentPosition(p => res({lat:+p.coords.latitude.toFixed(5), lng:+p.coords.longitude.toFixed(5), acc:Math.round(p.coords.accuracy)}), () => res(null), {enableHighAccuracy:true, timeout:15000, maximumAge:60000}); }); }
const mapUrl = l => 'https://www.google.com/maps?q=' + l.lat + ',' + l.lng;
function attHTML(r, mine) {
  const at = (t, l, w) => `<span class="att-i">${I(w === 'in' ? 'loc' : 'check', 13)} ${w === 'in' ? 'In' : 'Out'} ${hm(t)}${l ? ` · <a href="${mapUrl(l)}" target="_blank" rel="noopener">on map</a>${l.acc > 200 ? ' (rough)' : ''}` : ' · <span class="sub">no location</span>'}</span>`;
  if (!r.inAt) return mine ? `<button class="btn" data-act="checkIn">${I('loc', 15)} Check in</button>` : '';
  return `<div class="att">${at(r.inAt, r.inLoc, 'in')}${r.outAt ? at(r.outAt, r.outLoc, 'out') : mine ? `<button class="ghost sm" data-act="checkOut">Check out</button>` : ''}</div>`;
}
Object.assign(ACT, {
  async checkIn(){ if (!S.my || S.my.day !== today()) S.my = {day:today(), log:[], sent:null}; toast('Getting your location…'); const l = await getLoc(); S.my.inAt = Date.now(); S.my.inLoc = l; if (!S.my.started) S.my.started = S.my.inAt; soft(false); scheduleSync && scheduleSync(); toast(l ? 'Checked in at ' + hm(S.my.inAt) : 'Checked in · location was off'); },
  async checkOut(){ if (!S.my || !S.my.inAt) return; const l = await getLoc(); S.my.outAt = Date.now(); S.my.outLoc = l; soft(false); scheduleSync && scheduleSync(); toast('Checked out at ' + hm(S.my.outAt) + ' · remember to send your report'); }
});
function wishList(days) {
  const out = [], base = new Date(); base.setHours(12, 0, 0, 0);
  for (let i = 0; i <= days; i++) { const d = new Date(base); d.setDate(d.getDate() + i); const md = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    (S.customers || []).forEach(c => { if (c.bday === md) out.push({c, k:'bday', in:i}); if (c.anniv === md) out.push({c, k:'anniv', in:i}); }); }
  return out;
}
const COWORDS = /\b(traders?|hardware|steel|works|enterprises?|industries|agro|mart|stores?|clinic|hospital|pvt|ltd|llp|co\.?|company|fabricators|constructions?|solutions|services|foods|realty|studios?|agency|academy|school|institute|motors|sons)\b/i;
const wishText = (c, k) => { const biz = tidy((S.profile && S.profile.name) || ''), n = COWORDS.test(c.name) || c.name.split(' ').length > 3 ? c.name : c.name.split(' ')[0], sign = biz ? ` — Team ${biz}` : '';
  return k === 'bday' ? `Happy Birthday ${n}! 🎉 Wishing you a wonderful year ahead.${sign}` : `Happy Anniversary ${n}! 💐 Wishing you lots of happiness.${sign}`; };
function demoDates() { try { if ((typeof AUTH === 'undefined' || !AUTH) && !S.empty && (S.customers || []).length > 3 && !S.customers.some(c => c.bday || c.anniv)) { { const md = n => { const d = new Date(); d.setDate(d.getDate() + n); return String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }; S.customers[1].bday = md(0); S.customers[3].anniv = md(3); } } } catch (e) {} }
function wishesHTML() {
  demoDates(); const L = wishList(7); if (!L.length) return '';
  const sent = LS.get('wished') || {}, key = w => w.c.id + w.k + new Date().getFullYear();
  return `<section class="card pad" style="display:flex;flex-direction:column;gap:10px"><div class="hd"><h2>${I('gift', 18)} Wishes</h2><span class="sub">${L.filter(w => !w.in).length ? pl(L.filter(w => !w.in).length, 'today', 'today') : 'This week'}</span></div>
  ${L.slice(0, 6).map(w => `<div class="wish"><span class="av" style="${avS(w.c.av)}">${esc(w.c.ini)}</span><div style="flex:1;min-width:0"><b class="clip" style="display:block">${esc(w.c.name)}</b><span class="sub" style="font-size:12.5px">${w.k === 'bday' ? 'Birthday' : 'Anniversary'} · ${w.in === 0 ? '<b style="color:var(--ok)">today</b>' : w.in === 1 ? 'tomorrow' : 'in ' + w.in + ' days'}</span></div>${w.in === 0 ? (sent[key(w)] ? `<span class="chip ok">${I('check', 11, 3)} Sent</span>` : `<button class="btn sm" data-act="wishSend" data-arg="${w.c.id}|${w.k}">${I('wa', 14)} Send wish</button>`) : ''}</div>`).join('')}</section>`;
}
Object.assign(ACT, {
  wishSend(arg){ const [id, k] = String(arg).split('|'), c = (S.customers || []).find(x => x.id === id); if (!c) return; openOut(waLink(c.phone, wishText(c, k))); const s = LS.get('wished') || {}; s[c.id + k + new Date().getFullYear()] = 1; LS.set('wished', s); soft(false); },
  custDates(id){ const c = (S.customers || []).find(x => x.id === id); if (!c) return; const b = ($('cBday') || {}).value || '', a = ($('cAnniv') || {}).value || ''; c.bday = b ? b.slice(5) : ''; c.anniv = a ? a.slice(5) : ''; scheduleSync && scheduleSync(); toast('Dates saved'); }
});
const mdToInput = md => md ? '2000-' + md : '';
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
Object.assign(ACT, {
  micGo(){
    if (!SR) return toast('Voice typing works in Chrome and Edge. On a phone, tap the mic on your keyboard.');
    if (rec) { rec.stop(); return; }
    if (!LS.get('micOk')) return ask('Speak instead of typing?', 'Your browser turns your voice into text using its own speech service (Google in Chrome). Only the words you say go there — nothing from your data. Cliently itself never stores the audio.', 'Turn on voice', () => { LS.set('micOk', 1); ACT.micGo(); });
    const inp = $('aiInput'); if (!inp) return; rec = new SR(); rec.lang = /Hindi|हिन्दी|Hinglish/.test(S.lang) ? 'hi-IN' : 'en-IN'; rec.interimResults = true; rec.maxAlternatives = 1;
    const btn = $('micBtn'); btn && btn.classList.add('live'); const before = inp.value ? inp.value + ' ' : '';
    rec.onresult = e => { inp.value = before + [...e.results].map(r => r[0].transcript).join(' '); };
    rec.onerror = e => { toast(e.error === 'not-allowed' ? 'Allow the microphone for Cliently to speak' : e.error === 'no-speech' ? 'Didn’t hear anything — try again' : 'Voice typing isn’t available here'); };
    rec.onend = () => { rec = null; const b = $('micBtn'); b && b.classList.remove('live'); inp.focus(); };
    try { rec.start(); } catch (e) { rec = null; }
  }
});
const L10N = {
  Hinglish:{'Home':'Home', 'Today':'Aaj', 'Inbox':'Inbox', 'Apps':'Apps', 'Sell':'Bikri', 'Grow':'Badhao', 'Team':'Team', 'More':'Aur', 'Customers':'Customers', 'Enquiries':'Enquiries', 'Orders':'Orders', 'Products':'Products', 'Billing':'Billing / Bill', 'Campaigns':'Campaigns', 'Website':'Website', 'Reviews':'Reviews', 'Automations':'Auto kaam', 'Reports':'Reports', 'Settings':'Settings', 'Security & privacy':'Security & privacy', 'My day':'Mera din', 'Calendar':'Calendar',
    'Today at a glance':'Aaj ek nazar mein', 'Needs you today':'Aaj aapka kaam', 'Key numbers':'Zaroori numbers', 'Messages':'Messages', 'Wishes':'Shubhkamnayein', 'Follow-ups':'Follow-ups', 'Arrange Home':'Home set karo',
    'Add':'Jodo', 'Help & support':'Madad', 'Help & complaints':'Madad aur shikayat', 'What’s the problem?':'Kya dikkat hai?', 'Your complaints':'Aapki shikayatein', 'Call me back':'Mujhe call karo', 'Something else':'Kuch aur', 'New follow-up':'Naya follow-up', 'What needs to be done?':'Kya kaam karna hai?', 'Which customer?':'Kis customer ka?', 'How':'Kaise', 'When':'Kab', 'Who will do it?':'Kaun karega?', 'Me':'Main khud', 'Add follow-up':'Follow-up jodo', 'Other work':'Aur kaam', 'Calls to make':'Ye calls karni hain', 'No follow-ups yet':'Abhi koi follow-up nahi', 'Save':'Save karo', 'Cancel':'Rehne do', 'Close':'Band karo', 'Done':'Ho gaya', 'Send':'Bhejo', 'Delete':'Hatao', 'Undo':'Wapas', 'Restore':'Wapas lao', 'Back':'Peeche', 'Later':'Baad mein', 'All':'Sab', 'Connect':'Jodo', 'Import':'Import', 'Remind':'Yaad dilao', 'No-show':'Nahi aaye', 'Copy':'Copy', 'Mark lost':'Haath se gaya', 'Send wish':'Wish bhejo', 'Check in':'Haazri lagao', 'Check out':'Chhutti', 'Start day':'Din shuru karo', 'Send today’s report':'Aaj ki report bhejo',
    'Everyone':'Sab log', 'Private notes':'Private notes', 'History':'Purani baatein', 'Recycle bin':'Recycle bin', 'Reminders':'Reminders', 'Day-end summary':'Din ka hisaab', 'Send to my WhatsApp':'Mere WhatsApp pe bhejo', 'Merge duplicates':'Double naam milao', 'Import customers':'Customers import karo', 'Leads':'Leads', 'New':'Naya', 'Booked':'Booked', 'Confirmed':'Pakka', 'Paid':'Paid', 'Due':'Baaki', 'Overdue':'Late baaki',
    'Good morning':'Good morning', 'Good afternoon':'Namaste', 'Good evening':'Shubh sandhya', 'Search name, city or phone…':'Naam, shehar ya phone dhoondo…'},
  'हिन्दी':{'Home':'होम', 'Today':'आज', 'Inbox':'इनबॉक्स', 'Apps':'ऐप्स', 'Sell':'बिक्री', 'Grow':'बढ़ाएँ', 'Team':'टीम', 'More':'और', 'Customers':'ग्राहक', 'Enquiries':'पूछताछ', 'Orders':'ऑर्डर', 'Products':'प्रोडक्ट', 'Billing':'बिल', 'Campaigns':'कैंपेन', 'Website':'वेबसाइट', 'Reviews':'रिव्यू', 'Automations':'ऑटो काम', 'Reports':'रिपोर्ट', 'Settings':'सेटिंग्स', 'Security & privacy':'सुरक्षा और प्राइवेसी', 'My day':'मेरा दिन', 'Calendar':'कैलेंडर',
    'Today at a glance':'आज एक नज़र में', 'Needs you today':'आज के काम', 'Key numbers':'ज़रूरी आँकड़े', 'Messages':'मैसेज', 'Wishes':'शुभकामनाएँ', 'Follow-ups':'फ़ॉलो-अप', 'Arrange Home':'होम सजाएँ',
    'Add':'जोड़ें', 'Save':'सेव करें', 'Cancel':'रद्द करें', 'Close':'बंद करें', 'Done':'हो गया', 'Send':'भेजें', 'Delete':'हटाएँ', 'Undo':'वापस', 'Restore':'वापस लाएँ', 'Back':'पीछे', 'Later':'बाद में', 'All':'सब', 'Connect':'जोड़ें', 'Import':'इम्पोर्ट', 'Remind':'याद दिलाएँ', 'No-show':'नहीं आए', 'Copy':'कॉपी', 'Mark lost':'हाथ से गया', 'Send wish':'शुभकामना भेजें', 'Check in':'हाज़िरी लगाएँ', 'Check out':'छुट्टी', 'Start day':'दिन शुरू करें', 'Send today’s report':'आज की रिपोर्ट भेजें',
    'Everyone':'सभी', 'Private notes':'निजी नोट्स', 'History':'पुराना रिकॉर्ड', 'Recycle bin':'रीसायकल बिन', 'Reminders':'रिमाइंडर', 'Day-end summary':'दिन का हिसाब', 'Send to my WhatsApp':'मेरे WhatsApp पर भेजें', 'Merge duplicates':'दोहरे नाम मिलाएँ', 'Import customers':'ग्राहक इम्पोर्ट करें', 'Leads':'लीड्स', 'New':'नया', 'Booked':'बुक', 'Confirmed':'पक्का', 'Paid':'चुकाया', 'Due':'बाकी', 'Overdue':'देर से बाकी',
    'Good morning':'सुप्रभात', 'Good afternoon':'नमस्ते', 'Good evening':'शुभ संध्या', 'Search name, city or phone…':'नाम, शहर या फ़ोन खोजें…'}
};
(() => { const X = {"Hinglish": {"Help & support": "Madad", "See plans": "Plans dekho", "Encrypted & private": "Taale mein, private", "You’re looking at": "Aap dekh rahe ho", "sample data": "sample data", "so you can explore.": "taaki aap ghoom ke dekh sako.", "Start with my data": "Apne data se shuru karo", "Keep exploring": "Aur dekho", "so far from": "ab tak, kahan se", "than yesterday.": "kal se.", "and": "aur", "New order": "Naya order", "Add customer": "Customer jodo", "New bill": "Naya bill", "Follow-up": "Follow-up", "Ask Cliently": "Cliently se poocho", "Today’s target": "Aaj ka target", "today": "aaj", "Your day-end summary is ready": "Din ka hisaab taiyaar hai", "See summary": "Hisaab dekho", "Sales today": "Aaj ki bikri", "vs yesterday": "kal ke mukable", "target": "target", "now": "abhi", "Orders today": "Aaj ke orders", "From all channels": "Sab jagah se", "To dispatch": "Bhejne hain", "Unread chats": "Bina padhe chats", "Website visitors today": "Aaj website pe log", "COD orders to confirm": "COD orders pakke karne hain", "orders are late": "orders late hain", "orders to dispatch": "orders bhejne hain", "enquiries going quiet": "enquiries thandi pad rahi hain", "payment overdue": "payment late hai", "products to restock": "maal dobara mangwana hai", "Low or out of stock": "Kam ya khatam", "Full report": "Poori report", "COD to confirm": "COD pakka karo", "Action": "Kaam", "On the way": "Raste mein", "With couriers now": "Abhi courier ke paas", "Came back (RTO)": "Wapas aaya (RTO)", "Courier brought it back": "Courier wapas laaya", "Calls": "Calls", "Not connected": "Juda nahi", "Revenue": "Kamai", "This period": "Is samay", "Previous": "Pichhla", "Where sales come from": "Bikri kahan se aati hai", "This month": "Is mahine", "Cliently noticed": "Cliently ne dekha", "Send a win-back": "Wapas bulao", "Restock now": "Abhi mangwao", "See COD orders": "COD orders dekho", "Open inbox": "Inbox kholo", "Off": "Band", "WhatsApp is not connected": "WhatsApp juda nahi hai", "Instagram is not connected": "Instagram juda nahi hai", "Gmail is not connected": "Gmail juda nahi hai", "Calls aren’t connected yet": "Calls abhi jude nahi", "Connect calls": "Calls jodo", "Watch how": "Dekho kaise", "Top products": "Sabse zyada bikne wale", "Team this month": "Is mahine team", "Leaderboard": "Kaun aage", "Call": "Call", "Email": "Email", "This week": "Is hafte", "Directions": "Rasta", "done today": "aaj ho gaye", "today’s follow-ups done": "aaj ke follow-ups ho gaye", "Calls to make": "Calls karni hain", "How it works": "Kaise chalta hai", "Connect your chats": "Apne chats jodo", "Connect WhatsApp": "WhatsApp jodo", "Watch how WhatsApp connects": "Dekho WhatsApp kaise judta hai", "Open value": "Khuli value", "Total value of open enquiries": "Khuli enquiries ki kul value", "Likely to come in": "Aane ki ummeed", "Estimate": "Andaaza", "Won this month": "Is mahine jeete", "Turned into orders": "Order bane", "Follow up": "Follow up karo", "No reply from them": "Unka jawab nahi aaya", "Mine": "Mere", "New enquiry": "Nayi enquiry", "Hot": "Garam", "Chance of a yes": "Haan ka chance", "Create order": "Order banao", "Warm": "Theek-thaak", "Interested, needs a push": "Interested hai, thoda dhakka chahiye", "Cold": "Thanda", "Early, or slipping away": "Shuruaat ya haath se ja raha", "All your customers": "Saare customers", "Best buyers": "Sabse acche kharidaar", "Give early access": "Pehle mauka do", "Regulars": "Pakke grahak", "Offer a bundle": "Combo offer do", "Slipping away": "Door ho rahe", "Last-chance offer": "Aakhri mauka offer", "Duplicates": "Do baar wale", "Name": "Naam", "Group": "Group", "Spent": "Kharcha", "Last order": "Aakhri order", "Came from": "Kahan se aaya", "Confirm": "Pakka karo", "COD needs a yes": "COD ke liye haan chahiye", "Pack & dispatch": "Pack karke bhejo", "Hand to courier": "Courier ko do", "With the courier": "Courier ke paas", "All done": "Sab ho gaya", "Late": "Late", "Returns": "Wapsi", "See RTO risk": "RTO khatra dekho", "Order": "Order", "Customer": "Customer", "Items": "Saamaan", "Amount": "Rakam", "Payment": "Payment", "Placed": "Kab diya", "Next step": "Agla kadam", "Ask": "Poocho", "Catalogue, prices, stock and GST": "Catalogue, daam, stock aur GST", "Add product": "Product jodo", "Product": "Product", "Price": "Daam", "Margin": "Munafa", "Stock": "Stock", "Status": "Haal", "In stock": "Stock mein", "Low stock": "Kam stock", "Out of stock": "Khatam", "Collected": "Mil gaya", "Paid on invoices": "Bills pe mila", "Not due yet": "Abhi time hai", "On time": "Time pe", "Still within the due date": "Abhi date ke andar", "Chase": "Peechha karo", "Past the due date": "Date nikal gayi", "Quotes open": "Khule quotes", "Waiting for a yes": "Haan ka intezaar", "Invoices": "Bills", "Quotes": "Quotes", "New GST invoice": "Naya GST bill", "Number": "Number", "Date": "Tareekh", "Pay link": "Payment link", "Record payment": "Payment likho", "Share": "Bhejo", "Add meeting": "Meeting jodo", "Mon": "Som", "Tue": "Mangal", "Wed": "Budh", "Thu": "Guru", "Fri": "Shukra", "Sat": "Shani", "Sun": "Ravi", "How apps work": "Apps kaise chalte hain", "Connected": "Juda hua", "GST number check": "GST number jaanch", "Pincode auto-fill": "Pincode se apne aap", "Add more": "Aur jodo", "Most connect in one tap": "Zyaadatar ek tap mein judte hain", "Chats & calls": "Chats aur calls", "Business calls": "Business calls", "Google reviews": "Google reviews", "Money": "Paisa", "Orders & shipping": "Orders aur delivery", "Set up": "Set up karo", "Facebook & Instagram lead forms": "Facebook aur Instagram lead forms", "Enquiry form for your website": "Website ke liye enquiry form", "Download your data": "Apna data download karo", "Bills": "Bills", "Payments": "Payments", "Chats": "Chats", "Select all": "Sab chuno", "Last month": "Pichhla mahina", "This financial year": "Is financial saal", "A full year": "Poora saal", "Pick dates": "Tareekh chuno", "All time": "Shuru se ab tak", "Download": "Download", "Profit (est.)": "Munafa (andaaza)", "Price minus cost": "Daam minus laagat", "First reply time": "Pehla jawab kitni der mein", "Average across channels": "Sab jagah ka average", "Said yes": "Haan bola", "Came back undelivered, by courier": "Courier se wapas aaye", "Cash on delivery": "Delivery pe cash", "Prepaid": "Pehle payment", "Sample data.": "Sample data.", "Sales from campaigns": "Campaigns se bikri", "Read rate": "Kitno ne padha", "Most read within minutes": "Zyaadatar minutes mein padh lete hain", "Replies": "Jawab", "Land in your inbox": "Aapke inbox mein aate hain", "Your campaigns": "Aapke campaigns", "New campaign": "Naya campaign", "Sent": "Bhej diya", "Read": "Padha", "Sales": "Bikri", "Always on": "Hamesha chalu", "Scheduled": "Time set", "How sending works": "Bhejna kaise hota hai", "Write once": "Ek baar likho", "Meta approves it": "Meta pass karta hai", "Sent from your number": "Aapke number se jaata hai", "Replies land in Inbox": "Jawab Inbox mein aate hain", "Work that runs by itself": "Apne aap hone wale kaam", "Fewer returned parcels": "Kam parcel wapas", "Recovers sales": "Bikri wapas laata hai", "No enquiry forgotten": "Koi enquiry nahi bhoolegi", "Retention": "Grahak tikaao", "More reviews": "Zyaada reviews", "Delight": "Khushi", "Fast replies": "Tez jawab", "See who visits your website": "Dekho website pe kaun aata hai", "Sign in with Google": "Google se login karo", "Add it to your website": "Website pe lagao", "Sign in here": "Yahan login karo", "Connect Google reviews": "Google reviews jodo", "Watch the demo": "Demo dekho", "Day reports": "Din ki reports", "Members": "Log", "See what a worker sees": "Dekho staff ko kya dikhta hai", "Invite member": "Member bulao", "Dispatch": "Dispatch", "Cash, receipt given": "Cash, raseed di", "Note": "Note", "Not started": "Shuru nahi kiya", "Nothing logged yet": "Abhi kuch likha nahi", "WhatsApp / Instagram not connecting": "WhatsApp / Instagram nahi jud raha", "Payment or plan problem": "Payment ya plan ki dikkat", "Login or password problem": "Login ya password ki dikkat", "Data missing or not saving": "Data gayab ya save nahi ho raha", "App is slow or not opening": "App slow hai ya khul nahi rahi", "Something else": "Kuch aur", "Plans & billing": "Plans aur payment", "Yearly": "Saalana", "Monthly": "Mahina", "Starter": "Starter", "Choose Starter": "Starter lo", "Orders, customers and products": "Orders, customers aur products", "GST invoices and quotes": "GST bills aur quotes", "Chat support": "Chat pe madad", "Most popular": "Sabse pasand", "Growth": "Growth", "Choose Growth": "Growth lo", "Everything in Starter": "Starter ka sab kuch", "WhatsApp campaigns and automations": "WhatsApp campaigns aur apne aap wale kaam", "Reports and team leaderboard": "Reports aur team mein kaun aage", "Chat and WhatsApp support": "Chat aur WhatsApp pe madad", "Pro": "Pro", "Choose Pro": "Pro lo", "Everything in Growth": "Growth ka sab kuch", "Activity log of every change": "Har badlaav ka record", "Fastest support replies": "Sabse tez madad", "Every plan includes": "Har plan mein", "End-to-end encryption": "Poora taala (encryption)", "Phone and laptop apps": "Phone aur laptop apps", "Shared team inbox": "Team ka saanjha inbox", "GST billing": "GST bill", "Free updates": "Free updates", "How much will you save?": "Kitna bachega?", "Team members:": "Team ke log:", "You save": "Aap bachaoge", "Compare all features": "Saari features milao", "Team members": "Team ke log", "Branches": "Branches", "WhatsApp, Instagram and Gmail inbox": "WhatsApp, Instagram aur Gmail inbox", "Orders, dispatch and late-order alerts": "Orders, dispatch aur late order alert", "Connected apps": "Jude apps", "WhatsApp campaigns": "WhatsApp campaigns", "Basic": "Basic", "Full": "Poora", "Cliently AI questions / month": "Cliently AI sawaal / mahina", "Roles and permissions": "Kaun kya dekhe", "Activity log": "Badlaav ka record", "Mobile app": "Mobile app", "Questions": "Sawaal", "Are WhatsApp messages included?": "WhatsApp messages shaamil hain?", "Can I cancel?": "Kya band kar sakte hain?", "Business type, connections and security": "Business ka type, connections aur suraksha", "Your business type": "Aapka business type", "Online store": "Online dukaan", "Real estate": "Property", "Brokers, builders, rentals": "Broker, builder, kiraya", "Coaching & education": "Coaching aur padhai", "Institutes, tutors, courses": "Institute, tutor, courses", "Clinics & health": "Clinic aur sehat", "Doctors, dentists, physios, therapists": "Doctor, dentist, physio, therapist", "Wholesale & trading": "Wholesale aur trading", "Distributors, dealers, traders": "Distributor, dealer, vyapari", "Services & agencies": "Services aur agencies", "Agencies, studios, consultants": "Agency, studio, consultant", "Manufacturing": "Factory", "Travel & events": "Travel aur events", "Tour agents, wedding planners": "Tour agent, wedding planner", "Business profile": "Business ki jaankari", "Add before your first invoice": "Pehle bill se pehle bharo", "Business name": "Business ka naam", "Your GSTIN": "Aapka GSTIN", "Address": "Pata", "UPI ID for payments": "Payment ke liye UPI ID", "Save profile": "Save karo", "Apps & connections": "Apps aur connections", "Open Apps": "Apps kholo", "Assistant name": "Assistant ka naam", "Security": "Suraksha", "Your data is encrypted": "Aapka data taale mein hai", "Open Security": "Suraksha kholo", "Code on every new device": "Har naye phone pe code", "App lock": "App lock", "Recovery key": "Recovery key", "Show recovery key": "Recovery key dikhao", "Signed-in devices": "Login wale devices", "This device": "Ye device", "Sign out": "Log out", "Preferences": "Pasand", "Language": "Bhasha", "Morning summary": "Subah ka hisaab", "Reminders on this device": "Is device pe reminders", "See today’s summary now": "Aaj ka hisaab abhi dekho", "Open bin": "Bin kholo", "Property leads": "Property leads", "Buyers": "Kharidaar", "Site visits": "Site visits", "Properties": "Properties", "New property lead": "Nayi property lead", "Add buyer": "Kharidaar jodo", "Bookings today": "Aaj ki bookings", "Property leads today": "Aaj ki property leads", "Reply fast to win": "Jaldi jawab do, deal jeeto", "Follow-ups due": "Follow-ups baaki", "For today": "Aaj ke liye", "site visits to confirm": "site visits pakki karni", "unit blocked too long": "unit bahut der se block", "No token money yet": "Abhi token nahi mila", "property leads going quiet": "property leads thandi", "New leads": "Nayi leads", "Site visits today": "Aaj ki site visits", "Confirm before they leave home": "Ghar se nikalne se pehle pakka karo", "Bookings": "Bookings", "Units available": "Khaali units", "Visit no-shows": "Nahi aaye", "Since WhatsApp reminders": "WhatsApp reminder ke baad", "Where business comes from": "Kaam kahan se aata hai", "Walk-ins & calls": "Seedhe aaye aur calls", "See hot leads": "Garam leads dekho", "See sources": "Kahan se aaye dekho", "Open properties": "Properties kholo", "Most enquired properties": "Sabse zyada poochhi gayi properties", "enquiries": "enquiries", "Turned into business": "Kaam mein badla", "Book unit": "Unit book karo", "All your buyers": "Saare kharidaar", "Serious buyers": "Pakke kharidaar", "Offer a priority site visit": "Pehle site visit ka offer do", "Share something useful": "Kuch kaam ki cheez bhejo", "Send a personal note": "Apna message bhejo", "Deals": "Deals", "Value": "Value", "Last contact": "Aakhri baat", "No orders yet": "Abhi koi order nahi", "Connect your store": "Apni dukaan jodo", "Add property": "Property jodo", "Property": "Property", "Size": "Size", "Units left": "Bachi units", "Blocked": "Block", "Available": "Khaali", "Sold": "Bik gaya", "Add site visit": "Site visit jodo", "Completed": "Ho gaya", "Which source turns into business": "Kahan se aaye log kaam dete hain", "Walk-ins": "Seedhe aaye", "Meta ads": "Meta ads", "Instant reply to portal leads": "Portal leads ko turant jawab", "Speed wins": "Tezi jeet-ti hai", "Fewer no-shows": "Kam log gayab", "Blocked unit expiry alert": "Block unit ki date ki yaad", "Inventory": "Stock", "Instalment reminder": "Kisht ki yaad", "Collections": "Vasooli", "Operations": "Kaam-kaaj", "Your login, devices and data": "Aapka login, devices aur data", "Your account and privacy": "Aapka account aur privacy", "Create my free account": "Mera free account banao", "Students": "Students", "Fees": "Fees", "Courses": "Courses", "Add student": "Student jodo", "Fees collected today": "Aaj fees mili", "Enquiries today": "Aaj ki enquiries", "fee instalments overdue": "fees ki kisht baaki", "batch almost full": "batch lagbhag bhar gaya", "Tell waiting enquiries": "Intezaar wale logon ko batao", "New enquiries": "Nayi enquiries", "Demo classes today": "Aaj ki demo class", "Remind parents on WhatsApp": "Parents ko WhatsApp pe yaad dilao", "Admissions": "Admissions", "Monthly target": "Mahine ka target", "Fees due this week": "Is hafte ki fees", "Instalments": "Kishtein", "Fees overdue": "Fees baaki", "Past due date": "Date nikal gayi", "Invite to demo": "Demo pe bulao", "Open fees": "Fees kholo", "Most joined courses": "Sabse zyada liye gaye courses", "enrolled": "jude", "Add demo class": "Demo class jodo", "Confirm admission": "Admission pakka karo", "All your students": "Saare students", "Top students": "Sabse acche students", "Ask for a referral": "Kisi aur ka naam maango", "Fees paid": "Fees di", "Last class": "Aakhri class", "Add course": "Course jodo", "Online": "Online", "Course": "Course", "Fee": "Fees", "Duration": "Kitne din", "Seats left": "Bachi seats", "Enrolled": "Jude", "Almost full": "Lagbhag bhara", "Open": "Khula", "Referrals": "Referrals", "Demo class reminder": "Demo class ki yaad", "More attend": "Zyaada aate hain", "Fee instalment reminder": "Fees ki kisht ki yaad", "On-time fees": "Time pe fees", "Absent alert to parent": "Gair-haazri pe parent ko batao", "Treatment plans": "Ilaaj ke plan", "Patients": "Mareez", "Appointments": "Appointments", "Services": "Services", "New treatment plan": "Naya ilaaj plan", "Add patient": "Mareez jodo", "Revenue today": "Aaj ki kamai", "Treatment plans today": "Aaj ke ilaaj plan", "appointments to confirm": "appointments pakki karni", "Before patients forget": "Mareez bhoolne se pehle", "patients due for recall": "mareez dobara bulane hain", "Send a booking link": "Booking link bhejo", "treatment plans going quiet": "ilaaj plan thande", "Appointments today": "Aaj ki appointments", "Unconfirmed": "Pakka nahi", "No-show rate": "Kitne nahi aaye", "Recalls due": "Dobara bulana hai", "Check-ups and follow-ups": "Check-up aur follow-up", "Consults + procedures": "Salah + ilaaj", "Confirm now": "Abhi pakka karo", "Send recalls": "Dobara bulao", "Plan a campaign": "Campaign banao", "Most booked services": "Sabse zyada book services", "done": "ho gaya", "Add appointment": "Appointment jodo", "Book treatment": "Ilaaj book karo", "All your patients": "Saare mareez", "Regular patients": "Pakke mareez", "Remind them of check-ups": "Check-up ki yaad dilao", "Send aftercare tips": "Baad ki dekhbhal ke tips bhejo", "Visits": "Visits", "Billed": "Bill bana", "Last visit": "Aakhri visit", "Add service": "Service jodo", "Per sitting": "Har sitting", "Clinic or home": "Clinic ya ghar", "In-clinic": "Clinic mein", "Service": "Service", "Slots today": "Aaj ke slots", "Few left": "Kuch bache", "Full today": "Aaj full", "Appointment reminder": "Appointment ki yaad", "Recall when check-up is due": "Check-up ke time bulao", "Fill empty slots": "Khaali slots bharo", "After-visit care message": "Visit ke baad dekhbhal message", "Care": "Dekhbhal", "Front desk": "Reception", "Bulk enquiries": "Bade order ki enquiries", "Dealers": "Dealers", "Outstanding": "Udhaar baaki", "Stock items": "Stock ka maal", "Add dealer": "Dealer jodo", "Bulk enquiries today": "Aaj ki bulk enquiries", "order is late": "order late hai", "order to dispatch": "order bhejna hai", "dealers past credit days": "dealers ki udhaar date nikal gayi", "dealer orders to confirm": "dealer orders pakke karne", "Check the credit limit first": "Pehle udhaar limit dekho", "bulk enquiries going quiet": "bulk enquiries thandi", "Sales this month": "Is mahine ki bikri", "vs last month": "pichhle mahine se", "Total credit given": "Kul udhaar diya", "Collect first": "Pehle vasooli", "WhatsApp + calls + field": "WhatsApp + calls + field", "Field visits": "Bahar ki visits", "Beat plan": "Route plan", "Open outstanding": "Udhaar kholo", "Call them": "Unhe call karo", "Open stock": "Stock kholo", "Top stock items": "Sabse zyada bikne wala maal", "Add visit": "Visit jodo", "New bulk enquiry": "Nayi bulk enquiry", "All your dealers": "Saare dealers", "Top dealers": "Sabse bade dealers", "Offer a festival rate early": "Tyohaar rate pehle do", "Share your full rate list": "Poori rate list bhejo", "Bought": "Kharida", "Add stock item": "Maal jodo", "Stock item": "Maal", "Rate": "Rate", "Unit": "Unit", "per kg": "har kg", "Low": "Kam", "Payment reminder by days overdue": "Late dinon ke hisaab se payment ki yaad", "Faster collections": "Jaldi vasooli", "Credit limit hold": "Udhaar limit pe rok", "Risk": "Khatra", "Reorder nudge": "Dobara order ki yaad", "Repeat orders": "Baar-baar orders", "Daily visit plan for salesmen": "Salesmen ka roz ka visit plan", "Proposals": "Proposals", "Clients": "Clients", "Projects": "Projects", "New proposal": "Naya proposal", "Add client": "Client jodo", "Billed today": "Aaj bill bane", "Proposals today": "Aaj ke proposals", "projects at risk": "projects khatre mein", "Over budget or late": "Budget se upar ya late", "retainer renewing": "retainer renew hona hai", "Book a review call": "Review call rakho", "proposals going quiet": "proposals thande", "Revenue this month": "Is mahine ki kamai", "Retainers + projects": "Retainers + projects", "Proposals out": "Bheje gaye proposals", "Active projects": "Chalu projects", "Deadline or budget": "Deadline ya budget", "Retainers renewing": "Renew hone wale retainers", "Unbilled hours": "Bina bill ke ghante", "Bill before month end": "Mahine ke aakhir se pehle bill karo", "Open project": "Project kholo", "See proposals": "Proposals dekho", "Create invoice": "Bill banao", "Total value of open proposals": "Khule proposals ki kul value", "Start project": "Project shuru karo", "All your clients": "Saare clients", "Retainer clients": "Retainer clients", "Share a monthly results report": "Mahine ki result report bhejo", "Set up a kick-off call": "Shuruaati call rakho", "Last project": "Aakhri project", "Capacity": "Kshamta", "Project": "Project", "Per shoot": "Har shoot", "Booked out": "Poora book", "Proposal follow-up": "Proposal follow-up", "Win more": "Zyaada jeeto", "Retainer renewal alert": "Retainer renew ki yaad", "Renewals": "Renewals", "Monthly invoice": "Mahine ka bill", "Cash flow": "Paise ka aana-jaana", "RFQs": "RFQs", "RFQs today": "Aaj ke RFQs", "order running late": "order late chal raha", "orders ready to dispatch": "orders bhejne ko taiyaar", "Make the e-way bills": "E-way bill banao", "RFQs going quiet": "RFQs thande", "Orders this month": "Is mahine ke orders", "Confirmed POs": "Pakke POs", "Open RFQs": "Khule RFQs", "Waiting for quotes": "Quote ka intezaar", "Quote turnaround": "Quote kitni der mein", "Faster wins more": "Jaldi = zyaada jeet", "In production": "Ban raha hai", "Orders on the floor": "Factory mein orders", "Ready to dispatch": "Bhejne ko taiyaar", "Need e-way bills": "E-way bill chahiye", "Dealer orders": "Dealer orders", "Open dispatch": "Dispatch kholo", "See dealers": "Dealers dekho", "Total value of open RFQs": "Khule RFQs ki kul value", "New rfq": "Naya RFQ", "Key accounts": "Khaas grahak", "Call after installation": "Lagne ke baad call karo", "Min. order": "Kam se kam order", "Made to order": "Order pe banta hai", "RFQ acknowledgement": "RFQ mil gaya message", "Speed": "Tezi", "Dispatch update": "Dispatch ki khabar", "Fewer calls": "Kam calls", "Dealer reorder nudge": "Dealer ko dobara order ki yaad", "Quote follow-up": "Quote follow-up", "Sample follow-up": "Sample follow-up", "Trip enquiries": "Trip enquiries", "Travellers": "Yatri", "Trips": "Trips", "Packages": "Packages", "New trip enquiry": "Nayi trip enquiry", "Add traveller": "Yatri jodo", "Trip enquiries today": "Aaj ki trip enquiries", "trips with balance due": "trips ka paisa baaki", "travellers missing documents": "yatriyon ke documents baaki", "Visa and ID copies": "Visa aur ID copies", "trip enquiries going quiet": "trip enquiries thandi", "Bookings this month": "Is mahine ki bookings", "Winter season": "Sardi ka season", "Open enquiries": "Khuli enquiries", "Waiting for quote": "Quote ka intezaar", "Departing this week": "Is hafte nikalne wale", "Payments due": "Payments baaki", "Balance before travel": "Jaane se pehle baaki paisa", "Documents pending": "Documents baaki", "Visa / IDs": "Visa / IDs", "Chase today": "Aaj yaad dilao", "Send reminders": "Yaad dilao", "Most booked packages": "Sabse zyada book packages", "Book trip": "Trip book karo", "All your travellers": "Saare yatri", "Frequent travellers": "Baar-baar jaane wale", "Share early-bird packages": "Early-bird packages bhejo", "Last trip": "Aakhri trip", "Add package": "Package jodo", "Package": "Package", "From": "Se", "Selling fast": "Tezi se bik raha", "Sold out": "Sab bik gaya", "Balance payment reminder": "Baaki payment ki yaad", "Travel-day kit": "Safar ke din ka kit", "Happy trips": "Khush safar", "Passport check": "Passport jaanch", "No last-minute trouble": "Aakhri waqt ki pareshani nahi", "Received": "Mil gaya", "Not solved": "Hal nahi hua", "Light look": "Light look", "Dark look": "Dark look", "Help & complaints": "Madad aur shikayat", "Due date": "Aakhri tareekh"}, "हिन्दी": {"Help & support": "मदद", "See plans": "प्लान देखें", "Encrypted & private": "लॉक और प्राइवेट", "You’re looking at": "आप देख रहे हैं", "sample data": "नमूना डेटा", "so you can explore.": "ताकि आप देख सकें।", "Start with my data": "अपने डेटा से शुरू करें", "Keep exploring": "और देखें", "so far from": "अब तक, कहाँ से", "than yesterday.": "कल से।", "and": "और", "New order": "नया ऑर्डर", "Add customer": "ग्राहक जोड़ें", "New bill": "नया बिल", "Follow-up": "फ़ॉलो-अप", "Ask Cliently": "Cliently से पूछें", "Today’s target": "आज का लक्ष्य", "today": "आज", "Your day-end summary is ready": "दिन का हिसाब तैयार है", "See summary": "हिसाब देखें", "Sales today": "आज की बिक्री", "vs yesterday": "कल के मुक़ाबले", "target": "लक्ष्य", "now": "अभी", "Orders today": "आज के ऑर्डर", "From all channels": "सभी जगह से", "To dispatch": "भेजने हैं", "Unread chats": "बिना पढ़े चैट", "Website visitors today": "आज वेबसाइट पर लोग", "COD orders to confirm": "COD ऑर्डर पक्के करने हैं", "orders are late": "ऑर्डर देर से हैं", "orders to dispatch": "ऑर्डर भेजने हैं", "enquiries going quiet": "पूछताछ ठंडी पड़ रही है", "payment overdue": "भुगतान बकाया", "products to restock": "सामान फिर से मँगवाना है", "Low or out of stock": "कम या ख़त्म", "Full report": "पूरी रिपोर्ट", "COD to confirm": "COD पक्का करें", "Action": "कार्रवाई", "On the way": "रास्ते में", "With couriers now": "अभी कूरियर के पास", "Came back (RTO)": "वापस आया (RTO)", "Courier brought it back": "कूरियर वापस लाया", "Calls": "कॉल", "Not connected": "जुड़ा नहीं", "Revenue": "कमाई", "This period": "इस अवधि में", "Previous": "पिछला", "Where sales come from": "बिक्री कहाँ से आती है", "This month": "इस महीने", "Cliently noticed": "Cliently ने देखा", "Send a win-back": "वापस बुलाएँ", "Restock now": "अभी मँगवाएँ", "See COD orders": "COD ऑर्डर देखें", "Open inbox": "इनबॉक्स खोलें", "Off": "बंद", "WhatsApp is not connected": "WhatsApp जुड़ा नहीं है", "Instagram is not connected": "Instagram जुड़ा नहीं है", "Gmail is not connected": "Gmail जुड़ा नहीं है", "Calls aren’t connected yet": "कॉल अभी जुड़े नहीं", "Connect calls": "कॉल जोड़ें", "Watch how": "देखें कैसे", "Top products": "सबसे ज़्यादा बिकने वाले", "Team this month": "इस महीने टीम", "Leaderboard": "कौन आगे", "Call": "कॉल", "Email": "ईमेल", "This week": "इस हफ़्ते", "Directions": "रास्ता", "done today": "आज हो गए", "today’s follow-ups done": "आज के फ़ॉलो-अप हो गए", "Calls to make": "कॉल करनी हैं", "How it works": "यह कैसे चलता है", "Connect your chats": "अपनी चैट जोड़ें", "Connect WhatsApp": "WhatsApp जोड़ें", "Watch how WhatsApp connects": "देखें WhatsApp कैसे जुड़ता है", "Open value": "खुली राशि", "Total value of open enquiries": "खुली पूछताछ की कुल राशि", "Likely to come in": "आने की उम्मीद", "Estimate": "अनुमान", "Won this month": "इस महीने जीते", "Turned into orders": "ऑर्डर बने", "Follow up": "फ़ॉलो-अप करें", "No reply from them": "उनका जवाब नहीं आया", "Mine": "मेरे", "New enquiry": "नई पूछताछ", "Hot": "गरम", "Chance of a yes": "हाँ की संभावना", "Create order": "ऑर्डर बनाएँ", "Warm": "ठीक-ठाक", "Interested, needs a push": "रुचि है, थोड़ा ज़ोर चाहिए", "Cold": "ठंडा", "Early, or slipping away": "शुरुआत या हाथ से जा रहा", "All your customers": "सभी ग्राहक", "Best buyers": "सबसे अच्छे ख़रीदार", "Give early access": "पहले मौका दें", "Regulars": "नियमित ग्राहक", "Offer a bundle": "कॉम्बो ऑफ़र दें", "Slipping away": "दूर हो रहे", "Last-chance offer": "आख़िरी मौका ऑफ़र", "Duplicates": "दोहराए गए", "Name": "नाम", "Group": "समूह", "Spent": "ख़र्च", "Last order": "आख़िरी ऑर्डर", "Came from": "कहाँ से आया", "Confirm": "पक्का करें", "COD needs a yes": "COD के लिए हाँ चाहिए", "Pack & dispatch": "पैक करके भेजें", "Hand to courier": "कूरियर को दें", "With the courier": "कूरियर के पास", "All done": "सब हो गया", "Late": "देर से", "Returns": "वापसी", "See RTO risk": "RTO जोखिम देखें", "Order": "ऑर्डर", "Customer": "ग्राहक", "Items": "सामान", "Amount": "राशि", "Payment": "भुगतान", "Placed": "कब दिया", "Next step": "अगला कदम", "Ask": "पूछें", "Catalogue, prices, stock and GST": "कैटलॉग, दाम, स्टॉक और GST", "Add product": "प्रोडक्ट जोड़ें", "Product": "प्रोडक्ट", "Price": "दाम", "Margin": "मुनाफ़ा", "Stock": "स्टॉक", "Status": "स्थिति", "In stock": "स्टॉक में", "Low stock": "कम स्टॉक", "Out of stock": "ख़त्म", "Collected": "वसूला", "Paid on invoices": "बिलों पर मिला", "Not due yet": "अभी समय है", "On time": "समय पर", "Still within the due date": "अभी तारीख़ के अंदर", "Chase": "याद दिलाएँ", "Past the due date": "तारीख़ निकल गई", "Quotes open": "खुले कोटेशन", "Waiting for a yes": "हाँ का इंतज़ार", "Invoices": "बिल", "Quotes": "कोटेशन", "New GST invoice": "नया GST बिल", "Number": "नंबर", "Date": "तारीख़", "Pay link": "भुगतान लिंक", "Record payment": "भुगतान दर्ज करें", "Share": "भेजें", "Add meeting": "मीटिंग जोड़ें", "Mon": "सोम", "Tue": "मंगल", "Wed": "बुध", "Thu": "गुरु", "Fri": "शुक्र", "Sat": "शनि", "Sun": "रवि", "How apps work": "ऐप्स कैसे चलते हैं", "Connected": "जुड़ा हुआ", "GST number check": "GST नंबर जाँच", "Pincode auto-fill": "पिनकोड से अपने आप", "Add more": "और जोड़ें", "Most connect in one tap": "ज़्यादातर एक टैप में जुड़ते हैं", "Chats & calls": "चैट और कॉल", "Business calls": "बिज़नेस कॉल", "Google reviews": "Google रिव्यू", "Money": "पैसा", "Orders & shipping": "ऑर्डर और डिलीवरी", "Set up": "सेट करें", "Facebook & Instagram lead forms": "Facebook और Instagram लीड फ़ॉर्म", "Enquiry form for your website": "वेबसाइट के लिए पूछताछ फ़ॉर्म", "Download your data": "अपना डेटा डाउनलोड करें", "Bills": "बिल", "Payments": "भुगतान", "Chats": "चैट", "Select all": "सब चुनें", "Last month": "पिछला महीना", "This financial year": "इस वित्त वर्ष", "A full year": "पूरा साल", "Pick dates": "तारीख़ चुनें", "All time": "शुरू से अब तक", "Download": "डाउनलोड", "Profit (est.)": "मुनाफ़ा (अनुमान)", "Price minus cost": "दाम में से लागत घटाकर", "First reply time": "पहला जवाब कितनी देर में", "Average across channels": "सभी जगह का औसत", "Said yes": "हाँ कहा", "Came back undelivered, by courier": "कूरियर से वापस आए", "Cash on delivery": "डिलीवरी पर नकद", "Prepaid": "पहले भुगतान", "Sample data.": "नमूना डेटा।", "Sales from campaigns": "कैंपेन से बिक्री", "Read rate": "कितनों ने पढ़ा", "Most read within minutes": "ज़्यादातर मिनटों में पढ़ लेते हैं", "Replies": "जवाब", "Land in your inbox": "आपके इनबॉक्स में आते हैं", "Your campaigns": "आपके कैंपेन", "New campaign": "नया कैंपेन", "Sent": "भेजा गया", "Read": "पढ़ा", "Sales": "बिक्री", "Always on": "हमेशा चालू", "Scheduled": "समय तय", "How sending works": "भेजना कैसे होता है", "Write once": "एक बार लिखें", "Meta approves it": "Meta मंज़ूरी देता है", "Sent from your number": "आपके नंबर से जाता है", "Replies land in Inbox": "जवाब इनबॉक्स में आते हैं", "Work that runs by itself": "अपने आप होने वाले काम", "Fewer returned parcels": "कम पार्सल वापस", "Recovers sales": "बिक्री वापस लाता है", "No enquiry forgotten": "कोई पूछताछ नहीं भूलेगी", "Retention": "ग्राहक बनाए रखें", "More reviews": "ज़्यादा रिव्यू", "Delight": "ख़ुशी", "Fast replies": "तेज़ जवाब", "See who visits your website": "देखें वेबसाइट पर कौन आता है", "Sign in with Google": "Google से लॉग इन करें", "Add it to your website": "वेबसाइट पर लगाएँ", "Sign in here": "यहाँ लॉग इन करें", "Connect Google reviews": "Google रिव्यू जोड़ें", "Watch the demo": "डेमो देखें", "Day reports": "दिन की रिपोर्ट", "Members": "सदस्य", "See what a worker sees": "देखें स्टाफ़ को क्या दिखता है", "Invite member": "सदस्य बुलाएँ", "Dispatch": "डिस्पैच", "Cash, receipt given": "नकद, रसीद दी", "Note": "नोट", "Not started": "शुरू नहीं किया", "Nothing logged yet": "अभी कुछ दर्ज नहीं", "WhatsApp / Instagram not connecting": "WhatsApp / Instagram नहीं जुड़ रहा", "Payment or plan problem": "भुगतान या प्लान की दिक़्क़त", "Login or password problem": "लॉग इन या पासवर्ड की दिक़्क़त", "Data missing or not saving": "डेटा ग़ायब या सेव नहीं हो रहा", "App is slow or not opening": "ऐप धीमा है या खुल नहीं रहा", "Something else": "कुछ और", "Plans & billing": "प्लान और भुगतान", "Yearly": "सालाना", "Monthly": "मासिक", "Starter": "Starter", "Choose Starter": "Starter चुनें", "Orders, customers and products": "ऑर्डर, ग्राहक और प्रोडक्ट", "GST invoices and quotes": "GST बिल और कोटेशन", "Chat support": "चैट पर मदद", "Most popular": "सबसे लोकप्रिय", "Growth": "Growth", "Choose Growth": "Growth चुनें", "Everything in Starter": "Starter का सब कुछ", "WhatsApp campaigns and automations": "WhatsApp कैंपेन और ऑटोमेशन", "Reports and team leaderboard": "रिपोर्ट और टीम लीडरबोर्ड", "Chat and WhatsApp support": "चैट और WhatsApp पर मदद", "Pro": "Pro", "Choose Pro": "Pro चुनें", "Everything in Growth": "Growth का सब कुछ", "Activity log of every change": "हर बदलाव का रिकॉर्ड", "Fastest support replies": "सबसे तेज़ मदद", "Every plan includes": "हर प्लान में", "End-to-end encryption": "पूरा एन्क्रिप्शन", "Phone and laptop apps": "फ़ोन और लैपटॉप ऐप", "Shared team inbox": "टीम का साझा इनबॉक्स", "GST billing": "GST बिलिंग", "Free updates": "मुफ़्त अपडेट", "How much will you save?": "कितना बचेगा?", "Team members:": "टीम के सदस्य:", "You save": "आप बचाएँगे", "Compare all features": "सभी सुविधाएँ मिलाएँ", "Team members": "टीम के सदस्य", "Branches": "शाखाएँ", "WhatsApp, Instagram and Gmail inbox": "WhatsApp, Instagram और Gmail इनबॉक्स", "Orders, dispatch and late-order alerts": "ऑर्डर, डिस्पैच और देर वाले ऑर्डर की सूचना", "Connected apps": "जुड़े ऐप", "WhatsApp campaigns": "WhatsApp कैंपेन", "Basic": "बेसिक", "Full": "पूरा", "Cliently AI questions / month": "Cliently AI सवाल / महीना", "Roles and permissions": "भूमिकाएँ और अनुमतियाँ", "Activity log": "बदलाव का रिकॉर्ड", "Mobile app": "मोबाइल ऐप", "Questions": "सवाल", "Are WhatsApp messages included?": "क्या WhatsApp मैसेज शामिल हैं?", "Can I cancel?": "क्या मैं बंद कर सकता हूँ?", "Business type, connections and security": "बिज़नेस का प्रकार, कनेक्शन और सुरक्षा", "Your business type": "आपका बिज़नेस प्रकार", "Online store": "ऑनलाइन दुकान", "Real estate": "रियल एस्टेट", "Brokers, builders, rentals": "ब्रोकर, बिल्डर, किराया", "Coaching & education": "कोचिंग और शिक्षा", "Institutes, tutors, courses": "संस्थान, ट्यूटर, कोर्स", "Clinics & health": "क्लिनिक और स्वास्थ्य", "Doctors, dentists, physios, therapists": "डॉक्टर, डेंटिस्ट, फ़िज़ियो, थेरेपिस्ट", "Wholesale & trading": "थोक और व्यापार", "Distributors, dealers, traders": "वितरक, डीलर, व्यापारी", "Services & agencies": "सेवाएँ और एजेंसियाँ", "Agencies, studios, consultants": "एजेंसी, स्टूडियो, सलाहकार", "Manufacturing": "निर्माण", "Travel & events": "यात्रा और आयोजन", "Tour agents, wedding planners": "टूर एजेंट, वेडिंग प्लानर", "Business profile": "बिज़नेस प्रोफ़ाइल", "Add before your first invoice": "पहले बिल से पहले भरें", "Business name": "बिज़नेस का नाम", "Your GSTIN": "आपका GSTIN", "Address": "पता", "UPI ID for payments": "भुगतान के लिए UPI ID", "Save profile": "सेव करें", "Apps & connections": "ऐप और कनेक्शन", "Open Apps": "ऐप खोलें", "Assistant name": "असिस्टेंट का नाम", "Security": "सुरक्षा", "Your data is encrypted": "आपका डेटा लॉक है", "Open Security": "सुरक्षा खोलें", "Code on every new device": "हर नए डिवाइस पर कोड", "App lock": "ऐप लॉक", "Recovery key": "रिकवरी की", "Show recovery key": "रिकवरी की दिखाएँ", "Signed-in devices": "लॉग इन डिवाइस", "This device": "यह डिवाइस", "Sign out": "लॉग आउट", "Preferences": "पसंद", "Language": "भाषा", "Morning summary": "सुबह का हिसाब", "Reminders on this device": "इस डिवाइस पर रिमाइंडर", "See today’s summary now": "आज का हिसाब अभी देखें", "Open bin": "बिन खोलें", "Property leads": "प्रॉपर्टी लीड", "Buyers": "ख़रीदार", "Site visits": "साइट विज़िट", "Properties": "प्रॉपर्टी", "New property lead": "नई प्रॉपर्टी लीड", "Add buyer": "ख़रीदार जोड़ें", "Bookings today": "आज की बुकिंग", "Property leads today": "आज की प्रॉपर्टी लीड", "Reply fast to win": "जल्दी जवाब दें, सौदा जीतें", "Follow-ups due": "बाकी फ़ॉलो-अप", "For today": "आज के लिए", "site visits to confirm": "साइट विज़िट पक्की करनी हैं", "unit blocked too long": "यूनिट बहुत देर से ब्लॉक", "No token money yet": "अभी टोकन राशि नहीं मिली", "property leads going quiet": "प्रॉपर्टी लीड ठंडी पड़ रही हैं", "New leads": "नई लीड", "Site visits today": "आज की साइट विज़िट", "Confirm before they leave home": "घर से निकलने से पहले पक्का करें", "Bookings": "बुकिंग", "Units available": "उपलब्ध यूनिट", "Visit no-shows": "विज़िट पर नहीं आए", "Since WhatsApp reminders": "WhatsApp रिमाइंडर के बाद", "Where business comes from": "काम कहाँ से आता है", "Walk-ins & calls": "सीधे आए और कॉल", "See hot leads": "गरम लीड देखें", "See sources": "स्रोत देखें", "Open properties": "प्रॉपर्टी खोलें", "Most enquired properties": "सबसे ज़्यादा पूछी गई प्रॉपर्टी", "enquiries": "पूछताछ", "Turned into business": "काम में बदला", "Book unit": "यूनिट बुक करें", "All your buyers": "सभी ख़रीदार", "Serious buyers": "गंभीर ख़रीदार", "Offer a priority site visit": "पहले साइट विज़िट का ऑफ़र दें", "Share something useful": "कुछ काम की चीज़ भेजें", "Send a personal note": "निजी संदेश भेजें", "Deals": "सौदे", "Value": "राशि", "Last contact": "आख़िरी बात", "No orders yet": "अभी कोई ऑर्डर नहीं", "Connect your store": "अपनी दुकान जोड़ें", "Add property": "प्रॉपर्टी जोड़ें", "Property": "प्रॉपर्टी", "Size": "साइज़", "Units left": "बची यूनिट", "Blocked": "ब्लॉक", "Available": "उपलब्ध", "Sold": "बिक गया", "Add site visit": "साइट विज़िट जोड़ें", "Completed": "पूरा हुआ", "Which source turns into business": "कौन-सा स्रोत काम देता है", "Walk-ins": "सीधे आए", "Meta ads": "Meta विज्ञापन", "Instant reply to portal leads": "पोर्टल लीड को तुरंत जवाब", "Speed wins": "तेज़ी जीतती है", "Fewer no-shows": "कम लोग ग़ायब", "Blocked unit expiry alert": "ब्लॉक यूनिट समाप्ति सूचना", "Inventory": "इन्वेंटरी", "Instalment reminder": "किस्त रिमाइंडर", "Collections": "वसूली", "Operations": "संचालन", "Your login, devices and data": "आपका लॉग इन, डिवाइस और डेटा", "Your account and privacy": "आपका खाता और प्राइवेसी", "Create my free account": "मेरा मुफ़्त खाता बनाएँ", "Students": "छात्र", "Fees": "फ़ीस", "Courses": "कोर्स", "Add student": "छात्र जोड़ें", "Fees collected today": "आज फ़ीस मिली", "Enquiries today": "आज की पूछताछ", "fee instalments overdue": "फ़ीस की किस्तें बकाया", "batch almost full": "बैच लगभग भर गया", "Tell waiting enquiries": "इंतज़ार वालों को बताएँ", "New enquiries": "नई पूछताछ", "Demo classes today": "आज की डेमो क्लास", "Remind parents on WhatsApp": "अभिभावकों को WhatsApp पर याद दिलाएँ", "Admissions": "दाख़िले", "Monthly target": "मासिक लक्ष्य", "Fees due this week": "इस हफ़्ते की फ़ीस", "Instalments": "किस्तें", "Fees overdue": "फ़ीस बकाया", "Past due date": "तारीख़ निकल गई", "Invite to demo": "डेमो पर बुलाएँ", "Open fees": "फ़ीस खोलें", "Most joined courses": "सबसे ज़्यादा लिए गए कोर्स", "enrolled": "दाख़िल", "Add demo class": "डेमो क्लास जोड़ें", "Confirm admission": "दाख़िला पक्का करें", "All your students": "सभी छात्र", "Top students": "सबसे अच्छे छात्र", "Ask for a referral": "किसी और का नाम माँगें", "Fees paid": "फ़ीस दी", "Last class": "आख़िरी क्लास", "Add course": "कोर्स जोड़ें", "Online": "ऑनलाइन", "Course": "कोर्स", "Fee": "फ़ीस", "Duration": "अवधि", "Seats left": "बची सीटें", "Enrolled": "दाख़िल", "Almost full": "लगभग भरा", "Open": "खुला", "Referrals": "रेफ़रल", "Demo class reminder": "डेमो क्लास रिमाइंडर", "More attend": "ज़्यादा आते हैं", "Fee instalment reminder": "फ़ीस किस्त रिमाइंडर", "On-time fees": "समय पर फ़ीस", "Absent alert to parent": "अनुपस्थिति पर अभिभावक को सूचना", "Treatment plans": "इलाज के प्लान", "Patients": "मरीज़", "Appointments": "अपॉइंटमेंट", "Services": "सेवाएँ", "New treatment plan": "नया इलाज प्लान", "Add patient": "मरीज़ जोड़ें", "Revenue today": "आज की कमाई", "Treatment plans today": "आज के इलाज प्लान", "appointments to confirm": "अपॉइंटमेंट पक्के करने हैं", "Before patients forget": "मरीज़ भूलें उससे पहले", "patients due for recall": "मरीज़ों को दोबारा बुलाना है", "Send a booking link": "बुकिंग लिंक भेजें", "treatment plans going quiet": "इलाज प्लान ठंडे पड़ रहे हैं", "Appointments today": "आज के अपॉइंटमेंट", "Unconfirmed": "पक्का नहीं", "No-show rate": "न आने की दर", "Recalls due": "दोबारा बुलाना है", "Check-ups and follow-ups": "चेक-अप और फ़ॉलो-अप", "Consults + procedures": "परामर्श + प्रक्रिया", "Confirm now": "अभी पक्का करें", "Send recalls": "दोबारा बुलाएँ", "Plan a campaign": "कैंपेन बनाएँ", "Most booked services": "सबसे ज़्यादा बुक सेवाएँ", "done": "हो गया", "Add appointment": "अपॉइंटमेंट जोड़ें", "Book treatment": "इलाज बुक करें", "All your patients": "सभी मरीज़", "Regular patients": "नियमित मरीज़", "Remind them of check-ups": "चेक-अप की याद दिलाएँ", "Send aftercare tips": "देखभाल के सुझाव भेजें", "Visits": "विज़िट", "Billed": "बिल बना", "Last visit": "आख़िरी विज़िट", "Add service": "सेवा जोड़ें", "Per sitting": "प्रति सिटिंग", "Clinic or home": "क्लिनिक या घर", "In-clinic": "क्लिनिक में", "Service": "सेवा", "Slots today": "आज के स्लॉट", "Few left": "कुछ बचे", "Full today": "आज भरा", "Appointment reminder": "अपॉइंटमेंट रिमाइंडर", "Recall when check-up is due": "चेक-अप के समय बुलाएँ", "Fill empty slots": "ख़ाली स्लॉट भरें", "After-visit care message": "विज़िट के बाद देखभाल संदेश", "Care": "देखभाल", "Front desk": "रिसेप्शन", "Bulk enquiries": "थोक पूछताछ", "Dealers": "डीलर", "Outstanding": "बकाया उधार", "Stock items": "स्टॉक का माल", "Add dealer": "डीलर जोड़ें", "Bulk enquiries today": "आज की थोक पूछताछ", "order is late": "ऑर्डर देर से है", "order to dispatch": "ऑर्डर भेजना है", "dealers past credit days": "डीलरों के उधार के दिन निकल गए", "dealer orders to confirm": "डीलर ऑर्डर पक्के करने हैं", "Check the credit limit first": "पहले उधार सीमा देखें", "bulk enquiries going quiet": "थोक पूछताछ ठंडी पड़ रही है", "Sales this month": "इस महीने की बिक्री", "vs last month": "पिछले महीने से", "Total credit given": "कुल उधार दिया", "Collect first": "पहले वसूली", "WhatsApp + calls + field": "WhatsApp + कॉल + फ़ील्ड", "Field visits": "फ़ील्ड विज़िट", "Beat plan": "रूट प्लान", "Open outstanding": "बकाया खोलें", "Call them": "उन्हें कॉल करें", "Open stock": "स्टॉक खोलें", "Top stock items": "सबसे ज़्यादा बिकने वाला माल", "Add visit": "विज़िट जोड़ें", "New bulk enquiry": "नई थोक पूछताछ", "All your dealers": "सभी डीलर", "Top dealers": "सबसे बड़े डीलर", "Offer a festival rate early": "त्योहार का रेट पहले दें", "Share your full rate list": "पूरी रेट लिस्ट भेजें", "Bought": "ख़रीदा", "Add stock item": "माल जोड़ें", "Stock item": "माल", "Rate": "रेट", "Unit": "इकाई", "per kg": "प्रति किलो", "Low": "कम", "Payment reminder by days overdue": "बकाया दिनों के हिसाब से भुगतान रिमाइंडर", "Faster collections": "जल्दी वसूली", "Credit limit hold": "उधार सीमा पर रोक", "Risk": "जोखिम", "Reorder nudge": "दोबारा ऑर्डर की याद", "Repeat orders": "दोबारा ऑर्डर", "Daily visit plan for salesmen": "सेल्समैन का रोज़ का विज़िट प्लान", "Proposals": "प्रस्ताव", "Clients": "क्लाइंट", "Projects": "प्रोजेक्ट", "New proposal": "नया प्रस्ताव", "Add client": "क्लाइंट जोड़ें", "Billed today": "आज बिल बने", "Proposals today": "आज के प्रस्ताव", "projects at risk": "प्रोजेक्ट जोखिम में", "Over budget or late": "बजट से ऊपर या देर से", "retainer renewing": "रिटेनर नवीनीकरण", "Book a review call": "रिव्यू कॉल रखें", "proposals going quiet": "प्रस्ताव ठंडे पड़ रहे हैं", "Revenue this month": "इस महीने की कमाई", "Retainers + projects": "रिटेनर + प्रोजेक्ट", "Proposals out": "भेजे गए प्रस्ताव", "Active projects": "चालू प्रोजेक्ट", "Deadline or budget": "समय-सीमा या बजट", "Retainers renewing": "नवीनीकरण वाले रिटेनर", "Unbilled hours": "बिना बिल के घंटे", "Bill before month end": "महीने के अंत से पहले बिल करें", "Open project": "प्रोजेक्ट खोलें", "See proposals": "प्रस्ताव देखें", "Create invoice": "बिल बनाएँ", "Total value of open proposals": "खुले प्रस्तावों की कुल राशि", "Start project": "प्रोजेक्ट शुरू करें", "All your clients": "सभी क्लाइंट", "Retainer clients": "रिटेनर क्लाइंट", "Share a monthly results report": "मासिक परिणाम रिपोर्ट भेजें", "Set up a kick-off call": "शुरुआती कॉल रखें", "Last project": "आख़िरी प्रोजेक्ट", "Capacity": "क्षमता", "Project": "प्रोजेक्ट", "Per shoot": "प्रति शूट", "Booked out": "पूरा बुक", "Proposal follow-up": "प्रस्ताव फ़ॉलो-अप", "Win more": "ज़्यादा जीतें", "Retainer renewal alert": "रिटेनर नवीनीकरण सूचना", "Renewals": "नवीनीकरण", "Monthly invoice": "मासिक बिल", "Cash flow": "नकदी प्रवाह", "RFQs": "RFQ", "RFQs today": "आज के RFQ", "order running late": "ऑर्डर देर से चल रहा", "orders ready to dispatch": "ऑर्डर भेजने को तैयार", "Make the e-way bills": "ई-वे बिल बनाएँ", "RFQs going quiet": "RFQ ठंडे पड़ रहे हैं", "Orders this month": "इस महीने के ऑर्डर", "Confirmed POs": "पक्के PO", "Open RFQs": "खुले RFQ", "Waiting for quotes": "कोटेशन का इंतज़ार", "Quote turnaround": "कोटेशन में लगा समय", "Faster wins more": "तेज़ = ज़्यादा जीत", "In production": "बन रहा है", "Orders on the floor": "फ़ैक्ट्री में ऑर्डर", "Ready to dispatch": "भेजने को तैयार", "Need e-way bills": "ई-वे बिल चाहिए", "Dealer orders": "डीलर ऑर्डर", "Open dispatch": "डिस्पैच खोलें", "See dealers": "डीलर देखें", "Total value of open RFQs": "खुले RFQ की कुल राशि", "New rfq": "नया RFQ", "Key accounts": "ख़ास ग्राहक", "Call after installation": "इंस्टॉलेशन के बाद कॉल करें", "Min. order": "न्यूनतम ऑर्डर", "Made to order": "ऑर्डर पर बनता है", "RFQ acknowledgement": "RFQ प्राप्ति संदेश", "Speed": "तेज़ी", "Dispatch update": "डिस्पैच अपडेट", "Fewer calls": "कम कॉल", "Dealer reorder nudge": "डीलर को दोबारा ऑर्डर की याद", "Quote follow-up": "कोटेशन फ़ॉलो-अप", "Sample follow-up": "सैंपल फ़ॉलो-अप", "Trip enquiries": "ट्रिप पूछताछ", "Travellers": "यात्री", "Trips": "ट्रिप", "Packages": "पैकेज", "New trip enquiry": "नई ट्रिप पूछताछ", "Add traveller": "यात्री जोड़ें", "Trip enquiries today": "आज की ट्रिप पूछताछ", "trips with balance due": "ट्रिप का भुगतान बकाया", "travellers missing documents": "यात्रियों के दस्तावेज़ बाकी", "Visa and ID copies": "वीज़ा और ID कॉपी", "trip enquiries going quiet": "ट्रिप पूछताछ ठंडी पड़ रही है", "Bookings this month": "इस महीने की बुकिंग", "Winter season": "सर्दी का मौसम", "Open enquiries": "खुली पूछताछ", "Waiting for quote": "कोटेशन का इंतज़ार", "Departing this week": "इस हफ़्ते रवाना", "Payments due": "बकाया भुगतान", "Balance before travel": "यात्रा से पहले बाकी राशि", "Documents pending": "दस्तावेज़ बाकी", "Visa / IDs": "वीज़ा / ID", "Chase today": "आज याद दिलाएँ", "Send reminders": "रिमाइंडर भेजें", "Most booked packages": "सबसे ज़्यादा बुक पैकेज", "Book trip": "ट्रिप बुक करें", "All your travellers": "सभी यात्री", "Frequent travellers": "बार-बार यात्रा करने वाले", "Share early-bird packages": "अर्ली-बर्ड पैकेज भेजें", "Last trip": "आख़िरी ट्रिप", "Add package": "पैकेज जोड़ें", "Package": "पैकेज", "From": "से", "Selling fast": "तेज़ी से बिक रहा", "Sold out": "सब बिक गया", "Balance payment reminder": "बाकी भुगतान रिमाइंडर", "Travel-day kit": "यात्रा दिन किट", "Happy trips": "सुखद यात्राएँ", "Passport check": "पासपोर्ट जाँच", "No last-minute trouble": "आख़िरी समय की परेशानी नहीं", "Received": "प्राप्त", "Not solved": "हल नहीं हुआ", "Light look": "हल्का रंग", "Dark look": "गहरा रंग", "Help & complaints": "मदद और शिकायत", "Due date": "अंतिम तारीख़"}}; Object.keys(X).forEach(l => Object.keys(X[l]).forEach(k => { if (!L10N[l][k]) L10N[l][k] = X[l][k]; })); })();
L10N.Hinglish = Object.assign({}, {"Working late": "Der tak kaam", "Search or ask…": "Dhoondo ya poocho…", "Your business": "Aapka business", "Online store": "Online dukaan", "Real estate": "Property", "Coaching & education": "Coaching aur padhai", "Clinics & health": "Clinic aur sehat", "Wholesale & trading": "Wholesale aur trading", "Services & agencies": "Services aur agencies", "Manufacturing": "Factory", "Travel & events": "Travel aur events", "Pro trial": "Pro trial", "Settings": "Settings", "Security & privacy": "Suraksha aur privacy", "Plans & billing": "Plans aur payment", "Business profile": "Business ki jaankari", "Log out": "Log out", "Yesterday": "Kal", "Tomorrow": "Kal", "This week": "Is hafte", "This month": "Is mahine", "Last 30 days": "Pichhle 30 din", "Last 3 months": "Pichhle 3 mahine", "Paid": "Mil gaya", "Delivered": "Pahunch gaya", "Payment": "Payment", "Payments": "Payments", "Products": "Products", "Customer": "Customer", "Order": "Order", "Product": "Product", "Quotes": "Quotes", "Bills": "Bills", "Leads": "Leads", "Calls": "Calls", "Email": "Email", "Note": "Note", "Stock": "Stock", "Late": "Late", "Live": "Live", "Import": "Import", "Download": "Download", "Dispatch": "Dispatch", "Follow-up": "Follow-up", "Calendar": "Calendar", "Reports": "Reports", "Reviews": "Reviews", "Campaigns": "Campaigns", "Website": "Website", "Basic": "Basic", "Group": "Group", "Number": "Number", "Booked": "Book ho gaya", "Order updates": "Order ki khabar", "Your complaints": "Aapki shikayatein", "What’s the problem?": "Kya dikkat hai?", "Can I change my plan later?": "Kya baad mein plan badal sakte hain?", "Do I get a bill?": "Kya bill milega?", "What happens after the 14-day trial?": "14 din ke trial ke baad kya hoga?", "What does “1 month free” mean?": "“1 mahina free” ka matlab?", "Try everything free for 14 days": "14 din sab kuch free chalao", "Pick a plan — one price for your whole team": "Plan chuno — poori team ka ek daam", "Simple plans. Everything your business needs.": "Seedhe plans. Business ki har zaroorat.", "1 month free": "1 mahina free", "Free updates": "Free updates", "Tap any number above to see the list behind it.": "Upar kisi number pe tap karo, uski list dikhegi.", "Tap any order to see its full journey.": "Kisi order pe tap karo, poora safar dikhega.", "Watch the 1-minute demo": "1 minute ka demo dekho", "See steps →": "Steps dekho →", "How do I set it up?": "Kaise set karein?", "Connect your chats →": "Apne chats jodo →", "Connect your website →": "Website jodo →", "Win back quiet customers": "Chup grahak wapas lao", "Ask for a review after delivery": "Delivery ke baad review maango", "Cart left behind": "Cart chhod gaye", "Likely to say yes this week": "Is hafte haan bol sakte hain", "Sorted by how likely each one is to say yes": "Haan ke chance ke hisaab se", "Lost (90+ days)": "Chale gaye (90+ din)", "Quiet 5+ days": "5+ din se chup", "No reply in 5+ days": "5+ din se jawab nahi", "Day-end summary": "Din ka hisaab", "Your safety number": "Aapka safety number", "Delete my account": "Mera account delete karo", "Log out of this device": "Is device se log out", "Where you’re logged in": "Kahan login ho", "Your data is always yours": "Aapka data hamesha aapka", "Export to Excel": "Excel mein nikalo", "Lock now": "Abhi lock karo", "Lock automatically": "Apne aap lock", "Quick unlock with a PIN": "PIN se jaldi kholo", "Recovery code": "Recovery code", "Password": "Password", "Login ID": "Login ID", "Preferences": "Pasand", "Language": "Bhasha", "Daily sales target (₹)": "Roz ka sale target (₹)", "Help & complaints": "Madad aur shikayat", "My bills": "Mere bills", "Your plan": "Aapka plan", "Most popular": "Sabse pasand", "Compare all features": "Saari features milao", "Every plan includes": "Har plan mein", "Questions": "Sawaal", "Monthly": "Mahina", "Yearly": "Saalana", "in sales today": "aaj ki bikri", "new order": "naya order", "new orders": "naye orders", "Tax invoice": "Tax invoice", "Bill of Supply": "Bill of Supply", "Invoice": "Invoice", "Quotation": "Quotation", "Record payment": "Payment likho", "Print": "Print", "Share": "Share", "Taxable value": "Taxable value", "Total": "Total", "Round off": "Round off", "Left to pay": "Baaki dena", "Place of supply": "Place of supply", "Coming soon": "Jaldi aa raha", "Soon": "Jaldi", "Not connected": "Juda nahi", "Connected": "Juda hua", "Send request": "Request bhejo", "Ask on WhatsApp": "WhatsApp pe poocho", "Change locks now": "Abhi taale badlo", "Agree and continue": "Maan ke aage badho", "Demo copy": "Demo copy"}, L10N.Hinglish); L10N["हिन्दी"] = Object.assign({}, {"Working late": "देर तक काम", "Search or ask…": "खोजें या पूछें…", "Your business": "आपका बिज़नेस", "Online store": "ऑनलाइन दुकान", "Real estate": "प्रॉपर्टी", "Coaching & education": "कोचिंग और पढ़ाई", "Clinics & health": "क्लिनिक और सेहत", "Wholesale & trading": "थोक और व्यापार", "Services & agencies": "सर्विस और एजेंसी", "Manufacturing": "फ़ैक्टरी", "Travel & events": "यात्रा और इवेंट", "Pro trial": "प्रो ट्रायल", "Settings": "सेटिंग्स", "Security & privacy": "सुरक्षा और प्राइवेसी", "Plans & billing": "प्लान और भुगतान", "Business profile": "बिज़नेस की जानकारी", "Log out": "लॉग आउट", "Yesterday": "कल", "Tomorrow": "कल", "This week": "इस हफ़्ते", "This month": "इस महीने", "Last 30 days": "पिछले 30 दिन", "Last 3 months": "पिछले 3 महीने", "Paid": "मिल गया", "Delivered": "पहुँच गया", "Payment": "भुगतान", "Payments": "भुगतान", "Products": "सामान", "Customer": "ग्राहक", "Order": "ऑर्डर", "Product": "सामान", "Quotes": "कोटेशन", "Bills": "बिल", "Leads": "लीड", "Calls": "कॉल", "Email": "ईमेल", "Note": "नोट", "Stock": "स्टॉक", "Late": "देर", "Live": "लाइव", "Import": "इम्पोर्ट", "Download": "डाउनलोड", "Dispatch": "भेजें", "Follow-up": "फ़ॉलो-अप", "Calendar": "कैलेंडर", "Reports": "रिपोर्ट", "Reviews": "रिव्यू", "Campaigns": "कैंपेन", "Website": "वेबसाइट", "Basic": "बेसिक", "Group": "ग्रुप", "Number": "नंबर", "Booked": "बुक हो गया", "Order updates": "ऑर्डर की जानकारी", "Your complaints": "आपकी शिकायतें", "What’s the problem?": "क्या दिक़्क़त है?", "Can I change my plan later?": "क्या बाद में प्लान बदल सकते हैं?", "Do I get a bill?": "क्या बिल मिलेगा?", "What happens after the 14-day trial?": "14 दिन के ट्रायल के बाद क्या होगा?", "What does “1 month free” mean?": "“1 महीना मुफ़्त” का मतलब?", "Try everything free for 14 days": "14 दिन सब कुछ मुफ़्त आज़माएँ", "Pick a plan — one price for your whole team": "प्लान चुनें — पूरी टीम का एक दाम", "Simple plans. Everything your business needs.": "आसान प्लान। बिज़नेस की हर ज़रूरत।", "1 month free": "1 महीना मुफ़्त", "Free updates": "मुफ़्त अपडेट", "Tap any number above to see the list behind it.": "ऊपर किसी भी नंबर पर टैप करें, उसकी सूची दिखेगी।", "Tap any order to see its full journey.": "किसी ऑर्डर पर टैप करें, पूरा सफ़र दिखेगा।", "Watch the 1-minute demo": "1 मिनट का डेमो देखें", "See steps →": "तरीका देखें →", "How do I set it up?": "कैसे सेट करें?", "Connect your chats →": "अपनी चैट जोड़ें →", "Connect your website →": "वेबसाइट जोड़ें →", "Win back quiet customers": "चुप ग्राहक वापस लाएँ", "Ask for a review after delivery": "डिलीवरी के बाद रिव्यू माँगें", "Cart left behind": "कार्ट छोड़ गए", "Likely to say yes this week": "इस हफ़्ते हाँ कह सकते हैं", "Sorted by how likely each one is to say yes": "हाँ की संभावना के हिसाब से", "Lost (90+ days)": "चले गए (90+ दिन)", "Quiet 5+ days": "5+ दिन से चुप", "No reply in 5+ days": "5+ दिन से जवाब नहीं", "Day-end summary": "दिन का हिसाब", "Your safety number": "आपका सुरक्षा नंबर", "Delete my account": "मेरा खाता हटाएँ", "Log out of this device": "इस डिवाइस से लॉग आउट", "Where you’re logged in": "कहाँ लॉग इन हैं", "Your data is always yours": "आपका डेटा हमेशा आपका", "Export to Excel": "Excel में निकालें", "Lock now": "अभी लॉक करें", "Lock automatically": "अपने आप लॉक", "Quick unlock with a PIN": "PIN से जल्दी खोलें", "Recovery code": "रिकवरी कोड", "Password": "पासवर्ड", "Login ID": "लॉगिन ID", "Preferences": "पसंद", "Language": "भाषा", "Daily sales target (₹)": "रोज़ का बिक्री लक्ष्य (₹)", "Help & complaints": "मदद और शिकायत", "My bills": "मेरे बिल", "Your plan": "आपका प्लान", "Most popular": "सबसे लोकप्रिय", "Compare all features": "सभी फ़ीचर मिलाएँ", "Every plan includes": "हर प्लान में", "Questions": "सवाल", "Monthly": "मासिक", "Yearly": "सालाना", "in sales today": "आज की बिक्री", "new order": "नया ऑर्डर", "new orders": "नए ऑर्डर", "Tax invoice": "टैक्स इनवॉइस", "Bill of Supply": "बिल ऑफ़ सप्लाई", "Invoice": "इनवॉइस", "Quotation": "कोटेशन", "Record payment": "भुगतान दर्ज करें", "Print": "प्रिंट", "Share": "शेयर", "Taxable value": "कर योग्य मूल्य", "Total": "कुल", "Round off": "राउंड ऑफ़", "Left to pay": "बाकी देना", "Place of supply": "आपूर्ति का स्थान", "Coming soon": "जल्द आ रहा", "Soon": "जल्द", "Not connected": "जुड़ा नहीं", "Connected": "जुड़ा हुआ", "Send request": "अनुरोध भेजें", "Ask on WhatsApp": "WhatsApp पर पूछें", "Change locks now": "अभी ताले बदलें", "Agree and continue": "सहमत होकर आगे बढ़ें", "Demo copy": "डेमो कॉपी"}, L10N["हिन्दी"]);
Object.assign(L10N.Hinglish, {'The Cliently team can read this message, so don’t paste your customers’ names, numbers, bills or health details here. Numbers and emails are hidden automatically.':'Ye message Cliently team padh sakti hai, isliye yahan apne customers ke naam, number, bill ya sehat ki baatein mat daalo. Number aur email apne aap chhupa diye jaate hain.'});
const L10NUM = {Hinglish:[[/^(\d+) days$/, '$1 din'], [/^in (\d+) days?$/, '$1 din mein'], [/^(\d+) today$/, 'aaj $1'], [/^Anniversary$/, 'Saalgirah'], [/^(\d+) days? left$/, '$1 din baaki'], [/^(\d+) days? ago$/, '$1 din pehle'], [/^(\d+) days? quiet$/, '$1 din se chup'], [/^Ran ([\d,]+) times? this month$/, 'Is mahine $1 baar chala'], [/^(\d+) team members$/, '$1 team ke log'], [/^([\d,]+) AI questions a month$/, 'Mahine mein $1 AI sawaal']],
  'हिन्दी':[[/^(\d+) days$/, '$1 दिन'], [/^in (\d+) days?$/, '$1 दिन में'], [/^(\d+) today$/, 'आज $1'], [/^Anniversary$/, 'सालगिरह'], [/^(\d+) days? left$/, '$1 दिन बाकी'], [/^(\d+) days? ago$/, '$1 दिन पहले'], [/^(\d+) days? quiet$/, '$1 दिन से चुप'], [/^Ran ([\d,]+) times? this month$/, 'इस महीने $1 बार चला'], [/^(\d+) team members$/, '$1 टीम सदस्य'], [/^([\d,]+) AI questions a month$/, 'महीने में $1 AI सवाल']]};
const trPart = (D, l, x) => { const k = x.trim(); if (!k) return x; if (D[k]) return x.replace(k, D[k]); for (const [re, to] of L10NUM[l] || []) if (re.test(k)) return x.replace(k, k.replace(re, to)); return null; };
const LANGS = ['English', 'Hinglish', 'हिन्दी'];
let trDone = [];                                         // [text node, English text] so English can be put back exactly
function tr(root) {
  const D = L10N[S && S.lang]; if (!D) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n => n.parentNode && /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|CODE)$/.test(n.parentNode.nodeName) || (n.parentNode.closest && n.parentNode.closest('.ai-msgs,.notr,[contenteditable]')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  const L = []; while (w.nextNode()) L.push(w.currentNode);
  L.forEach(n => { const s = n.nodeValue, k = s.trim(); if (!k) return; let v = null;
    if (D[k]) v = s.replace(k, D[k]); else { const g = k.match(/^(Good morning|Good afternoon|Good evening|Working late)(,.*)$/); if (g && D[g[1]]) v = s.replace(g[1], D[g[1]]);
      else if (k.includes(' · ')) { const parts = s.split(' · '), out = parts.map(x => trPart(D, S.lang, x)); if (out.some(x => x != null)) v = out.map((x, i) => x == null ? parts[i] : x).join(' · '); }
      else { const one = trPart(D, S.lang, s); if (one != null) v = one; } }
    if (v != null && v !== s) { trDone.push([n, s]); n.nodeValue = v; } });
  root.querySelectorAll && root.querySelectorAll('input[placeholder]').forEach(i => { const p = i.getAttribute('placeholder'); if (D[p]) { i.dataset.trPh = p; i.setAttribute('placeholder', D[p]); } });
  if (trDone.length > 4000) trDone = trDone.filter(([n]) => n.isConnected);
}
function trBack() {                                        // back to English: restore every word that was changed
  trDone.forEach(([n, s]) => { if (n.isConnected) n.nodeValue = s; }); trDone = [];
  document.querySelectorAll('input[data-tr-ph]').forEach(i => { i.setAttribute('placeholder', i.dataset.trPh); delete i.dataset.trPh; });
}
function langBtn() { const b = $('langBtn'); if (!b) return; const l = S && S.lang || 'English'; b.innerHTML = `<span class="lg-a">${l === 'हिन्दी' ? 'हि' : l === 'Hinglish' ? 'Hi' : 'EN'}</span>`; b.title = 'Language: ' + l + ' — tap to change'; b.setAttribute('aria-label', 'Language: ' + l); }
new MutationObserver(() => { if (!S || !L10N[S.lang]) return; try { tr(document.body); } catch (e) {} }).observe(document.documentElement, {childList:true, subtree:true});
function setLang(l) { const old = S.lang; S.lang = LANGS.includes(l) ? l : 'English'; scheduleSync && scheduleSync(); if (old !== S.lang) { trBack(); render(); tr(document.body); } langBtn(); }
Object.assign(ACT, {
  langT(){ const i = LANGS.indexOf(S.lang); setLang(LANGS[(i + 1) % LANGS.length]); toast(S.lang === 'English' ? 'Language: English' : S.lang === 'Hinglish' ? 'Hinglish mein badal diya' : 'हिन्दी चालू'); }
});
setTimeout(langBtn, 0);
function firstStep(ic, title, line, btns) {
  return `<section class="card firststep${R(0)}"><span class="fs-ic">${I(ic, 30, 1.8)}</span><h2>${title}</h2><p>${line}</p><div class="fs-b">${btns.map(([t, attrs, ghost]) => `<button class="${ghost ? 'ghost' : 'btn'}" ${attrs}>${t}</button>`).join('')}</div></section>`;
}
const wrapV = (k, test, html) => { const base = V[k]; if (!base) return; V[k] = (...a) => test() ? html() : base(...a); };
wrapV('customers', () => !(S.customers || []).length, () => firstStep('team', `Add your first ${esc(W().custOne)}`, `Your ${esc(W().custLc)} live here — with their orders, bills, chats and birthdays in one place.`, [[`${I('plus', 15, 2.4)} Add one`, 'data-act="newDrawer" data-arg="customer"'], [`${I('doc', 15)} Import from Excel or contacts`, 'data-act="impOpen"', 1]]));
wrapV('deals', () => !(S.deals || []).length, () => firstStep('lead', `No ${esc(W().dealsLc)} yet`, `Connect IndiaMART, JustDial, your ad forms or website — new ${esc(W().dealsLc)} then come in by themselves.`, [[`${I('lead', 15)} Get leads automatically`, 'data-go="apps"'], [`${I('plus', 15, 2.4)} Add one yourself`, 'data-act="newDrawer" data-arg="deal"', 1]]));
wrapV('products', () => !(S.products || []).length, () => firstStep('products', `Add your ${esc(W().itemsLc)}`, 'Add them once — then bills, quotes and orders fill in the price and GST by themselves.', [[`${I('plus', 15, 2.4)} Add ${esc(T().ione.toLowerCase())}`, 'data-act="newDrawer" data-arg="product"']]));
if (V.orders) wrapV('orders', () => !(S.orders || []).length, () => firstStep('orders', 'No orders yet', 'Make one here, or connect your store and WhatsApp orders come in by themselves.', [[`${I('plus', 15, 2.4)} New order`, 'data-act="newDrawer" data-arg="order"'], [`${I('apps', 15)} Connect your store`, 'data-go="apps"', 1]]));
const _vSet = V.settings;
V.settings = () => _vSet() + remCard() + `<section class="card pad" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="ico-s">${I('bin', 18)}</span><div style="flex:1;min-width:200px"><h2>Recycle bin</h2><p class="sub" style="font-size:13px;margin:4px 0 0">Deleted ${esc(W().custLc)}, ${esc(W().dealsLc)} and appointments stay here 30 days.</p></div><button class="ghost" data-act="binOpen">Open bin${(S.bin || []).length ? ' · ' + S.bin.length : ''}</button></section>`;
document.addEventListener('change', e => { if (e.target && e.target.id === 'remAt' && /^\d{2}:\d{2}$/.test(e.target.value)) ACT.remAt(e.target.value); if (e.target && (e.target.id === 'cBday' || e.target.id === 'cAnniv')) ACT.custDates(e.target.dataset.cid); });
binClean && setTimeout(() => { try { binClean(); } catch (e) {} }, 3000);
{ let fabT; addEventListener('scroll', () => { if (innerWidth > 700) return; const f = $('aiFab'); if (!f) return; f.classList.add('away'); clearTimeout(fabT); fabT = setTimeout(() => f.classList.remove('away'), 700); }, {passive:true}); }
/* cleaned ON THE PHONE before sending: anything in quotes, numbers, emails, ids and non-English letters are removed,
   so a name or amount inside an error message never leaves the device */
const BUGWORDS = /^(Error|TypeError|ReferenceError|SyntaxError|RangeError|URIError|EvalError|AggregateError|DOMException|AbortError|NotAllowedError|NotFoundError|NotReadableError|NotSupportedError|SecurityError|QuotaExceededError|InvalidStateError|NetworkError|OperationError|DataError|TimeoutError|FirebaseError|Firebase|Cannot|Failed|Uncaught|Unexpected|Invalid|Maximum|Load|Script|JSON|Object|Function|Promise|Request|Response|Network|Permission|Missing|The|This|An|A|No|Not)$/;
const LOWWORDS = /^(is|not|a|an|the|of|to|in|on|at|for|from|with|by|be|was|were|has|have|had|no|or|and|undefined|null|function|object|property|properties|reading|read|setting|set|defined|found|failed|failure|load|loading|fetch|network|error|timeout|timed|out|request|response|status|code|permission|denied|unauthenticated|unavailable|internal|deadline|exceeded|resource|exhausted|quota|aborted|abort|cannot|can|could|unexpected|token|end|input|json|parse|invalid|missing|call|calls|stack|size|maximum|range|offline|internet|connection|refused|reset|closed|blocked|script|module|import|export|chunk|dynamically|imported|fetching|reject|rejected|promise|unhandled|rejection|iterable|constructor|length|array|string|number|value|values|key|keys|type|types|argument|arguments|expected|got|instead|while|after|before|this|that|it|its|than|more|less|data|state|storage|indexeddb|transaction|version|upgrade|crypto|subtle|decrypt|encrypt|operation|specific|reason|unknown|app|page|view|render|click|button|field|form|modal|drawer|sync|save|saved|inbox|cloud|server|device|browser)$/i;
const bugScrub = m => String(m || '').replace(/(["'`‘’“”]).*?\1/g, '…').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]').replace(/#?[A-Za-z]*-?\d[\w-]*/g, '#').replace(/[^\x20-\x7E]/g, '')
  .replace(/[A-Za-z_$][\w$]*/g, w => BUGWORDS.test(w) || LOWWORDS.test(w) ? w : /^[A-Z]/.test(w) ? 'X' : 'x')   /* any word could be a name (any case, snake_case, camelCase) — only known error words stay; same rule as the server */
  .replace(/\s+/g, ' ').trim().slice(0, 160);
let bugN = 0; const bugSend = (kind, msg, where) => { try { if (typeof AUTH === 'undefined' || !AUTH || !Cl.bugReport || ++bugN > 5) return; Cl.bugReport({kind, msg:bugScrub(msg), where:String(where || '').replace(/^.*\//, '').slice(0, 100), ver:APP_VERSION, plat:/Electron/.test(navigator.userAgent) ? 'desktop' : /Android|iPhone/.test(navigator.userAgent) ? 'phone' : 'web'}).catch(() => {}); } catch (e) {} };
window.addEventListener('error', e => bugSend('js', e.message, (e.filename || '') + ':' + (e.lineno || 0)));
window.addEventListener('unhandledrejection', e => bugSend('promise', e.reason && (e.reason.code || e.reason.message || e.reason), ''));
start({});
}
