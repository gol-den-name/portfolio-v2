import { ExternalLink, GitBranch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/portfolio";

// Helper to distinguish real URLs from placeholder strings like [PLACEHOLDER_LIVE_URL].
function isConfiguredUrl(url: string): boolean {
  return Boolean(url) && !url.startsWith("[");
}

// Projects section: displays portfolio projects in a responsive card grid with tech stack badges and links.
// Edit project titles, summaries, stacks, and URLs in src/data/portfolio.ts.
export function Projects() {
  return (
    <section id="projects" className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Projects
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Selected full-stack, backend, mobile, and frontend builds.
          </p>
        </div>

        {/* Responsive project card grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const hasRepo = isConfiguredUrl(project.repoUrl);
            const hasLive = isConfiguredUrl(project.liveUrl);

            return (
              <Card key={project.title} className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <CardTitle className="text-lg leading-snug">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="pt-1 leading-relaxed">
                      {project.summary}
                    </CardDescription>
                  </CardHeader>

                  {/* Tech stack badges */}
                  <CardContent className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </CardContent>
                </div>

                {/* Repository and live demo links */}
                <CardFooter className="gap-2 pt-2">
                  {hasRepo ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      <GitBranch className="size-3.5" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">Repo pending</span>
                  )}

                  {hasLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                      <span>Live</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
