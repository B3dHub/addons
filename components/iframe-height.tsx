"use client";

import { useEffect } from "react";

// Embedded pages sit in a parent iframe with a hardcoded height. Report the real
// content height so the host can set iframe.style.height from
// { type: "b3dhub:height", height } messages. Harmless standalone: no parent,
// no message. ponytail: fixed-height hosts that strip <script> need a tall fallback.
export default function IframeHeight() {
  useEffect(() => {
    if (window.parent === window) return;

    const send = () =>
      window.parent.postMessage(
        { type: "b3dhub:height", height: document.documentElement.scrollHeight },
        "*",
      );

    send();
    const observer = new ResizeObserver(send);
    observer.observe(document.body);
    window.addEventListener("load", send);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", send);
    };
  }, []);

  return null;
}
