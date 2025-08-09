"use client";
import VinylHero from './components/VinylHero';

export default function Home() {
  return (
    <div className="p-6 sm:p-12">
      <div className="max-w-6xl mx-auto">
        <VinylHero />

        <section className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-extrabold tracking-widest text-amber-900 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              About the Era
            </h2>
            <p className="mt-3 text-amber-800/85">
              The mid-80’s brought neon nights, VHS fuzz, arcade glow, and chrome typography. This page borrows those traits — large headlines, light grids, glowing borders — while staying responsive and accessible.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <article className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50 border border-amber-100 shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                <h4 className="font-semibold text-amber-900 tracking-wide">Fashion</h4>
                <p className="mt-2 text-sm">
                  Shoulder pads, windbreakers, and neon sneakers — the silhouette of confidence.
                </p>
              </article>

              <article className="p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-purple-50 border border-rose-100 shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                <h4 className="font-semibold text-amber-900 tracking-wide">Music</h4>
                <p className="mt-2 text-sm">
                  Synthwave beats, cassette decks, and nightclub lasers.
                </p>
              </article>
            </div>
          </div>

          <aside className="p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-amber-100 text-amber-900 shadow-[0_0_12px_rgba(255,255,255,0.2)]">
            <div className="text-xs font-semibold mb-2 tracking-widest uppercase">Monthly Highlight</div>
            <div className="text-lg font-extrabold drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">Neon Nights</div>
            <div className="mt-3 text-sm">
              A curated evening of synthwave DJs & retro arcade pop-ups. Glow paint encouraged.
            </div>
            <div className="mt-4 flex gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-200 text-xs">Free</span>
              <span className="px-3 py-1 rounded-full border border-amber-200 text-xs">18+</span>
            </div>
          </aside>
        </section>

        <section id="gallery" className="mt-10">
          <h3 className="text-2xl font-bold text-amber-900 tracking-wider drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
            Gallery
          </h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <figure key={i} className="rounded-2xl overflow-hidden border border-amber-100 bg-gradient-to-br from-white to-amber-50 shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                <div className="h-44 flex items-center justify-center bg-[conic-gradient(at_top_left,theme(colors.amber.200),theme(colors.rose.200),theme(colors.purple.200))]">
                  <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden>
                    <circle cx="50" cy="50" r="48" fill="#fff7" />
                    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fontSize="12" fill="#6b2a2a">
                      PHOTO {i + 1}
                    </text>
                  </svg>
                </div>
                <figcaption className="p-4">
                  <h4 className="font-semibold text-amber-900 tracking-wide">Poster {i + 1}</h4>
                  <p className="mt-1 text-sm text-amber-800/75">
                    Neon borders, grid lines, and arcade nostalgia.
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
