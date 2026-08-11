"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useCurrentUser } from "@/app/onboarding/components/useCurrentUser";
import { identify, initAnalytics, resetAnalytics, track } from "./client";
import { EVENTS, getFeatureForPath } from "./events";

export function MixpanelProvider({ children }) {
  const pathname = usePathname();
  const { userId, loading } = useCurrentUser();
  const identifiedUserRef = useRef(null);
  const lastPathRef = useRef("");

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    if (!pathname || lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    const feature = getFeatureForPath(pathname);
    track(EVENTS.PAGE_VIEWED, {
      path: pathname,
      page_title: document.title,
      feature,
      referrer: document.referrer || undefined,
    });
    track(EVENTS.FEATURE_VIEWED, { feature, path: pathname });
  }, [pathname]);

  useEffect(() => {
    if (loading) return;
    if (userId) {
      if (identifiedUserRef.current !== String(userId)) {
        identify(userId, { account_state: "authenticated" });
        const loginMethod = window.sessionStorage.getItem("werbens-login-attempt");
        if (loginMethod) {
          track(EVENTS.LOGIN_COMPLETED, { method: loginMethod });
          window.sessionStorage.removeItem("werbens-login-attempt");
        }
        identifiedUserRef.current = String(userId);
      }
      return;
    }
    if (identifiedUserRef.current) {
      resetAnalytics();
      identifiedUserRef.current = null;
    }
  }, [loading, userId]);

  return children;
}
