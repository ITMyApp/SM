self.addEventListener("push", (event) => {
  let dati = {};
  try { dati = event.data ? event.data.json() : {}; }
  catch (e) { dati = { body: event.data ? event.data.text() : "" }; }
  event.waitUntil(
    self.registration.showNotification(dati.title || "Notifica", {
      body: dati.body || "",
      icon: "icona.png",
      data: { url: dati.url || "./" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "./", self.registration.scope).href;
  const perCliente = url.includes("prenota");
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
      for (const c of lista) {
        if (c.url.includes("prenota") === perCliente && "focus" in c) return c.focus();
      }
      return clients.openWindow(url);
    })
  );
});
