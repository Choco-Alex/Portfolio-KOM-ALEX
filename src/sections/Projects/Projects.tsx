import { ArrowUpRight, Code2, Sparkles } from "lucide-react";

import gamehubImage from "../../assets/images/projects/gamehub.png";
import scholarImage from "../../assets/images/projects/scholar.png";
import proxserviceImage from "../../assets/images/projects/proxiimage.png";
import sigifImage from "../../assets/images/projects/sigif.png";
import consultingImage from "../../assets/images/projects/3mc.png";
import mboalinkImage from "../../assets/images/projects/mboalink_ok.png";
import nkapImage from "../../assets/images/projects/nkap_ok.png";
import bailfacileImage from "../../assets/images/projects/bailfacile.png";

const projects = [
  {
    id: 1,
    title: "MboaLink",
    image: mboalinkImage,
    category: "Application de gestion",
    description:
      "Une plateforme web et mobile pour la gestion des agences de voyages, réservation des billets, envoie, retrait et suivis des colis",
    technologies: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    status: "En développement",
  },
  {
    id: 2,
    title: "NKAP",
    image: nkapImage,
    category: "Application Mobile de gestion",
    description:
      "Une Application de gestion des reunions, des tontines et activités associatives",
    technologies: ["Flutter", "PHP", "MySQL"],
    status: "En Développement",
  },
  {
    id: 3,
    title: "GameHub Manager",
    image: gamehubImage,
    category: "Application Web de gestion",
    description:
      "Une plateforme de gestion et de distribution de jeux vidéo permettant de centraliser les clients, les ventes et les transferts de fichiers.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    status: "Développé",
  },
  {
    id: 4,
    title: "Scholar",
    image: scholarImage,
    category: "Gestion scolaire",
    description:
      "Une plateforme de gestion d'établissements scolaires pour administrer les élèves, les enseignants et les paiements des frais de scolarité.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    status: "En développement",
  },
  {
    id: 5,
    title: "ProxiService",
    image: proxserviceImage,
    category: "Mise en relation",
    description:
      "Une plateforme qui facilite la mise en relation entre les clients et les prestataires de services selon leurs besoins et leur localisation.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    status: "En développement",
  },
  {
    id: 6,
    title: "SIGIF",
    image: sigifImage,
    category: "Gestion forestière",
    description:
      "Une solution web et mobile dédiée à la gestion des informations forestières, au suivi des activités et à l'analyse des données.",
    technologies: ["Flutter", "Java"],
    status: "En production",
  },
  {
    id: 7,
    title: "3M Consulting",
    image: consultingImage,
    category: "Emploi et recrutement",
    description:
      "Une plateforme de recherche d'emploi et de recrutement facilitant la rencontre entre les entreprises et les candidats.",
    technologies: ["Flutter", "PHP", "MySQL"],
    status: "Développé",
  },
  {
    id: 8,
    title: "BailFacile",
    image: bailfacileImage,
    category: "Gestion immobilière",
    description:
      "Application mobile de gestion immobilière pour faciliter la gestion des locataires et le suivi de leur consommation.",
    technologies: ["Flutter", "PHP", "MySQL"],
    status: "Développé",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-white px-6 py-24 dark:bg-slate-700/50 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-[3px] text-blue-600 dark:text-blue-400">
            Mon travail
          </span>

          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Projets sélectionnés
            <span className="text-blue-600 dark:text-blue-400">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-200">
            Découvrez quelques projets sur lesquels j'ai travaillé, illustrant
            mes compétences et ma passion pour le développement d'applications
            web et mobiles.
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 dark:border-white/10 dark:bg-slate-950/60"
            >
              {/* IMAGE */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={`Aperçu de ${project.title}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent" />

                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  <Sparkles size={13} className="text-blue-400" />
                  {project.category}
                </div>
              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-6">
                {/* TITLE + STATUS */}
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      project.status === "Développé"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : project.status === "En production"
                          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* DESCRIPTION */}
                <p className="mb-6 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}
                <div className="mt-auto">
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Code2 size={15} />
                    Technologies
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700"
                >
                  Discuter de ce projet
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* FUTURE PROJECTS */}
        <div className="mt-12 rounded-3xl border border-dashed border-slate-300 p-8 text-center dark:border-white/15">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <Code2 size={27} />
          </div>

          <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
            D'autres projets arrivent...
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500 dark:text-slate-600">
            De nouvelles idées, de nouveaux défis et de nouvelles réalisations
            viendront progressivement enrichir ce portfolio.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
