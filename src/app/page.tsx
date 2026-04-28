"use client";

import { useEffect } from "react";

// Static export: server-side redirect() is not available.
// Detect browser language and redirect client-side.
export default function RootPage() {
  useEffect(() => {
    const lang = navigator.language?.toLowerCase().startsWith("en") ? "en" : "cs";
    window.location.replace(`/${lang}/`);
  }, []);

  // Blank screen for the ~0ms before JS runs
  return null;
}
