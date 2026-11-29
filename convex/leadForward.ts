import { internalAction } from "./_generated/server";
import { v } from "convex/values";
import { DateTime } from "luxon";

/**
 * Ogni prenotazione di un evento interno CORE829 diventa anche una richiesta nel portale
 * (portal.core829.net), con il servizio scelto: passa dalla stessa pipeline del modulo contatti
 * di core829.net (POST /api/contact), che la registra nel portale e la categorizza.
 *
 * - Le prenotazioni dei siti clienti (eventi con organizationId) NON vengono inoltrate.
 * - LEADS_FORWARD_URL (facoltativa) cambia l'indirizzo; con "off" l'inoltro è disattivato.
 * - Non lancia mai errori: un problema qui non deve toccare la prenotazione.
 */
const DEFAULT_URL = "https://core829.net/api/contact";

export const forwardBookingAsLead = internalAction({
  args: {
    inviteeName: v.string(),
    inviteeEmail: v.string(),
    eventTypeName: v.string(),
    startTime: v.number(),
    service: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (_ctx, args): Promise<null> => {
    const url = (process.env.LEADS_FORWARD_URL ?? DEFAULT_URL).trim();
    if (url === "off" || !url.startsWith("https://")) return null;
    const when = DateTime.fromMillis(args.startTime, { zone: "Europe/Rome" }).setLocale("it").toFormat("cccc d LLLL yyyy, HH:mm");
    const header = `[Prenotazione da bookings.core829.net · ${args.eventTypeName} · ${when} (ora italiana)]`;
    const notes = (args.notes ?? "").trim();
    const payload = {
      name: args.inviteeName.trim().slice(0, 200),
      email: args.inviteeEmail.trim().slice(0, 320),
      company: "",
      service: (args.service ?? "").trim().slice(0, 100),
      budget: "",
      message: `${header}\n\n${notes || "(Nessuna nota nella prenotazione.)"}`.slice(0, 5000),
      consent: true,
      website: "", // campo anti-bot di core829.net: sempre vuoto
    };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error("forwardBookingAsLead: risposta", res.status);
    } catch (e) {
      console.error("forwardBookingAsLead: inoltro non riuscito", e instanceof Error ? e.name : "errore");
    }
    return null;
  },
});
