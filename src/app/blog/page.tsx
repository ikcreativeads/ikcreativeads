import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog — Porady Marketing Video i Strony WWW",
  description:
    "Poradniki o video marketingu, rolkach reklamowych i stronach internetowych dla firm z Dębicy, Mielca i Podkarpacia. Praktyczna wiedza od IK Creative Ads.",
  alternates: {
    canonical: "https://www.ikcreativeads.pl/blog",
  },
};

const posts = [
  {
    href: "/blog/ile-kosztuje-rolka-reklamowa",
    title: "Ile kosztuje rolka reklamowa dla firmy? Cennik 2025",
    description:
      "Ceny rolek reklamowych zaczynają się od 200 zł. Sprawdź co wpływa na koszt produkcji video i jak wybrać pakiet dla swojej firmy.",
    date: "Październik 2025",
    tag: "Cennik",
  },
];

export default function Blog() {
  return (
    <>
      <Header />
      <main className="min-h-screen py-32 pb-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            <p className="text-[#D4A94B] text-sm font-semibold uppercase tracking-widest mb-4">
              Blog
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Porady o video marketingu i stronach WWW
            </h1>
            <p className="text-white/50 mb-16 max-w-xl">
              Praktyczne artykuły dla firm z Dębicy, Mielca, Rzeszowa i całego Podkarpacia.
            </p>

            <div className="space-y-6">
              {posts.map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="block border border-white/10 rounded-xl p-6 hover:border-[#D4A94B]/40 transition-colors group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold text-[#D4A94B] uppercase tracking-wider">
                      {post.tag}
                    </span>
                    <span className="text-white/30 text-xs">{post.date}</span>
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-[#D4A94B] transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {post.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
