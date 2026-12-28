import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { credentials, type CredentialCategory } from "@/data/portfolio";

const categoryLabels: Record<CredentialCategory, string> = {
  backend: "Backend & Data",
  frontend: "Frontend & UI",
  assessments: "Assessments",
};

// Credentials section: displays all 12 certificates from src/data/portfolio.ts in a responsive grid.
// Edit certificate metadata or image paths (in public/images/certs/) in src/data/portfolio.ts.
export function Credentials() {
  return (
    <section id="credentials" className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Credentials &amp; Certificates
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Verified assessments and technical coursework ({credentials.length} credentials).
          </p>
        </div>

        {/* Responsive grid of all 12 credential cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((credential) => (
            <Card key={credential.id} className="overflow-hidden pt-0">
              {/* Certificate preview image served from public/images/certs/ */}
              <div className="relative aspect-video w-full border-b border-border/60 bg-muted">
                <Image
                  src={credential.assetPath}
                  alt={credential.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <CardHeader className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-xs font-normal">
                    {categoryLabels[credential.category]}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {credential.date}
                  </span>
                </div>
                <CardTitle className="text-base leading-snug">
                  {credential.title}
                </CardTitle>
                <CardDescription>{credential.issuer}</CardDescription>
              </CardHeader>

              <CardContent className="pt-0" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
