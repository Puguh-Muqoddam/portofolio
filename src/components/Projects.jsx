import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Sparkles } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'JDIH BLM FEB UNAIR',
      category: 'Legal Tech & Institutional System',
      description: 'Jaringan Dokumentasi dan Informasi Hukum for student parliament (Parlemen Cakrasena 2026). Digitalizes all student legislative products, decrees, and constitutional amendments with comprehensive search, category filtering, and direct document downloads.',
      tech: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'Cloudflare Workers'],
      github: 'https://github.com/Puguh-Muqoddam/jdih-blm-febunair',
      featured: true,
      highlight: 'Official Legislative System'
    },
    {
      title: 'Mubarak Miles Tour (B2B)',
      category: 'Enterprise Travel & Tourism Platform',
      description: 'Production B2B travel management platform designed for pilgrimage & religious tourism groups (Majelis Taklim, Pesantren, Foundations, and Schools). Features high-contrast accessible design (WCAG AA) and high-performance serverless backend.',
      tech: ['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'Prisma 7', 'Supabase', 'Vitest'],
      github: 'https://github.com/Puguh-Muqoddam/website-MubarakMilesTour',
      featured: true,
      highlight: 'Production B2B Web App'
    },
    {
      title: 'Portal Resmi BLM FEB UNAIR',
      category: 'Civic Governance Portal',
      description: 'The official digital front of the student parliament. Integrates Bank Aspirasi for direct student voice collection, interactive legal product repositories, and facility booking management.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
      github: 'https://github.com/Puguh-Muqoddam/blm-feb-unair-web',
      featured: false,
      highlight: 'Civic Aspiration Portal'
    },
    {
      title: 'Personal Portfolio & Interactive CV',
      category: 'Personal Brand & Showcase',
      description: 'Corporate-grade single page application inspired by Rheinmetall aesthetics. Features dark/light mode persistence, dynamic role typing animation, and modular responsive architecture.',
      tech: ['React', 'Vite', 'Tailwind CSS v3', 'Framer Motion'],
      github: 'https://github.com/Puguh-Muqoddam/portofolio',
      featured: false,
      highlight: 'Corporate Aesthetic'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div className="section-container">
        <h2 className="heading-secondary">
          <span className="text-brand-blue">03.</span> Featured Systems & Projects
        </h2>

        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mb-12 text-base md:text-lg">
          A selection of production-grade digital platforms, legal-tech systems, and web applications I have architected and built.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`card flex flex-col justify-between relative group hover:border-brand-blue/60 hover:-translate-y-1 transition-all duration-300 ${
                project.featured ? 'border-brand-blue/30 shadow-md shadow-brand-blue/5' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="text-brand-blue" size={24} />
                    <span className="text-xs font-mono font-semibold tracking-wider text-brand-blue uppercase">
                      {project.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-500 hover:text-brand-blue transition-colors p-1"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="mb-2 flex items-center gap-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-brand-blue transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
                      <Sparkles size={12} />
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
