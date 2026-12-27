import type { ReactNode } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  stack: string[];
  link: { href: string; label: string };
  art: ReactNode;
  /** Panel colour, text colour and grid span. */
  className?: string;
}

export default function ProjectCard({
  title,
  description,
  category,
  stack,
  link,
  art,
  className,
}: ProjectCardProps) {
  const linkClass =
    "mt-6 inline-block text-lg font-semibold underline decoration-2 underline-offset-4 hover:decoration-4";

  return (
    <article
      className={cn(
        "deco-corner flex flex-col gap-8 overflow-hidden p-6 sm:p-9",
        className,
      )}
    >
      <div className="flex h-44 items-center">{art}</div>
      <div className="mt-auto max-w-[36rem] pb-4">
        <p className="font-medium">{category}</p>
        <h3 className="mt-1 font-display text-4xl font-normal leading-none sm:text-5xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed">{description}</p>
        <p className="mt-3 text-base font-medium">{stack.join(", ")}</p>
        {link.href.startsWith("/") ? (
          <Link href={link.href} className={linkClass}>
            {link.label}
          </Link>
        ) : (
          <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {link.label}
          </a>
        )}
      </div>
    </article>
  );
}
