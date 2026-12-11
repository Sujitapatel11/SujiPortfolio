import React, { useMemo, useState } from 'react';
import { Code2, Files, GitBranch, Search, Settings2, TerminalSquare } from 'lucide-react';
import { skillCategories, skillsList } from '../data/skillsData';

const categoryFiles = {
  programming: 'languages.ts',
  frontend: 'frontend.config.tsx',
  backend: 'backend.services.ts',
  databases: 'data.layer.ts',
  'ai-ml': 'intelligence.models.ts',
  'cloud-devops': 'infrastructure.yml',
  'developer-tools': 'developer.toolkit.json',
};

export default function HolographicTechConsole({ activeCategory, onCategoryChange, onSkillSelect }) {
  const [activeSkill, setActiveSkill] = useState('Python');
  const categories = useMemo(() => skillCategories.filter((item) => item.id !== 'all'), []);
  const visibleSkills = useMemo(
    () => activeCategory === 'all' ? skillsList : skillsList.filter((skill) => skill.category === activeCategory),
    [activeCategory]
  );
  const selectedSkill = visibleSkills.find((skill) => skill.name === activeSkill) || visibleSkills[0];

  const chooseSkill = (skill) => {
    setActiveSkill(skill.name);
    onSkillSelect?.(skill);
  };

  return (
    <div className="holo-tech-console" aria-label="Interactive holographic technology stack">
      <div className="holo-console-topbar">
        <div className="holo-window-controls" aria-hidden="true"><i /><i /><i /></div>
        <div className="holo-console-title"><Code2 size={13} /> SUJI.DEV <span>/</span> technology-workspace</div>
        <div className="holo-console-status"><span /> SYSTEM ONLINE</div>
      </div>

      <div className="holo-console-workspace">
        <aside className="holo-activity-rail" aria-label="Workspace tools">
          <Code2 size={18} className="is-active" />
          <Files size={18} />
          <Search size={18} />
          <GitBranch size={18} />
          <Settings2 size={18} />
        </aside>

        <aside className="holo-file-explorer">
          <p className="holo-pane-label">EXPLORER</p>
          <p className="holo-folder-label">⌄  SUJI / TECH-STACK</p>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`holo-file-item ${activeCategory === category.id ? 'is-selected' : ''}`}
              onClick={() => onCategoryChange(category.id)}
            >
              <span className="holo-file-glyph">{category.id === 'ai-ml' ? '◈' : category.id === 'databases' ? '▤' : '◇'}</span>
              <span>{categoryFiles[category.id]}</span>
            </button>
          ))}
        </aside>

        <div className="holo-editor">
          <div className="holo-editor-tabs">
            <span className="holo-editor-tab"><Code2 size={12} /> {categoryFiles[activeCategory] || 'all-technologies.ts'} <b>×</b></span>
            <span className="holo-editor-path">src / stack / {categoryFiles[activeCategory] || 'all-technologies.ts'}</span>
          </div>

          <div className="holo-editor-body">
            <div className="holo-code-gutter" aria-hidden="true">01<br />02<br />03<br />04<br />05<br />06</div>
            <div className="holo-code-intro">
              <p><span className="holo-code-purple">const</span> <span className="holo-code-blue">engineeringStack</span> = {'{'}</p>
              <p className="holo-code-indent"><span className="holo-code-cyan">focus</span>: <span className="holo-code-green">'Backend + Applied AI'</span>,</p>
              <p className="holo-code-indent"><span className="holo-code-cyan">tools</span>: <span className="holo-code-green">'Built to solve real problems'</span>,</p>
              <p className="holo-code-indent"><span className="holo-code-cyan">technologies</span>: <span className="holo-code-yellow">[{visibleSkills.length} items]</span></p>
              <p>{'}'}<span className="holo-caret" /></p>
            </div>

            <div className="holo-tech-grid">
              {visibleSkills.map((skill) => {
                const Icon = skill.icon;
                const selected = selectedSkill?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    className={`holo-tech-item ${selected ? 'is-selected' : ''}`}
                    onClick={() => chooseSkill(skill)}
                    aria-pressed={selected}
                    title={skill.tooltip}
                  >
                    <Icon size={19} style={{ color: skill.brandColor }} aria-hidden="true" />
                    <span>{skill.name}</span>
                    <small>{skill.tag}</small>
                  </button>
                );
              })}
            </div>

            {selectedSkill && (
              <div className="holo-selection-readout" aria-live="polite">
                <span className="holo-readout-dot" />
                <strong>{selectedSkill.name}</strong>
                <span>{selectedSkill.tooltip}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="holo-console-footer">
        <span><GitBranch size={11} /> main*</span>
        <span><TerminalSquare size={11} /> INTERACTIVE STACK MAP</span>
        <span>{visibleSkills.length} TECHNOLOGIES INDEXED</span>
      </div>
    </div>
  );
}
