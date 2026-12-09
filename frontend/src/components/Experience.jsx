import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { GraduationCap, FolderGit2, Sparkles, BriefcaseBusiness } from 'lucide-react';
import { experience } from '../data/portfolio';

const typeIcons = {
  education: GraduationCap,
  project: FolderGit2,
  concept: Sparkles,
  work: BriefcaseBusiness,
};

export default function Experience() {
  return (
    <section id="experience" className="portfolio-section relative">
      <div className="site-container max-w-4xl">
        <SectionHeading
          eyebrow="/ Timeline & Projects"
          title="Engineering Journey &"
          accent="Key Milestones"
        />

        {/* Timeline */}
        <div className="relative pl-8 sm:pl-10">
          {/* Vertical line with gradient glow */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-brand-violet/40"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {experience.map((item, i) => {
              const Icon = typeIcons[item.type] || FolderGit2;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative"
                >
                  {/* Dot */}
                  <div className="absolute -left-8 sm:-left-10 top-4 w-5 h-5 rounded-full flex items-center justify-center bg-bg-card border border-brand-violet shadow-sm">
                    {item.current && (
                      <span className="absolute inset-0 rounded-full animate-ping opacity-60 bg-emerald-400" />
                    )}
                    <span
                      className={`w-2 h-2 rounded-full ${
                        item.current ? 'bg-emerald-400' : 'bg-brand-purple'
                      }`}
                    />
                  </div>

                  <div className="surface-card min-w-0 rounded-2xl p-5 transition-all duration-200 hover:border-brand-violet/40 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <Icon size={16} className="text-brand-purple" />
                        <h3 className="text-base font-bold text-text-main">{item.title}</h3>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-bg-secondary text-brand-lavender border border-border">
                        {item.period}
                      </span>
                    </div>

                    <p className="font-mono text-xs text-text-muted mb-2">{item.org}</p>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
