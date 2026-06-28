"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User, Mail, Sparkles } from "lucide-react";

const rolesData = {
  "Full Stack Developer": {
    intro: "I am a passionate developer specializing in building beautiful, modern, and highly performant web applications. Experienced in working across frontend and backend technologies (React, Next.js, Node.js, and Databases) to deliver high-quality end-to-end digital solutions."
  },
  "Front-end Developer": {
    intro: "I am a passionate frontend developer specializing in crafting gorgeous, highly interactive, and responsive user interfaces. Focused on React, Next.js, and CSS performance to deliver exceptional user experiences with smooth micro-animations."
  },
  "Software Developer": {
    intro: "I am a results-driven software developer dedicated to writing clean, maintainable, and efficient code. Experienced in system design, algorithms, databases, version control (Git), and containerized deployments (Docker) to solve complex technical problems."
  },
  "Web Developer": {
    intro: "I am a versatile web developer focused on building and optimizing standard-compliant websites and systems. Proficient in modern frontend stacks (React/Next.js) and backend scripting (Node.js/PHP) to create robust online experiences."
  },
  "UX/UI Developer": {
    intro: "I am an interface developer bridging the gap between aesthetics and functionality. Passionate about crafting user-centric layouts, wireframing modern interactions, and implementing clean styling systems with vibrant colors and rich typography."
  }
};

type RoleKey = keyof typeof rolesData;

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<RoleKey>("Full Stack Developer");
  const [isMounted, setIsMounted] = useState(false);

  // Sync state with localStorage on mount
  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);
      const savedRole = localStorage.getItem("selectedRole") as RoleKey;
      if (savedRole && rolesData[savedRole]) {
        setSelectedRole(savedRole);
      }
    }, 0);
  }, []);

  const handleRoleChange = (role: RoleKey) => {
    setSelectedRole(role);
    localStorage.setItem("selectedRole", role);
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero Section Grid */}
      <div className="mx-auto max-w-4xl text-center">
        {/* Profile Image with Glowing Rings */}
        <div className="relative mx-auto h-36 w-36 sm:h-40 sm:w-40 mb-8 group">
          {/* Animated glow background */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet opacity-75 blur transition duration-1000 group-hover:opacity-100 group-hover:duration-200 animate-pulse-slow" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/10 bg-[#0d0a21]">
            <Image
              src="/profile.jpg"
              alt="Chanachai Profile Avatar"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Job Desired Tag */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-zinc-300 mb-6 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
          <span>OPEN FOR OPPORTUNITIES</span>
        </div>

        {/* Role Selector Pills */}
        <div className="mb-8">
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block mb-3">
            Select Role to Evaluate Portfolio
          </span>
          <div className="flex flex-wrap justify-center items-center gap-2 max-w-2xl mx-auto px-4">
            {(Object.keys(rolesData) as RoleKey[]).map((role) => {
              const active = selectedRole === role;
              return (
                <button
                  key={role}
                  onClick={() => handleRoleChange(role)}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-all duration-300 border focus:outline-none cursor-pointer ${active
                      ? "bg-gradient-to-r from-brand-cyan to-brand-indigo text-white border-transparent shadow-lg shadow-brand-indigo/15 text-glow-cyan"
                      : "bg-white/5 text-zinc-400 border-white/5 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        {/* Name / Title */}
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl mb-6">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet bg-clip-text text-transparent text-glow-indigo">
            Chanachai Pansarakam
          </span>
        </h1>

        {/* Dynamic Desired Position */}
        <h2 className="font-display text-2xl font-bold text-brand-cyan sm:text-3xl mb-6 tracking-tight flex items-center justify-center gap-2 text-glow-cyan">
          <Sparkles className="h-5 w-5 text-brand-cyan animate-pulse" />
          <span>{isMounted ? selectedRole : "Full Stack Developer"}</span>
        </h2>

        {/* Dynamic Career Intro Text */}
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10 min-h-[100px] transition-all duration-500">
          {isMounted ? rolesData[selectedRole].intro : rolesData["Full Stack Developer"].intro}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/me/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-indigo px-6 py-3.5 font-display text-sm font-semibold text-white shadow-lg hover:shadow-brand-indigo/25 hover:opacity-95 transition-all duration-300"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-6 py-3.5 font-display text-sm font-medium text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur"
          >
            <User className="h-4 w-4 text-brand-cyan" />
            About Me
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-6 py-3.5 font-display text-sm font-medium text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur"
          >
            <Mail className="h-4 w-4 text-brand-violet" />
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}
