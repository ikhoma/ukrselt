/**
 * PostHog (ADR-0008): проєкт «Ukrselt», EU Cloud. Токен проєкту публічний (write-only, PostHog: «safe to use in public apps»).
 * Працює тільки на ukrselt.com, як і GTM. Бібліотека підвантажується після load у вільний час браузера, щоб не заважати LCP.
 * Теплові карти, записи сесій, web vitals і домен для записів увімкнені в налаштуваннях проєкту PostHog.
 * Поля форм у записах замасковані (maskAllInputs, значення PostHog за замовчуванням, тут прописане явно).
 */
import { flushQueue, initTracking } from './track';

const TOKEN = 'phc_twGgX29BGeaVFwmTr878EJhkf6vrE6834qZhQMCecdVX';

type W = Window & { posthog?: { capture: (event: string, props?: Record<string, unknown>) => void } };

export function initPostHog() {
  if (!/(^|\.)ukrselt\.com$/.test(location.hostname)) return;
  initTracking();
  const start = async () => {
    const { default: posthog } = await import('posthog-js');
    posthog.init(TOKEN, {
      api_host: 'https://eu.i.posthog.com',
      person_profiles: 'identified_only',
      session_recording: { maskAllInputs: true },
    });
    (window as W).posthog = posthog;
    flushQueue(posthog);
  };
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => start(), { timeout: 3000 }) : setTimeout(start, 1500));
  if (document.readyState === 'complete') idle();
  else addEventListener('load', idle, { once: true });
}
