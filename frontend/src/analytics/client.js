import mixpanel from "mixpanel-browser";

const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
let initialized = false;

function registerBaseProperties() {
  mixpanel.register({
    app: "Werbens",
    environment: process.env.NODE_ENV === "production" ? "production" : "development",
  });
}

function cleanProperties(properties = {}) {
  return Object.fromEntries(
    Object.entries(properties).filter(([, value]) => value !== undefined && value !== null && value !== "")
  );
}

export function initAnalytics() {
  if (initialized || typeof window === "undefined" || !token) return initialized;

  mixpanel.init(token, {
    api_host: "https://api.mixpanel.com",
    ip: true,
    persistence: "localStorage",
    cross_subdomain_cookie: true,
    secure_cookie: window.location.protocol === "https:",
    ignore_dnt: false,
    batch_requests: true,
    debug: process.env.NODE_ENV !== "production",
    record_sessions_percent: 0,
    autocapture: {
      pageview: false,
      click: true,
      dead_click: true,
      input: false,
      scroll: true,
      submit: true,
      rage_click: true,
      capture_text_content: false,
      block_selectors: ["[data-mp-no-track]"],
    },
  });

  registerBaseProperties();
  initialized = true;
  return true;
}

export function track(eventName, properties = {}, callback) {
  if (!initAnalytics()) return;
  mixpanel.track(eventName, cleanProperties(properties), callback);
}

export function identify(userId, properties = {}) {
  if (!userId || !initAnalytics()) return;
  mixpanel.identify(String(userId));
  mixpanel.people.set(cleanProperties({
    ...properties,
    last_seen: new Date().toISOString(),
  }));
}

export function resetAnalytics() {
  if (!initialized) return;
  mixpanel.reset();
  registerBaseProperties();
}

export function flushAnalytics() {
  if (!initialized) return Promise.resolve();
  return mixpanel.flush();
}

export function isAnalyticsConfigured() {
  return Boolean(token);
}
