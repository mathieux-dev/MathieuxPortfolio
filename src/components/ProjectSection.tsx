import { projectsData } from '../data/projects';
import { ExternalLinkIcon, ArrowRightIcon } from './Icons';
import { SectionHeading } from './SectionHeading';
import { TechList } from './TechList';

export function ProjectsSection() {
  return (
    <section id="projects" aria-label="Projetos selecionados" className="mb-16 scroll-mt-16 md:mb-36 md:scroll-mt-24">
      <SectionHeading title="Projetos" />
      <ul className="group/list list-none pl-0">
        {projectsData.map((project) => (
          <li key={project.id} className="mb-12">
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
              <div className="z-10 sm:order-2 sm:col-span-6">
                <h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.ariaLabel}
                    className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-green-300 focus-visible:text-green-300"
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                    <span>
                      {project.title}{' '}
                      <span className="inline-block text-slate-400">
                        · {project.titleSuffix}
                        <ExternalLinkIcon className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                      </span>
                    </span>
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-normal">{project.description}</p>
                {project.technologies && <TechList items={project.technologies} />}
              </div>
              <img
                alt={project.imageAlt}
                src={project.imageSrc}
                loading="lazy"
                width={200}
                height={113}
                className="z-10 aspect-video w-[200px] max-w-full rounded border-2 border-slate-200/10 object-cover transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-12">
        <a
          href="https://github.com/mathieux-dev?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver mais projetos no GitHub (abre em nova aba)"
          className="group inline-flex items-baseline font-semibold leading-tight text-slate-200 hover:text-green-300"
        >
          Ver mais projetos no GitHub
          <ArrowRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 -translate-y-px transition-transform group-hover:translate-x-2 motion-reduce:transition-none" />
        </a>
      </div>
    </section>
  );
}
