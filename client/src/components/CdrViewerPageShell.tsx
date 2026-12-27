import { Link } from "wouter";
import { ReactNode } from "react";

type CdrViewerPageShellProps = {
  title: string;
  subtitle?: string;
  showLogo?: boolean;
  children: ReactNode;
};

export default function CdrViewerPageShell({
  title,
  subtitle,
  showLogo = false,
  children,
}: CdrViewerPageShellProps) {
  return (
    <main className="pt-32 pb-16 md:pt-36 md:pb-20">
      <article className="wrap">
        <header className="space-y-3 md:space-y-4">
          {!showLogo ? (
            <p className="text-sm font-medium text-primary">
              <Link href="/cdr-viewer" className="hover:underline">
                CDR View
              </Link>
            </p>
          ) : null}
          <div className="flex items-center gap-3 md:gap-4">
            {showLogo ? (
              <img
                src="/cdr-logo.png"
                alt="CDR View"
                width={48}
                height={48}
                className="h-10 w-10 shrink-0 rounded-xl shadow-sm md:h-12 md:w-12"
              />
            ) : null}
            <h1 className="font-display text-4xl leading-tight text-foreground md:text-5xl lg:text-6xl">
              {title}
            </h1>
          </div>
          {subtitle ? (
            <p className="max-w-3xl text-lg text-muted-foreground leading-relaxed md:text-xl">
              {subtitle}
            </p>
          ) : null}
        </header>

        {/* Card chrome for child sections; one streamlined corner, as on the home page panels. */}
        <div
          className={[
            "mt-8 grid grid-cols-1 gap-6 text-slate-700 dark:text-slate-300 leading-relaxed",
            "md:mt-10 md:grid-cols-2 md:gap-6",
            "xl:grid-cols-3 xl:gap-8",
            "[&_section]:rounded-md",
            "[&_section]:border",
            "[&_section]:border-slate-200",
            "dark:[&_section]:border-slate-700",
            "[&_section]:bg-white",
            "dark:[&_section]:bg-slate-800/60",
            "[&_section]:rounded-br-[3.5rem]",
            "[&_section]:p-6",
            "lg:[&_section]:p-8",
          ].join(" ")}
        >
          {children}
        </div>

        <nav className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm">
          <Link href="/cdr-viewer" className="text-primary hover:underline">
            About
          </Link>
          <Link href="/cdr-viewer/downloads" className="text-primary hover:underline">
            Downloads
          </Link>
          <Link href="/cdr-viewer/support" className="text-primary hover:underline">
            Support
          </Link>
          <Link href="/cdr-viewer/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
        </nav>
      </article>
    </main>
  );
}
