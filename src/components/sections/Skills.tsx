import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skills } from "@/data/portfolio";

// Skills section: renders technical skills grouped by category in a responsive grid.
// Edit skill categories and items in src/data/portfolio.ts.
export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Technical Skills
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Core languages, frameworks, and databases across backend, data, and frontend workflows.
          </p>
        </div>

        {/* Grouped skill category cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group) => (
            <Card key={group.category} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-base font-semibold">
                  {group.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge key={skill} variant="secondary" className="font-normal">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
