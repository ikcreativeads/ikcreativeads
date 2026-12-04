"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowRight, Settings } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import YouTubeEmbed from "./ui/YouTubeEmbed";

type VideoItem = {
  id: string;
  type: "youtube";
  videoId: string;
  title: string;
  industry: string;
  result: string;
};

const VIDEO_ITEMS: VideoItem[] = [
  {
    id: "video-1",
    type: "youtube",
    videoId: "pVyOKWJKGrk",
    title: "Gabinet kosmetologii — Mielec",
    industry: "Kosmetologia",
    result: "Zabieg na twarz pokazany krok po kroku",
  },
  {
    id: "video-2",
    type: "youtube",
    videoId: "wSRmpmSvSyQ",
    title: "Warsztat samochodowy",
    industry: "Mechanik",
    result: "Auto, ludzie i robota na hali",
  },
  {
    id: "video-3",
    type: "youtube",
    videoId: "xMOYd-LQYSU",
    title: "Bunkier Barber — Dębica",
    industry: "Barber",
    result: "Strzyżenie i klimat lokalu w jednej rolce",
  },
];

function VideoCard({
  video,
  onPlayClick,
  className = "",
}: {
  video: VideoItem;
  onPlayClick: () => void;
  className?: string;
}) {
  return (
    <a
      href="/portfolio"
      className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-charcoal-blue/30 cursor-pointer block ${className}`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden">
        <img
          src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1624] via-[#0e1624]/30 to-transparent" />

        {/* Play button — otwiera modal, nie przechodzi do portfolio */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPlayClick(); }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#D4A94B] to-[#F6D98C] shadow-[0_0_30px_rgba(212,169,75,0.5)] group-hover:scale-110 transition-transform duration-300"
            aria-label="Odtwórz wideo"
          >
            <Play className="h-6 w-6 fill-[#0e1624] text-[#0e1624] ml-1" />
          </button>
        </div>

        {/* Info overlay */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="mb-2 inline-block rounded-full border border-[#D4A94B]/30 bg-[#0e1624]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E0B95C] backdrop-blur-sm">
            {video.industry}
          </span>
          <h3 className="font-bold text-white text-base">{video.title}</h3>
          <p className="mt-1 text-sm text-white/70">{video.result}</p>
        </div>
      </div>
    </a>
  );
}

export default function Portfolio() {
  const [activeEmbed, setActiveEmbed] = useState<string | null>(null);

  const handleCardClick = (item: VideoItem) => {
    setActiveEmbed(item.videoId);
  };

  return (
    <>
      <section id="portfolio" className="relative section-padding bg-dark-blue/40">
        <Container className="relative">
          <SectionHeading
            eyebrow="Portfolio"
            title={
              <>
                Realizacje, które{" "}
                <span className="text-gold-gradient">mówią same za siebie</span>
              </>
            }
            description="Zobacz przykładowe projekty zrealizowane dla naszych klientów z różnych branż."
          />
        </Container>

        {/* ── Mobile: horizontal snap carousel ── */}
        <div className="mt-10 sm:hidden">
          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2"
            style={{ paddingLeft: "1.5rem", paddingRight: "1.5rem", scrollPaddingLeft: "1.5rem" }}
          >
            {VIDEO_ITEMS.map((video) => (
              <div
                key={video.id}
                className="snap-start shrink-0"
                style={{ width: "72vw", maxWidth: "280px" }}
              >
                <VideoCard video={video} onPlayClick={() => handleCardClick(video)} />
              </div>
            ))}

            {/* "Więcej" card */}
            <div
              className="snap-start shrink-0 flex flex-col items-center justify-center rounded-3xl border border-[#D4A94B]/20 bg-[#D4A94B]/5"
              style={{ width: "72vw", maxWidth: "280px", aspectRatio: "9/16" }}
            >
              <div className="text-center px-6">
                <p className="text-[#D4A94B] font-bold text-lg mb-2">Zobacz więcej</p>
                <p className="text-white/40 text-sm mb-6">Przeglądaj wszystkie realizacje</p>
                <a
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4A94B]/15 border border-[#D4A94B]/30 px-5 py-3 text-sm font-semibold text-[#D4A94B]"
                  onClick={(e) => e.stopPropagation()}
                >
                  Portfolio
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <p className="mt-3 text-center text-xs text-white/25 tracking-wide">
            przesuń aby zobaczyć więcej →
          </p>
        </div>

        {/* ── Desktop: grid ── */}
        <Container className="relative">
          <div className="hidden sm:grid mt-12 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {VIDEO_ITEMS.map((video, index) => (
              <div
                key={video.id}
                className="reveal"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <VideoCard video={video} onPlayClick={() => handleCardClick(video)} />
              </div>
            ))}
          </div>

          {/* Zobacz więcej — desktop */}
          <div className="hidden sm:block mt-12 text-center">
            <a
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#D4A94B]/30 bg-[#D4A94B]/8 px-8 py-4 text-sm font-semibold text-[#D4A94B] transition-all duration-300 hover:border-[#D4A94B]/60 hover:bg-[#D4A94B]/15 hover:shadow-[0_0_24px_rgba(212,169,75,0.2)]"
            >
              Zobacz wszystkie realizacje
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Zobacz więcej — mobile (pod karuzelą) */}
          <div className="sm:hidden mt-4 text-center">
            <a
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4A94B]"
            >
              Wszystkie realizacje
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Link do podstrony branżowej */}
          <p className="mt-6 text-center text-sm text-white/55">
            Prowadzisz gabinet kosmetologii albo fizjoterapii?{" "}
            <a href="/rolki-dla-gabinetow" className="font-semibold text-[#D4A94B] hover:text-[#F6D98C]">
              Zobacz rolki dla gabinetów →
            </a>
          </p>
        </Container>
      </section>

      {/* Video Modal */}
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
                  className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:text-[#D4A94B] transition-colors z-10"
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
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <p className="mt-3 text-center text-[11px] text-white/35">
                  <Settings className="mr-1 inline h-3 w-3 align-[-2px]" aria-hidden="true" />Dla najlepszej jakości kliknij ikonę ustawień i wybierz{" "}
                  <span className="text-white/55">1080p</span>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
