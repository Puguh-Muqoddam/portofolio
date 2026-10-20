import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-brand-blue font-mono mb-4 text-sm font-semibold tracking-wider">05. What's Next?</p>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 text-slate-900 dark:text-white">Get In Touch</h2>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always keen to collaborate on high-impact projects — whether building scalable digital systems, modernizing organizational workflows, or advancing youth policy and community empowerment. Feel free to connect!
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-20">
            <a 
              href="mailto:puguhmuqoddam151@gmail.com"
              className="px-8 py-4 bg-brand-blue hover:bg-blue-600 text-white rounded-full font-medium transition-all flex items-center gap-2 group w-full sm:w-auto justify-center shadow-lg shadow-brand-blue/20"
            >
              <Mail size={20} />
              Say Hello
            </a>
            
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/puguhmuqoddam" 
                target="_blank" 
                rel="noreferrer"
                className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-blue rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a 
                href="https://github.com/Puguh-Muqoddam" 
                target="_blank" 
                rel="noreferrer"
                className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-blue rounded-full transition-colors"
                aria-label="GitHub"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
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
        </motion.div>
      </div>

      <footer className="absolute bottom-0 w-full text-center py-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col items-center gap-2">
          <p className="font-mono text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Puguh Muqoddam. All rights reserved.
          </p>
          <p className="italic text-slate-400 text-sm flex items-center gap-2">
            ✨ "Menyatukan Aspirasi, Mengakselerasi Digitalisasi, Menegakkan Demokrasi" ✨
          </p>
        </div>
      </footer>
    </section>
  );
}
