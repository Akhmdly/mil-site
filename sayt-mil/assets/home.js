// Ana səhifə skripti: modal və formalar
const wineModal = document.getElementById('wine-modal');
const b2bModal  = document.getElementById('b2b-modal');
const $ = id => document.getElementById(id);

document.querySelectorAll('[data-wine]').forEach(btn => {
  btn.addEventListener('click', () => {
    const d = btn.dataset;
    $('modal-title').textContent = d.title;
    $('modal-category').textContent = d.category;
    $('modal-alcohol').textContent = d.abv;
    $('modal-vintage').textContent = d.vintage;
    $('modal-desc').textContent = d.desc;
    wineModal.showModal();
  });
});
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => $(b.dataset.open).showModal()));
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); })); // kənara klik

$('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const box = $('form-success');
  box.classList.remove('hidden');
  e.target.reset();
  setTimeout(() => box.classList.add('hidden'), 5000);
});
$('b2b-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Təşəkkür edirik! Biznes əməkdaşlıq müraciətiniz qeydə alındı.');
  b2bModal.close();
  e.target.reset();
});