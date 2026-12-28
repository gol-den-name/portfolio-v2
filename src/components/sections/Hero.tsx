import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { bio } from "@/data/portfolio";

// Hero section: displays your name, target role, location, short intro, and primary CTA buttons.
// Edit bio text, location, and contact links in src/data/portfolio.ts.
export function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-border/60 bg-gradient-to-b from-muted/40 to-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Location badge */}
        <div className="mb-6 flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs font-medium">
            <MapPin className="size-3.5" aria-hidden="true" />
            <span>{bio.location}</span>
          </Badge>
        </div>

        {/* Name, role, and short intro */}
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {bio.name}
          </h1>
          <p className="text-lg font-medium text-muted-foreground sm:text-xl">
            {bio.role}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {bio.shortIntro}
          </p>
        </div>

        {/* Primary call-to-action buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className={buttonVariants({ size: "lg" })}
          >
            <span>View Projects</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>

          <a
            href={bio.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <span>GitHub</span>
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>

          <a
            href={bio.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "ghost", size: "lg" })}
          >
            <span>LinkedIn</span>
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
