import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import {
  GraduationCap,
  Code2,
  Server,
  Layout,
  Database,
  Cpu,
  GitBranch,
  MapPin,
  Mail,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { skillOverviewCategories } from '../data/skillsData';

const categoryIcons = {
  code: Code2,
  server: Server,
  layout: Layout,
  database: Database,
  cpu: Cpu,
  git: GitBranch,
};

export default function About() {
  return (
    <section id="about" className="portfolio-section relative">
      <div className="site-container">
        <SectionHeading
          eyebrow="/ Foundation & Background"
          title="Engineering Depth &"
          accent="Core Foundation"
        />

        <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(260px,0.82fr)_minmax(0,1.55fr)] lg:gap-6">
          {/* Profile Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="surface-card flex h-full min-w-0 flex-col gap-6 p-5 text-left sm:p-6"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative">
                <img
                  src="/sujita.png"
                  alt={personalInfo.fullName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-purple shadow-md"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/suji-portrait.jpg';
                  }}
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-bg-card" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3 className="text-base font-bold leading-tight text-text-main sm:text-lg">{personalInfo.fullName}</h3>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-brand-purple/20 text-brand-purple font-semibold">
                    SUJI
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  Backend & Applied AI
                </p>
              </div>
            </div>

            <div className="space-y-5 border-t border-border pt-5">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-secondary">
                  <GraduationCap size={16} className="text-brand-purple" />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5 text-left">
                  <p className="font-mono text-[10px] uppercase leading-4 tracking-[0.14em] text-text-muted">
                    Education
                  </p>
                  <p className="text-sm font-semibold leading-5 text-text-main">B.Tech CSE</p>
                  <p className="text-xs leading-relaxed text-text-secondary">Parul University (2023 — 2026)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-bg-secondary border border-border">
                  <Server size={16} className="text-brand-violet" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                    Core Specialization
                  </p>
                  <p className="text-sm font-semibold leading-5 text-text-main">Backend Systems & Applied AI</p>
                  <p className="break-words text-xs leading-relaxed text-text-secondary">
                    FastAPI, Django, pgvector RAG, PostgreSQL, Redis
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-bg-secondary border border-border">
                  <MessageSquare size={16} className="text-emerald-400" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                    Direct Outreach
                  </p>
                  <a
                    href={personalInfo.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-words text-xs font-mono leading-relaxed text-emerald-500 hover:underline"
                  >
                    WhatsApp: {personalInfo.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-1 block break-all text-xs font-mono leading-relaxed text-text-secondary hover:text-brand-purple hover:underline"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick jump to complete skills section */}
            <div className="mt-auto border-t border-border pt-5">
              <a
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg-secondary px-3 py-2.5 text-center text-xs font-medium text-brand-purple transition-all hover:border-brand-purple/40 hover:bg-brand-purple/10"
              >
                <span>View Technical Skills</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </motion.div>

          {/* Categorized Skills Grid with Official SVG Logos */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            {skillOverviewCategories.map((cat, i) => {
              const CategoryIcon = categoryIcons[cat.icon] || Code2;
              return (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="surface-card group min-w-0 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-purple/35 sm:p-5"
                >
                  <div className="mb-4 flex min-w-0 items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-bg-secondary border border-border group-hover:scale-105 transition-transform">
                      <CategoryIcon size={16} className="text-brand-purple" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold leading-5 text-text-main">{cat.category}</h3>
                      <span className="font-mono text-[10px] text-text-muted">
                        Official Stack
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {cat.skills.map((skill) => {
                      const SkillIcon = skill.icon || Code2;
                      const brandColor = skill.brandColor || '#76618F';
                      return (
                        <span
                          key={skill.name}
                          className="group/item inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-xl border border-border/80 bg-bg-secondary px-2.5 py-1.5 font-mono text-xs leading-4 text-text-main shadow-sm transition-all hover:border-brand-violet/50 hover:bg-bg-tertiary"
                          title={`${skill.name} (Official Technology)`}
                        >
                          <SkillIcon
                            size={14}
                            style={{ color: brandColor }}
                            className="flex-shrink-0 group-hover/item:scale-110 transition-transform"
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </span>
                      );
                    })}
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
