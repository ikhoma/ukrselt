/**
 * Таксономія подій PostHog (ADR-0008, рішення Івана 07.12.2026). Події йдуть тільки в PostHog;
 * у GTM (dataLayer) — лише form_submit (Booking.astro), щоб не засмічувати контейнер реклами.
 *
 *  booking_open   відкрили вікно «Записатися» / «Замовити дзвінок»   kind, source
 *  form_start     людина ввела перший символ у форму запису            service
 *  form_submit    заявка відправлена (Booking.astro)                  service
 *  contact_click  клік по телефону, месенджеру, пошті, соцмережі      channel, target, area
 *  section_view   блок головної дійшов до середини екрана (раз)       section
 *
 * До кожної події PostHog сам додає сторінку ($pathname), пристрій, джерело трафіку.
 * Поки бібліотека PostHog не завантажилась (вона вантажиться після load), події чекають у черзі.
 */
type Props = Record<string, unknown>;
type PH = { capture: (event: string, props?: Props) => void };
type W = Window & { posthog?: PH; __phQueue?: [string, Props][] };
const w = window as W;

export function track(event: string, props: Props = {}) {
  if (w.posthog) w.posthog.capture(event, props);
  else (w.__phQueue ||= []).push([event, props]);
}

export function flushQueue(ph: PH) {
  for (const [e, p] of w.__phQueue ?? []) ph.capture(e, p);
  w.__phQueue = [];
}

/** Де на сторінці елемент: шапка, мобільне меню, футер або перший клас найближчої секції. */
function area(el: Element): string {
  const own = (el.closest('[data-track-source]') as HTMLElement | null)?.dataset.trackSource;
  if (own) return own;
  if (el.closest('.top-bar, header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('dialog')) return 'menu';
  return el.closest('section')?.classList[0] ?? 'page';
}

function channel(href: string): string | null {
  if (href.startsWith('tel:')) return 'phone';
  if (href.includes('t.me/')) return 'telegram';
  if (href.startsWith('viber:')) return 'viber';
  if (href.includes('wa.me/')) return 'whatsapp';
  if (href.startsWith('mailto:')) return 'email';
  if (href.includes('instagram.com')) return 'instagram';
  if (href.includes('facebook.com')) return 'facebook';
  return null;
}

/** Блоки головної в порядку сторінки. На телефоні й десктопі частина блоків різна (прихована не рахується). */
const HOME_SECTIONS: [string, string][] = [
  ['hero', '.hero'],
  ['services', '.home-services'],
  ['showcase_team', '[data-showcase="team"]'],
  ['team_phone', '.home-team-phone'],
  ['benefits', '.benefits--1'],
  ['testimonials', '.testimonials'],
  ['booking', '#book'],
];

export function initTracking() {
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const opener = t.closest<HTMLElement>('[data-open-booking], [data-open-callback]');
    if (opener) track('booking_open', { kind: opener.hasAttribute('data-open-callback') ? 'callback' : 'booking', source: area(opener) });
    const a = t.closest<HTMLAnchorElement>('a[href]');
    const ch = a && channel(a.getAttribute('href')!);
    if (a && ch) track('contact_click', { channel: ch, target: a.getAttribute('href')!.replace(/^(tel:|mailto:)/, ''), area: area(a) });
  }, { capture: true });

  const started = new WeakSet<HTMLFormElement>();
  // form_start — перший символ, який людина ввела сама. Фокус не рахуємо: Safari й автозаповнення
  // ставлять його без участі людини (сесія 10.12 на «Вінірах»: form_start через 0,07 с після відкриття).
  document.addEventListener('input', (e) => {
    const ie = e as InputEvent;
    if (!ie.isTrusted || !ie.inputType || ie.inputType === 'insertReplacementText') return; // автозаповнення
    const form = (e.target as Element).closest<HTMLFormElement>('form[data-booking-form]');
    if (!form || started.has(form)) return;
    started.add(form);
    track('form_start', { service: form.dataset.service });
  });

  if (location.pathname === '/' && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) {
        io.unobserve(en.target);
        track('section_view', { section: (en.target as HTMLElement).dataset.trackSectionName });
      }
    }, { rootMargin: '0px 0px -50% 0px' }); // блок перетнув середину екрана
    for (const [name, sel] of HOME_SECTIONS) {
      const el = document.querySelector<HTMLElement>(sel);
      if (!el || !el.getClientRects().length) continue; // display:none на цьому пристрої
      el.dataset.trackSectionName = name;
      io.observe(el);
    }
  }
}
