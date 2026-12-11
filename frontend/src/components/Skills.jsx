import React, { useState } from 'react';
import SectionHeading from './SectionHeading';
import HolographicTechConsole from './HolographicTechConsole';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <section id="skills" className="portfolio-section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(118,97,143,0.13),transparent_62%)]" />
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="/ Developer workspace"
          title="My Technology"
          accent="Stack"
          description="Explore the tools and technologies I use to design, build, and ship practical software."
        />
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', name: 'All files' },
              { id: 'programming', name: 'Languages' },
              { id: 'frontend', name: 'Frontend' },
              { id: 'backend', name: 'Backend' },
              { id: 'databases', name: 'Databases' },
              { id: 'ai-ml', name: 'AI / ML' },
              { id: 'cloud-devops', name: 'Cloud & DevOps' },
              { id: 'developer-tools', name: 'Tools' },
            ].map((item) => (
              <button key={item.id} type="button" onClick={() => setActiveCategory(item.id)}
                aria-pressed={activeCategory === item.id}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] transition sm:text-xs ${activeCategory === item.id ? 'border-brand-purple/60 bg-brand-purple/15 text-text-main' : 'border-border bg-bg-card/50 text-text-secondary hover:border-brand-purple/40'}`}>
                {item.name}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[.16em] text-text-muted">LIVE WORKSPACE · INTERACTIVE</span>
        </div>
        <HolographicTechConsole activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      </div>
    </section>
  );
}
