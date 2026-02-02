
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-slate-100/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/profile/800/800"
                alt="Profile"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent-light dark:bg-accent-dark rounded-3xl -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">
              Passionate about <span className="text-accent-light dark:text-accent-dark">Solving Problems</span> through Code.
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400 text-lg">
              <p>
                With over 7 years of professional experience in software engineering, I've had the privilege of working with industry leaders and innovative startups to bring complex digital visions to life.
              </p>
              <p>
                My philosophy is centered around user-centric design and clean, maintainable architecture. I believe that software should not just work, but be intuitive and performant at every touchpoint.
              </p>
              <p>
                When I'm not coding, you can find me exploring open-source projects, mentoring junior developers, or refining my skills in UI/UX design.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <p className="text-3xl font-bold text-slate-900 dark:text-white">7+</p>
                <p className="text-sm text-slate-500">Years Experience</p>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <p className="text-3xl font-bold text-slate-900 dark:text-white">100+</p>
                <p className="text-sm text-slate-500">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
