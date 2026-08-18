import { businessConfig } from "@/config/business";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-copper" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill={i < rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth={i < rating ? 0 : 1}>
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.7l6.1-.6L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-paper py-20">
      <div className="container-wide">
        <div className="max-w-xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Customer Reviews
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            What homeowners say.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {businessConfig.reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col justify-between rounded-sm border border-slate-800/10 bg-white/60 p-6"
            >
              <div>
                <Stars rating={review.rating} />
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 text-xs font-medium uppercase tracking-wide text-slate-500">
                {review.name} &middot; {review.location}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
