import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { ArrowLeft, ArrowRight, Layers3, Terminal, X, ExternalLink } from 'lucide-react';
import { skillCategories, skillsList } from '../data/skillsData';
import { projects } from '../data/portfolio';

const VISIBLE_OFFSETS = [0, -1, 1, -2, 2];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredSkills = useMemo(
    () => activeCategory === 'all'
      ? skillsList
      : skillsList.filter((skill) => skill.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    setActiveIndex(0);
    setDetailsOpen(false);
  }, [activeCategory]);

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 640);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const move = (direction) => {
    setActiveIndex((current) => (current + direction + filteredSkills.length) % filteredSkills.length);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target instanceof HTMLElement && (
        event.target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
      )) return;
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredSkills.length]);

  const visibleCards = VISIBLE_OFFSETS.map((offset) => {
    const index = (activeIndex + offset + filteredSkills.length) % filteredSkills.length;
    return { skill: filteredSkills[index], index, offset };
  }).filter((item, position, items) =>
    item.skill && items.findIndex((candidate) => candidate.index === item.index) === position
  );

  const activeSkill = filteredSkills[activeIndex];
  const ActiveIcon = activeSkill?.icon;
  const relatedSkills = activeSkill
    ? skillsList.filter((skill) => skill.category === activeSkill.category && skill.name !== activeSkill.name)
    : [];
  const evidenceProjects = activeSkill
    ? projects.filter((project) => (project.tech || []).some((technology) => technology.toLowerCase() === activeSkill.name.toLowerCase()))
    : [];

  const selectSkill = (index) => {
    setActiveIndex(index);
    setDetailsOpen(true);
  };

  return (
    <section id="skills" className="portfolio-section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_38%_42%,rgba(118,97,143,0.10),transparent_58%)]" />
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="/ Tools & Technologies"
          title="Technologies I"
          accent="Work With"
          description="Explore the languages, frameworks, and tools I use while building projects and growing as an engineer."
        />

        <div className="holo-tech-console skills-vscode-shell">
          <div className="holo-console-topbar">
            <div className="holo-window-controls" aria-hidden="true"><i /><i /><i /></div>
            <div className="holo-console-title"><span>SUJI.PORTFOLIO</span> / <strong>TECH STACK</strong></div>
            <div className="holo-console-status"><span /> WORKSPACE READY</div>
          </div>
        <div className="mb-8 flex justify-start">
          <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto px-1 pb-2">
            {skillCategories.map((category) => {
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={selected}
                  className={'shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ' + (
                    selected
                      ? 'border-brand-purple/60 bg-brand-purple/15 text-text-main shadow-[0_0_18px_rgba(118,97,143,0.10)]'
                      : 'border-border bg-bg-card/70 text-text-secondary hover:border-brand-violet/60 hover:text-text-main'
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-5xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[min(78vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-violet/10 blur-3xl" />

          <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden rounded-3xl border border-border/70 bg-bg-card/35 sm:h-[460px] [perspective:1200px]">
            <motion.div
              className="relative h-full w-full touch-pan-y"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={(_, info) => {
                if (info.offset.x < -45) move(1);
                if (info.offset.x > 45) move(-1);
              }}
              role="group"
              aria-label="Interactive technology carousel. Drag or swipe to browse."
            >
              {visibleCards.map(({ skill, index, offset }) => {
                const Icon = skill.icon;
                const isActive = offset === 0;
                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    initial={false}
                    animate={{
                      x: offset * (isMobile ? 155 : 215),
                      scale: isActive ? 1 : Math.abs(offset) === 1 ? 0.88 : 0.76,
                      rotateY: offset * -13,
                      opacity: isActive ? 1 : Math.abs(offset) === 1 ? 0.76 : 0.36,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    transition={{ type: 'spring', stiffness: 230, damping: 25, mass: 0.8 }}
                    className={'absolute left-1/2 top-1/2 flex h-[310px] w-[220px] flex-col items-center rounded-3xl border p-5 text-center backdrop-blur-xl sm:h-[350px] sm:w-[260px] sm:p-6 ' + (
                      isActive
                        ? 'border-brand-purple/70 bg-bg-card shadow-[0_0_35px_rgba(118,97,143,0.16),0_0_12px_rgba(118,97,143,0.10)]'
                        : 'border-border bg-bg-card/85 shadow-xl'
                    )}
                    style={{ transformStyle: 'preserve-3d', translate: '-50% -50%' }}
                    onClick={() => selectSkill(index)}
                    onPointerMove={(event) => {
                      if (event.pointerType !== 'mouse') return;
                      const inner = event.currentTarget.querySelector('.skill-depth-inner');
                      if (!inner) return;
                      const bounds = inner.getBoundingClientRect();
                      const x = (event.clientX - bounds.left) / bounds.width;
                      const y = (event.clientY - bounds.top) / bounds.height;
                      inner.style.setProperty('--skill-tilt-x', ((0.5 - y) * 13) + 'deg');
                      inner.style.setProperty('--skill-tilt-y', ((x - 0.5) * 15) + 'deg');
                      inner.style.setProperty('--skill-pointer-x', (x * 100) + '%');
                      inner.style.setProperty('--skill-pointer-y', (y * 100) + '%');
                    }}
                    onPointerLeave={(event) => {
                      const inner = event.currentTarget.querySelector('.skill-depth-inner');
                      if (!inner) return;
                      inner.style.setProperty('--skill-tilt-x', '0deg');
                      inner.style.setProperty('--skill-tilt-y', '0deg');
                    }}
                    aria-label={'Explore ' + skill.name + ', ' + skill.categoryLabel}
                    aria-pressed={detailsOpen && isActive}
                  >
                    <div className="skill-depth-inner">
                      <div className="mb-5 flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                          {String(index + 1).padStart(2, '0')} / {String(filteredSkills.length).padStart(2, '0')}
                        </span>
                        {isActive && (
                          <span className="rounded-full border border-brand-violet/50 bg-brand-violet/15 px-2.5 py-1 text-[10px] font-semibold text-brand-lavender">
                            {detailsOpen ? 'Selected' : 'Featured'}
                          </span>
                        )}
                      </div>

                      <div
                        className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-bg-secondary/90 sm:h-24 sm:w-24"
                        style={{ boxShadow: isActive ? '0 0 28px ' + skill.brandColor + '35' : 'none' }}
                      >
                        <Icon size={isActive ? 52 : 44} style={{ color: skill.brandColor }} aria-hidden="true" />
                      </div>

                      <h3 className="mb-2 text-xl font-bold tracking-tight text-text-main sm:text-2xl">
                        {skill.name}
                      </h3>
                      <span className="mb-4 rounded-full border border-border bg-bg-secondary px-3 py-1 font-mono text-[10px] text-brand-lavender">
                        {skill.tag}
                      </span>
                      <p className="mt-auto line-clamp-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
                        {skill.tooltip}
                      </p>
                      {isActive && (
                        <div className="mt-4 h-1 w-16 overflow-hidden rounded-full bg-bg-tertiary">
                          <div className="h-full w-full rounded-full bg-brand-violet" />
                        </div>
                      )}
                      <span className="mt-3 text-[10px] font-semibold tracking-wide text-brand-purple">
                        {isActive ? 'CLICK TO EXPLORE' : 'SELECT TECHNOLOGY'}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          <div className="relative z-40 mt-5 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous technology"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-violet/50 bg-bg-card text-text-main transition hover:border-brand-purple hover:text-brand-purple hover:shadow-[0_0_18px_rgba(118,97,143,0.12)]"
            >
              <ArrowLeft size={19} />
            </button>
            <div className="min-w-[92px] text-center" aria-live="polite">
              <p className="font-mono text-xs tabular-nums text-text-secondary">
                {String(activeIndex + 1).padStart(2, '0')} <span className="text-text-muted">/</span> {String(filteredSkills.length).padStart(2, '0')}
              </p>
              <p className="mt-1 text-[10px] text-text-muted">Drag, swipe or use arrows</p>
            </div>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next technology"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-violet/50 bg-bg-card text-text-main transition hover:border-brand-purple hover:text-brand-purple hover:shadow-[0_0_18px_rgba(118,97,143,0.12)]"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

          <div className="holo-console-footer">
            <span>EXPLORER · TECHNOLOGIES</span>
            <span>INTERACTIVE 3D VIEW · PRESERVED</span>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {detailsOpen && activeSkill && (
            <motion.section
              key={activeSkill.name}
              initial={{ opacity: 0, y: 18, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 12, height: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="mx-auto mt-8 max-w-5xl overflow-hidden"
              aria-label={activeSkill.name + ' skill details'}
            >
              <div className="rounded-3xl border border-brand-purple/25 bg-white p-5 text-slate-900 shadow-[0_18px_60px_rgba(48,35,65,0.10)] sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50">
                      {ActiveIcon && <ActiveIcon size={27} style={{ color: activeSkill.brandColor }} aria-hidden="true" />}
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet-700">{activeSkill.categoryLabel}</p>
                      <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{activeSkill.name}</h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailsOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-violet-300 hover:text-violet-700"
                    aria-label="Close skill details"
                  >
                    <X size={17} />
                  </button>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">What it contributes</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{activeSkill.tooltip}</p>
                    <span className="mt-3 inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-1 font-mono text-[11px] text-violet-800">
                      {activeSkill.tag}
                    </span>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Related technologies</p>
                      {relatedSkills.length > 0 ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {relatedSkills.map((skill) => (
                            <button
                              key={skill.name}
                              type="button"
                              onClick={() => {
                                const nextIndex = filteredSkills.findIndex((item) => item.name === skill.name);
                                if (nextIndex >= 0) selectSkill(nextIndex);
                                else {
                                  const nextCategory = skillCategories.find((category) => category.id === skill.category);
                                  if (nextCategory) {
                                    setActiveCategory(nextCategory.id);
                                    setActiveIndex(skillsList.filter((item) => item.category === nextCategory.id).findIndex((item) => item.name === skill.name));
                                    setDetailsOpen(true);
                                  }
                                }
                              }}
                              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
                            >
                              {skill.name}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-2 text-sm text-slate-500">No other technologies are listed in this category.</p>
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Project evidence</p>
                    {evidenceProjects.length > 0 ? (
                      <div className="mt-3 space-y-3">
                        {evidenceProjects.map((project) => (
                          <a
                            key={project.id}
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-violet-300 hover:shadow-sm"
                          >
                            <span>
                              <span className="block text-sm font-semibold text-slate-900">{project.name}</span>
                              <span className="mt-1 block text-xs leading-relaxed text-slate-500">{project.statusLabel}</span>
                            </span>
                            <ExternalLink size={15} className="mt-0.5 shrink-0 text-slate-400 transition group-hover:text-violet-700" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        No project explicitly lists {activeSkill.name} in its published technology stack. This skill is shown in the technology list without assigning unsupported project evidence.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-3 rounded-2xl border border-border bg-bg-card/65 px-5 py-4 text-xs text-text-secondary backdrop-blur-md sm:flex-row">
          <div className="flex items-center gap-2 text-text-main">
            <Layers3 size={16} className="text-brand-purple" />
            <span className="font-semibold">{skillsList.length} technologies across {skillCategories.length - 1} categories</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-brand-lavender">
            <Terminal size={13} />
            <span>{activeSkill?.categoryLabel ?? 'Technology stack'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
