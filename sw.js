// Si attiva quando arriva una notifica dal server: la mostra subito.
self.addEventListener("push", (event) => {
  let dati = {};
  try { dati = event.data ? event.data.json() : {}; }
  catch (e) { dati = { body: event.data ? event.data.text() : "" }; }
  event.waitUntil(
    self.registration.showNotification(dati.title || "Dog Sitter", {
      body: dati.body || "",
      icon: "icona.png",
      data: { url: dati.url || "./" },
    })
  );
});

// Al tocco sulla notifica: apre l'app (o la porta in primo piano se è già aperta).
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
      for (const c of lista) { if ("focus" in c) return c.focus(); }
      return clients.openWindow((event.notification.data && event.notification.data.url) || "./");
    })
  );
});
