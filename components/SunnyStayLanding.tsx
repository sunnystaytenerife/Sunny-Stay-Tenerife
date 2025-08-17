'use client';
import { useState } from "react";
const translations = {
  es: {
    langName: "ES",
    heroTag: "Alojamientos por toda la isla",
    heroTitle: "Sunny Stay Tenerife",
    heroSubtitle:
      "Pregúntanos disponibilidad por WhatsApp o email y gestionamos tu reserva de forma directa y segura.",
    ctaWhatsApp: "Escribir por WhatsApp",
    ctaEmail: "Enviar email",
    howTitle: "Cómo funciona",
    howSteps: [
      "Explícanos fechas, número de huéspedes y preferencia de zona.",
      "Te confirmamos disponibilidad y precio al momento.",
      "Bloqueamos la estancia y te enviamos instrucciones sencillas de llegada."
    ],
    aboutTitle: "Sobre Sunny Stay",
    aboutText:
      "Somos una empresa local de gestión de alquiler vacacional. Seleccionamos alojamientos cuidados, limpieza profesional y asistencia rápida durante tu estancia.",
    soonTitle: "Pronto aquí: nuestros alojamientos",
    soonText:
      "Este listado se llenará con fotos, mapa y detalles. Mientras tanto, contáctanos y te enviamos opciones al instante.",
    footerRights: "Todos los derechos reservados.",
    formSubject: "Consulta de disponibilidad — Sunny Stay",
    whatsPrefill:
      "Hola, me gustaría consultar disponibilidad. Fechas: __/__/__ a __/__/__. Huéspedes: __. Zona preferida: __. Gracias!"
  },
  en: {
    langName: "EN",
    heroTag: "Stays all around the island",
    heroTitle: "Sunny Stay Tenerife",
    heroSubtitle:
      "Ask us for availability via WhatsApp or email and we will manage your booking directly and securely.",
    ctaWhatsApp: "Message on WhatsApp",
    ctaEmail: "Send email",
    howTitle: "How it works",
    howSteps: [
      "Tell us your dates, guests and preferred area.",
      "We confirm availability and price right away.",
      "We secure the stay and send easy check‑in instructions."
    ],
    aboutTitle: "About Sunny Stay",
    aboutText:
      "We are a local vacation rental management company. Curated homes, pro cleaning and fast assistance during your stay.",
    soonTitle: "Coming soon: our listings",
    soonText:
      "This area will show photos, map and details. Meanwhile, contact us and we’ll send options instantly.",
    footerRights: "All rights reserved.",
    formSubject: "Availability inquiry — Sunny Stay",
    whatsPrefill:
      "Hi! I'd like to check availability. Dates: __/__/__ to __/__/__. Guests: __. Preferred area: __. Thanks!"
  },
  de: {
    langName: "DE",
    heroTag: "Unterkünfte auf der ganzen Insel",
    heroTitle: "Sunny Stay Tenerife",
    heroSubtitle:
      "Fragen Sie Verfügbarkeit per WhatsApp oder E‑Mail an – wir kümmern uns direkt und sicher um die Buchung.",
    ctaWhatsApp: "WhatsApp schreiben",
    ctaEmail: "E‑Mail senden",
    howTitle: "So funktioniert’s",
    howSteps: [
      "Teilen Sie Daten, Gästezahl und gewünschte Lage.",
      "Wir bestätigen Verfügbarkeit und Preis umgehend.",
      "Wir reservieren und senden einfache Anreise‑Infos."
    ],
    aboutTitle: "Über Sunny Stay",
    aboutText:
      "Lokales Team für Ferienvermietung. Ausgewählte Wohnungen, Profi‑Reinigung und schneller Support während Ihres Aufenthalts.",
    soonTitle: "Bald hier: unsere Unterkünfte",
    soonText:
      "Hier erscheinen Fotos, Karte und Details. Bis dahin: Kontaktieren Sie uns, wir senden sofort passende Optionen.",
    footerRights: "Alle Rechte vorbehalten.",
    formSubject: "Verfügbarkeitsanfrage — Sunny Stay",
    whatsPrefill:
      "Hallo! Ich möchte Verfügbarkeit prüfen. Daten: __/__/__ bis __/__/__. Gäste: __. Bevorzugte Gegend: __. Danke!"
  },
  it: {
    langName: "IT",
    heroTag: "Alloggi in tutta l’isola",
    heroTitle: "Sunny Stay Tenerife",
    heroSubtitle:
      "Chiedici disponibilità via WhatsApp o e‑mail e gestiremo la prenotazione in modo diretto e sicuro.",
    ctaWhatsApp: "Scrivi su WhatsApp",
    ctaEmail: "Invia e‑mail",
    howTitle: "Come funziona",
    howSteps: [
      "Indicaci date, ospiti e zona preferita.",
      "Confermiamo subito disponibilità e prezzo.",
      "Blocchiamo il soggiorno e inviamo istruzioni di check‑in."
    ],
    aboutTitle: "Chi è Sunny Stay",
    aboutText:
      "Siamo una realtà locale di gestione affitti brevi. Case curate, pulizia professionale e assistenza rapida durante il soggiorno.",
    soonTitle: "In arrivo: i nostri alloggi",
    soonText:
      "Qui vedrai foto, mappa e dettagli. Nel frattempo, contattaci e ti invieremo proposte su misura.",
    footerRights: "Tutti i diritti riservati.",
    formSubject: "Richiesta disponibilità — Sunny Stay",
    whatsPrefill:
      "Ciao! Vorrei verificare disponibilità. Date: __/__/__ a __/__/__. Ospiti: __. Zona preferita: __. Grazie!"
  }
} as const;

const WHATSAPP = "+34676882466";
const EMAIL = "sunnystaytenerife@gmail.com";

export default function SunnyStayLanding() {
  const [locale, setLocale] = useState<keyof typeof translations>("es");
  const t = translations[locale];

  const whatsUrl = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(t.whatsPrefill)}`;
  const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(t.formSubject)}`;

  return (
    <div className="min-h-screen bg-[#F5EBDD] text-[#5C5146]">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg border border-[#5C5146] flex items-center justify-center font-bold">SS</div>
          <div className="leading-tight">
            <p className="font-semibold text-[#5C5146]">Sunny Stay</p>
            <p className="text-xs tracking-wide">Tenerife</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {Object.keys(translations).map((k) => (
            <button
              key={k}
              onClick={() => setLocale(k as keyof typeof translations)}
              className={`px-3 py-1 rounded-full text-sm border border-[#5C5146] ${locale === k ? "bg-[#5C5146] text-[#F5EBDD]" : "hover:bg-white/30"}`}
            >
              {translations[k as keyof typeof translations].langName}
            </button>
          ))}
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-6 pb-10">
        <p className="uppercase tracking-wider text-sm opacity-80">{t.heroTag}</p>
        <h1 className="text-4xl md:text-6xl font-extrabold mt-2 text-[#5C5146]">{t.heroTitle}</h1>
        <p className="mt-4 max-w-2xl text-[#6B5B4E]">{t.heroSubtitle}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsUrl} className="px-5 py-3 rounded-2xl bg-[#5C5146] text-[#F5EBDD] font-semibold shadow">
            {t.ctaWhatsApp}
          </a>
          <a href={mailUrl} className="px-5 py-3 rounded-2xl border border-[#5C5146] font-semibold">
            {t.ctaEmail}
          </a>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
        <h2 className="md:col-span-3 text-2xl font-bold">{t.howTitle}</h2>
        {t.howSteps.map((s, i) => (
          <div key={i} className="bg-[#EADBC8] rounded-2xl p-5 shadow-sm">
            <div className="text-3xl font-extrabold">0{i + 1}</div>
            <p className="mt-2 text-[#6B5B4E]">{s}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">
        <div className="bg-[#EADBC8] rounded-3xl p-6">
          <h3 className="text-xl font-bold">{t.aboutTitle}</h3>
          <p className="mt-3 text-[#6B5B4E]">{t.aboutText}</p>
        </div>
        <div className="bg-[#EADBC8] rounded-3xl p-6">
          <h3 className="text-xl font-bold">{t.soonTitle}</h3>
          <p className="mt-3 text-[#6B5B4E]">{t.soonText}</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-[4/3] rounded-2xl bg-[#D4C2B2] border border-[#C5B3A3]" />
            ))}
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="text-sm opacity-80">© {new Date().getFullYear()} Sunny Stay Tenerife. {t.footerRights}</div>
        <div className="text-sm">
          <a href={whatsUrl} className="underline mr-4">WhatsApp</a>
          <a href={mailUrl} className="underline">Email</a>
        </div>
      </footer>
    </div>
  );
}
