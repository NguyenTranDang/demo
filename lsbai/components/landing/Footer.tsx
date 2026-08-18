import { businessConfig } from "@/config/business";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-slate-950 py-12 text-paper/60">
      <div className="container-wide flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-paper/10 font-display text-xs font-semibold text-paper">
              {businessConfig.logoInitials}
            </span>
            <span className="font-display text-base font-semibold text-paper">
              {businessConfig.businessName}
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm">{businessConfig.businessLocation}</p>
          <p className="mt-1 text-sm">{businessConfig.businessHours}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div>
            <p className="font-display font-semibold text-paper/90">Contact</p>
            <a href={`tel:${businessConfig.businessPhone}`} className="mt-2 block hover:text-paper">
              {businessConfig.businessPhoneDisplay}
            </a>
            <a href={`mailto:${businessConfig.businessEmail}`} className="mt-1 block hover:text-paper">
              {businessConfig.businessEmail}
            </a>
          </div>
          <div>
            <p className="font-display font-semibold text-paper/90">Services</p>
            {businessConfig.services.map((s) => (
              <p key={s.key} className="mt-2">
                {s.shortLabel}
              </p>
            ))}
          </div>
          <div>
            <p className="font-display font-semibold text-paper/90">Company</p>
            <a href="/dashboard" className="mt-2 block hover:text-paper">
              Business Dashboard
            </a>
          </div>
        </div>
      </div>

      <div className="container-wide mt-10 border-t border-paper/10 pt-6 text-xs">
        © {new Date().getFullYear()} {businessConfig.businessName}. Demo site for LSBAI — Local Brand
        Scaling AI.
      </div>
    </footer>
  );
}
