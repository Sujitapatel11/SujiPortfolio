import React, { useEffect, useRef, useState } from 'react';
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
  const [portraitReveal, setPortraitReveal] = useState(0);
  const portraitFrameRef = useRef(null);
  const pullDragRef = useRef(null);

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
            className="hero-reference-portrait mt-3 w-full max-w-[560px]">
            <div ref={portraitFrameRef} className="portrait-reveal-frame relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border-accent bg-bg-secondary shadow-xl">
              <img src="/assets/suji-portrait.jpg"
                alt="Sujita Patel portrait in black and white"
                className="portrait-reveal-image portrait-reveal-base"
                draggable="false"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = '/sujita.png';
                }} />
              <img src="/assets/suji-portrait.jpg"
                alt=""
                aria-hidden="true"
                className="portrait-reveal-image portrait-reveal-colour"
                draggable="false"
                style={{ clipPath: `inset(0 0 ${100 - portraitReveal * 100}% 0)` }}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = '/sujita.png';
                }} />
              <div className="portrait-pull-track" style={{ height: `${8 + portraitReveal * 78}%` }} aria-hidden="true" />
              <button
                type="button"
                className="portrait-pull-handle"
                style={{ top: `${8 + portraitReveal * 78}%` }}
                aria-label="Pull down to reveal the colour portrait"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(portraitReveal * 100)}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.currentTarget.setPointerCapture(event.pointerId);
                  pullDragRef.current = { startY: event.clientY, startProgress: portraitReveal };
                }}
                onPointerMove={(event) => {
                  if (!pullDragRef.current || !portraitFrameRef.current) return;
                  const height = portraitFrameRef.current.getBoundingClientRect().height;
                  const delta = (event.clientY - pullDragRef.current.startY) / height;
                  setPortraitReveal(Math.max(0, Math.min(1, pullDragRef.current.startProgress + delta)));
                }}
                onPointerUp={() => { pullDragRef.current = null; }}
                onPointerCancel={() => { pullDragRef.current = null; }}
                onLostPointerCapture={() => { pullDragRef.current = null; }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    setPortraitReveal((value) => Math.min(1, value + 0.1));
                  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                    event.preventDefault();
                    setPortraitReveal((value) => Math.max(0, value - 0.1));
                  } else if (event.key === 'Home') {
                    event.preventDefault();
                    setPortraitReveal(0);
                  } else if (event.key === 'End' || event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setPortraitReveal((value) => value >= 0.5 ? 0 : 1);
                  }
                }}
              >
                <span className="portrait-pull-knob" aria-hidden="true" />
                <span className="portrait-pull-label">PULL</span>
                <span className="portrait-pull-arrow" aria-hidden="true">↓</span>
              </button>
              <div className="portrait-reveal-hint" aria-live="polite">
                {portraitReveal >= 0.98 ? 'COLOUR REVEALED' : 'DRAG DOWN TO REVEAL COLOUR'}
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
