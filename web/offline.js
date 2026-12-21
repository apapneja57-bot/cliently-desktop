/* asks the window to load the live app again */
document.getElementById('again').addEventListener('click', e => { e.preventDefault(); location.href = 'cliently://app/retry'; });
