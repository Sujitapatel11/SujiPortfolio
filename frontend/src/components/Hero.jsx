import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 0.7, 0.25, 1] },
  }),
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || personalInfo.roles.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveRoleIndex((index) => (index + 1) % personalInfo.roles.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section id="home" className="portfolio-section relative min-h-[92vh] overflow-hidden pt-28 pb-16">
      <div className="hero-hanging-pull" aria-hidden="true" />
      <div className="site-container relative z-10">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-7 text-center">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="flex items-center gap-2 text-sm sm:text-base font-medium text-text-secondary">
            <span className="h-2 w-2 rounded-full bg-text-muted" />
            Backend &amp; Applied AI Engineer
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.08}
            className="w-full space-y-3">
            <h1 className="hero-headline text-4xl font-extrabold leading-[1.08] tracking-tight text-text-main sm:text-5xl lg:text-6xl">
              Hi, I'm {personalInfo.fullName}.
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-text-secondary sm:text-xl">
              {personalInfo.headline}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.18}
            className="hero-role-card-wrap" aria-label="Professional roles">
            <div className="hero-role-spirals" aria-hidden="true">
              {Array.from({ length: 11 }, (_, index) => <span key={index} />)}
            </div>
            <div className="hero-role-paper">
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={personalInfo.roles[activeRoleIndex]}
                  className="hero-role-page"
                  aria-live="polite"
                  aria-atomic="true"
                  initial={false}
                  animate={{ rotateX: 0, y: 0, zIndex: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { rotateX: -178, y: -2, zIndex: 4 }}
                  transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.45, 0.02, 0.2, 1] }}
                  style={{ transformOrigin: '50% 0%', transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                >
                  <span className="hero-role-page-title">{personalInfo.roles[activeRoleIndex]}</span>
                </motion.div>
              </AnimatePresence>
              <span className="hero-role-counter">
                {String(activeRoleIndex + 1).padStart(2, '0')} / {String(personalInfo.roles.length).padStart(2, '0')}
              </span>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.28}
            className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a href="#contact" className="btn-primary inline-flex items-center gap-3">
              Hire me <ArrowRight size={16} />
            </a>
            <a href="#projects" onClick={(event) => {
              event.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
            }} className="btn-ghost inline-flex items-center gap-2">
              See my work
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.34}
            className="flex items-center justify-center gap-2">
            <a href={personalInfo.resume} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-text-secondary transition-colors hover:border-brand-purple/50 hover:text-text-main">
              <Download size={14} /> Resume PDF
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              aria-label="GitHub Profile" className="rounded-full border border-border p-2 text-text-secondary hover:text-text-main">
              <Github size={15} />
            </a>
            {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn Profile" className="rounded-full border border-border p-2 text-text-secondary hover:text-text-main">
              <Linkedin size={15} />
            </a>}
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.42}
            className="hero-universe-stage mt-3 w-full">
            <div className="hero-universe-orbit hero-universe-orbit-outer" aria-hidden="true" />
            <div className="hero-universe-orbit hero-universe-orbit-inner" aria-hidden="true" />
            <div className="hero-universe-core">
              <div className="hero-reference-portrait w-full">
                <div className="puzzle-portrait" role="img" aria-label="Sujita Patel portrait assembling from puzzle pieces">
                  <img className="sr-only" src="/assets/suji-portrait-transparent.webp" alt="Portrait of Sujita Patel" />
                  <div className="puzzle-portrait-grid" aria-hidden="true">
                    {Array.from({ length: 16 }, (_, index) => {
                      const row = Math.floor(index / 4);
                      const column = index % 4;
                      const scatterX = ((index * 37) % 7 - 3) * 34;
                      const scatterY = ((index * 19) % 7 - 3) * 28;
                      const rotation = ((index * 13) % 9 - 4) * 9;
                      return (
                        <span key={index} className="puzzle-portrait-piece"
                          style={{
                            backgroundPosition: `${column * 100 / 3}% ${row * 100 / 3}%`,
                            '--piece-x': `${scatterX}px`,
                            '--piece-y': `${scatterY}px`,
                            '--piece-rotate': `${rotation}deg`,
                            '--piece-delay': `${index * 55}ms`,
                          }} />
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="hero-universe-nameplate">
                <span>SUJITA PATEL</span>
                <small>BACKEND · APPLIED AI</small>
              </div>
            </div>
            <div className="hero-orbit-planets" aria-label="Explore projects">
              {projects.slice(0, 5).map((project, index) => {
                const angle = (360 / Math.min(projects.length, 5)) * index;
                return (
                  <a key={project.id} href="#projects" className="hero-orbit-planet"
                    style={{ '--planet-angle': `${angle}deg` }}
                    aria-label={`Explore ${project.name} project`}>
                    <span>{project.number || String(index + 1).padStart(2, '0')}</span>
                    <small>{project.name}</small>
                  </a>
                );
              })}
            </div>
            <p className="hero-universe-caption">A PERSONAL UNIVERSE · SELECT A PLANET TO EXPLORE</p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
            className="max-w-2xl space-y-3 text-center">
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{personalInfo.description}</p>
            <p className="text-sm leading-relaxed text-text-secondary">
              <span className="font-semibold text-text-main">Engineering focus:</span>{' '}
              Python APIs, PostgreSQL data modelling, authentication boundaries, and practical AI integrations.
            </p>
            <p className="pt-1 text-xs font-mono text-text-secondary">{personalInfo.availability}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
