// Mirrors SERVICES_META in core829-new-final/lib/constants.ts — kept as a
// plain constant here (not shared code, separate repo) so the booking form
// can ask "which service is this call about" with the same taxonomy.
export const CORE829_SERVICES = [
  "E-commerce",
  "Cybersecurity",
  "Server Personalizzati",
  "Automazioni B2B",
  "Creazione WebDesign",
  "Creazione WebApp",
  "Creazione Software Eseguibili",
  "Indicizzazione SEO",
  "Marketing a 360 Gradi (Organico e Paid)",
  "Altro",
] as const;

/**
 * Chiavi usate nei link dei siti CORE829 (?service=ecommerce): le stesse del modulo contatti di core829.net.
 * Accetta anche il nome esatto. Valori sconosciuti → "" (nessuna preselezione).
 */
const SERVICE_KEYS: Record<string, (typeof CORE829_SERVICES)[number]> = {
  ecommerce: "E-commerce",
  cybersecurity: "Cybersecurity",
  server: "Server Personalizzati",
  automations: "Automazioni B2B",
  webdesign: "Creazione WebDesign",
  webapp: "Creazione WebApp",
  desktop: "Creazione Software Eseguibili",
  seo: "Indicizzazione SEO",
  marketing: "Marketing a 360 Gradi (Organico e Paid)",
};

export function serviceFromParam(raw: string | null | undefined): string {
  const value = (raw ?? "").trim();
  if (!value) return "";
  const byKey = SERVICE_KEYS[value.toLowerCase()];
  if (byKey) return byKey;
  return (CORE829_SERVICES as readonly string[]).includes(value) ? value : "";
}
