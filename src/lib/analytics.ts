export type TrackedEventName =
  'whatsapp_click' | 'call_click' | 'quote_submit' | 'directions_click' | 'gallery_filter';

export interface QuoteSubmitParams {
  item: string;
  area: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __papashopAnalyticsBound?: boolean;
  }
}

const ALLOWED_CLICK_EVENTS = new Set<TrackedEventName>([
  'whatsapp_click',
  'call_click',
  'directions_click',
  'gallery_filter',
]);

function safeGtag(...args: unknown[]): void {
  try {
    window.gtag?.(...args);
  } catch {
    // Never let analytics errors block user actions.
  }
}

/**
 * Sends a single GA4 pageview per route change (compatible with Astro ClientRouter).
 */
export function trackPageView(measurementId: string): void {
  if (!measurementId) return;
  safeGtag('event', 'page_view', {
    page_location: window.location.href,
    page_path: `${window.location.pathname}${window.location.search}`,
    page_title: document.title,
  });
}

/**
 * Tracks a validated quote form submission.
 * Privacy rule: only sends `item` and `area` — never names, phone numbers, or free-text notes.
 */
export function trackQuoteSubmit(params: QuoteSubmitParams): void {
  safeGtag('event', 'quote_submit', {
    item: params.item.trim().slice(0, 80),
    area: params.area.trim().slice(0, 80),
  });
}

/**
 * Attaches a single delegated click listener for `[data-track]` elements.
 * Idempotent across Astro ClientRouter transitions.
 */
export function initAnalytics(measurementId: string): void {
  if (!window.__papashopAnalyticsBound) {
    window.__papashopAnalyticsBound = true;

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const trackedEl = target.closest<HTMLElement>('[data-track]');
      if (!trackedEl) return;

      const eventName = trackedEl.dataset.track as TrackedEventName | undefined;
      if (!eventName || !ALLOWED_CLICK_EVENTS.has(eventName)) return;

      const params: Record<string, string> = {};
      if (trackedEl.dataset.trackLabel) {
        params.label = trackedEl.dataset.trackLabel.slice(0, 80);
      }
      if (trackedEl.dataset.trackCategory) {
        params.category = trackedEl.dataset.trackCategory.slice(0, 40);
      }

      safeGtag('event', eventName, params);
    });
  }

  trackPageView(measurementId);
}
