import React, { useState } from 'react';
import { Bot, Database, LockKeyhole, MessageSquareText, Workflow } from 'lucide-react';

export default function SujiPortfolioPreview() {
  const [activeTab, setActiveTab] = useState('inquiry');
  const [selectedQuestion, setSelectedQuestion] = useState('What does the public assistant do?');

  const questions = [
    'What does the public assistant do?',
    'How is admin access separated?',
    'What is the backend stack?',
  ];

  const answers = {
    'What does the public assistant do?':
      'The public experience supports visitor questions and client inquiry intake. This card is an explanatory mockup, not a live RAG request.',
    'How is admin access separated?':
      'The project separates visitor-facing capabilities from authenticated admin workflows. This preview illustrates the boundary; it does not execute an authorization check.',
    'What is the backend stack?':
      'The portfolio uses a React frontend, FastAPI services and PostgreSQL persistence. The project also includes AI-assisted intake and profile-grounded retrieval.',
  };

  return (
    <div className="flex h-[320px] w-full flex-col overflow-hidden rounded-xl border border-border bg-bg-card font-sans">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-bg-secondary px-3 py-2 text-[10px] font-mono">
        <span className="font-semibold text-brand-purple">BACKEND & AI INTAKE · PROJECT OVERVIEW</span>
        <span className="rounded-full border border-border px-2 py-1 text-text-muted">Illustrative preview</span>
      </div>

      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <button
          type="button"
          onClick={() => setActiveTab('inquiry')}
          aria-pressed={activeTab === 'inquiry'}
          className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${activeTab === 'inquiry' ? 'bg-brand-purple text-white' : 'bg-bg-secondary text-text-secondary hover:text-text-main'}`}
        >
          Visitor experience
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('architecture')}
          aria-pressed={activeTab === 'architecture'}
          className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${activeTab === 'architecture' ? 'bg-brand-purple text-white' : 'bg-bg-secondary text-text-secondary hover:text-text-main'}`}
        >
          Backend boundaries
        </button>
      </div>

      <div className="min-h-0 flex-1 p-3.5">
        {activeTab === 'inquiry' ? (
          <div className="flex h-full flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-main">
              <Bot size={14} className="text-brand-purple" />
              Ask Suji · example interaction
            </div>
            <p className="text-[10px] leading-relaxed text-text-muted">
              Choose a sample question to see an explanatory response. No model, database or retrieval request runs here.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {questions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => setSelectedQuestion(question)}
                  aria-pressed={selectedQuestion === question}
                  className={`rounded-lg border px-2 py-1.5 text-left text-[10px] transition-colors ${selectedQuestion === question ? 'border-brand-purple/40 bg-brand-purple/10 text-text-main' : 'border-border bg-bg-secondary text-text-secondary hover:text-text-main'}`}
                >
                  {question}
                </button>
              ))}
            </div>
            <div className="flex-1 rounded-lg border border-border bg-bg-secondary p-3">
              <p className="mb-1 text-[10px] font-semibold text-brand-purple">{selectedQuestion}</p>
              <p className="text-xs leading-relaxed text-text-secondary">{answers[selectedQuestion]}</p>
            </div>
          </div>
        ) : (
          <div className="grid h-full grid-cols-2 gap-2">
            <div className="rounded-lg border border-border bg-bg-secondary p-3">
              <MessageSquareText size={15} className="mb-2 text-brand-purple" />
              <p className="text-xs font-semibold text-text-main">Public workflows</p>
              <p className="mt-1 text-[10px] leading-relaxed text-text-muted">Visitor chat and inquiry intake capabilities.</p>
            </div>
            <div className="rounded-lg border border-border bg-bg-secondary p-3">
              <LockKeyhole size={15} className="mb-2 text-brand-purple" />
              <p className="text-xs font-semibold text-text-main">Protected operations</p>
              <p className="mt-1 text-[10px] leading-relaxed text-text-muted">Authenticated admin workflows kept separate from public tools.</p>
            </div>
            <div className="rounded-lg border border-border bg-bg-secondary p-3">
              <Workflow size={15} className="mb-2 text-brand-purple" />
              <p className="text-xs font-semibold text-text-main">API layer</p>
              <p className="mt-1 text-[10px] leading-relaxed text-text-muted">FastAPI service boundaries and request validation.</p>
            </div>
            <div className="rounded-lg border border-border bg-bg-secondary p-3">
              <Database size={15} className="mb-2 text-brand-purple" />
              <p className="text-xs font-semibold text-text-main">Persistence</p>
              <p className="mt-1 text-[10px] leading-relaxed text-text-muted">PostgreSQL-backed application data.</p>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-border bg-bg-secondary/60 px-3 py-2 text-[10px] text-text-muted">
        Repository-backed project summary · Preview controls are illustrative, not connected to production services.
      </div>
    </div>
  );
}
