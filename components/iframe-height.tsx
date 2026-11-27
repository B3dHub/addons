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

// <iframe id="b3dhub-bundle"
//   src="https://b3dhub.github.io/addons/bundles/bridge-addons"
//   title="Bridge Addons" loading="lazy"
//   style="width:100%;height:4000px;border:0;display:block;"></iframe>
// <script>
//   addEventListener("message", function (e) {
//     if (e.origin !== "https://b3dhub.github.io") return;
//     if (e.data && e.data.type === "b3dhub:height")
//       document.getElementById("b3dhub-bundle").style.height = e.data.height + "px";
//   });
// </script>