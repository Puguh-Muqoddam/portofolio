import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  const roles = [
    "Legislative & Policy Enthusiast",
    "Organizational Development Lead",
    "Student of Islamic Economics"
  ];
  
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect logic
  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const currentRole = roles[currentRoleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCurrentText(currentRole.substring(0, currentText.length + (isDeleting ? -1 : 1)));
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-400/10 dark:bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-blue font-mono mb-4 text-lg">Hello, I'm</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
            Puguh Muqoddam
          </h1>
          
          <div className="h-12 md:h-16 mb-8 flex justify-center items-center">
            <h2 className="text-2xl md:text-4xl text-slate-600 dark:text-slate-400 font-medium typing-cursor">
              {currentText}
            </h2>
          </div>

          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            Menyatukan Aspirasi, Menegakkan Demokrasi. Turning aspirations into actionable policy and measurable impact through legislative governance and community empowerment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#experience" 
              className="px-8 py-4 bg-brand-blue hover:bg-blue-600 text-white rounded-full font-medium transition-all flex items-center gap-2 group"
            >
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-transparent border-2 border-slate-200 dark:border-slate-800 hover:border-brand-blue dark:hover:border-brand-blue rounded-full font-medium transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-400">
        <a href="#about" aria-label="Scroll to About section">
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
}
