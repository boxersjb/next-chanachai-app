"use client";

import { useState, useEffect } from "react";
import { Monitor, Code2, Server, Database, Terminal, Sparkles, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface SkillItem {
  name: string;
  level: number; // Percentage
  status: "Advanced" | "Intermediate" | "Expert";
}

interface SkillCategory {
  categoryTH: string;
  categoryEN: string;
  icon: React.ElementType;
  skills: SkillItem[];
  colorClass: string;
  glowClass: string;
  relevance: string[]; // List of roles this category is highly relevant to
}

const rolesTH: Record<string, string> = {
  "Full Stack Developer": "นักพัฒนาฟูลสแต็ก",
  "Front-end Developer": "นักพัฒนาฟรอนต์เอนด์",
  "Software Developer": "นักพัฒนาซอฟต์แวร์",
  "Web Developer": "นักพัฒนาเว็บ",
  "UX/UI Developer": "นักออกแบบพัฒนา UI/UX"
};

export default function Skills() {
  const [selectedRole, setSelectedRole] = useState("Full Stack Developer");
  const [isMounted, setIsMounted] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const { t } = useLanguage();

  // Sync role state with localStorage on mount
  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);
      const savedRole = localStorage.getItem("selectedRole");
      if (savedRole) {
        setSelectedRole(savedRole);
      }
    }, 0);
  }, []);

  const translateStatus = (status: string) => {
    if (status === "Advanced") return t("ระดับสูง", "Advanced");
    if (status === "Intermediate") return t("ระดับกลาง", "Intermediate");
    return t("ระดับเชี่ยวชาญ", "Expert");
  };

  const skillCategories: SkillCategory[] = [
    {
      categoryTH: "ส่วนติดต่อผู้ใช้งาน (Frontend)",
      categoryEN: "Frontend Core",
      icon: Monitor,
      colorClass: "text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20",
      glowClass: "group-hover:border-brand-cyan/30 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
      relevance: ["Front-end Developer", "UX/UI Developer", "Full Stack Developer", "Web Developer"],
      skills: [
        { name: "HTML", level: 90, status: "Advanced" },
        { name: "CSS (Tailwind v4 / PostCSS)", level: 88, status: "Advanced" },
      ],
    },
    {
      categoryTH: "ระบบนิเวศ JavaScript (JS Ecosystem)",
      categoryEN: "JavaScript Ecosystem",
      icon: Code2,
      colorClass: "text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20",
      glowClass: "group-hover:border-brand-indigo/30 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
      relevance: ["Front-end Developer", "Full Stack Developer", "Web Developer", "Software Developer"],
      skills: [
        { name: "React (Hooks / Context API)", level: 90, status: "Advanced" },
        { name: "Next.js (App Router / ISR)", level: 85, status: "Advanced" },
      ],
    },
    {
      categoryTH: "การพัฒนาส่วนหลังบ้าน (Backend)",
      categoryEN: "Backend Development",
      icon: Server,
      colorClass: "text-brand-violet bg-brand-violet/10 border-brand-violet/20",
      glowClass: "group-hover:border-brand-violet/30 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
      relevance: ["Backend Developer", "Full Stack Developer", "Software Developer", "Web Developer"],
      skills: [
        { name: "Node.js (Runtime / File System)", level: 82, status: "Advanced" },
        { name: "Express (REST APIs / Middleware)", level: 80, status: "Advanced" },
        { name: "PHP (Server-side Scripting)", level: 75, status: "Intermediate" },
      ],
    },
    {
      categoryTH: "ระบบจัดการฐานข้อมูล (Database)",
      categoryEN: "Database & Backend-as-a-Service",
      icon: Database,
      colorClass: "text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20",
      glowClass: "group-hover:border-brand-cyan/30 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
      relevance: ["Backend Developer", "Full Stack Developer", "Software Developer"],
      skills: [
        { name: "MySQL (Relational / Indexing)", level: 80, status: "Advanced" },
        { name: "PostgreSQL (Structured Queries)", level: 78, status: "Intermediate" },
        { name: "Supabase (Auth / Real-time Sync)", level: 83, status: "Advanced" },
      ],
    },
    {
      categoryTH: "เครื่องมือและสถาปัตยกรรมระบบ (DevOps)",
      categoryEN: "Tools & DevOps Infrastructure",
      icon: Terminal,
      colorClass: "text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20",
      glowClass: "group-hover:border-brand-indigo/30 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
      relevance: ["Software Developer", "Full Stack Developer", "Backend Developer"],
      skills: [
        { name: "Git (VCS / Branching Strategy)", level: 90, status: "Advanced" },
        { name: "GitHub (PR Reviews / CI/CD)", level: 85, status: "Advanced" },
        { name: "VS Code (Custom Dev Environment)", level: 92, status: "Expert" },
        { name: "Docker (Containerization / Multi-stage)", level: 70, status: "Intermediate" },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-center md:text-left">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t("ทักษะความ", "Technical")}{" "}
            <span className="bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet bg-clip-text text-transparent">
              {t("เชี่ยวชาญ", "Proficiency")}
            </span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400 font-mono">
            {t("การวิเคราะห์ระดับทักษะความสามารถทางเทคนิค ปรับตามตำแหน่งเป้าหมายที่เลือกไว้", "Interactive skill level analysis tailored dynamically to your evaluating criteria.")}
          </p>
        </div>

        {/* Selected Role Indicator Badge */}
        <div className="self-center md:self-end inline-flex items-center gap-2 rounded-xl bg-brand-indigo/10 border border-brand-indigo/20 px-4 py-2 font-sans text-xs font-semibold text-zinc-300 backdrop-blur shadow-lg shadow-brand-indigo/5">
          <Sparkles className="h-4 w-4 text-brand-cyan animate-pulse" />
          <span>{t("กำลังพิจารณาตำแหน่ง: ", "Evaluating for: ")}</span>
          <strong className="text-white bg-white/5 px-2 py-0.5 rounded border border-white/5">
            {isMounted ? t(rolesTH[selectedRole] || selectedRole, selectedRole) : "Full Stack Developer"}
          </strong>
        </div>
      </div>

      {/* Stack Summary Grid */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-10">
        <div className="glass-panel rounded-xl p-4 flex flex-col justify-center">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">{t("ภาษาเทคโนโลยีหลัก", "Main Tech Stack")}</span>
          <strong className="text-sm font-semibold text-white mt-1">JavaScript / TS / Next.js</strong>
        </div>
        <div className="glass-panel rounded-xl p-4 flex flex-col justify-center">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">{t("ฐานข้อมูลแกนหลัก", "Core Database")}</span>
          <strong className="text-sm font-semibold text-brand-cyan mt-1">MySQL & Supabase</strong>
        </div>
        <div className="glass-panel rounded-xl p-4 flex flex-col justify-center">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">{t("โครงสร้างระบบหลัก", "Infrastructure")}</span>
          <strong className="text-sm font-semibold text-brand-indigo mt-1">{t("ตู้คอนเทนเนอร์ Docker", "Docker Containers")}</strong>
        </div>
        <div className="glass-panel rounded-xl p-4 flex flex-col justify-center">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">{t("ระบบบริหารจัดส่งโค้ด", "Methodology")}</span>
          <strong className="text-sm font-semibold text-brand-violet mt-1">{t("การทำงานแบบ Agile / Git Flow", "Agile / Git Flow")}</strong>
        </div>
      </div>

      {/* Main Skills Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((cat, idx) => {
          const IconComponent = cat.icon;
          const isHighlyRelevant = isMounted && cat.relevance.includes(selectedRole);

          return (
            <div
              key={idx}
              className={`glass-panel group relative rounded-2xl p-6 transition-all duration-300 border ${cat.glowClass} ${
                isHighlyRelevant ? "border-brand-indigo/35 bg-[#0e082b]/20" : ""
              }`}
            >
              {/* Relevance Banner Overlay */}
              {isHighlyRelevant && (
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded bg-brand-cyan/10 border border-brand-cyan/20 px-2 py-0.5 font-mono text-[9px] font-bold text-brand-cyan tracking-wider">
                  <Award className="h-3 w-3" />
                  <span>{t("ทักษะจำเป็นสำหรับตำแหน่ง", "KEY ROLE REQUIREMENT")}</span>
                </div>
              )}

              {/* Category Header */}
              <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-6">
                <div className={`rounded-xl border p-3 ${cat.colorClass}`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white tracking-tight">
                    {t(cat.categoryTH, cat.categoryEN)}
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mt-0.5">
                    {cat.skills.length} {t("ทักษะความเชี่ยวชาญแกนหลัก", "core competencies")}
                  </span>
                </div>
              </div>

              {/* Skills Progress List */}
              <div className="space-y-5">
                {cat.skills.map((skill, sIdx) => {
                  const isHovered = hoveredSkill === skill.name;

                  return (
                    <div
                      key={sIdx}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="group/skill relative"
                    >
                      <div className="flex justify-between items-baseline mb-1.5">
                        <span className="text-sm font-semibold text-zinc-200 group-hover/skill:text-white transition-colors">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-zinc-400">
                            {translateStatus(skill.status)}
                          </span>
                          <span className="font-mono text-xs font-bold text-brand-cyan">
                            {skill.level}%
                          </span>
                        </div>
                      </div>

                      {/* Animated Progress Track */}
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div
                          className="h-full bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: isMounted ? `${skill.level}%` : "0%",
                          }}
                        />
                      </div>

                      {/* Hover Info Tooltip (Visual decoration) */}
                      <div
                        className={`absolute left-0 -top-8 bg-zinc-900 border border-white/10 px-2 py-1 rounded text-[10px] font-mono text-zinc-300 transition-all duration-200 pointer-events-none ${
                          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                        }`}
                      >
                        {t("ระดับประเมิน: ", "Self-assessed: ")} {translateStatus(skill.status)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
