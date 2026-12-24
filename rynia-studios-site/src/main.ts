const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('#site-nav');
const live = document.querySelector<HTMLElement>('#live');

if (toggle && nav) {
  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', (open ? toggle.dataset.close : toggle.dataset.open) ?? '');
    nav.classList.toggle('is-open', open);
  };
  const isOpen = (): boolean => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !(event.target as Element).closest('.site-header')) setOpen(false);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', () => setOpen(false));
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  const label = button.textContent ?? '';
  let timer = 0;
  button.hidden = false;
  button.addEventListener('click', async () => {
    let message = button.dataset.done ?? '';
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
    } catch {
      message = button.dataset.failed ?? '';
    }
    button.textContent = message;
    if (live) live.textContent = message;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.textContent = label;
      if (live) live.textContent = '';
    }, 2000);
  });
}
