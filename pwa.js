(() => {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js?v=20261214-06", { scope: "./" })
      .catch(error => console.warn("MY WAY: offline mode is unavailable", error));
  });
})();