
import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-accent-light/10 dark:bg-accent-dark/5 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/5 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark mb-6">
            Available for New Opportunities
          </span>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
            Building Digital Experiences with <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-purple-600 dark:from-accent-dark dark:to-purple-400">Precision.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            I'm <span className="text-slate-900 dark:text-white font-semibold">Alex Rivera</span>, a Senior Fullstack Developer specialized in crafting high-performance web applications that bridge functionality with aesthetic excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold hover:bg-accent-light dark:hover:bg-accent-dark transition-all group"
            >
              View My Work
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-slate-900 dark:bg-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-slate-800 hover:border-accent-light dark:hover:border-accent-dark transition-all"
            >
              <FileText className="mr-2" size={20} />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
