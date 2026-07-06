import { Linkedin, Github, Mail } from "lucide-react";
import { personal, footer, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-14">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-sm">
            <p className="font-display text-lg text-ink-100">
              Abdullahi <span className="gold-text">I. Ahmed</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              {footer.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-500 transition-colors hover:text-gold-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-4">
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-400 transition-colors hover:border-gold-400/40 hover:text-gold-300"
            >
              <Mail size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-400 transition-colors hover:border-gold-400/40 hover:text-gold-300"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-400 transition-colors hover:border-gold-400/40 hover:text-gold-300"
            >
              <Github size={16} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p className="font-mono">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
