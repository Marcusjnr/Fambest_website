// Everything that talks to Mixpanel goes through this file.
// Nothing is loaded, stored or sent until the visitor says yes. See docs/analytics.md.
import type { Mixpanel } from "mixpanel-browser";

// The project token only lets a browser send events in. It is public by design and cannot read data.
const LIVE_TOKEN = "b85bc1394185abf9fe2c5ad4ea303757";
const TEST_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN ?? "";
const API_HOST = process.env.NEXT_PUBLIC_MIXPANEL_HOST ?? "https://api-eu.mixpanel.com";

// Change this whenever the words on the page change, so old and new copy can be compared.
const COPY_VERSION = "2027-01";

const CHOICE_KEY = "fambest-tracking";
const VISIT_KEY = "fambest-visit";

export type Props = Record<string, string | number | boolean | string[] | undefined>;
export type Choice = "yes" | "no" | "unasked" | "unavailable";

let mixpanel: Mixpanel | undefined;
let loading = false;
let waiting: { name: string; props: Props; now: boolean }[] = [];
let landing: Props | undefined;
const listeners = new Set<() => void>();

/* Consent */

function token() {
  if (TEST_TOKEN) return TEST_TOKEN;
  const host = window.location.hostname;
  const isPreview = host.endsWith(".vercel.app") && host !== "fambest-website.vercel.app";
  return host === "localhost" || host === "127.0.0.1" || isPreview ? "" : LIVE_TOKEN;
}

// A browser set to "do not track" has already answered, so we don't ask.
function saidNoInBrowser() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === "1" || nav.globalPrivacyControl === true || nav.webdriver === true;
}

function read(storage: () => Storage, key: string) {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
}

function write(storage: () => Storage, key: string, value: string) {
  try {
    storage().setItem(key, value);
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }
}

const local = () => window.localStorage;
const session = () => window.sessionStorage;
let pageChoice: Choice | undefined;

export function getChoice(): Choice {
  if (!token() || saidNoInBrowser()) return "unavailable";
  if (pageChoice) return pageChoice;
  const saved = read(local, CHOICE_KEY);
  return saved === "yes" || saved === "no" ? saved : "unasked";
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function choose(choice: "yes" | "no") {
  const before = getChoice();
  if (before === "unavailable") return;
  pageChoice = choice;
  write(local, CHOICE_KEY, choice);
  if (choice === "yes") {
    if (mixpanel?.has_opted_out_tracking()) mixpanel.opt_in_tracking({ track: () => {} });
    else if (!mixpanel) forget({ andStopMark: true });
    if (before !== "yes") track("tracking_accepted", { seconds_on_page: secondsOnPage() });
    void load();
  } else {
    waiting = [];
    mixpanel?.stop_session_recording();
    mixpanel?.opt_out_tracking();
    forget();
  }
  listeners.forEach((l) => l());
}

// Removes what was kept on the device, apart from the answer itself. Mixpanel's own "stop" mark
// has to stay after a no, because it is what stops the copy already running on this page.
function forget({ andStopMark = false } = {}) {
  try {
    for (const storage of [local(), session()]) {
      for (const key of Object.keys(storage)) {
        if (key.startsWith("__mp_opt_in_out") && !andStopMark) continue;
        if (key === VISIT_KEY || /^(__mp|mp_)/.test(key)) storage.removeItem(key);
      }
    }
    // Parts of a replay that were not sent yet.
    indexedDB.deleteDatabase("mixpanelBrowserDb");
  } catch {
    // Nothing was stored if storage is blocked.
  }
}

/* Who is visiting, and what brought them */

export function secondsOnPage() {
  return Math.round(performance.now() / 1000);
}

const apps: [RegExp, string][] = [
  [/instagram/i, "instagram"],
  [/FBAN|FBAV|FB_IAB/, "facebook"],
  [/tiktok|musical_ly|bytedance/i, "tiktok"],
  [/whatsapp/i, "whatsapp"],
];

const sites: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "whatsapp"],
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "x"],
  [/(^|\.)youtube\.com$/, "youtube"],
];

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"];

// Read once, as the page opens: the menu links drop "?utm_..." from the address.
function readLanding(): Props {
  const query = new URLSearchParams(window.location.search);
  const utm: Props = {};
  for (const key of UTM) {
    const value = query.get(key)?.trim().toLowerCase().slice(0, 120);
    if (value) utm[key] = value;
  }
  let from = "";
  try {
    from = new URL(document.referrer).hostname;
  } catch {
    // No referrer.
  }
  if (from === window.location.hostname) from = "";

  const clicked = query.has("ttclid") ? "tiktok" : query.has("fbclid") ? "facebook" : query.has("gclid") ? "google" : undefined;
  const app = apps.find(([pattern]) => pattern.test(navigator.userAgent))?.[1];
  const site = sites.find(([pattern]) => pattern.test(from))?.[1];
  const source = (utm.utm_source as string | undefined) ?? app ?? site ?? clicked ?? (from || "direct");
  const paid = /paid|cpc|ppc|ads?\b/.test(String(utm.utm_medium ?? "")) || query.has("gclid");

  return {
    ...utm,
    traffic_source: source,
    traffic_type: paid ? "paid" : source === "direct" ? "direct" : "unpaid",
    opened_inside_app: app ?? "none",
    landing_page: window.location.pathname,
  };
}

export function rememberLanding() {
  landing ??= readLanding();
}

function visitContext(): Props {
  rememberLanding();
  let visit = { ...landing };
  let number = 1;
  let same = false;
  try {
    // The same visit, after a refresh or a full page load. A tap on another advert is a new one.
    const saved = JSON.parse(read(session, VISIT_KEY) ?? "null");
    const newAd = UTM.some((key) => landing?.[key]) && UTM.some((key) => landing?.[key] !== saved?.visit?.[key]);
    if (saved && !newAd) {
      ({ visit, number } = saved);
      same = true;
    }
  } catch {
    // Unreadable, so start the visit again.
  }
  if (!same && mixpanel) {
    number = Number(mixpanel.get_property("visits_so_far") ?? 0) + 1;
    mixpanel.register({ visits_so_far: number });
    // How they first found us, kept for good. utm_* on an event is always this visit.
    mixpanel.register_once({
      first_traffic_source: visit.traffic_source,
      first_campaign: visit.utm_campaign ?? "none",
      first_ad: visit.utm_content ?? "none",
      first_visit_date: new Date().toISOString().slice(0, 10),
    });
    write(session, VISIT_KEY, JSON.stringify({ visit, number }));
  }

  const now = new Date();
  const hour = now.getHours();
  const width = window.innerWidth;
  const net = (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection;
  return {
    ...visit,
    visit_number: number,
    is_returning: number > 1,
    device_type: width < 640 ? "phone" : width < 1024 ? "tablet" : "computer",
    browser_language: navigator.language,
    time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    local_hour: hour,
    local_weekday: now.toLocaleDateString("en-GB", { weekday: "long" }),
    time_of_day: hour < 5 ? "night" : hour < 12 ? "morning" : hour < 17 ? "afternoon" : hour < 21 ? "evening" : "night",
    connection_speed: net?.effectiveType,
    data_saver: net?.saveData,
    copy_version: COPY_VERSION,
  };
}

/* Loading and sending */

export async function load() {
  if (mixpanel || loading || getChoice() !== "yes") return;
  loading = true;
  try {
    const { default: lib } = await import("mixpanel-browser/dist/mixpanel-with-async-modules.cjs.js");
    if (getChoice() !== "yes") return;

    const net = (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection;
    // Replays cost the visitor data, so skip them on slow or data saving connections.
    const light = net?.saveData === true || /2g/.test(net?.effectiveType ?? "");

    lib.init(token(), {
      api_host: API_HOST,
      persistence: "localStorage",
      cross_subdomain_cookie: false,
      stop_utm_persistence: true,
      autocapture: {
        pageview: "url-with-path",
        click: false,
        dead_click: true,
        rage_click: true,
        input: false,
        scroll: false,
        submit: false,
        capture_text_content: false,
        capture_extra_attrs: ["alt"],
      },
      record_sessions_percent: light ? 0 : 100,
      record_heatmap_data: !light,
      record_mask_all_inputs: true,
      record_mask_all_text: false,
      record_block_selector: "",
      record_console: false,
      record_network: false,
      record_idle_timeout_ms: 5 * 60 * 1000,
      record_min_ms: 3000,
      hooks: {
        // Runs for every event, including the first page view, which is sent during init.
        before_track: (name, props) => {
          mixpanel ??= lib;
          return [name, { ...props, ...visitContext() }];
        },
      },
    });
    mixpanel = lib;
    const queued = waiting;
    waiting = [];
    queued.forEach((e) => send(e.name, e.props, e.now));
  } catch {
    // Blocked or offline. The page must work the same without analytics.
    waiting = [];
  } finally {
    loading = false;
  }
}

function send(name: string, props: Props, now: boolean) {
  mixpanel?.track(name, props, now ? { transport: "sendBeacon", send_immediately: true } : undefined);
}

/** Send an event. `now` is for moments when the visitor is about to leave the page. */
export function track(name: string, props: Props = {}, { now = false } = {}) {
  if (getChoice() !== "yes") return;
  if (mixpanel) send(name, props, now);
  else if (waiting.length < 100) waiting.push({ name, props, now });
}

/* What this visitor has done on this page, added to leads and to the goodbye event */

const emptyJourney = () => ({
  secondsActive: 0,
  read: new Set<string>(),
  questions: new Set<string>(),
  dishes: new Set<string>(),
  orderStage: "not started" as "not started" | "started" | "sent",
  leads: 0,
});

export let journey = emptyJourney();

export function startJourney() {
  journey = emptyJourney();
}

export type LeadType = "whatsapp_order" | "phone_call" | "phone_number_copied" | "product_interest";

/** The one number every advert is judged by: somebody reached out to us. */
export function lead(type: LeadType, props: Props = {}) {
  journey.leads += 1;
  track(
    "lead_created",
    {
      lead_type: type,
      seconds_active_before: Math.round(journey.secondsActive),
      sections_read_before: [...journey.read],
      questions_opened_before: [...journey.questions],
      dishes_viewed_before: [...journey.dishes],
      ...props,
    },
    { now: true },
  );
}
