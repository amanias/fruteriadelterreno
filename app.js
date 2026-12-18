// Notificaciones gratuitas con OneSignal
window.OneSignalDeferred = window.OneSignalDeferred || [];
OneSignalDeferred.push(async function (OneSignal) {
  await OneSignal.init({
    appId: "4b40f019-e5e9-4de9-894b-bcd680522372",
    serviceWorkerParam: { scope: "/push/onesignal/" },
    serviceWorkerPath: "./OneSignalSDKWorker.js",
  });
});

// Registro del service worker para las PWA (Progressive Web App)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("No se pudo registrar el service worker:", error);
    });
  });
}
