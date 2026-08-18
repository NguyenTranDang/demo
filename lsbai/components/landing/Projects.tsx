import { businessConfig } from "@/config/business";

export default function Projects() {
  return (
    <section id="projects" className="bg-paper-dim py-20">
      <div className="container-wide">
        <div className="max-w-xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Recent Projects
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Work we've completed nearby.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {businessConfig.projects.map((project) => {
            const service = businessConfig.services.find((s) => s.key === project.service);
            return (
              <div
                key={project.title}
                className="flex flex-col overflow-hidden rounded-sm border border-slate-800/10 bg-white"
              >
                <div className="flex h-36 items-center justify-center bg-slate-900">
                  <span className="font-display text-sm uppercase tracking-[0.2em] text-copper-light">
                    {service?.shortLabel}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                    {project.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
