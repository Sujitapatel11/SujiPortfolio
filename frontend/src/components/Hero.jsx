import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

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
    }, 3000);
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
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={personalInfo.roles[activeRoleIndex]} className="hero-role-title"
                  initial={reduceMotion ? false : { opacity: 0, y: 10, rotateX: -6 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8, rotateX: 5 }}
                  transition={{ duration: reduceMotion ? 0 : 0.36 }}>
                  {personalInfo.roles[activeRoleIndex]}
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
            className="hero-reference-portrait mt-3 w-full max-w-[560px]">
            <div className="relative overflow-hidden rounded-2xl border border-border-accent bg-bg-secondary p-1.5 shadow-xl">
              <img src="/assets/suji-portrait.jpg"
                alt="Sujita Patel — Software Engineer & Applied AI"
                className="block h-auto max-h-[560px] min-h-[360px] w-full rounded-xl object-cover object-top sm:min-h-[440px]"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = '/sujita.png';
                }} />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-border/80 bg-bg-card/90 p-3 text-left backdrop-blur-md">
                <div>
                  <p className="text-sm font-bold text-text-main">{personalInfo.fullName}</p>
                  <p className="font-mono text-[11px] text-brand-lavender">B.Tech CSE · Parul University</p>
                </div>
                <span className="rounded-full border border-brand-purple/40 bg-brand-purple/20 px-2 py-1 font-mono text-[10px] font-semibold text-brand-purple">SUJI</span>
              </div>
            </div>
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
