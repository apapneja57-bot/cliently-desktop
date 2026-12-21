new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table');c.dataset.l=(t&&t.rows[0]&&t.rows[0].cells[i]?t.rows[0].cells[i].textContent:'')}}).observe(document,{childList:true,subtree:true})
/* install as an app on laptops and phones; skipped where service workers are not allowed (e.g. previews) */
try { if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
