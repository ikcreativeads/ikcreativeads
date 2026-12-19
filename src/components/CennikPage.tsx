"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Star, Clapperboard, Camera, ArrowRight, ArrowLeft, X, ChevronRight,
  Video, Zap, Store, Users, ShoppingBag, Building2, Sprout, Crown, Sparkles, Clock, Trophy, Handshake, FileText,
} from "lucide-react";
import Container from "./ui/Container";
import IconTile, { type IconType } from "./ui/IconTile";
import DroneIcon from "./ui/DroneIcon";

const jednorazowe = [
  {
    icon: Video,
    name: "Rolka reklamowa",
    desc: "do 60 sek. — nagranie + montaż",
    price: "200 zł",
    details: [
      "Nagranie na miejscu u klienta",
      "Profesjonalny montaż i color grading",
      "Napisy animowane i muzyka w cenie",
      "Format pionowy 9:16 pod social media",
      "Gotowy plik do publikacji na FB, IG, TikTok",
    ],
  },
  {
    icon: DroneIcon,
    name: "Rolka z dronem",
    desc: "do 60 sek. — nagranie + dron + montaż",
    price: "250 zł",
    details: [
      "Nagranie z powietrza dronem 4K",
      "Ujęcia z ziemi i z lotu ptaka",
      "Profesjonalny montaż i color grading",
      "Napisy animowane i muzyka w cenie",
      "Format pionowy 9:16 pod social media",
    ],
  },
  {
    icon: Zap,
    name: "Przelot FPV",
    desc: "przelot przez Twój lokal jednym ujęciem",
    price: "499 zł",
    details: [
      "Przelot dronem FPV z wejściem z zewnątrz i przez wnętrze",
      "Do 2 godzin lotów na miejscu, aż wyjdzie dobre ujęcie",
      "Montaż, muzyka i korekcja koloru",
      "Wersja pionowa 9:16 (do 60 sek.) i pozioma 16:9",
      "Operator zarejestrowany w ULC, uprawnienia A1/A3, ubezpieczenie OC",
    ],
  },
];

const fotografia = [
  {
    icon: Store,
    name: "Zdjęcia lokalu / biura",
    desc: "wnętrza, recepcja, sale — do 20 zdjęć",
    price: "120 zł",
    details: [
      "Do 20 gotowych zdjęć po obróbce",
      "Wnętrza, recepcja, sale konferencyjne",
      "Profesjonalne oświetlenie",
      "Retusz i obróbka w cenie",
      "Pliki w wysokiej rozdzielczości",
    ],
  },
  {
    icon: Users,
    name: "Zdjęcia pracowników",
    desc: "portrety, zdjęcia przy pracy — do 20 zdjęć",
    price: "120 zł",
    details: [
      "Do 20 gotowych zdjęć po obróbce",
      "Portrety biznesowe i przy pracy",
      "Naturalne i studyjne ujęcia",
      "Retusz i obróbka w cenie",
      "Idealne na LinkedIn i stronę www",
    ],
  },
  {
    icon: ShoppingBag,
    name: "Zdjęcia produktów",
    desc: "na białym tle lub w aranżacji — do 20 szt.",
    price: "150 zł",
    details: [
      "Do 20 gotowych zdjęć po obróbce",
      "Na białym tle lub w aranżacji",
      "Profesjonalne oświetlenie produktu",
      "Retusz i usunięcie tła w cenie",
      "Idealne do sklepu i social media",
    ],
  },
  {
    icon: Building2,
    name: "Zdjęcia zewnętrzne firmy",
    desc: "elewacja, parking, otoczenie — do 15 zdjęć",
    price: "100 zł",
    details: [
      "Do 15 gotowych zdjęć po obróbce",
      "Elewacja, parking, otoczenie budynku",
      "Różne kąty i perspektywy",
      "Retusz i obróbka w cenie",
      "Buduje wiarygodność firmy online",
    ],
  },
  {
    icon: DroneIcon,
    name: "Zdjęcia z drona",
    desc: "widok z powietrza — do 15 zdjęć",
    price: "100 zł",
    details: [
      "Do 15 gotowych zdjęć po obróbce",
      "Ujęcia z powietrza dronem 4K",
      "Widok na firmę, teren i okolicę",
      "Retusz i obróbka w cenie",
      "Unikalny efekt wow dla klientów",
    ],
  },
];

const plans = [
  {
    name: "Widoczność",
    icon: Sprout,
    highlight: false,
    price: "699",
    savings: "Zamiast 800 zł — oszczędzasz 101 zł",
    description: "4 rolki w miesiącu (1 tygodniowo)",
    features: [
      "Nagranie, montaż, napisy, muzyka, korekcja koloru",
      "Format pod Facebook, Instagram i TikTok",
      "1 wizyta nagraniowa w miesiącu",
      "Realizacja do 48h",
      "Gwarancja poprawek do skutku",
    ],
  },
  {
    name: "Wzrost",
    icon: Star,
    highlight: true,
    price: "1199",
    savings: "Zamiast 1600 zł — oszczędzasz 401 zł",
    description: "8 rolek w miesiącu (2 tygodniowo)",
    features: [
      "Wszystko z pakietu Widoczność",
      "1 darmowa sesja zdjęciowa",
      "Plan publikacji na cały miesiąc",
      "Priorytetowy termin realizacji",
      "Miesięczny raport zasięgów",
    ],
  },
  {
    name: "Partner",
    icon: Crown,
    highlight: false,
    price: "1799",
    savings: "Zamiast 2800 zł — oszczędzasz 1001 zł",
    description: "12 rolek w miesiącu",
    features: [
      "Wszystko z pakietu Wzrost",
      "2 sesje zdjęciowe miesięcznie",
      "1 ujęcie z drona gratis",
      "Stały zarezerwowany termin co tydzień",
      "Plan publikacji + raport efektów",
    ],
  },
];

const bottomFeatures = [
  { icon: Sparkles, text: "Retusz i obróbka zdjęć zawsze w cenie" },
  { icon: Clock, text: "Realizacja do 48h" },
  { icon: Trophy, text: "Pierwsza rolka z gwarancją satysfakcji" },
  { icon: Handshake, text: "Ceny do negocjacji przy dłuższej współpracy" },
];

type Item = { icon: IconType; name: string; desc: string; price: string; details: string[] };

export default function CennikPage() {
  const [modal, setModal] = useState<Item | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0E1624] via-[#162235] to-[#0E1624] pt-28 pb-24">
      <Container>
        {/* Back link — CSS entrance */}
        <a
          href="/"
          className="anim-fade-up inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#D4A94B] transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          Wróć na stronę główną
        </a>

        {/* Header — CSS entrance */}
        <div className="anim-fade-up delay-100 text-center mb-20">
          <p className="text-[#D4A94B] text-sm font-bold tracking-[0.2em] uppercase mb-4">
            IK Creative Ads • Dębica
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Pełny <span className="text-gold-gradient">cennik</span>
          </h1>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Produkcja wideo & fotografia. Przejrzyste ceny, bez ukrytych kosztów.
          </p>
        </div>

        {/* Section 1 — Rolki jednorazowe */}
        <div className="mb-16">
          <div className="reveal flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A94B]/10 border border-[#D4A94B]/20">
              <Clapperboard className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Rolki reklamowe</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jednorazowe.map((item, i) => (
              <div
                key={item.name}
                className="reveal"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <button
                  onClick={() => setModal(item)}
                  className="flex flex-col w-full h-full rounded-2xl border border-white/8 bg-[#162235]/60 p-6 group hover:border-[#D4A94B]/30 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <IconTile icon={item.icon} />
                      <div>
                        <p className="font-bold text-white">{item.name}</p>
                        <p className="text-sm text-white/50 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-xl font-black text-gold-gradient">{item.price}</div>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A94B]/60 group-hover:text-[#D4A94B] transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" />
                    Dowiedz się więcej
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2 — Fotografia */}
        <div className="mb-20">
          <div className="reveal flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A94B]/10 border border-[#D4A94B]/20">
              <Camera className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Fotografia firmowa</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fotografia.map((item, i) => (
              <div
                key={item.name}
                className="reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <button
                  onClick={() => setModal(item)}
                  className="flex flex-col w-full h-full rounded-2xl border border-white/8 bg-[#162235]/60 p-5 hover:border-[#D4A94B]/30 transition-colors text-left cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <IconTile icon={item.icon} size="sm" />
                      <div>
                        <p className="font-semibold text-white text-sm">{item.name}</p>
                        <p className="text-xs text-white/45 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-lg font-black text-gold-gradient">{item.price}</div>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A94B]/60 group-hover:text-[#D4A94B] transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" />
                    Dowiedz się więcej
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-[#0E1624] px-6 text-sm font-bold tracking-[0.2em] uppercase text-[#D4A94B]">
              Pakiety abonamentowe
            </span>
          </div>
        </div>

        {/* Info abonament */}
        <div className="reveal mb-10 flex items-start gap-4 rounded-2xl border border-[#D4A94B]/25 bg-[#D4A94B]/6 p-5">
          <IconTile icon={FileText} />
          <div>
            <p className="font-bold text-white text-sm mb-1">Umowa na minimum 3 miesiące</p>
            <p className="text-sm text-white/55 leading-relaxed">
              Pakiety rozliczane są miesięcznie w ramach umowy na min. 3 miesiące — to czas potrzebny, żeby kampania zaczęła przynosić mierzalne efekty. Po tym czasie możliwość przedłużenia lub rezygnacji z miesięcznym wyprzedzeniem.
            </p>
          </div>
        </div>

        {/* Section 3 — Pakiety */}
        <div className="grid gap-6 lg:grid-cols-3 mb-16">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`reveal relative flex flex-col rounded-3xl p-8 ${
                plan.highlight
                  ? "bg-gradient-to-b from-[#D4A94B]/15 to-[#162235] border-2 border-[#D4A94B]/60 shadow-[0_0_50px_rgba(212,169,75,0.15)]"
                  : "border border-white/8 bg-[#162235]/60"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] px-4 py-1.5 text-xs font-bold text-[#0E1624]">
                    <Star className="h-3 w-3 fill-[#0E1624]" />
                    Najpopularniejszy
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 mb-6">
                <IconTile icon={plan.icon} />
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
              </div>

              <div className="mb-2">
                <span className="text-5xl font-black text-gold-gradient">{plan.price}</span>
                <span className="text-white/50 text-sm ml-1">zł / miesiąc</span>
              </div>

              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/45">
                <FileText className="h-3 w-3" aria-hidden="true" />
                Abonament · min. 3 miesiące
              </div>

              <p className="text-xs text-[#D4A94B]/70 font-medium mb-4">{plan.savings}</p>
              <p className="text-sm text-white/60 leading-relaxed mb-6 pb-6 border-b border-white/10">
                {plan.description}
              </p>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-[#D4A94B] shrink-0 mt-0.5" />
                    <span className="text-sm text-white/70">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://www.ikcreativeads.pl/#kontakt"
                className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] text-[#0E1624] hover:shadow-[0_0_30px_rgba(212,169,75,0.4)] hover:scale-105"
                    : "border border-[#D4A94B]/40 text-[#D4A94B] hover:bg-[#D4A94B]/10"
                }`}
              >
                Wybierz pakiet
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        {/* Dodatki */}
        <div
          className="reveal mb-6 rounded-2xl border border-white/8 bg-[#162235]/40 p-6"
          style={{ transitionDelay: "150ms" }}
        >
          <p className="text-xs font-bold tracking-[0.18em] text-[#D4A94B] uppercase mb-4">Dodatki do pakietów</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              ["Ujęcie z drona", "200 zł"],
              ["Przelot FPV", "499 zł"],
              ["Dodatkowa rolka poza pakietem", "250 zł"],
              ["Dodatkowa sesja zdjęciowa", "250 zł"],
              ["Film wizerunkowy 60–90s", "od 600 zł"],
              ["Realizacja ekspresowa 24h", "+30%"],
            ].map(([name, price]) => (
              <div key={name} className="flex flex-col gap-1">
                <span className="text-xs text-white/50">{name}</span>
                <span className="text-sm font-bold text-white">{price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Social media */}
        <div
          className="reveal mb-4 rounded-2xl border border-[#D4A94B]/25 bg-gradient-to-r from-[#D4A94B]/8 to-transparent p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ transitionDelay: "150ms" }}
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#D4A94B] uppercase mb-1">Usługa dodatkowa</p>
            <p className="text-base font-bold text-white">Prowadzenie profilu w social mediach</p>
            <p className="text-sm text-white/55 mt-1">
              Facebook, Instagram, TikTok · Publikacja postów i rolek · Zakres do ustalenia
            </p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="text-2xl font-black text-gold-gradient">od 200 zł</p>
            <p className="text-xs text-white/40">/ miesiąc · zakres do ustalenia</p>
          </div>
        </div>

        {/* Meta Ads */}
        <div
          className="reveal mb-10 rounded-2xl border border-[#D4A94B]/25 bg-gradient-to-r from-[#D4A94B]/8 to-transparent p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ transitionDelay: "200ms" }}
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#D4A94B] uppercase mb-1">Usługa dodatkowa</p>
            <p className="text-base font-bold text-white">Silnik Zasięgu — prowadzenie reklam Meta Ads</p>
            <p className="text-sm text-white/55 mt-1">
              Kampanie na Facebooku i Instagramie · Targetowanie lokalne (Dębica i okolice) · Twoje rolki docierają do realnych klientów · Raport: zasięg, kliknięcia, efekty
            </p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="text-2xl font-black text-gold-gradient">od 490 zł</p>
            <p className="text-xs text-white/40">/ miesiąc + budżet reklamowy</p>
          </div>
        </div>

        {/* Bottom features */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bottomFeatures.map((f, i) => (
            <div
              key={f.text}
              className="reveal flex items-center gap-3 rounded-2xl border border-white/8 bg-[#162235]/40 px-5 py-4"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <IconTile icon={f.icon} size="sm" />
              <p className="text-sm text-white/65">{f.text}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Modal — keeps AnimatePresence for smooth enter/exit */}
      <AnimatePresence>
        {modal && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModal(null)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.92, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="relative w-full max-w-md pointer-events-auto rounded-3xl border border-white/10 bg-[#162235] shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4A94B]/80 to-transparent" />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(120% 45% at 50% 0%, rgba(212,169,75,0.10) 0%, rgba(212,169,75,0.04) 45%, rgba(212,169,75,0) 100%)" }}
                />

                <button
                  onClick={() => setModal(null)}
                  className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                >
                  <X size={16} />
                </button>

                <div className="relative p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <IconTile icon={modal.icon} size="lg" />
                    <div>
                      <h2 className="text-xl font-extrabold text-white">{modal.name}</h2>
                      <p className="text-sm text-white/50 mt-0.5">{modal.desc}</p>
                    </div>
                  </div>

                  <div className="mb-4 text-3xl font-black text-gold-gradient">{modal.price}</div>

                  <div className="h-px bg-gradient-to-r from-[#D4A94B]/20 via-white/10 to-transparent mb-5" />

                  <ul className="space-y-3 mb-8">
                    {modal.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <Check size={16} className="text-[#D4A94B] shrink-0 mt-0.5" />
                        <span className="text-sm text-white/75">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://www.ikcreativeads.pl/#kontakt"
                    onClick={() => setModal(null)}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] px-6 py-4 text-base font-bold text-[#0E1624] hover:shadow-[0_0_30px_rgba(212,169,75,0.4)] transition-all hover:scale-[1.02]"
                  >
                    Zamów teraz
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
