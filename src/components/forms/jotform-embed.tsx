"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    jotformEmbedHandler?: (selector: string, base: string) => void;
  }
}

/**
 * Jotform's standard iframe embed: the same forms the live site uses.
 * The embed-handler script resizes the iframe to fit the form as it changes height.
 * (The live site used Jotform's older document.write "jsform" script, which can't run in React.)
 */
export function JotformEmbed({ formId, title, initialHeight }: { formId: string; title: string; initialHeight: number }) {
  const id = `JotFormIFrame-${formId}`;
  const [handlerReady, setHandlerReady] = useState(false);

  useEffect(() => {
    if (handlerReady) window.jotformEmbedHandler?.(`iframe[id='${id}']`, "https://form.jotform.com/");
  }, [handlerReady, id]);

  return (
    <>
      <iframe
        id={id}
        title={title}
        src={`https://form.jotform.com/${formId}`}
        allow="geolocation; microphone; camera; fullscreen"
        className="block w-full border-0"
        style={{ minWidth: "100%", maxWidth: "100%", height: initialHeight }}
        scrolling="no"
      />
      <Script
        src="https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js"
        strategy="afterInteractive"
        onReady={() => setHandlerReady(true)}
      />
    </>
  );
}
