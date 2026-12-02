"use client";

import { useEffect } from "react";

export const LeadConnectorWidget = () => {
  useEffect(() => {
    const existing = document.querySelector(
      'script[data-widget-id="6b0ff18eaa0cba858acca288"]'
    );
    if (existing) return;

    const script = document.createElement("script");
    script.src = "https://widgets.leadconnectorhq.com/loader.js";
    script.setAttribute(
      "data-resources-url",
      "https://widgets.leadconnectorhq.com/chat-widget/loader.js"
    );
    script.setAttribute("data-widget-id", "6b0ff18eaa0cba858acca288");
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
};
