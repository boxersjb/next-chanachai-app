import { User, BookOpen, Target, Sparkles, Heart, Compass } from "lucide-react";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center sm:text-left">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          About{" "}
          <span className="bg-gradient-to-r from-brand-cyan to-brand-indigo bg-clip-text text-transparent">
            Me
          </span>
        </h1>
        <p className="mt-2 text-sm text-zinc-400 font-mono">
          Get to know more about my background, objectives, and strengths.
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Personal Profile */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-cyan/10 p-3 text-brand-cyan">
              <User className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              Personal Profile
            </h2>
          </div>
          <ul className="space-y-3 font-sans text-sm text-zinc-400">
            <li>
              <strong className="text-zinc-300">Full Name:</strong> Chanachai Pansarakam
            </li>
            <li>
              <strong className="text-zinc-300">Age:</strong> 29
            </li>
            <li>
              <strong className="text-zinc-300">Nationality:</strong> Thai
            </li>
            <li>
              <strong className="text-zinc-300">Language:</strong> Thai (Native), English (Good)
            </li>
            <li>
              <strong className="text-zinc-300">Address:</strong> Bangkok, Thailand
            </li>
          </ul>
        </div>

        {/* Education History */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-indigo/10 p-3 text-brand-indigo">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              Education History
            </h2>
          </div>
          <ul className="space-y-4 font-sans text-sm text-zinc-400">
            <li className="relative pl-4 border-l border-white/10">
              <span className="font-mono text-xs text-brand-cyan font-bold block mb-1">2024 - Present</span>
              <strong className="text-zinc-300 block">Bachelor of Science in Information Technology</strong>
              <span>Southeast Asia University (SAU)</span>
            </li>
            <li className="relative pl-4 border-l border-white/10">
              <span className="font-mono text-xs text-zinc-500 block mb-1">2015 - 2017</span>
              <strong className="text-zinc-300 block">High Vocational Certificate (ปวส.)</strong>
              <span>Chaiyaphum Technical College</span>
            </li>
            <li className="relative pl-4 border-l border-white/10">
              <span className="font-mono text-xs text-zinc-500 block mb-1">2012 - 2015</span>
              <strong className="text-zinc-300 block">Vocational Certificate (ปวช.)</strong>
              <span>Chaiyaphum College of Agriculture and Technology</span>
            </li>
          </ul>
        </div>

        {/* Career Objective */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-violet/10 p-3 text-brand-violet">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              Career Objective
            </h2>
          </div>
          <p className="font-sans text-sm text-zinc-400 leading-relaxed">
            Highly motivated computer science graduate seeking a challenging position as a{" "}
            <strong className="text-white">Full Stack Developer</strong>. 
            Aiming to utilize strong backend logic (Node.js/Database management) and modern frontend frameworks 
            (React/Next.js) to build efficient, scalable, and responsive software systems while growing professionally 
            in a collaborative environment.
          </p>
        </div>

        {/* Strengths */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-cyan/10 p-3 text-brand-cyan">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              Strengths
            </h2>
          </div>
          <ul className="space-y-2.5 font-sans text-sm text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span><strong>Problem Solving:</strong> Strong logical analysis skills with capability to debug complex layouts and database architecture.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span><strong>Self-learning:</strong> Ability to fast-learn and adapt to new programming environments and libraries.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span><strong>Teamwork:</strong> Highly cooperative and comfortable working in Agile/Scrum structures.</span>
            </li>
          </ul>
        </div>

        {/* Interests */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-indigo/10 p-3 text-brand-indigo">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              Interests
            </h2>
          </div>
          <ul className="space-y-2.5 font-sans text-sm text-zinc-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>Cloud Computing & Serverless Architecture</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>AI Integration & Automation Agents</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>UI/UX Interaction & Micro-frontends</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-indigo" />
              <span>Decentralized Databases & Web Security</span>
            </li>
          </ul>
        </div>

        {/* Hobbies */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="rounded-xl bg-brand-violet/10 p-3 text-brand-violet">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              Hobbies
            </h2>
          </div>
          <ul className="space-y-2.5 font-sans text-sm text-zinc-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>Contributing to open-source software</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>Reading tech blogs and system design books</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>Playing strategy video games</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
              <span>Photography & traveling</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
