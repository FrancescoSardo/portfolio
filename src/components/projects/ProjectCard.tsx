import Image from "next/image";
import Link from "next/link";
import { TechBadge } from "@/components/ui/TechBadge";
import { StatusDot } from "@/components/ui/StatusDot";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const previewHref =
    project.links.caseStudy ||
    project.links.live ||
    project.links.github ||
    project.links.appStore;

  const isExternal = previewHref && !previewHref.startsWith("/");

  const imagePreview = project.image && (
    <div className="relative aspect-video w-full overflow-hidden border border-zinc-800 bg-zinc-950/60 flex items-center justify-center">
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
        unoptimized
      />
    </div>
  );

  return (
    <div className="border border-zinc-800 bg-zinc-900/30 p-6 flex flex-col gap-4 hover:border-zinc-700 transition-colors duration-300 group h-full">
      {project.image && (
        previewHref ? (
          <Link
            href={previewHref}
            aria-label={`${project.title} preview`}
            className="block"
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            {imagePreview}
          </Link>
        ) : (
          imagePreview
        )
      )}

      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs text-zinc-600 tracking-widest">
          {project.number}
        </span>
        <h3 className="font-mono text-base font-semibold text-zinc-100 tracking-wide flex items-center gap-2">
          {project.title}
          {project.isNew && (
            <span className="font-mono text-[10px] font-bold tracking-widest text-emerald-400 border border-emerald-400/40 px-1.5 py-0.5 rounded-sm">
              NEW
            </span>
          )}
          {project.status === "archived" && (
            <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-400 border border-zinc-600/50 px-1.5 py-0.5 rounded-sm">
              PAUSED
            </span>
          )}
        </h3>
        <StatusDot status={project.status} label={project.statusLabel} />
      </div>

      <p className="text-xs text-zinc-500 leading-relaxed font-mono flex-1">{project.hook}</p>

      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <TechBadge key={tech} label={tech} />
        ))}
      </div>

      <div className="font-mono text-xs text-zinc-600 border-t border-zinc-800 pt-3">
        {project.metrics}
      </div>

      <div className="flex flex-wrap gap-2">
        {project.links.caseStudy && (
          <Button href={project.links.caseStudy} variant="primary">
            Case Study →
          </Button>
        )}
        {project.links.appStore && (
          <Button href={project.links.appStore} variant="ghost" external>
            App Store ↗
          </Button>
        )}
        {project.links.github && (
          <Button href={project.links.github} variant="ghost" external>
            GitHub ↗
          </Button>
        )}
        {project.links.live && (
          <Button href={project.links.live} variant="ghost" external>
            Live ↗
          </Button>
        )}
      </div>
    </div>
  );
}
