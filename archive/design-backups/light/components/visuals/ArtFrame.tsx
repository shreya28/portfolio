"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { ProjectArt } from "./ProjectVisuals";
import type { Project } from "@/content/site";

/** Frames a project's illustration on a soft tint of its accent; animations pause off-screen. */
export function ArtFrame({ project, className = "" }: { project: Project; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  return (
    <div
      ref={ref}
      data-active={inView}
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(160deg, ${project.accent}14 0%, #fbfaf7 45%, ${project.accent}24 100%)` }}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `radial-gradient(60% 55% at 50% 45%, ${project.accent}26, transparent 70%)` }}
      />
      <div aria-hidden className="hairline-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      <div className="relative flex h-full w-full items-center justify-center p-[4%]">
        <ProjectArt kind={project.visual} />
      </div>
    </div>
  );
}
