import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { GraduationCap, FolderGit2, Sparkles, Briefcase, ChevronDown } from 'lucide-react';
import { experience } from '../data/portfolio';

const typeIcons = {
  education: GraduationCap,
  project: FolderGit2,
  concept: Sparkles,
  work: Briefcase,
};

function getEntryDetails(item) {
  if (item.type === 'work') {
    return {
      label: 'Role scope',
      points: [
        'Marketing initiatives for a study-abroad consultancy',
        'Brand visibility',
        'Student-facing outreach',
      ],
      note: 'Campaign results and team scope are not quantified in the available record.',
    };
  }

  if (item.type === 'education') {
    return {
      label: 'Academic record',
      points: [
        'B.Tech in Computer Science and Engineering',
        'Parul University · 2023–2026',
        'Independent focus: Python backend development, data modelling, and applied AI products',
      ],
    };
  }

  if (item.title.includes('CareerOS')) {
    return {
      label: 'Implemented foundation',
      points: [
        'Python and FastAPI application foundation with dependency injection',
        'PostgreSQL data layer using SQLModel',
        'Initial Create Job and Read Jobs APIs',
        'Docker development setup',
      ],
      note: 'Resume upload, parsing, ATS scoring, AI feedback, rewriting, authentication, and billing remain roadmap items.',
    };
  }

  if (item.title === 'HabitFlow') {
    return {
      label: 'Documented product scope',
      points: [
        'Technology documented: Angular, TypeScript, Node.js, Express, MongoDB, and Socket.IO',
        'README scope includes habit streaks, groups, community activity, and leaderboards',
        'Also documents AI-coach messages and optional WhatsApp reminders',
      ],
      note: 'These are documented product capabilities; end-to-end implementation and production readiness are not independently verified.',
    };
  }

  return {
    label: 'Details',
    points: [item.description],
  };
}

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const instanceId = useId();

  const toggleEntry = (index) => {
    setExpandedIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="experience" className="portfolio-section relative">
      <div className="site-container max-w-4xl">
        <SectionHeading
          eyebrow="/ Timeline & Projects"
          title="Work, Education &"
          accent="Project Experience"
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
              const isExpanded = expandedIndex === i;
              const panelId = `${instanceId}-experience-details-${i}`;
              const isActiveProject = item.type === 'project' && item.current;
              const details = getEntryDetails(item);

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative"
                >
                  {/* Timeline marker */}
                  <div className="absolute -left-8 sm:-left-10 top-4 w-5 h-5 rounded-full flex items-center justify-center bg-bg-card border border-brand-violet shadow-sm">
                    {isActiveProject && (
                      <span className="absolute inset-0 rounded-full animate-ping opacity-50 bg-emerald-400" />
                    )}
                    <span
                      className={`relative w-2 h-2 rounded-full ${
                        isActiveProject ? 'bg-emerald-400' : 'bg-brand-purple'
                      }`}
                    />
                  </div>

                  <div
                    className={`surface-card min-w-0 overflow-hidden rounded-2xl border transition-all duration-200 ${
                      isExpanded
                        ? 'border-brand-violet/60 shadow-lg shadow-brand-violet/10'
                        : 'border-border hover:border-brand-violet/40'
                    }`}
                  >
                    <motion.button
                      type="button"
                      onClick={() => toggleEntry(i)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="w-full p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-violet sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <Icon size={16} className="shrink-0 text-brand-purple" aria-hidden="true" />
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

                      <span className="mt-4 flex items-center justify-between gap-3">
                        {isActiveProject ? (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-500">
                            Active project
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                            {item.type === 'work' ? 'Professional experience' : item.type === 'education' ? 'Education' : 'Project'}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple">
                          {isExpanded ? 'Show less' : 'View details'}
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex"
                          >
                            <ChevronDown size={15} aria-hidden="true" />
                          </motion.span>
                        </span>
                      </span>
                    </motion.button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mx-5 border-t border-border/80 sm:mx-6" />
                          <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-purple">
                              {details.label}
                            </p>
                            <ul className="space-y-2">
                              {details.points.map((point) => (
                                <li key={point} className="flex gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                                  <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-violet" aria-hidden="true" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                            {details.note && (
                              <p className="mt-4 rounded-xl bg-bg-secondary/70 px-3 py-2.5 text-[11px] leading-relaxed text-text-muted sm:text-xs">
                                {details.note}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
