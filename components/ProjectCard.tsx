import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  role: string;
  year: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  techStack,
  role,
  year,
}: ProjectCardProps) {
  return (
    <div className="glass-panel group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300">
      {/* Aspect Ratio container for Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-900 border-b border-white/5">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-w-7xl) 100vw, 33vw"
          className="object-cover object-center transition-all duration-500 group-hover:scale-105"
        />
        {/* Year Badge */}
        <div className="absolute top-4 right-4 rounded-lg bg-[#030014]/80 backdrop-blur border border-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-zinc-300">
          {year}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors duration-300 flex items-center gap-2">
          {title}
        </h3>
        
        <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-1">
          {description}
        </p>

        {/* Role & Responsibility section */}
        <div className="mt-4 border-t border-white/5 pt-4">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider block">
            Role / Responsibility
          </span>
          <p className="mt-1 text-sm text-zinc-300 font-medium font-sans">
            {role}
          </p>
        </div>

        {/* Tech Stack list */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded bg-white/5 border border-white/5 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
