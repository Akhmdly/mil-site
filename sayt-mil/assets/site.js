/* Mil Şərab — bütün səhifələr üçün vahid skript
   Bölmələr: köməkçilər · yaş təsdiqi · mobil menyu · WhatsApp · dialoqlar · səhifə modulları */
(function () {
  'use strict';

  const WA_NUMBER = '994506417265'; // sifarişlər üçün WhatsApp nömrəsi
  const PHONE = '+994 50 641 72 65';
  const AGE_KEY = 'milAgeOk';
  const root = document.documentElement;

  /* ---------- köməkçilər ---------- */
  const $ = id => document.getElementById(id);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const show = n => n.classList.remove('hidden');
  const hide = n => n.classList.add('hidden');
  const onSubmit = (form, fn) => form && form.addEventListener('submit', e => { e.preventDefault(); fn(e); });

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }

  /* ---------- 18+ yaş təsdiqi ---------- */
  const ageVerified = () => { try { return localStorage.getItem(AGE_KEY) === '1'; } catch (e) { return false; } };
  const removeShield = () => { const s = $('age-shield'); if (s) s.remove(); };

  function initAgeGate() {
    if (ageVerified()) return removeShield();
    const gate = el('div', 'age-gate',
      '<div class="age-gate__box">' +
        '<img class="age-gate__logo" src="assets/logo.jpg" alt="Mil Şərab">' +
        '<p class="eyebrow">Mil Şərab · Beyləqan</p>' +
        '<h2 class="age-gate__title" id="age-title">18 yaşınız tamamdır?</h2>' +
        '<p class="age-gate__text">Bu sayt alkoqollu içkilər haqqında məlumat daşıyır və yalnız 18 yaşını tamamlamış şəxslər üçündür.</p>' +
        '<div class="age-gate__actions">' +
          '<button class="btn btn--primary" id="age-yes" type="button">Bəli, daxil ol</button>' +
          '<button class="btn btn--outline" id="age-no" type="button">Xeyr</button>' +
        '</div>' +
        '<p class="age-gate__msg hidden" id="age-msg">Üzr istəyirik, bu səhifəyə yalnız 18 yaşdan yuxarı şəxslər daxil ola bilər.</p>' +
        '<p class="age-gate__note">Alkoqolun həddindən artıq istifadəsi sağlamlığa ziyandır. Məsuliyyətlə dequstasiya edin.</p>' +
      '</div>');
    gate.id = 'age-gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-labelledby', 'age-title');
    document.body.appendChild(gate);
    root.classList.add('age-locked');

    const yes = $('age-yes');
    yes.onclick = () => {
      try { localStorage.setItem(AGE_KEY, '1'); } catch (e) {}
      gate.remove(); removeShield(); root.classList.remove('age-locked');
    };
    $('age-no').onclick = () => show($('age-msg'));
    yes.focus();
  }

  /* ---------- mobil menyu ---------- */
  function initMenu() {
    const header = document.querySelector('.site-header');
    const bar = header && header.firstElementChild;
    const nav = header && header.querySelector('.nav');
    if (!bar || !nav) return;

    const btn = el('button', 'menu-btn', '<span class="icon">menu</span>');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Menyunu aç');
    btn.setAttribute('aria-expanded', 'false');
    bar.appendChild(btn);

    const drawer = el('div', 'drawer hidden');
    const inner = el('div', 'drawer__inner');
    $$('a', nav).forEach(a => inner.appendChild(a.cloneNode(true))); // aria-current də köçür
    const cta = el('a', 'btn');
    cta.href = 'tel:' + PHONE.replace(/\s/g, '');
    cta.textContent = 'Zəng et: ' + PHONE;
    inner.appendChild(cta);
    drawer.appendChild(inner);
    header.appendChild(drawer);

    btn.onclick = () => {
      const open = !drawer.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Menyunu bağla' : 'Menyunu aç');
      btn.firstChild.textContent = open ? 'close' : 'menu';
    };
  }

  /* ---------- formalar → WhatsApp mesajı ---------- */
  function labelFor(c) {
    const l = c.closest('label');
    const t = l && (l.querySelector('span') || l).textContent;
    return (t || c.getAttribute('placeholder') || c.name || 'Sahə').replace(/[*:]/g, '').trim();
  }

  function initWhatsApp() {
    // capture fazası: səhifə modulları formu sıfırlamazdan əvvəl dəyərləri oxuyur
    document.addEventListener('submit', e => {
      const f = e.target;
      if (!f || f.tagName !== 'FORM' || !f.checkValidity()) return;
      const scope = f.closest('dialog, section') || f.parentElement;
      const h = scope && scope.querySelector('h1, h2, h3');
      const lines = ['*Mil Şərab saytından sorğu*' + (h ? ' — ' + h.textContent.trim() : '')];
      $$('input, select, textarea', f).forEach(c => {
        if (/^(checkbox|radio|hidden)$/.test(c.type)) return;
        const v = c.tagName === 'SELECT' ? (c.options[c.selectedIndex] || {}).text : c.value;
        if (v && v.trim()) lines.push(labelFor(c) + ': ' + v.trim());
      });
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    }, true);
  }

  /* ---------- dialoqlar (<dialog>) ---------- */
  function initDialogs() {
    $$('[data-open]').forEach(b => b.addEventListener('click', () => $(b.dataset.open).showModal()));
    $$('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); })); // kənara klik
  }

  /* ---------- ana səhifə: şərab detalları + B2B forması ---------- */
  function initHome() {
    const modal = $('wine-modal');
    if (!modal) return;
    $$('[data-wine]').forEach(btn => btn.addEventListener('click', () => {
      const d = btn.dataset;
      $('modal-title').textContent = d.title;
      $('modal-category').textContent = d.category;
      $('modal-alcohol').textContent = d.abv;
      $('modal-vintage').textContent = d.vintage;
      $('modal-desc').textContent = d.desc;
      modal.showModal();
    }));
    const b2b = $('b2b-form');
    if (b2b && b2b.tagName === 'FORM') {
      onSubmit(b2b, () => {
        alert('Təşəkkür edirik! Biznes əməkdaşlıq müraciətiniz qeydə alındı.');
        $('b2b-modal').close();
        b2b.reset();
      });
    }
  }

  /* ---------- əlaqə forması (ana səhifə + əlaqə səhifəsi) ---------- */
  function initContactForm() {
    const form = $('contact-form'), done = $('form-success');
    if (!form || !done) return;
    onSubmit(form, () => {
      show(done);
      form.reset();
      setTimeout(() => hide(done), 6000);
    });
  }

  /* ---------- şərablar səhifəsi: filtr, sifariş modalı, pasport ---------- */
  function initWines() {
    const tabs = $$('.tab'), cards = $$('.pcard');
    if (!tabs.length) return;

    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-pressed', t === tab); });
      const f = tab.dataset.filter;
      cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && !c.dataset.cat.split(' ').includes(f)));
    }));

    const modal = $('order-modal'), form = $('order-form'), done = $('order-success');
    $$('[data-order]').forEach(btn => btn.addEventListener('click', () => {
      $('order-title').textContent = btn.dataset.order + ' — Sifariş Sorğusu';
      show(form); hide(done);
      modal.showModal();
    }));
    onSubmit(form, () => {
      hide(form); show(done);
      setTimeout(() => modal.close(), 2500);
    });
    $$('[data-passport]').forEach(btn => btn.addEventListener('click', () =>
      alert('Mil Şərab texniki pasportu və laborator analiz sertifikatı yüklənir. Şərab: ' + btn.dataset.passport.toUpperCase())));
  }

  /* ---------- biznes səhifəsi: tərəfdaşlıq forması ---------- */
  function initPartnerForm() {
    const form = $('partner-form'), done = $('form-success'), reset = $('form-reset');
    if (!form || !done) return;
    onSubmit(form, () => { hide(form); show(done); });
    if (reset) reset.addEventListener('click', () => { hide(done); show(form); form.reset(); });
  }

  /* ---------- başlanğıc ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initAgeGate();
    initMenu();
    initWhatsApp();
    initDialogs();
    initHome();
    initContactForm();
    initWines();
    initPartnerForm();
  });
})();