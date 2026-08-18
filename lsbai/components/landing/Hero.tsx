"use client";

import { businessConfig } from "@/config/business";

function RooflineSkyline() {
  // Layered gable silhouettes — the same motif as RoofDivider, scaled up
  // into the hero as an illustration instead of a stock photo.
  return (
    <svg viewBox="0 0 640 480" className="h-full w-full" role="img" aria-labelledby="hero-illustration-title">
      <title id="hero-illustration-title">
        Illustration of pitched rooftops against the San Antonio skyline
      </title>
      <rect width="640" height="480" fill="#10151B" />
      {/* Back layer */}
      <g fill="#1E2833">
        <polygon points="0,300 90,220 180,300" />
        <polygon points="150,300 260,190 370,300" />
        <polygon points="330,300 420,235 510,300" />
        <polygon points="470,300 560,210 640,300" />
      </g>
      {/* Mid layer */}
      <g fill="#2B3946">
        <polygon points="-20,340 70,260 170,340" />
        <polygon points="120,340 250,250 380,340" />
        <polygon points="330,340 430,270 540,340" />
        <polygon points="500,340 600,255 660,340" />
      </g>
      {/* Front layer with copper roof accents */}
      <g>
        <polygon points="-20,400 60,320 150,400" fill="#3E505F" />
        <polygon points="-20,400 60,320 150,400" fill="none" />
        <polygon points="20,400 60,362 100,400" fill="#B5622C" opacity="0.9" />

        <polygon points="110,400 230,300 350,400" fill="#3E505F" />
        <polygon points="170,400 230,347 290,400" fill="#B5622C" opacity="0.9" />

        <polygon points="320,400 430,315 540,400" fill="#3E505F" />
        <polygon points="370,400 430,353 490,400" fill="#3D6C87" opacity="0.9" />

        <polygon points="500,400 590,330 660,400" fill="#3E505F" />
        <polygon points="540,400 590,362 630,400" fill="#B5622C" opacity="0.9" />
      </g>
      {/* Ground line */}
      <rect x="0" y="398" width="640" height="82" fill="#161D25" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-slate-950 text-paper">
      <div className="container-wide grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {businessConfig.trustIndicators.map((item) => (
              <span
                key={item}
                className="rounded-sm border border-paper/15 bg-paper/5 px-3 py-1 text-xs font-medium tracking-wide text-paper/80"
              >
                {item}
              </span>
            ))}
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-5xl md:text-[3.25rem]">
            {businessConfig.heroHeadline}
          </h1>
          <p className="mt-5 max-w-md text-lg text-paper/75">{businessConfig.heroSubtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#estimate"
              className="rounded-sm bg-copper px-6 py-3.5 text-center text-sm font-semibold text-paper shadow-panel transition-colors hover:bg-copper-light"
            >
              {businessConfig.primaryCta}
            </a>
            <button
              type="button"
              data-open-assistant
              className="rounded-sm border border-paper/25 px-6 py-3.5 text-center text-sm font-semibold text-paper transition-colors hover:border-paper/50 hover:bg-paper/5"
            >
              {businessConfig.secondaryCta}
            </button>
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-paper/40">
            Serving {businessConfig.serviceArea.slice(0, 3).join(", ")} & nearby
          </p>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-panel md:aspect-square">
          <RooflineSkyline />
        </div>
      </div>
    </section>
  );
}
