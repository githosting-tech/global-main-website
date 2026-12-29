"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import {
  EMPTY_COLLEGE_DATA,
  EMPTY_NAVIGATION_RESULT,
  primeCache,
} from "@/services/contentService";

const SiteDataContext = createContext({
  collegeData: EMPTY_COLLEGE_DATA,
  navigationData: EMPTY_NAVIGATION_RESULT.navigationData,
  quickLinks: EMPTY_NAVIGATION_RESULT.quickLinks,
});

export function SiteDataProvider({
  initialCollegeData,
  initialNavigation,
  collegeIsLive = false,
  navigationIsLive = false,
  children,
}) {
  // Prime client Axios cache ONLY with live API payloads (never cache fallback data)
  useEffect(() => {
    if (initialCollegeData && collegeIsLive) {
      primeCache("/college-data", initialCollegeData, { isLive: true });
    }
    if (initialNavigation && navigationIsLive) {
      primeCache("/navigation", initialNavigation, { isLive: true });
    }
  }, [initialCollegeData, initialNavigation, collegeIsLive, navigationIsLive]);

  const value = useMemo(
    () => ({
      collegeData: initialCollegeData || EMPTY_COLLEGE_DATA,
      navigationData: initialNavigation?.navigationData || [],
      quickLinks: initialNavigation?.quickLinks || [],
    }),
    [initialCollegeData, initialNavigation]
  );

  return (
    <SiteDataContext.Provider value={value}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
