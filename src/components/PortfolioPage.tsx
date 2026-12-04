"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowLeft, Phone, ArrowRight, VideoOff, ChevronLeft, ChevronRight, Settings } from "lucide-react";
import Container from "./ui/Container";
import YouTubeEmbed from "./ui/YouTubeEmbed";

/* ─── Kategorie ─── */
const CATEGORIES = [
  { id: "wszystkie",   label: "Wszystkie" },
  { id: "barber",      label: "Barber" },
  { id: "beauty",      label: "Kosmetologia" },
  { id: "paznokcie",   label: "Paznokcie" },
  { id: "medycyna",    label: "Med. estetyczna" },
  { id: "stomatologia",label: "Stomatologia" },
  { id: "fitness",     label: "Fitness" },
  { id: "restauracja", label: "Restauracja" },
  { id: "eventy",      label: "Eventy" },
  { id: "detailing",   label: "Detailing" },
  { id: "mechanik",    label: "Mechanik" },
  { id: "fotograf",    label: "Fotograf" },
  { id: "hotel",       label: "Hotel" },
  { id: "jubiler",     label: "Jubiler" },
  { id: "wnetrza",          label: "Wnętrza" },
  { id: "szkola",           label: "Szkoła jazdy" },
  { id: "fizjoterapeuta",   label: "Fizjoterapeuta" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

/* ─── Typy elementów ─── */
type Industry = Exclude<CategoryId, "wszystkie">;

type PortfolioItem = {
  id: string;
  type: "youtube";
  videoId: string;
  title: string;
  industry: Industry;
  client?: string;
  result: string;
};

/* ─── Dane portfolio — dodawaj tu kolejne realizacje ─── */
const ALL_ITEMS: PortfolioItem[] = [
  {
    id: "bunkier-barber",
    type: "youtube",
    videoId: "xMOYd-LQYSU",
    title: "Bunkier Barber — Dębica",
    industry: "barber",
    client: "@bunkierbarber",
    result: "Strzyżenie i klimat lokalu w jednej rolce",
  },
  {
    id: "gabinet-zabieg",
    type: "youtube",
    videoId: "pVyOKWJKGrk",
    title: "Gabinet kosmetologii — Mielec",
    industry: "beauty",
    result: "Zabieg na twarz pokazany krok po kroku",
  },
  {
    id: "gabinet-do-kamery",
    type: "youtube",
    videoId: "5brwXpCXqMY",
    title: "Kosmetolog mówi do kamery — Mielec",
    industry: "beauty",
    result: "Ekspertka zwraca się wprost do klientki",
  },
  {
    id: "gabinet-wnetrze",
    type: "youtube",
    videoId: "_QUNaurcqYo",
    title: "Wnętrze gabinetu — Mielec",
    industry: "beauty",
    result: "Klientka widzi miejsce, zanim przyjdzie",
  },
  {
    id: "gabinet-relaks",
    type: "youtube",
    videoId: "LAggsiBsjVg",
    title: "Strefa komfortu — Mielec",
    industry: "beauty",
    result: "Relaks w gabinecie zamiast cennika na plakacie",
  },
  {
    id: "paznokcie",
    type: "youtube",
    videoId: "5wOorJQudec",
    title: "Stylizacja paznokci",
    industry: "paznokcie",
    result: "Detal pracy z bliska",
  },
  {
    id: "fizjoterapeuta",
    type: "youtube",
    videoId: "mysvLz8oBBQ",
    title: "Fizjoterapeuta — terapia w gabinecie",
    industry: "fizjoterapeuta",
    result: "Praca z pacjentem, bez pozowania",
  },
  {
    id: "warsztat",
    type: "youtube",
    videoId: "wSRmpmSvSyQ",
    title: "Warsztat samochodowy",
    industry: "mechanik",
    result: "Auto, ludzie i robota na hali",
  },
  {
    id: "bercik-wiazki",
    type: "youtube",
    videoId: "aYoVFdJ5oVA",
    title: "Bercik Garage — wiązki elektryczne",
    industry: "mechanik",
    result: "Pasja do motoryzacji na ekranie",
  },
];

/* ─── Typ embeda w modalu ─── */
type ActiveEmbed = string;

/* ─── Etykiety branż ─── */
const INDUSTRY_LABELS: Record<Industry, string> = {
  barber:       "Barber",
  beauty:       "Kosmetologia",
  paznokcie:    "Paznokcie",
  medycyna:     "Med. estetyczna",
  stomatologia: "Stomatologia",
  fitness:      "Fitness",
  restauracja:  "Restauracja",
  eventy:       "Eventy",
  detailing:    "Detailing",
  mechanik:     "Mechanik",
  fotograf:     "Fotograf",
  hotel:        "Hotel",
  jubiler:      "Jubiler",
  wnetrza:          "Wnętrza",
  szkola:           "Szkoła jazdy",
  fizjoterapeuta:   "Fizjoterapeuta",
};

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryId>("wszystkie");
  const [activeEmbed, setActiveEmbed] = useState<ActiveEmbed | null>(null);
  const filterScrollRef = useRef<HTMLDivElement>(null);

  const scrollFilters = (dir: "left" | "right") => {
    const el = filterScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 200 : -200, behavior: "smooth" });
  };

  // Filtry tylko dla branż, w których są realizacje — puste kategorie zniechęcają
  const visibleCategories = CATEGORIES.filter(
    (cat) => cat.id === "wszystkie" || ALL_ITEMS.some((item) => item.industry === cat.id)
  );

  const filtered =
    activeFilter === "wszystkie"
      ? ALL_ITEMS
      : ALL_ITEMS.filter((item) => item.industry === activeFilter);

  const openEmbed = (item: PortfolioItem) => {
    setActiveEmbed(item.videoId);
  };

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        {/* Tło glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-[#D4A94B]/8 blur-[120px]" />
          <div className="absolute top-0 right-1/4 h-64 w-64 rounded-full bg-[#4B6ED4]/6 blur-[100px]" />
        </div>

        <Container className="relative">
          <a
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-[#D4A94B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Strona główna
          </a>

          <div className="anim-fade-up">
            <span className="mb-4 inline-block rounded-full border border-[#D4A94B]/30 bg-[#D4A94B]/8 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A94B]">
              Nasze realizacje
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl mt-3">
              Portfolio{" "}
              <span className="text-gold-gradient">video</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/55 leading-relaxed">
              Realizacje dla firm z różnych branż — barbershopy, salony beauty, mechanicy i detailery. Każda rolka dopasowana do charakteru marki.
            </p>
          </div>
        </Container>
      </section>

      {/* ── Filtry ── */}
      <section className="sticky top-20 z-30 border-b border-white/6 bg-[#0e1624]/90 backdrop-blur-xl">
        <div className="relative flex items-center">
          {/* Strzałka lewa */}
          <button
            onClick={() => scrollFilters("left")}
            className="hidden sm:flex absolute left-0 z-10 h-full items-center justify-center px-3 bg-gradient-to-r from-[#0e1624] to-transparent"
            aria-label="Przewiń lewo"
          >
            <ChevronLeft className="h-5 w-5 text-white/50 hover:text-[#D4A94B] transition-colors" />
          </button>

          <div
            ref={filterScrollRef}
            className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-none w-full"
            style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
          >
            {visibleCategories.map((cat) => {
              const count =
                cat.id === "wszystkie"
                  ? ALL_ITEMS.length
                  : ALL_ITEMS.filter((i) => i.industry === cat.id).length;
              const isActive = activeFilter === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`relative shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] text-[#0e1624] shadow-[0_0_20px_rgba(212,169,75,0.35)]"
                      : "border border-white/10 text-white/60 hover:border-[#D4A94B]/40 hover:text-white"
                  }`}
                >
                  {cat.label}
                  {count > 0 && (
                    <span
                      className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive ? "bg-[#0e1624]/20 text-[#0e1624]" : "bg-white/10 text-white/50"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Strzałka prawa */}
          <button
            onClick={() => scrollFilters("right")}
            className="hidden sm:flex absolute right-0 z-10 h-full items-center justify-center px-3 bg-gradient-to-l from-[#0e1624] to-transparent"
            aria-label="Przewiń prawo"
          >
            <ChevronRight className="h-5 w-5 text-white/50 hover:text-[#D4A94B] transition-colors" />
          </button>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="section-padding">
        <Container>
          <h2 className="sr-only">Nasze realizacje wideo</h2>
          {filtered.length === 0 ? (
            /* Stan pusty */
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-28 text-center"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <VideoOff className="h-8 w-8 text-white/30" />
              </div>
              <h3 className="text-xl font-bold text-white/70">
                Realizacje w przygotowaniu
              </h3>
              <p className="mt-2 text-sm text-white/40">
                Wkrótce pojawią się tutaj nowe materiały z tej branży.
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, delay: index * 0.05 }}
                    className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/5 bg-charcoal-blue/30"
                    onClick={() => openEmbed(item)}
                  >
                    <div className="relative aspect-[9/16] w-full overflow-hidden">
                      {/* Thumbnail */}
                      <img
                        src={`https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`;
                        }}
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e1624] via-[#0e1624]/25 to-transparent" />

                      {/* Play */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] shadow-[0_0_30px_rgba(212,169,75,0.5)] transition-transform duration-300 group-hover:scale-110">
                          <Play className="ml-1 h-6 w-6 fill-[#0e1624] text-[#0e1624]" />
                        </div>
                      </div>

                      {/* Info */}
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <span className="mb-2 inline-block rounded-full border border-[#D4A94B]/30 bg-[#0e1624]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E0B95C] backdrop-blur-sm">
                          {INDUSTRY_LABELS[item.industry]}
                        </span>
                        <h3 className="font-bold text-white text-base leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-white/70">
                          {item.result}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </Container>
      </section>

      {/* ── CTA pod realizacjami ── */}
      <section className="pb-16">
        <Container>
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-[#D4A94B]/20 bg-[#162235]/60 px-6 py-10 text-center">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Chcesz taką rolkę dla swojej firmy?
            </h2>
            <p className="max-w-xl text-white/60">
              Nagranie u Ciebie zajmuje około godziny, gotowy film dostajesz w 48 h. Pierwsza rolka 200 zł — jeśli uznasz, że nie robi roboty, nie płacisz.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] px-7 py-3.5 text-sm font-bold text-[#0E1624] transition-transform hover:scale-105"
              >
                Chcę taką rolkę
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="tel:+48513818919"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D4A94B]/40 px-7 py-3.5 text-sm font-bold text-[#D4A94B] transition-colors hover:bg-[#D4A94B]/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Zadzwoń: 513 818 919
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Opis realizacji ── */}
      <section className="py-16 border-t border-white/6">
        <Container>
          <h2 className="text-2xl font-bold text-white mb-6">
            Rolki reklamowe dla firm z Dębicy i Podkarpacia
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-white/60 leading-relaxed">
            <div>
              <p className="mb-4">
                Tworzymy krótkie filmy reklamowe w formacie 9:16 dla firm z Dębicy, Mielca, Rzeszowa i całego Podkarpacia. Każda rolka to przemyślana produkcja — hook przyciągający uwagę w pierwszych 3 sekundach, profesjonalna muzyka i animowane napisy.
              </p>
              <p>
                Nagrywamy u klientów na miejscu — w lokalu, biurze lub plenerze. Gotowy materiał dostarczamy w ciągu 48 godzin od sesji nagraniowej. Oferujemy rolki jednorazowe od 200 zł oraz pakiety miesięczne od 699 zł.
              </p>
            </div>
            <div>
              <p className="mb-4">
                Obsługujemy firmy z wielu branż: barbershopy, salony beauty, salony paznokci, gabinety medycyny estetycznej, stomatologia, fitness, restauracje, mechanicy, detailery, hotele i inne.
              </p>
              <p>
                Materiały optymalizujemy pod Instagram Reels, TikTok, YouTube Shorts i Facebook Reels. Na życzenie przygotowujemy wersje pod reklamy płatne Meta Ads z dopasowanym hookiem i CTA.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Modal ── */}
      <AnimatePresence>
        {activeEmbed && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveEmbed(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm"
            />
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="relative w-full max-w-sm pointer-events-auto">
                <button
                  onClick={() => setActiveEmbed(null)}
                  className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:text-[#D4A94B] z-10"
                  aria-label="Zamknij wideo"
                >
                  <X size={18} aria-hidden="true" />
                </button>
                <div
                  className="relative w-full overflow-hidden rounded-2xl border border-[#D4A94B]/20 shadow-[0_0_60px_rgba(212,169,75,0.2)]"
                  style={{ aspectRatio: "9/16" }}
                >
                  <YouTubeEmbed
                    videoId={activeEmbed!}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <a
                  href="#kontakt"
                  onClick={() => setActiveEmbed(null)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] px-6 py-3 text-sm font-bold text-[#0E1624]"
                >
                  Chcę taką rolkę
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-3 text-center text-[11px] text-white/35">
                  <Settings className="mr-1 inline h-3 w-3 align-[-2px]" aria-hidden="true" />Dla najlepszej jakości kliknij ikonę ustawień w odtwarzaczu i wybierz <span className="text-white/55">1080p</span>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
