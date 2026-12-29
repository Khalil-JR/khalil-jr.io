// Envoie le formulaire sans quitter la page. Si Formspree refuse cet envoi, le formulaire part de façon classique.
const f = document.getElementById('f');
f?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const etat = document.getElementById('etat'), b = f.querySelector('button');
  etat.textContent = ''; b.disabled = true;
  try {
    const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (!r.ok) return f.submit();
    f.reset(); etat.textContent = f.dataset.ok;
  } catch { etat.textContent = f.dataset.ko; }
  b.disabled = false;
});
// Les trois entrées choisissent le sujet, puis mènent au formulaire.
for (const b of document.querySelectorAll('[data-sujet]')) b.addEventListener('click', () => {
  document.getElementById('s').value = b.dataset.sujet;
  document.getElementById('n').focus({ preventScroll: true });
  f.scrollIntoView();
});
