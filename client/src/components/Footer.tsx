import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const LINKS = [
  { label: "GitHub", href: "https://github.com/avi-watwani", Icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/avi-watwani", Icon: FaLinkedin },
  { label: "X (Twitter)", href: "https://x.com/AviWatwani", Icon: FaXTwitter },
  { label: "Email", href: "mailto:avi.watwani@gmail.com", Icon: FaEnvelope },
];

export default function Footer() {
  const backToTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };

  return (
    <footer className="dark bg-background text-foreground">
      <div className="rope !w-full" aria-hidden="true" />
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
        <p>&copy; {new Date().getFullYear()} Avi Watwani</p>
        <div className="flex gap-1">
          {LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-accent"
              {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon className="text-xl" />
            </a>
          ))}
        </div>
        <button type="button" onClick={backToTop} className="text-link min-h-11">
          Back to the shallow end
        </button>
      </div>
    </footer>
  );
}
