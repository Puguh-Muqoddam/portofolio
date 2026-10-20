import { motion } from 'framer-motion';
import { Target, Users, BookOpen, MapPin, Code2 } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Production Web Platforms', value: '4+' },
    { label: 'Legislative Approval Rate', value: '100%' },
    { label: 'Funding Secured', value: 'IDR 15M' },
    { label: 'Team Members & Interns Led', value: '15+' },
  ];

  return (
    <section id="about" className="bg-slate-50 dark:bg-slate-800/20 py-20">
      <div className="section-container">
        <h2 className="heading-secondary">
          <span className="text-brand-blue">01.</span> About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-base md:text-lg text-slate-600 dark:text-slate-400"
          >
            <p>
              I am a <strong className="text-slate-900 dark:text-white">Tech Lead & Organizational Systems Architect</strong> and an <strong className="text-slate-900 dark:text-white">Islamic Economics</strong> student at <strong className="text-slate-900 dark:text-white">Universitas Airlangga</strong> from Bangkalan, East Java.
            </p>
            <p>
              Unlike conventional developers or traditional organizational officers, I operate at the vital intersection of both: writing production code and architecting digital platforms while directing legislative governance and driving institutional strategy.
            </p>
            
            <ul className="space-y-4 pt-2">
              <li className="flex items-start gap-3">
                <Target className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Dual Leadership:</strong> Serving as Head of Legislation Department at BLM FEB UNAIR while directing and building modern digital infrastructure (JDIH, portal systems).</span>
              </li>
              <li className="flex items-start gap-3">
                <Code2 className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Full-Stack Engineering:</strong> Architecting web solutions with Next.js 16, React 19, TypeScript, PostgreSQL/Supabase, Prisma 7, and Cloudflare Workers.</span>
              </li>
              <li className="flex items-start gap-3">
                <BookOpen className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Economic Insight:</strong> Leveraging econometric reasoning and strategic budget optimization to maximize organizational impact (such as cutting event costs by 70%).</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Collaboration:</strong> Open to civic-tech initiatives, digital transformation in student governance, enterprise B2B web applications, and community empowerment.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="card text-center flex flex-col justify-center items-center py-8"
              >
                <div className="text-3xl md:text-4xl font-bold text-brand-blue mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* GitHub Contribution Snake Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 card p-6 md:p-8 text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="text-center sm:text-left">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-2">
                <span>🐍</span> Live GitHub Contribution Activity
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
                Interactive commit grid animated with the custom contribution snake game.
              </p>
            </div>
            <a
              href="https://github.com/Puguh-Muqoddam"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-xs font-mono font-semibold rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 transition-colors"
            >
              github.com/Puguh-Muqoddam
            </a>
          </div>

          <div className="overflow-x-auto py-2">
            <picture>
              <source
                media="(prefers-color-scheme: dark)"
                srcSet="https://raw.githubusercontent.com/Puguh-Muqoddam/Puguh-Muqoddam/output/github-contribution-grid-snake-dark.svg"
              />
              <source
                media="(prefers-color-scheme: light)"
                srcSet="https://raw.githubusercontent.com/Puguh-Muqoddam/Puguh-Muqoddam/output/github-contribution-grid-snake.svg"
              />
              <img
                className="w-full min-w-[700px] mx-auto rounded-lg"
                alt="GitHub Contribution Grid Snake"
                src="https://raw.githubusercontent.com/Puguh-Muqoddam/Puguh-Muqoddam/output/github-contribution-grid-snake-dark.svg"
              />
            </picture>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
