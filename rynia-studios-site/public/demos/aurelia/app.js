// Aurelia demo. Loaded in <head> so the js class lands before first paint;
// without it the page stays a complete, readable Turkish document.
(() => {
  'use strict';

  const root = document.documentElement;
  const wantsEnglish = new URLSearchParams(location.search).get('lang') === 'en';
  root.classList.add('js');
  // Hide the Turkish source for the moment it takes to apply English.
  if (wantsEnglish) root.classList.add('is-translating');

  const TEXT = {
    tr: {
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      treatment: 'Lütfen bir tedavi seçin.',
      date: 'Lütfen bir gün seçin.',
      pastDate: 'Bu tarih artık seçilemiyor. Lütfen ileri bir gün seçin.',
      time: 'Lütfen bir saat seçin.',
      errors: 'Eksik seçimler var.',
      step1: 'Adım 1 / 2. Seçimlerinizi yapın.',
      step2: 'Adım 2 / 2. Seçimlerinizi gözden geçirin.',
      step3: 'Demo tamamlandı. Gerçek bir randevu oluşturulmadı.',
      chosen: 'Randevu demosunda seçilen tedavi:',
    },
    en: {
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      treatment: 'Please choose a treatment.',
      date: 'Please choose a day.',
      pastDate: 'That date is no longer available. Please choose a later day.',
      time: 'Please choose a time.',
      errors: 'Some selections are missing.',
      step1: 'Step 1 of 2. Make your selections.',
      step2: 'Step 2 of 2. Review your selections.',
      step3: 'Demo complete. No real appointment was created.',
      chosen: 'Treatment selected in the booking demo:',
    },
  };
  const ATTRIBUTES = ['alt', 'aria-label', 'content'];
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  let lang = 'tr';
  const t = (key) => TEXT[lang][key];
  const onLanguage = [];

  /* Language ------------------------------------------------------------- */

  function initLanguage() {
    // The Turkish originals are read from the document once, so they exist in one place only.
    const texts = $$('[data-en]').map((el) => [el, el.textContent, el.dataset.en]);
    const attributes = ATTRIBUTES.flatMap((name) =>
      $$(`[data-en-${name}]`).map((el) => [el, name, el.getAttribute(name), el.getAttribute(`data-en-${name}`)]),
    );

    const apply = (next) => {
      lang = next;
      root.lang = next;
      const en = next === 'en';
      for (const [el, tr, english] of texts) el.textContent = en ? english : tr;
      for (const [el, name, tr, english] of attributes) el.setAttribute(name, en ? english : tr);
      for (const link of $$('[data-lang]')) {
        if (link.dataset.lang === next) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
      for (const update of onLanguage) update();
    };

    for (const link of $$('[data-lang]')) {
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        apply(link.dataset.lang);
        const url = new URL(location.href);
        if (lang === 'en') url.searchParams.set('lang', 'en');
        else url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      });
    }
    return apply;
  }

  /* Header and mobile menu ------------------------------------------------ */

  function initHeader() {
    const header = $('.header');
    const toggle = $('.burger');
    const menu = $('#menu');
    const behind = [$('main'), $('.footer'), $('.notice'), $('.skip')];
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    const label = () => toggle.setAttribute('aria-label', t(isOpen() ? 'closeMenu' : 'openMenu'));

    const setOpen = (open, returnFocus = false) => {
      toggle.setAttribute('aria-expanded', String(open));
      root.classList.toggle('menu-open', open);
      for (const el of behind) el.inert = open;
      label();
      if (open) $('a', menu).focus();
      else if (returnFocus) toggle.focus();
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));
    header.addEventListener('click', (event) => {
      if (isOpen() && event.target.closest('a[href^="#"]')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) setOpen(false, true);
    });
    matchMedia('(min-width: 960px)').addEventListener('change', () => isOpen() && setOpen(false));
    onLanguage.push(label);

    new IntersectionObserver(([entry]) => header.classList.toggle('is-stuck', !entry.isIntersecting)).observe($('.notice'));
  }

  /* Reveals --------------------------------------------------------------- */

  function initReveals() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.add('is-entering');
          observer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    for (const el of $$('.reveal')) {
      // Only animate elements initially below the fold.
      if (el.getBoundingClientRect().top < innerHeight) continue;
      observer.observe(el);
    }
  }

  /* Treatment explorer ---------------------------------------------------- */

  function initExplorer(booking) {
    const wide = matchMedia('(min-width: 960px)');
    const items = $$('.tx__item');
    let current = items[0];

    const setItem = (item, open) => {
      item.classList.toggle('is-open', open);
      const button = $('.tx__btn', item);
      button.setAttribute('aria-expanded', String(open));
      // On wide screens one treatment is always open, so its own button cannot close it.
      if (wide.matches && open) button.setAttribute('aria-disabled', 'true');
      else button.removeAttribute('aria-disabled');
    };

    const showPhoto = async (item) => {
      const image = $('img', item);
      image.loading = 'eager';
      // Wait for pixels so the crossfade never reveals an empty frame.
      await Promise.race([image.decode().catch(() => {}), new Promise((done) => setTimeout(done, 1500))]);
      if (item !== current) return;
      for (const other of items) other.classList.toggle('is-shown', other === item);
    };

    const select = (item) => {
      current = item;
      if (wide.matches) for (const other of items) setItem(other, other === item);
      else setItem(item, !item.classList.contains('is-open'));
      showPhoto(item);
    };

    for (const item of items) {
      $('.tx__btn', item).addEventListener('click', () => {
        if (wide.matches && item === current) return;
        select(item);
        if (item.classList.contains('is-open')) booking.preselect(item.dataset.treatment);
      });
      $('.tx__body a', item).addEventListener('click', () => booking.preselect(item.dataset.treatment, true));
    }

    const settle = () => {
      for (const item of items) setItem(item, item === current);
    };
    settle();
    current.classList.add('is-shown');
    wide.addEventListener('change', settle);

    // Fetch the other photographs only once the section is close.
    if (!('IntersectionObserver' in window)) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        for (const image of $$('.tx__photo img')) image.loading = 'eager';
        near.disconnect();
      },
      { rootMargin: '300px' },
    );
    near.observe($('.tx'));
  }

  /* Appointment simulator: all state lives in the form controls ------------ */

  function initBooking() {
    const form = $('#bk');
    const steps = $$('.bk__step', form);
    const days = $('#days');
    const status = $('#bk-status');
    const FIELDS = ['treatment', 'date', 'time'];
    let step = 1;
    let shownErrors = {};

    const value = (name) => new FormData(form).get(name);
    const pad = (n) => String(n).padStart(2, '0');
    // Local calendar dates; toISOString() would shift the day near midnight in Istanbul.
    const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const fromIso = (s) => new Date(...s.split('-').map((n, i) => (i === 1 ? n - 1 : +n)));
    const format = (d, options) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', options).format(d);
    const fullDate = (d) => format(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    function renderDays() {
      const selected = value('date');
      const now = new Date();
      const today = iso(now);
      // Monday of this week, or of next week when today is Sunday.
      const offset = now.getDay() === 0 ? 1 : 1 - now.getDay();
      const nodes = [];
      let month = -1;
      for (let week = 0; week < 3; week++) {
        for (let weekday = 0; weekday < 6; weekday++) {
          const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset + week * 7 + weekday);
          if (week === 0) {
            const head = document.createElement('span');
            head.className = 'days__head';
            head.setAttribute('aria-hidden', 'true');
            head.textContent = format(date, { weekday: 'short' });
            nodes.splice(weekday, 0, head);
          }
          const label = document.createElement('label');
          const input = document.createElement('input');
          const face = document.createElement('span');
          input.type = 'radio';
          input.name = 'date';
          input.value = iso(date);
          input.disabled = input.value <= today;
          input.checked = !input.disabled && input.value === selected;
          input.setAttribute('aria-label', fullDate(date));
          face.textContent = date.getDate();
          if (date.getMonth() !== month) {
            month = date.getMonth();
            const small = document.createElement('small');
            small.textContent = format(date, { month: 'short' });
            face.append(small);
          }
          label.append(input, face);
          nodes.push(label);
        }
      }
      days.replaceChildren(...nodes);
    }

    function renderErrors() {
      for (const name of FIELDS) {
        const key = shownErrors[name];
        $(`#e-${name}`).textContent = key ? t(key) : '';
        const group = $(`#g-${name}`);
        if (key) group.setAttribute('aria-invalid', 'true');
        else group.removeAttribute('aria-invalid');
      }
    }

    function renderSummary() {
      const treatment = $('input[name="treatment"]:checked + span', form);
      const date = value('date');
      $('#s-treatment').textContent = treatment ? treatment.textContent : '';
      $('#s-date').textContent = date ? fullDate(fromIso(date)) : '';
      $('#s-time').textContent = value('time') || '';
    }

    function go(next, focus = true) {
      step = next;
      for (const el of steps) el.hidden = Number(el.dataset.step) !== next;
      renderSummary();
      status.textContent = t(`step${next}`);
      if (focus) $('h3', steps[next - 1]).focus();
    }

    const focusField = (name) => {
      const input = $(`input[name="${name}"]:checked`, form) || $(`input[name="${name}"]:enabled`, form);
      input.focus();
    };

    function validate() {
      shownErrors = {};
      for (const name of FIELDS) if (!value(name)) shownErrors[name] = name;
      // The page may have been left open past midnight.
      if (value('date') && value('date') <= iso(new Date())) {
        shownErrors.date = 'pastDate';
        renderDays();
      }
      renderErrors();
      const first = FIELDS.find((name) => shownErrors[name]);
      if (!first) return true;
      status.textContent = `${t('errors')} ${t(shownErrors[first])}`;
      focusField(first);
      return false;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (step === 1) {
        if (validate()) go(2);
      } else if (step === 2) {
        // Re-check in case the date expired on the summary step.
        if (value('date') > iso(new Date())) go(3);
        else {
          go(1, false);
          validate();
        }
      }
    });
    form.addEventListener('change', ({ target }) => {
      delete shownErrors[target.name];
      renderErrors();
    });
    for (const button of $$('[data-edit]', form)) {
      button.addEventListener('click', () => {
        go(1, false);
        focusField(button.dataset.edit);
      });
    }
    $('#restart').addEventListener('click', () => {
      form.reset();
      shownErrors = {};
      renderErrors();
      renderDays();
      go(1);
    });

    onLanguage.push(() => {
      renderDays();
      renderErrors();
      renderSummary();
      status.textContent = '';
    });
    $('.bk__all', form).disabled = false;

    return {
      // Browsing treatments fills step 1 only; a booking link also returns to it.
      preselect(id, open = false) {
        if (step !== 1 && !open) return;
        if (step === 3) form.reset();
        const input = $(`input[name="treatment"][value="${id}"]`, form);
        input.checked = true;
        delete shownErrors.treatment;
        renderErrors();
        if (step !== 1) go(1, false);
        status.textContent = `${t('chosen')} ${input.nextElementSibling.textContent}.`;
      },
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    const applyLanguage = initLanguage();
    initHeader();
    initExplorer(initBooking());
    applyLanguage(wantsEnglish ? 'en' : 'tr');
    root.classList.remove('is-translating');
    if ('IntersectionObserver' in window) initReveals();
  });
})();
