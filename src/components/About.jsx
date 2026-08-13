import { motion } from 'framer-motion';
import { Target, Users, BookOpen, MapPin } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Legislative Approval Rate', value: '100%' },
    { label: 'Funding Secured', value: 'IDR 15M' },
    { label: 'Interns Managed', value: '15+' },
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
            className="space-y-6 text-lg text-slate-600 dark:text-slate-400"
          >
            <p>
              I'm an <strong className="text-slate-900 dark:text-white">Islamic Economics</strong> student at <strong className="text-slate-900 dark:text-white">Universitas Airlangga</strong>. I thrive at the intersection of legislative governance, organizational leadership, and community empowerment.
            </p>
            
            <ul className="space-y-4 pt-4">
              <li className="flex items-start gap-3">
                <Target className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Currently leading</strong> the Legislation Department at BLM FEB UNAIR, driving policy drafting and constitutional reform.</span>
              </li>
              <li className="flex items-start gap-3">
                <BookOpen className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Learning</strong> advanced legislative research methods, public policy analysis, and sustainable development frameworks.</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="text-brand-blue mt-1 shrink-0" size={20} />
                <span><strong className="text-slate-900 dark:text-white">Looking to collaborate</strong> on civic engagement, youth policy advocacy, and open governance.</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-blue mt-1 shrink-0" size={20} />
                <span>Based in Bangkalan, East Java, Indonesia.</span>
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
                className={`card text-center ${index === 0 ? 'sm:col-span-2' : ''}`}
              >
                <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
