import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ChevronDown, Github, Layers, Lock, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';
import SoulCarePreview from './previews/SoulCarePreview';
import ResumeRoastPreview from './previews/ResumeRoastPreview';
import HabitFlowPreview from './previews/HabitFlowPreview';
import UrmiNexusPreview from './previews/UrmiNexusPreview';
import SujiPortfolioPreview from './previews/SujiPortfolioPreview';
import LiveFramePreview from './previews/LiveFramePreview';

const previews = {
  soulcare: SoulCarePreview,
  urminexus: UrmiNexusPreview,
  sujiportfolio: SujiPortfolioPreview,
  resumeroast: ResumeRoastPreview,
  careeros: ResumeRoastPreview,
  habitflow: HabitFlowPreview,
};

const filters = [
  { id: 'all', label: 'All work' },
  { id: 'social', label: 'Social & Creator' },
  { id: 'education', label: 'Education SaaS' },
  { id: 'engineering', label: 'Engineering' },
];

function ProjectSlide({ project, index, total, reducedMotion }) {
  const [expanded, setExpanded] = useState(false);
  const [showLive, setShowLive] = useState(false);
  const Preview = previews[project.id];
  const featureGroups = project.featureGroups || [
    { title: 'Project notes', status: 'implemented', items: project.features || [] },
  ];
  const statusTone = project.status === 'in-development'
    ? 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400'
    : project.status === 'live-preview'
      ? 'border-brand-purple/30 bg-brand-purple/10 text-brand-purple'
      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={reducedMotion ? false : { opacity: 0, y: 64, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reducedMotion ? 0 : 0.72, ease: [0.2, 0.75, 0.25, 1] }}
      className="project-showcase-slide relative flex min-h-[82svh] scroll-mt-24 items-center py-12 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute left-[5%] top-[18%] -z-10 h-48 w-48 rounded-full border border-brand-purple/10" />
      <div className="pointer-events-none absolute bottom-[12%] right-[8%] -z-10 h-32 w-32 rounded-full border border-brand-purple/10" />

      <div className="grid w-full items-center gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,.85fr)] lg:gap-14">
        <motion.div
          className="project-showcase-visual relative min-w-0"
          style={{ transformStyle: 'preserve-3d', perspective: 1400 }}
          whileHover={reducedMotion ? undefined : { y: -5, rotateY: -2, rotateX: 1.2 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        >
          <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(118,97,143,0.15),transparent_68%)] blur-2xl" />
          <div className="project-showcase-frame relative rounded-[1.35rem] border border-white/15 bg-white/[0.035] p-2 shadow-[0_35px_90px_rgba(15,10,25,0.24)] backdrop-blur-[2px] sm:rounded-[1.8rem] sm:p-3">
            <div className="mb-2 flex items-center justify-between gap-3 px-2 py-1.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="truncate font-mono text-[9px] uppercase tracking-[.16em] text-text-muted sm:text-[10px]">
                {project.name} / product window
              </span>
              <span className="font-mono text-[9px] text-text-muted">{project.number}—{String(total).padStart(2, '0')}</span>
            </div>
            <div className="project-showcase-screen overflow-hidden rounded-xl border border-border/70 bg-bg-card shadow-inner sm:rounded-2xl">
              {showLive ? (
                <LiveFramePreview url={project.liveDemo} title={project.name} isVisible={showLive} />
              ) : Preview ? (
                <Preview isVisible={!showLive} />
              ) : (
                <div className="flex min-h-[320px] items-center justify-center p-8 text-center text-sm text-text-muted">
                  A visual preview is not available for this project yet.
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3">
              <span className="font-mono text-[9px] uppercase tracking-[.14em] text-text-muted">Interactive project preview</span>
              <div className="flex items-center gap-2">
                {project.liveDemo && (
                  <button type="button" onClick={() => setShowLive((value) => !value)}
                    aria-pressed={showLive}
                    className="rounded-full border border-border bg-bg-card/80 px-3 py-1.5 text-[10px] font-semibold text-text-secondary transition hover:border-brand-purple/50 hover:text-text-main">
                    {showLive ? 'Show overview' : 'Load live view'}
                  </button>
                )}
                <span className="inline-flex items-center gap-1 text-[10px] text-brand-purple"><Sparkles size={11} /> 3D scene</span>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-5 -right-2 -z-10 h-20 w-3/4 rounded-full bg-brand-purple/10 blur-2xl" />
        </motion.div>

        <div className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold tracking-[.18em] text-brand-purple">PROJECT {project.number}</span>
            <span className="rounded-full border border-border bg-bg-card/55 px-3 py-1 text-[10px] text-text-secondary">{project.category}</span>
            <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${statusTone}`}>{project.statusLabel || project.status}</span>
          </div>

          <h3 className="text-3xl font-extrabold leading-[1.04] tracking-tight text-text-main sm:text-4xl lg:text-5xl">
            {project.name}
          </h3>
          <p className="mt-3 text-xs font-medium uppercase tracking-[.1em] text-text-muted">{project.contextLabel || 'Independent project'}</p>
          {project.repositoryName && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-card/50 px-2 py-1 font-mono text-[10px] text-text-secondary">
              <Github size={10} /> {project.repositoryName}
            </p>
          )}

          <p className="mt-6 max-w-xl text-sm leading-7 text-text-secondary sm:text-[15px]">{project.description}</p>

          {project.caseStudy && (
            <div className="mt-5 grid gap-4 border-l-2 border-brand-purple/35 pl-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <p className="mb-1.5 font-mono text-[9px] font-semibold uppercase tracking-[.15em] text-brand-purple">Problem</p>
                <p className="text-xs leading-relaxed text-text-secondary">{project.caseStudy.problem}</p>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[9px] font-semibold uppercase tracking-[.15em] text-brand-purple">Engineering decision</p>
                <p className="text-xs leading-relaxed text-text-secondary">{project.caseStudy.decision}</p>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <span key={technology} className="tech-badge rounded-full px-3 py-1.5">{technology}</span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center gap-2 px-4 py-2.5 text-xs"
              title={project.isPrivateRepo ? 'Repository access is restricted' : 'View source on GitHub'}>
              <Github size={14} /> {project.isPrivateRepo ? 'Private source' : 'View source'}
            </a>
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs">
                Visit live project <ArrowUpRight size={14} />
              </a>
            )}
            {project.isPrivateRepo && <span className="inline-flex items-center gap-1 text-[10px] text-text-muted"><Lock size={11} /> Private repository</span>}
          </div>

          <button type="button" onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-5 inline-flex items-center gap-2 rounded-lg py-2 text-xs font-semibold text-brand-purple transition hover:text-text-main">
            {expanded ? 'Hide implementation scope' : 'Explore implementation scope'}
            <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .24 }}
                className="overflow-hidden">
                <div className="mt-2 space-y-4 border-t border-border/70 pt-4">
                  {featureGroups.map((group) => (
                    <div key={group.title}>
                      <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.12em] text-text-muted">
                        <Layers size={12} className="text-brand-purple" /> {group.title}
                      </p>
                      <ul className="space-y-2">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary">
                            <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-purple/80" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex items-center gap-2 font-mono text-[10px] text-text-muted">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-12 bg-border" />
            <span>{String(total).padStart(2, '0')} PROJECTS</span>
            {index < total - 1 && <span className="ml-auto inline-flex items-center gap-1 text-brand-purple"><ArrowDown size={12} /> Scroll for next</span>}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const reducedMotion = useReducedMotion();
  const filteredProjects = useMemo(
    () => projects.filter((project) => filter === 'all' || project.group === filter),
    [filter]
  );
  const selectedProject = filteredProjects.find((project) => project.id === selectedProjectId);

  return (
    <section id="projects" className="project-showcase-section portfolio-section relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_18%,rgba(118,97,143,0.075),transparent_48%),radial-gradient(ellipse_at_84%_72%,rgba(168,149,184,0.065),transparent_44%)]" />
      <div className="site-container">
        <div className="pt-3">
          <SectionHeading
            eyebrow="/ Selected work"
            title="Built to be explored"
            accent="& engineered"
            description="Scroll through selected products, inspect the interactive previews, and explore the engineering decisions behind each build. Scope and release status stay explicit."
          />
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
            {filters.map((item) => {
              const selected = filter === item.id;
              return (
                <button key={item.id} type="button" onClick={() => { setFilter(item.id); setSelectedProjectId(null); }}
                  aria-pressed={selected}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${selected ? 'border-brand-purple/45 bg-brand-purple/12 text-text-main' : 'border-border bg-bg-card/45 text-text-secondary hover:border-brand-purple/40 hover:text-text-main'}`}>
                  {item.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] text-text-muted">{filteredProjects.length} / {projects.length} PROJECTS</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {selectedProject ? (
            <motion.div key={selectedProject.id} className="project-universe-scene relative isolate overflow-hidden rounded-[2rem] border border-brand-purple/20"
              initial={reducedMotion ? false : { opacity: 0, scale: .94, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: .96, filter: 'blur(8px)' }}
              transition={{ duration: reducedMotion ? 0 : .65, ease: [0.2, 0.75, 0.25, 1] }}>
              <div className="project-galaxy-stars pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
              <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[22%] -z-10 h-[340px] w-[340px] -translate-x-1/2 rounded-full border border-brand-purple/20"
                initial={reducedMotion ? false : { scale: .25, opacity: 0, rotate: -70 }}
                animate={{ scale: 1, opacity: .8, rotate: 0 }}
                transition={{ duration: reducedMotion ? 0 : .9, ease: 'easeOut' }}>
                <span className="absolute inset-4 rounded-full border border-dashed border-brand-purple/20" />
                <span className="absolute inset-10 rounded-full border border-brand-purple/10" />
              </motion.div>
              <div className="relative z-10 px-4 pt-5 sm:px-7 sm:pt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button type="button" onClick={() => setSelectedProjectId(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-card/75 px-4 py-2 text-xs font-semibold text-text-secondary backdrop-blur-xl transition hover:border-brand-purple/50 hover:text-text-main">
                    <ArrowDown size={13} className="rotate-90" /> Return to galaxy
                  </button>
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-purple/25 bg-brand-purple/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[.16em] text-brand-purple">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-purple" /> Entered project universe
                  </span>
                </div>
                <motion.div className="mx-auto mt-7 max-w-2xl text-center"
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : .18, duration: .45 }}>
                  <p className="font-mono text-[10px] uppercase tracking-[.24em] text-brand-purple">Now exploring</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-text-main sm:text-4xl">{selectedProject.name}</h3>
                  <p className="mt-2 text-xs text-text-secondary sm:text-sm">{selectedProject.contextLabel || selectedProject.category}</p>
                </motion.div>
                <div className="project-universe-content mt-2">
                  <ProjectSlide project={selectedProject} index={filteredProjects.findIndex((item) => item.id === selectedProject.id)}
                    total={filteredProjects.length} reducedMotion={reducedMotion} />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key={filter} initial={reducedMotion ? false : { opacity: 0, scale: .97 }}
              animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .98 }}
              transition={{ duration: reducedMotion ? 0 : .3 }} className="relative mx-auto my-8 max-w-5xl">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-brand-purple">Project galaxy · {filteredProjects.length} worlds</p>
                  <p className="mt-1 text-sm text-text-secondary">Every project has its own world. Choose one to enter.</p>
                </div>
                <span className="rounded-full border border-border bg-bg-card/60 px-3 py-1.5 font-mono text-[10px] text-text-muted">TAP A PLANET TO EXPLORE</span>
              </div>

              <div className="project-galaxy project-galaxy-orbit relative isolate mx-auto h-[450px] overflow-hidden rounded-[2rem] border border-brand-purple/15 bg-[radial-gradient(ellipse_at_50%_50%,rgba(118,97,143,.2),transparent_45%),linear-gradient(145deg,rgba(255,255,255,.025),transparent_55%)] sm:h-[590px]"
                aria-label="Circular project galaxy. Select a project planet to enter its universe.">
                <div className="project-galaxy-stars pointer-events-none absolute inset-0" aria-hidden="true" />
                <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-purple/10 sm:h-[440px] sm:w-[440px]"
                  animate={reducedMotion ? undefined : { rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: 'linear' }} />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-purple/20 sm:h-[310px] sm:w-[310px]" />
                <motion.div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-purple/35 bg-bg-card/85 text-center shadow-[0_0_65px_rgba(118,97,143,.24)] backdrop-blur-xl sm:h-36 sm:w-36"
                  animate={reducedMotion ? undefined : { boxShadow: ['0 0 35px rgba(118,97,143,.12)', '0 0 80px rgba(118,97,143,.3)', '0 0 35px rgba(118,97,143,.12)'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
                  <span><span className="block font-mono text-[9px] tracking-[.2em] text-brand-purple">SUJI'S</span><span className="mt-1 block text-sm font-extrabold tracking-tight text-text-main sm:text-lg">UNIVERSE</span><span className="mt-1 block text-[8px] text-text-muted">{filteredProjects.length} WORLDS · ONE MIND</span></span>
                </motion.div>

                {filteredProjects.map((project, index) => {
                  const angle = (360 / filteredProjects.length) * index - 90;
                  const orbStyles = [
                    'from-violet-300/80 via-purple-500/70 to-indigo-950',
                    'from-cyan-200/80 via-sky-500/70 to-blue-950',
                    'from-fuchsia-200/80 via-pink-500/65 to-purple-950',
                    'from-amber-200/80 via-orange-500/65 to-rose-950',
                    'from-emerald-200/80 via-teal-500/65 to-cyan-950',
                  ];
                  return (
                    <div key={project.id} className="project-galaxy-position absolute left-1/2 top-1/2 z-20"
                      style={{ transform: `rotate(${angle}deg) translateY(calc(-1 * var(--galaxy-radius))) rotate(${-angle}deg)` }}>
                      <motion.button type="button" onClick={() => setSelectedProjectId(project.id)}
                        whileHover={reducedMotion ? undefined : { scale: 1.1, y: -7, rotateY: 12, rotateX: -8 }}
                        whileTap={{ scale: .94 }}
                        aria-label={`Enter the ${project.name} project universe`}
                        className="group flex w-[92px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-purple sm:w-[116px]">
                        <span className={`project-galaxy-planet relative flex h-[68px] w-[68px] items-center justify-center rounded-full border border-white/35 bg-gradient-to-br ${orbStyles[index % orbStyles.length]} shadow-[inset_-12px_-12px_22px_rgba(0,0,0,.42),0_0_25px_rgba(139,92,246,.22)] sm:h-[86px] sm:w-[86px]`}>
                          <span className="absolute inset-[5px] rounded-full border border-white/25" />
                          <span className="absolute -inset-2 rounded-full border border-brand-purple/25 opacity-0 transition duration-300 group-hover:scale-110 group-hover:opacity-100" />
                          <span className="relative font-mono text-sm font-black text-white drop-shadow-md sm:text-base">{project.number}</span>
                        </span>
                        <span className="max-w-full rounded-full border border-border/70 bg-bg-card/85 px-2.5 py-1 text-[9px] font-bold leading-tight text-text-main shadow-lg backdrop-blur-md sm:text-[11px]">{project.name}</span>
                        <span className="text-[8px] font-semibold uppercase tracking-[.12em] text-brand-purple opacity-90">Enter world ↗</span>
                      </motion.button>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-text-muted sm:text-xs">
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-brand-purple" /> {filteredProjects.length} planets · circular orbit</span>
                <span>Touch-friendly · Keyboard accessible</span>
                <span>Reduced-motion supported</span>
              </div>
              <div className="sr-only" aria-live="polite">{filteredProjects.length} projects arranged around a circular orbit. Select one to enter its universe.</div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-t border-border/60 py-6 text-[10px] text-text-muted sm:text-xs">
          <span className="font-semibold text-text-main">{projects.length} selected projects</span>
          <span>Repository-backed descriptions</span>
          <span>Implementation status shown explicitly</span>
        </div>
      </div>
    </section>
  );
}
