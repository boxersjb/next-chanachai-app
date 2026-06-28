import React from "react";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  category: string;
  skills: string[];
  icon: LucideIcon;
  colorClass?: string;
}

export default function SkillCard({ category, skills, icon: Icon, colorClass = "border-brand-indigo/20 hover:border-brand-indigo/50 text-brand-indigo" }: SkillCardProps) {
  return (
    <div className="glass-panel group relative rounded-2xl p-6 transition-all duration-300">
      {/* Background glow hover effect */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-brand-cyan/0 via-brand-indigo/0 to-brand-violet/0 group-hover:from-brand-cyan/5 group-hover:via-brand-indigo/5 group-hover:to-brand-violet/5 transition-all duration-500 -z-10" />

      <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
        <div className={`rounded-xl bg-white/5 p-3 ${colorClass}`}>
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-display text-lg font-bold text-white tracking-tight">
          {category}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="rounded-lg bg-white/5 border border-white/5 px-3 py-1.5 font-mono text-xs font-medium text-zinc-300 transition-all duration-200 hover:bg-white/10 hover:border-white/10 hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
