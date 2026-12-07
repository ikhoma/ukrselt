/**
 * Анімації сайту (SPEC §4, ADR-0005). Підключається з BaseLayout на всіх сторінках.
 *  - Lenis (duration 3, решта за замовчуванням) + GSAP ScrollTrigger на одному RAF (§4.0); на телефонах і сенсорних — без Lenis (04.12)
 *  - поява при скролі [data-appear]: поріг 0.5, opacity 0 → 1, tween 0.2 с, ease (0.5, 0, 0.88, 0.77) (§4.4)
 *  - паралакс [data-parallax="0.1"]: фото hero рухається зі швидкістю 0.1 від скролу (заміряно: +20px на 200px)
 *  - Team на головній: AnimationTimeline 1:1 (покадровий замір, docs/reference/stage-4/anim-Team-*.json)
 *  - прелоадер і ротатор слів на головній (§4.1, §4.3)
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { spring } from './springs';

gsap.registerPlugin(ScrollTrigger);

/* ── Оновлення сторінки починається згори (як «Smooth Scroll» у Framer, SPEC §4.0), якщо в адресі немає якоря ── */
// ScrollTrigger сам керує history.scrollRestoration і пам'яттю скролу — тому через його API.
ScrollTrigger.clearScrollMemory('manual');
if (!location.hash && !(window as unknown as { __userMoved?: boolean }).__userMoved) window.scrollTo(0, 0);

/* ── Плавний скрол ─────────────────────────────────────────── */
// Телефони й сенсорні пристрої — рідний скрол без Lenis (рішення Івана 04.12: на телефоні анімацій на скролі
// вже немає, а плавний скрол лише сповільнював прокрутку й переходи по якорях).
const touchOrPhone = window.matchMedia('(max-width: 809.98px), (pointer: coarse)').matches;
const smooth = !document.documentElement.hasAttribute('data-no-smooth-scroll') && !touchOrPhone;
let lenis: Lenis | null = null;
if (smooth) {
  lenis = new Lenis({ duration: 2, anchors: true }); // на Framer було 3 с (intensity 30); 2 с — рішення Івана 07.12
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  for (const el of document.querySelectorAll<HTMLElement>('[data-scrollable]')) el.setAttribute('data-lenis-prevent', '');
  document.addEventListener('ukrselt:scroll-lock', () => lenis!.stop());
  document.addEventListener('ukrselt:scroll-unlock', () => lenis!.start());
}
// Миттєва прокрутка на запит сторінки (пошук у прайсі тримає список у видимій зоні).
document.addEventListener('ukrselt:scroll-to', (e) => {
  const top = (e as CustomEvent<number>).detail;
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo(0, top);
});

/* ── Поява при скролі ──────────────────────────────────────── */
const appearItems = document.querySelectorAll<HTMLElement>('[data-appear]');
if (appearItems.length) {
  const io = new IntersectionObserver(
    (entries) => {
      // Ті, що стали видимі одночасно (напр. ряд відгуків на десктопі), з'являються по черзі з кроком 0.2 с, як у Framer.
      let i = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        if (el.dataset.appear === 'slow') el.style.setProperty('--appear-delay', `${i++ * 200}ms`);
        el.classList.add('is-appeared');
        io.unobserve(el);
      }
    },
    { threshold: 0.5 },
  );
  appearItems.forEach((el) => io.observe(el));
}

/* ── Паралакс hero ─────────────────────────────────────────────
   Де браузер вміє scroll-driven animations (Safari 26+, Chrome 115+), рух рахує сам браузер разом зі скролом:
   на iOS скрол іде поза JS, і JS-паралакс (як і на живому Framer-сайті) відставав і смикався.
   Ефект той самий: зсув = scrollY × speed, доки низ секції не дійде до верху вікна. Інакше — GSAP. */
const cssParallax = typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');
for (const el of document.querySelectorAll<HTMLElement>('[data-parallax]')) {
  const speed = Number(el.dataset.parallax) || 0.1;
  const host = el.closest('section') ?? el.parentElement!;
  const end = () => host.getBoundingClientRect().bottom + window.scrollY;
  if (cssParallax) {
    const set = () => {
      el.style.setProperty('--parallax-end', `${end()}px`);
      el.style.setProperty('--parallax-shift', `${end() * speed}px`);
    };
    set();
    el.classList.add('is-css-parallax');
    ScrollTrigger.addEventListener('refreshInit', set);
    continue;
  }
  gsap.to(el, {
    y: () => end() * speed,
    ease: 'none',
    scrollTrigger: { start: 0, end, scrub: true, invalidateOnRefresh: true },
  });
}

/* Місія на «Про нас» з 04.12 без scrub: рядки з'являються через [data-appear] (див. about-us.astro). */

/* ── Послуги на головній: горизонтальна стрічка (експеримент, референс archi-malinstudio.com) ── */
// Секція стає вищою за екран на довжину ходу стрічки; поки вміст закріплений (sticky 100vh), стрічка їде вліво.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Телефон (< 810): без закріплення — стрічка просто гортається пальцем (overflow-x), рішення Івана 04.12.
const hscrollMm = gsap.matchMedia();
hscrollMm.add('(min-width: 810px)', () => {
  const cleanups: (() => void)[] = [];
  for (const section of document.querySelectorAll<HTMLElement>('[data-hscroll]')) {
    if (reduceMotion) break;
    const strip = section.querySelector<HTMLElement>('[data-hscroll-strip]')!;
    const travel = () => Math.max(0, strip.scrollWidth - section.clientWidth);
    const setTravel = () => section.style.setProperty('--travel', `${travel()}px`);
    section.classList.add('is-pinned');
    setTravel();
    ScrollTrigger.addEventListener('refreshInit', setTravel);
    gsap.to(strip, {
      x: () => -travel(),
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
    });
    cleanups.push(() => {
      ScrollTrigger.removeEventListener('refreshInit', setTravel);
      section.classList.remove('is-pinned');
      section.style.removeProperty('--travel');
    });
  }
  // gsap.matchMedia сам відкотить твіни при виході з діапазону; тут — наші класи й слухачі.
  return () => cleanups.forEach((f) => f());
});

/* ── Team на головній ──────────────────────────────────────── */
/** Кінцеві позиції карток: перші 4 — із Framer (doc1, doc2, doc5, doc6); 5-та і 6-та — на вільних місцях
 *  (рішення Івана 04.11, оновлений склад з 6 лікарів): десктоп — ліворуч посередині і праворуч унизу,
 *  телефон — нижній ряд дзеркально до верхнього. Підібрано, щоб вміщалось у 1440×900, 1280×720 і 390×844. */
const teamEnd = {
  desktop: { from: 1.5, to: 0.8, pos: [[-432, -240], [218, -274], [-217, 275], [540, -200], [-520, 40], [450, 240]] },
  phone: { from: 1, to: 0.5, pos: [[-140, -240], [0, -280], [140, 240], [140, -240], [-140, 240], [0, 270]] },
};
/** Ширина, під яку задані зсуви у Framer. Вужче — горизонтальні зсуви стискаються пропорційно, щоб крайні
 *  картки не виходили за екран (планшет, вузький десктоп, телефон 375). Вертикальні — без змін. */
const teamBase = { desktop: 1440, phone: 390 };
const team = document.querySelector<HTMLElement>('[data-showcase="team"]');
if (team) {
  const cards = [...team.querySelectorAll<HTMLElement>('[data-card]')];
  const title = team.querySelector<HTMLElement>('[data-title]')!;
  const timeline = team.querySelector<HTMLElement>('.timeline')!;
  team.classList.add('is-animated');
  const mm = gsap.matchMedia();
  const build = (cfg: (typeof teamEnd)['desktop'], base: number) => {
    const fx = () => Math.min(1, window.innerWidth / base);
    // Sticky (100vh) закріплений, поки Animation Timeline (800) проходить під ним — це і є діапазон анімації.
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      // Sticky = 100vh: діапазон — від «верх Timeline біля низу вікна» до «низ Timeline біля низу вікна» (800 px).
      scrollTrigger: { trigger: timeline, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
    });
    cards.forEach((card, i) => {
      const [x, y] = cfg.pos[i % cfg.pos.length];
      tl.fromTo(card, { x: 0, y: 0, scale: cfg.from }, { x: () => x * fx(), y, scale: cfg.to, duration: 1 }, 0);
    });
    // Заголовок з'являється на останніх 252 з 800 px (opacity 0 → 1, scale 0.9 → 1).
    tl.fromTo(title, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 252 / 800 }, 1 - 252 / 800);
  };
  mm.add('(min-width: 810px)', () => build(teamEnd.desktop, teamBase.desktop));
  // Телефон: анімації немає, там HomeTeamPhone (горизонтальна стрічка), 04.12.
}

/* ── Прелоадер і ротатор (головна) ─────────────────────────── */
const preloader = document.querySelector<HTMLElement>('[data-preloader]');
const loop = document.querySelector<HTMLElement>('[data-text-loop]');

function startLoop() {
  if (!loop) return;
  const stack = loop.querySelector<HTMLElement>('[data-text-loop-stack]')!;
  const steps = stack.children.length - 1; // остання — копія першої
  const { easing, duration } = spring({ stiffness: 400, damping: 30, mass: 1 });
  let i = -1; // -1: слово ще під маскою
  const go = (n: number, animate = true) => {
    i = n;
    stack.style.transition = animate ? `transform ${duration}ms ${easing}` : 'none';
    stack.style.transform = `translateY(${-i * 100 / (steps + 1)}%)`;
  };
  go(-1, false);
  void stack.offsetWidth;
  setTimeout(() => {
    go(0);
    setInterval(() => {
      if (i === steps) {
        go(0, false);
        void stack.offsetWidth;
      }
      go(i + 1);
    }, 2000);
  }, 1000);
}

// Шторкою керує інлайн-скрипт у Preloader.astro (стартує раніше за цей модуль). Тут лише чекаємо, поки вона піде.
if (preloader && !(window as unknown as { __preloaderDone?: boolean }).__preloaderDone) {
  lenis?.stop();
  document.addEventListener(
    'ukrselt:preloader-done',
    () => {
      lenis?.start();
      startLoop();
    },
    { once: true },
  );
} else {
  startLoop();
}

/** Людина вже сама рухала сторінку (прапорець ставить інлайн-скрипт у BaseLayout) — тоді позицію не чіпаємо. */
const userMoved = () => !!(window as unknown as { __userMoved?: boolean }).__userMoved;
window.addEventListener('load', () => {
  // Браузер може відновити позицію вже після нашого scrollTo(0, 0) — повертаємо на початок ще раз,
  // але не якщо людина вже почала читати (інакше пізня картинка смикала б сторінку нагору; код-рев'ю 01.11, п.3).
  if (!location.hash && !userMoved()) {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }
  ScrollTrigger.refresh();
});
