import React, { lazy, Suspense, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Terminal,
  Sparkles,
  Download,
  Server,
  Cpu,
  Layers,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import WorkspaceScene from './WorkspaceScene';

const HeroOrbitScene = lazy(() => import('./HeroOrbitScene'));
import { personalInfo } from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, delay, ease: [0.22, 0.7, 0.25, 1] },
  }),
};

const headlineWord = {
  hidden: { opacity: 0, y: 18, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: [0.22, 0.7, 0.25, 1] },
  },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState('portrait'); // 'portrait' | 'workspace'
  const [portraitReveal, setPortraitReveal] = useState(0);
  const ribbonDrag = useRef(null);
  const ribbonDidDrag = useRef(false);
  const portraitTravel = 360;

  const handleRibbonPointerDown = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    ribbonDrag.current = { startY: event.clientY, startProgress: portraitReveal };
    ribbonDidDrag.current = false;
  };

  const handleRibbonPointerMove = (event) => {
    if (!ribbonDrag.current) return;
    const delta = event.clientY - ribbonDrag.current.startY;
    if (Math.abs(delta) > 4) ribbonDidDrag.current = true;
    const next = Math.max(0, Math.min(1, ribbonDrag.current.startProgress + delta / portraitTravel));
    setPortraitReveal(next);
  };

  const handleRibbonPointerUp = () => {
    if (!ribbonDrag.current) return;
    const wasDragged = ribbonDidDrag.current;
    ribbonDrag.current = null;
    setPortraitReveal((progress) => {
      if (!wasDragged) return progress >= 0.5 ? 0 : 1;
      return progress >= 0.42 ? 1 : 0;
    });
  };
  const tabsId = useId();
  const portraitTabId = `${tabsId}-portrait-tab`;
  const workspaceTabId = `${tabsId}-workspace-tab`;
  const portraitPanelId = `${tabsId}-portrait-panel`;
  const workspacePanelId = `${tabsId}-workspace-panel`;
  const portraitTabRef = useRef(null);
  const workspaceTabRef = useRef(null);

  const focusTab = (nextMode) => {
    setViewMode(nextMode);
    (nextMode === 'portrait' ? portraitTabRef : workspaceTabRef).current?.focus();
  };

  const handleTabKeyDown = (event) => {
    let nextMode = null;

    if (event.key === 'ArrowRight') nextMode = viewMode === 'portrait' ? 'workspace' : 'portrait';
    if (event.key === 'ArrowLeft') nextMode = viewMode === 'portrait' ? 'workspace' : 'portrait';
    if (event.key === 'Home') nextMode = 'portrait';
    if (event.key === 'End') nextMode = 'workspace';

    if (nextMode) {
      event.preventDefault();
      focusTab(nextMode);
    }
  };

  return (
    <section
      id="home"
      className="portfolio-section relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16"
    >
      <div className="site-container relative z-10">
        <div className="flex flex-col gap-8 lg:gap-10 items-center">
          {/* Supporting introduction follows the portrait and identity. */}
          <div className="order-2 w-full max-w-4xl flex flex-col gap-6 text-center items-center">
            {/* Terminal greeting badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-secondary/90 border border-brand-violet/30 w-fit font-mono text-xs text-brand-purple shadow-sm"
            >
              <Terminal size={13} className="text-brand-violet" />
              <span>{personalInfo.greeting}</span>
              <span className="w-1.5 h-3.5 bg-brand-purple animate-blink" />
            </motion.div>

            {/* Brand Title & Hero Headline */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-brand-violet font-semibold">
                  // {personalInfo.brand} ARCHITECTURE
                </span>
                <span className="h-px w-12 bg-border-accent" />
              </div>
              <motion.h1
                aria-label={personalInfo.headline}
                variants={{
                  hidden: {},
                  visible: { transition: { delayChildren: 0.16, staggerChildren: 0.055 } },
                }}
                initial="hidden"
                animate="visible"
                className="hero-headline text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight text-text-main"
              >
                {personalInfo.headline.split(/\s+/).map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    variants={headlineWord}
                    className="inline-block"
                    style={{ marginRight: index === personalInfo.headline.split(/\s+/).length - 1 ? 0 : '0.22em' }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>
            </motion.div>

            {/* Technical Role Chips */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="flex flex-wrap gap-2"
            >
              {personalInfo.roles.map((role, index) => (
                <motion.span
                  key={role}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.32 + index * 0.07, ease: [0.22, 0.7, 0.25, 1] }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-text-secondary bg-bg-secondary/70 border border-border hover:border-brand-purple/40 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                  {role}
                </motion.span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-xl"
            >
              {personalInfo.description}
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.49}
              className="max-w-xl border-l-2 border-brand-purple/50 pl-4 text-sm leading-relaxed text-text-secondary"
            >
              <span className="font-semibold text-text-main">Engineering focus:</span>{' '}
              Python APIs, PostgreSQL data modelling, authentication boundaries, and practical AI integrations.
            </motion.p>

            {/* Recruiter-first actions */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.6}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                View engineering work
                <ArrowRight size={15} />
              </a>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2"
              >
                Resume PDF
                <Download size={15} />
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-bg-card border border-border text-text-secondary hover:text-text-main hover:border-brand-purple/50 transition-colors"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <Github size={16} />
                </a>
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-bg-card border border-border text-text-secondary hover:text-text-main hover:border-brand-purple/50 transition-colors"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn Profile"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
              </div>
            </motion.div>

            {/* Verified Availability Indicator */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="flex items-center gap-2 pt-1 text-xs font-mono text-text-secondary"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-text-main font-semibold">{personalInfo.availability}</span>
              <span className="text-text-muted">&#8212; Full-Stack & Applied AI</span>
            </motion.div>
          </div>

          {/* Portrait is the first and primary element in the hero. */}
          <div className="order-1 relative w-full max-w-[560px]">
            {/* Main Visual Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative hero-depth-stage"
              style={{ perspective: 1100, transformStyle: 'preserve-3d' }}
              onPointerMove={(event) => {
                if (event.pointerType !== 'mouse') return;
                const stage = event.currentTarget;
                const bounds = stage.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width;
                const y = (event.clientY - bounds.top) / bounds.height;
                stage.style.setProperty('--hero-parallax-x', `${(x - 0.5) * 14}px`);
                stage.style.setProperty('--hero-parallax-y', `${(y - 0.5) * 14}px`);
                stage.style.setProperty('--hero-light-x', `${(x - 0.5) * 9}px`);
                stage.style.setProperty('--hero-light-y', `${(y - 0.5) * 9}px`);
                stage.style.setProperty('--hero-orbit-x', `${(x - 0.5) * 12}px`);
                stage.style.setProperty('--hero-orbit-y', `${(y - 0.5) * 12}px`);
                const frame = stage.querySelector('.hero-depth-frame');
                if (!frame) return;
                frame.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 11}deg) translateZ(12px)`;
              }}
              onPointerLeave={(event) => {
                const stage = event.currentTarget;
                const frame = stage.querySelector('.hero-depth-frame');
                if (frame) frame.style.transform = '';
                stage.style.removeProperty('--hero-parallax-x');
                stage.style.removeProperty('--hero-parallax-y');
                stage.style.removeProperty('--hero-light-x');
                stage.style.removeProperty('--hero-light-y');
                stage.style.removeProperty('--hero-orbit-x');
                stage.style.removeProperty('--hero-orbit-y');
              }}
            >
              {/* Quiet 3D backplate gives the hero visual a little physical depth. */}
              <div className="hero-depth-backplate" aria-hidden="true" />

              {/* Small, slow-moving plum glass cube — decorative, not a WebGL canvas. */}
              <div className="hero-depth-cube hidden sm:block" aria-hidden="true">
                <span className="hero-cube-face hero-cube-front" />
                <span className="hero-cube-face hero-cube-back" />
                <span className="hero-cube-face hero-cube-right" />
                <span className="hero-cube-face hero-cube-left" />
                <span className="hero-cube-face hero-cube-top" />
                <span className="hero-cube-face hero-cube-bottom" />
              </div>

              {/* Lightweight WebGL accent; hidden on small screens and decorative only. */}
              <div className="hero-orbit-anchor" aria-hidden="true">
                <Suspense fallback={<div className="hero-orbit-fallback"><span /><i /></div>}>
                  <HeroOrbitScene />
                </Suspense>
              </div>

              {/* Floating Status Card 1: Top Left */}
              <div className="absolute -top-5 -left-6 z-20 hidden max-w-[210px] items-center gap-3 rounded-2xl border border-brand-violet/30 bg-bg-card/95 p-3 shadow-lg backdrop-blur-md sm:flex animate-float">
                <div className="w-9 h-9 rounded-xl bg-brand-violet/20 border border-brand-violet/40 flex items-center justify-center text-brand-lavender flex-shrink-0">
                  <Server size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-brand-purple font-semibold uppercase tracking-wider">
                    Core Backend
                  </p>
                  <p className="text-xs font-bold text-text-main">FastAPI & PostgreSQL</p>
                  <p className="font-mono text-[9px] text-emerald-400 flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    Backend project
                  </p>
                </div>
              </div>

              {/* Floating Status Card 2: Bottom Right */}
              <div className="absolute -bottom-5 -right-6 z-20 hidden max-w-[220px] items-center gap-3 rounded-2xl border border-brand-purple/30 bg-bg-card/95 p-3 shadow-lg backdrop-blur-md sm:flex animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-brand-purple/20 border border-brand-purple/40 flex items-center justify-center text-brand-purple flex-shrink-0">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-brand-violet font-semibold uppercase tracking-wider">
                    Applied AI Agent
                  </p>
                  <p className="text-xs font-bold text-text-main">pgvector RAG Intake</p>
                  <p className="font-mono text-[9px] text-text-muted flex items-center gap-1 mt-0.5">
                    <CheckCircle2 size={10} className="text-emerald-400" />
                    AI-assisted intake
                  </p>
                </div>
              </div>

              {/* Fixed reveal window clips the portrait until its ribbon is pulled down. */}
              <div className="hero-reveal-window">
                <div className="hero-reveal-clip">
              <motion.div
                className="hero-reveal-frame hero-depth-frame relative rounded-3xl border border-border-accent bg-brand-violet/10 p-1.5 shadow-xl"
                initial={shouldReduceMotion ? false : { y: '-100%' }}
                animate={{ y: shouldReduceMotion || viewMode === 'workspace' ? '0%' : `${-100 + portraitReveal * 100}%` }}
                transition={shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 115, damping: 22, mass: 0.9 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="relative rounded-[22px] overflow-hidden bg-bg-secondary">
                  <div
                    id={portraitPanelId}
                    role="tabpanel"
                    aria-labelledby={portraitTabId}
                    tabIndex={0}
                    className={`w-full min-h-[360px] sm:min-h-[440px] items-center justify-center ${
                      viewMode === 'portrait' ? 'flex' : 'hidden'
                    }`}
                  >
                    <div className="relative w-full h-full min-h-[360px] sm:min-h-[440px] flex flex-col items-center justify-center p-4">
                      {/* Ambient developer glow behind portrait */}
                      <div className="absolute inset-0 bg-brand-violet/5 pointer-events-none" />
                      <img
                        src="/assets/suji-portrait.jpg"
                        alt="Sujita Patel — Software Engineer & Applied AI"
                        className="w-full max-h-[420px] object-cover rounded-2xl shadow-lg border border-border"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/sujita.png';
                        }}
                      />
                      <div className="absolute bottom-6 left-6 right-6 p-3 rounded-xl bg-bg-card/90 border border-border/80 backdrop-blur-md flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-text-main">{personalInfo.fullName}</p>
                          <p className="font-mono text-[11px] text-brand-lavender">B.Tech CSE &#8226; Parul University</p>
                        </div>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-brand-purple/20 text-brand-purple border border-brand-purple/40 font-semibold">
                          SUJI
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    id={workspacePanelId}
                    role="tabpanel"
                    aria-labelledby={workspaceTabId}
                    tabIndex={0}
                    className={`w-full min-h-[360px] sm:min-h-[440px] items-center justify-center ${
                      viewMode === 'workspace' ? 'flex' : 'hidden'
                    }`}
                  >
                    <WorkspaceScene />
                  </div>
                </div>
              </motion.div>
                </div>
              {viewMode === 'portrait' && <button
                type="button"
                className="hero-pull-ribbon"
                aria-label={portraitReveal >= 0.5 ? "Pull ribbon up to hide portrait" : "Pull ribbon down to reveal portrait"}
                aria-expanded={portraitReveal >= 0.5}
                onPointerDown={handleRibbonPointerDown}
                onPointerMove={handleRibbonPointerMove}
                onPointerUp={handleRibbonPointerUp}
                onPointerCancel={handleRibbonPointerUp}
                onClick={(event) => {
                  if (event.detail !== 0) return;
                  setPortraitReveal((progress) => progress >= 0.5 ? 0 : 1);
                }}
              >
                <span className="hero-pull-ribbon-tail" aria-hidden="true" />
                <span className="hero-pull-ribbon-label">{portraitReveal >= 0.5 ? 'PULL UP' : 'PULL DOWN'}</span>
                <span className="hero-pull-ribbon-arrow" aria-hidden="true">{portraitReveal >= 0.5 ? '↑' : '↓'}</span>
              </button>}
              </div>
            {/* View Switcher: Portrait vs Workspace */}
            <div className="flex items-center justify-end mb-2.5">
              <div
                role="tablist"
                aria-label="Hero visual"
                aria-orientation="horizontal"
                onKeyDown={handleTabKeyDown}
                className="inline-flex items-center p-1 rounded-xl bg-bg-secondary/90 border border-border text-xs font-mono"
              >
                <button
                  ref={portraitTabRef}
                  id={portraitTabId}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'portrait'}
                  aria-controls={portraitPanelId}
                  tabIndex={viewMode === 'portrait' ? 0 : -1}
                  onClick={() => setViewMode('portrait')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    viewMode === 'portrait'
                      ? 'bg-brand-violet text-white font-medium shadow-sm'
                      : 'text-text-secondary hover:text-text-main'
                  }`}
                >
                  Developer Portrait
                </button>
                <button
                  ref={workspaceTabRef}
                  id={workspaceTabId}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'workspace'}
                  aria-controls={workspacePanelId}
                  tabIndex={viewMode === 'workspace' ? 0 : -1}
                  onClick={() => setViewMode('workspace')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    viewMode === 'workspace'
                      ? 'bg-brand-violet text-white font-medium shadow-sm'
                      : 'text-text-secondary hover:text-text-main'
                  }`}
                >
                  2D Workspace
                </button>
              </div>
            </div>


              <div className="mt-6 text-center space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-violet">Hello, I’m</p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-main">{personalInfo.fullName}</h1>
                <p className="text-base sm:text-xl font-semibold text-text-secondary">Backend Engineer · Applied AI Engineer</p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  {personalInfo.roles.map((role) => (
                    <span key={role} className="rounded-full border border-border bg-bg-secondary/80 px-3 py-1.5 text-xs font-mono text-text-secondary">{role}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
