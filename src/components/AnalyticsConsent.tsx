"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Choice = "loading" | "unset" | "granted" | "denied";
type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
  "ga-disable-G-NSFDN7YZWN"?: boolean;
};

const measurementId = "G-NSFDN7YZWN";
const storageKey = "portfolio-analytics-consent-v1";
const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};
const granted = { ...denied, analytics_storage: "granted" };

function enableAnalytics() {
  // Keep Vercel previews and local development out of production reports.
  if (window.location.hostname !== "md-zaed-hassan.vercel.app") return;
  const analytics = window as AnalyticsWindow;
  analytics["ga-disable-G-NSFDN7YZWN"] = false;
  if (analytics.gtag) {
    analytics.gtag("consent", "update", granted);
    return;
  }
  const layer = analytics.dataLayer ?? [];
  analytics.dataLayer = layer;
  // eslint-disable-next-line prefer-rest-params -- Match the official Google tag command queue.
  const gtag: Gtag = function () { layer.push(arguments); };
  analytics.gtag = gtag;
  gtag("consent", "default", denied);
  gtag("consent", "update", granted);
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(script);
}

function disableAnalytics() {
  const analytics = window as AnalyticsWindow;
  analytics["ga-disable-G-NSFDN7YZWN"] = true;
  analytics.gtag?.("consent", "update", denied);
  // Remove the first-party GA identifiers from the portfolio origin.
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + window.location.hostname + "; Secure; SameSite=Lax";
    }
  }
}

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<Choice>("loading");
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setChoice(saved === "granted" || saved === "denied" ? saved : "unset");
    } catch {
      setChoice("unset");
    }
    function syncPreference(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return;
      const saved = event.newValue;
      if (saved !== "granted") disableAnalytics();
      setChoice(saved === "granted" || saved === "denied" ? saved : "unset");
    }
    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  useEffect(() => {
    if (choice === "granted") enableAnalytics();
    else if (choice === "denied") disableAnalytics();
  }, [choice]);

  function save(next: "granted" | "denied") {
    if (next === "denied") disableAnalytics();
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Honor the current choice even when persistent storage is unavailable.
    }
    setChoice(next);
    setSettingsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        className="underline underline-offset-4 hover:text-white"
        aria-expanded={choice === "unset" || settingsOpen}
        aria-controls={choice === "unset" || settingsOpen ? "analytics-consent" : undefined}
        onClick={() => setSettingsOpen(!settingsOpen)}
      >
        Cookie settings
      </button>
      {(choice === "unset" || settingsOpen) && (
        <section id="analytics-consent" aria-labelledby="analytics-consent-title" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-xl border border-slate-600 bg-slate-950 p-4 text-slate-200 shadow-2xl sm:p-5">
          <h2 id="analytics-consent-title" className="text-base font-semibold text-white">Optional website analytics</h2>
          <p className="mt-2 text-sm leading-6">
            Google Analytics helps me understand how visitors use this portfolio. Analytics is off unless you allow it. Your choice does not affect access to any content.
            {" "}<Link href="/privacy" className="underline underline-offset-4 text-sky-300">Privacy notice</Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="flex-1 rounded-lg border border-slate-500 px-4 py-2 font-semibold text-white hover:bg-slate-800" onClick={() => save("denied")}>Reject analytics</button>
            <button type="button" className="flex-1 rounded-lg border border-slate-500 px-4 py-2 font-semibold text-white hover:bg-slate-800" onClick={() => save("granted")}>Allow analytics</button>
          </div>
        </section>
      )}
    </>
  );
}
