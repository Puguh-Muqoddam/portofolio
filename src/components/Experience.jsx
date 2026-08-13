import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [
    {
      org: 'BLM FEB UNAIR',
      role: 'Head of Legislation Department',
      period: 'Jan 2026 — Present',
      details: [
        'Expert Staff of Administration Bureau (Mar — Dec 2025)',
        'Executive Chair — Sidang Konstitusi Ormawa (2025)',
        'Supervisor — BLMCLASS X INSPIRE (2025)'
      ]
    },
    {
      org: 'KSEI AcSES FEB UNAIR',
      role: 'Human Resource Development Staff',
      period: 'Jan — Dec 2025',
      details: [
        'Executive Chair — Magang With AcSES (2025)',
        'Event Coordinator — AESTHEDIC (2025)'
      ]
    },
    {
      org: 'UNAIR SUSTAIN ACTION 2026',
      role: 'Project Leader',
      period: '2026',
      details: [
        'Coastal Economic Empowerment program'
      ]
    }
  ];

  const achievements = [
    {
      title: '100% Legislative Approval Rate',
      desc: 'Compiled 4 work program proposals for BLM\'s External Relations department — all approved without revision.'
    },
    {
      title: 'Constitutional Reform',
      desc: 'Led the Ormawa Constitutional Session resulting in 1 constitutional amendment and the establishment of UKMF ARSITEK.'
    },
    {
      title: 'Community Empowerment',
      desc: 'Secured IDR 15M funding for a coastal economic empowerment program through UNAIR SUSTAIN ACTION 2026.'
    },
    {
      title: 'Program Innovation',
      desc: 'Merged 2 event concepts saving 70% of the budget; teaser innovation reused across 3 subsequent events.'
    }
  ];

  return (
    <section id="experience" className="bg-slate-50 dark:bg-slate-800/20 py-20">
      <div className="section-container">
        <h2 className="heading-secondary">
          <span className="text-brand-blue">03.</span> Experience & Achievements
        </h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Organizational Experience */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">Organizational Journey</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
              {experiences.map((exp, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-brand-navy bg-brand-blue text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] card !p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="flex flex-col mb-2">
                      <span className="text-brand-blue font-mono text-sm font-semibold">{exp.period}</span>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{exp.role}</h4>
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{exp.org}</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400 list-disc list-inside">
                      {exp.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Key Achievements */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">Key Achievements</h3>
            <div className="grid gap-6">
              {achievements.map((achieve, i) => (
                <div key={i} className="card group">
                  <div className="flex items-start gap-4">
                    <div className="text-brand-blue font-mono text-xl opacity-50 font-bold mt-1">
                      0{i+1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2 group-hover:text-brand-blue transition-colors">{achieve.title}</h4>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{achieve.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
