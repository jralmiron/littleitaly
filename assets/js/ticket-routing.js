(function () {
  "use strict";

  if (window.__littleItalyTicketRoutingInitialized) {
    return;
  }

  window.__littleItalyTicketRoutingInitialized = true;

  const ZIBARIT_TICKET_URL =
    "https://app.zibarit.com/event/e67FOE?from=share&zsl=2320";

  const FOURVENUES_TICKET_URL =
    "https://site.fourvenues.com/de/very-diferente";

  const TICKET_SELECTOR =
    "a[data-ticket-cta]";

  const FOURVENUES_FIRST_START =
    20260827165901;

  const ZIBARIT_SECOND_START =
    20260828020001;

  const FOURVENUES_SECOND_START =
    20260828165901;

  const OFFICIAL_EVENT_END =
    20260828235959;

  const madridFormatter =
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });

  /**
   * Convierte un instante Date a fecha/hora
   * interpretada en Europe/Madrid.
   */
  function getMadridDateTime(date = new Date()) {
    const parts =
      madridFormatter.formatToParts(date);

    function getPart(type) {
      const part = parts.find(function (item) {
        return item.type === type;
      });

      if (!part) {
        throw new Error(
          "No se pudo obtener " +
            type +
            " para Europe/Madrid"
        );
      }

      const value = Number(part.value);

      if (!Number.isFinite(value)) {
        throw new Error(
          "Valor de fecha inválido para " + type
        );
      }

      return value;
    }

    return {
      year: getPart("year"),
      month: getPart("month"),
      day: getPart("day"),
      hour: getPart("hour"),
      minute: getPart("minute"),
      second: getPart("second"),
    };
  }

  /**
   * 2026-08-27 16:59:01
   * =>
   * 20260827165901
   */
  function toDateTimeKey(date) {
    return (
      date.year * 10000000000 +
      date.month * 100000000 +
      date.day * 1000000 +
      date.hour * 10000 +
      date.minute * 100 +
      date.second
    );
  }

  /**
   * Obtiene la clave temporal de Madrid.
   */
  function getMadridDateTimeKey(
    date = new Date()
  ) {
    return toDateTimeKey(
      getMadridDateTime(date)
    );
  }

  /**
   * Devuelve "zibarit" o "fourvenues".
   *
   * Después del 28/08/2026 23:59:59
   * se mantiene Fourvenues como destino terminal.
   */
  function getTicketProvider(
    date = new Date()
  ) {
    const now =
      getMadridDateTimeKey(date);

    if (now < FOURVENUES_FIRST_START) {
      return "zibarit";
    }

    if (now < ZIBARIT_SECOND_START) {
      return "fourvenues";
    }

    if (now < FOURVENUES_SECOND_START) {
      return "zibarit";
    }

    return "fourvenues";
  }

  /**
   * Devuelve si el instante sigue dentro
   * de la ventana oficial del evento.
   * No modifica el routing.
   */
  function isWithinOfficialEventWindow(
    date = new Date()
  ) {
    return (
      getMadridDateTimeKey(date) <=
      OFFICIAL_EVENT_END
    );
  }

  /**
   * Devuelve la URL final.
   */
  function getTicketUrl(
    date = new Date()
  ) {
    return getTicketProvider(date) ===
      "fourvenues"
      ? FOURVENUES_TICKET_URL
      : ZIBARIT_TICKET_URL;
  }

  /**
   * Actualiza todos los CTA.
   * No navega ni cancela eventos.
   */
  function updateTicketLinks() {
    const ticketUrl = getTicketUrl();

    document
      .querySelectorAll(TICKET_SELECTOR)
      .forEach(function (link) {
        link.href = ticketUrl;
      });
  }

  /**
   * Actualiza el anchor implicado justo
   * antes de la interacción/navegación.
   */
  function refreshEventTicketLink(event) {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const link =
      target.closest(TICKET_SELECTOR);

    if (!link) {
      return;
    }

    link.href = getTicketUrl();
  }

  /**
   * Primera actualización.
   */
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      updateTicketLinks
    );
  } else {
    updateTicketLinks();
  }

  /**
   * Vuelta de foco.
   */
  window.addEventListener(
    "focus",
    updateTicketLinks
  );

  /**
   * Pestaña vuelve a estar visible.
   */
  document.addEventListener(
    "visibilitychange",
    function () {
      if (!document.hidden) {
        updateTicketLinks();
      }
    }
  );

  /**
   * Back/Forward Cache.
   */
  window.addEventListener(
    "pageshow",
    updateTicketLinks
  );

  /**
   * Refresco de seguridad.
   */
  window.setInterval(
    updateTicketLinks,
    15000
  );

  /**
   * Ratón, touch, stylus y pulsación
   * inicial de middle-click.
   */
  document.addEventListener(
    "pointerdown",
    refreshEventTicketLink,
    true
  );

  /**
   * Clic normal y activación por teclado.
   */
  document.addEventListener(
    "click",
    refreshEventTicketLink,
    true
  );

  /**
   * Middle-click/otros botones auxiliares.
   */
  document.addEventListener(
    "auxclick",
    refreshEventTicketLink,
    true
  );

  /**
   * Menú contextual.
   */
  document.addEventListener(
    "contextmenu",
    refreshEventTicketLink,
    true
  );

  /**
   * API mínima para auditoría y tests.
   */
  window.LittleItalyTickets = {
    getMadridDateTime:
      getMadridDateTime,

    getMadridDateTimeKey:
      getMadridDateTimeKey,

    getTicketProvider:
      getTicketProvider,

    getTicketUrl:
      getTicketUrl,

    isWithinOfficialEventWindow:
      isWithinOfficialEventWindow,

    updateTicketLinks:
      updateTicketLinks,
  };
})();
