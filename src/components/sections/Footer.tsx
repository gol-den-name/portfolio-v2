import { ExternalLink, Mail } from "lucide-react";
import { bio } from "@/data/portfolio";

// Footer section: displays copyright, sanitized contact info, and social links.
// Edit contact links and placeholders in src/data/portfolio.ts.
export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-muted/20 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        {/* Identity and location */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{bio.name}</p>
          <p className="text-xs text-muted-foreground">
            {bio.location} &middot; &copy; 2026
          </p>
        </div>

        {/* Contact and social links */}
        <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="size-4" aria-hidden="true" />
            <span>{bio.contact.email}</span>
          </span>

          <a
            href={bio.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <span>GitHub</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>

          <a
            href={bio.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <span>LinkedIn</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
