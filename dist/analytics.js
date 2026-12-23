(() => {
  const origin = window.location.origin;
  const messageType = "motion-lab-analytics";

  if (origin === "null") return;

  if (window.parent !== window) {
    window.trackMotionLabEvent = (name) => {
      window.parent.postMessage({ type: messageType, name }, origin);
    };
    return;
  }

  const script = document.createElement("script");
  script.src = "https://gc.zgo.at/count.js";
  script.async = true;
  script.dataset.goatcounter = "https://abdiel49.goatcounter.com/count";
  const loaded = new Promise((resolve) => {
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", resolve, { once: true });
  });
  document.head.append(script);

  window.trackMotionLabEvent = (name) => {
    loaded.then(() => {
      window.goatcounter?.count?.({ path: name, event: true, no_session: true });
    }).catch(() => {});
  };

  const demoFrame = document.querySelector(".demo-embed");
  if (!demoFrame) return;

  const demoEvents = /^demo-(play|copy-prompt|agent-(claude|codex|gemini|other)|audio-(rock|local|sfx))$/;
  window.addEventListener("message", (event) => {
    if (event.origin !== origin || event.source !== demoFrame.contentWindow) return;
    const { type, name } = event.data ?? {};
    if (type === messageType && typeof name === "string" && demoEvents.test(name)) {
      window.trackMotionLabEvent(name);
    }
  });
})();
