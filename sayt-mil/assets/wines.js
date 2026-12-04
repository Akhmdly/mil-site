// Şərablar səhifəsi: filtr, sifariş modalı, pasport
const $ = id => document.getElementById(id);
const modal = $('order-modal'), form = $('order-form'), done = $('order-success');
const tabs = document.querySelectorAll('.tab'), cards = document.querySelectorAll('.pcard');

tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-pressed', t === tab); });
  const f = tab.dataset.filter;
  cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && !c.dataset.cat.split(' ').includes(f)));
}));

document.querySelectorAll('[data-order]').forEach(btn => btn.addEventListener('click', () => {
  $('order-title').textContent = btn.dataset.order + ' — Sifariş Sorğusu';
  form.classList.remove('hidden'); done.classList.add('hidden');
  modal.showModal();
}));

document.querySelectorAll('[data-passport]').forEach(btn => btn.addEventListener('click', () =>
  alert('Mil Şərab texniki pasportu və laborator analiz sertifikatı yüklənir. Şərab: ' + btn.dataset.passport.toUpperCase())));

document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => modal.close()));
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

form.addEventListener('submit', e => {
  e.preventDefault();
  form.classList.add('hidden'); done.classList.remove('hidden');
  setTimeout(() => modal.close(), 2500);
});