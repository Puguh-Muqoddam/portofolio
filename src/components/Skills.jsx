import { motion } from 'framer-motion';
import { Code2, Scale, Users, TrendingUp } from 'lucide-react';

export default function Skills() {
  const competencies = [
    {
      title: 'Full-Stack & Cloud Architecture',
      icon: <Code2 className="text-brand-blue mb-4" size={32} />,
      skills: [
        'Next.js 16 & React 19 (Server Components)',
        'TypeScript (Strict Mode)',
        'Prisma 7 & PostgreSQL (Supabase)',
        'Cloudflare Workers / Edge Serverless',
        'Vitest & Unit/Integration Testing'
      ]
    },
    {
      title: 'Legislative & Legal Tech',
      icon: <Scale className="text-brand-blue mb-4" size={32} />,
      skills: [
        'JDIH Legal Informatics & Archiving',
        'Policy Drafting & Regulatory Review',
        'Constitutional Reform (Ormawa)',
        'Parliamentary Procedure & Deliberation',
        'Legal Research & Statutory Analysis'
      ]
    },
    {
      title: 'Organizational Tech Leadership',
      icon: <Users className="text-brand-blue mb-4" size={32} />,
      skills: [
        'Digital Transformation in Governance',
        'Strategic Planning & Roadmap Delivery',
        'Cross-Functional Team Coordination',
        'Internship & Talent Development (15+ members)',
        'Inter-Institutional Engagement'
      ]
    },
    {
      title: 'Economics & Budget Optimization',
      icon: <TrendingUp className="text-brand-blue mb-4" size={32} />,
      skills: [
        'Islamic Economic Principles & Fiqh Muamalah',
        'Applied Econometrics with RStudio',
        '70% Budget Optimization via Concept Merging',
        'Grant Securing (IDR 15M Coastal Program)',
        'Stakeholder & Resource Allocation'
      ]
    }
  ];

  const tools = [
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'Prisma ORM', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg' },
    { name: 'Cloudflare', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg' },
    { name: 'RStudio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rstudio/rstudio-original.svg' },
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'Notion', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg' },
    { name: 'Claude AI', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Claude_AI_logo.svg' },
    { name: 'Gemini AI', icon: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-20">
      <div className="section-container">
        <h2 className="heading-secondary">
          <span className="text-brand-blue">02.</span> Core Competencies
        </h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {competencies.map((comp, index) => (
            <motion.div key={index} variants={itemVariants} className="card flex flex-col items-start hover:border-brand-blue/50 transition-all duration-300">
              {comp.icon}
              <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">{comp.title}</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {comp.skills.map((skill, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-1.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <h3 className="text-2xl font-bold mb-8 text-center text-slate-900 dark:text-white">Tech Stack & Engineering Toolkit</h3>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {tools.map((tool, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 hover:border-brand-blue/50 hover:scale-105 transition-all duration-200 group"
            >
              <img src={tool.icon} alt={tool.name} className="w-10 h-10 object-contain mb-2 filter grayscale group-hover:grayscale-0 transition-all" />
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 group-hover:text-brand-blue text-center">{tool.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
