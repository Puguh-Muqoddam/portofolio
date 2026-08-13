import { motion } from 'framer-motion';
import { Scale, Users, Megaphone, CheckSquare } from 'lucide-react';

export default function Skills() {
  const competencies = [
    {
      title: 'Legislative & Governance',
      icon: <Scale className="text-brand-blue mb-4" size={32} />,
      skills: ['Policy Drafting', 'Constitutional Review', 'Parliamentary Procedure', 'Legal Research']
    },
    {
      title: 'Organizational Leadership',
      icon: <Users className="text-brand-blue mb-4" size={32} />,
      skills: ['Strategic Planning', 'Program Management', 'Team Coordination', 'Performance Monitoring']
    },
    {
      title: 'Advocacy & Public Affairs',
      icon: <Megaphone className="text-brand-blue mb-4" size={32} />,
      skills: ['Aspiration Management', 'Inter-Institutional Relations', 'Public Communication']
    },
    {
      title: 'Project Management',
      icon: <CheckSquare className="text-brand-blue mb-4" size={32} />,
      skills: ['Event Coordination', 'Budget Optimization', 'Stakeholder Engagement', 'Impact Evaluation']
    }
  ];

  const tools = [
    { name: 'Google Workspace', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'Canva', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
    { name: 'Notion', icon: 'https://cdn.worldvectorlogo.com/logos/notion-2.svg' },
    { name: 'Claude', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Claude_AI_logo.svg' },
    { name: 'Gemini', icon: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg' },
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
            <motion.div key={index} variants={itemVariants} className="card flex flex-col items-start">
              {comp.icon}
              <h3 className="text-xl font-bold mb-4">{comp.title}</h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {comp.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <h3 className="text-2xl font-bold mb-8 text-center">Tech Stack & Tools</h3>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-80"
        >
          {tools.map((tool, index) => (
            <div key={index} className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <img src={tool.icon} alt={tool.name} className="w-10 h-10 md:w-12 md:h-12 object-contain" />
              <span className="text-xs font-mono text-slate-500">{tool.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
