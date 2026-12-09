import React from 'react';
import { Activity, Flame, Users, Trophy, Sparkles } from 'lucide-react';

/** Illustrative UI based on the HabitFlow README; all displayed activity is sample data, not real user analytics. */
export default function HabitFlowPreview() {
  const habits = [
    { name: 'Read 20 pages', streak: '12-day streak', progress: '80%' },
    { name: 'Daily workout', streak: '7-day streak', progress: '65%' },
    { name: 'Practice coding', streak: '5-day streak', progress: '55%' },
  ];
  const metrics = [
    { Icon: Flame, value: '12 days', label: 'Best streak' },
    { Icon: Activity, value: '86%', label: 'Consistency' },
    { Icon: Users, value: '08', label: 'Group members' },
  ];

  return (
    <div className="flex h-[320px] w-full flex-col overflow-hidden rounded-xl bg-bg-card font-sans">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <p className="text-sm font-bold text-text-main">HabitFlow</p>
          <p className="text-[10px] text-text-muted">Consistency grows together</p>
        </div>
        <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-1 font-mono text-[9px] font-semibold text-amber-600 dark:text-amber-400">CONCEPT PREVIEW · SAMPLE DATA</span>
      </div>
      <div className="grid grid-cols-3 gap-2 px-3 pt-3">
        {metrics.map(({ Icon, value, label }) => (
          <div key={label} className="rounded-lg border border-border bg-bg-secondary/70 p-2">
            <Icon size={13} className="mb-1 text-brand-purple" />
            <p className="text-sm font-bold text-text-main">{value}</p>
            <p className="text-[9px] text-text-muted">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_0.85fr] gap-3 p-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold text-text-main">Today's habits</p>
            <span className="text-[9px] text-text-muted">2 / 3 done</span>
          </div>
          {habits.map((habit, index) => (
            <div key={habit.name} className="rounded-lg border border-border bg-bg-secondary/55 p-2">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[10px] font-semibold text-text-main">{habit.name}</p>
                <span className={index < 2 ? 'h-2 w-2 shrink-0 rounded-full bg-emerald-500' : 'h-2 w-2 shrink-0 rounded-full bg-brand-purple/50'} />
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-brand-purple" style={{ width: habit.progress }} />
              </div>
              <p className="mt-1 text-[9px] text-text-muted">{habit.streak}</p>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-border bg-bg-secondary/55 p-2">
            <div className="mb-1 flex items-center gap-1.5">
              <Users size={11} className="text-brand-purple" />
              <p className="text-[10px] font-semibold text-text-main">Study circle</p>
            </div>
            <p className="text-[9px] leading-relaxed text-text-muted">Your group is building a 30-day learning streak.</p>
            <div className="mt-2 flex -space-x-1.5">
              {['SP', 'AK', 'RM', 'JD'].map((initials) => (
                <span key={initials} className="flex h-5 w-5 items-center justify-center rounded-full border border-bg-card bg-brand-lavender text-[8px] font-bold text-white">{initials}</span>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-bg-secondary/55 p-2">
            <div className="mb-1 flex items-center gap-1.5">
              <Trophy size={11} className="text-amber-500" />
              <p className="text-[10px] font-semibold text-text-main">Leaderboard</p>
            </div>
            <p className="text-lg font-bold text-text-main">#03</p>
            <p className="text-[9px] text-text-muted">Illustrative position</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-brand-purple/20 bg-brand-purple/5 p-2">
            <Sparkles size={11} className="shrink-0 text-brand-purple" />
            <p className="text-[9px] leading-relaxed text-text-secondary">AI coach · motivational nudges</p>
          </div>
        </div>
      </div>
      <div className="border-t border-border bg-bg-secondary/50 px-3 py-1.5 text-[9px] text-text-muted">Sample names, streaks and metrics · not real users or live analytics</div>
    </div>
  );
}
