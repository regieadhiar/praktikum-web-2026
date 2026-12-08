"use client";

import { useState } from "react";
import { Code2, Globe } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PortfolioImage } from "@/components/portfolio/portfolio-image";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/portfolio-data";

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "data", label: "Data" },
  { id: "graphics", label: "Graphics" },
];

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Card
      size="sm"
      className="h-full gap-0 rounded-md py-0 ring-border transition-colors duration-150 ease-out hover:ring-foreground"
    >
      <div className="relative h-40 w-full overflow-hidden border-b border-border bg-muted">
        <PortfolioImage
          src={project.imageUrl}
          alt={`${project.title} preview`}
          fallbackLabel={project.title}
          sizes="(max-width: 640px) 100vw, 310px"
          className="object-cover"
        />
      </div>

      <CardHeader className="px-3 pt-3 pb-0">
        <CardTitle className="font-sans text-base font-semibold tracking-[-0.15px]">
          {project.title}
        </CardTitle>
        <p className="text-xs text-muted-foreground tabular-nums">
          {project.period}
        </p>
      </CardHeader>

      <CardContent className="flex-1 px-3 pt-2 text-xs leading-[18px] text-muted-foreground text-pretty">
        {project.description}
      </CardContent>

      <CardFooter className="flex-wrap gap-1.5 border-t-0 bg-transparent px-3 pt-3 pb-3">
        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "xs" }),
              "h-6 rounded px-2.5 text-xs"
            )}
          >
            <Globe className="size-3.5" aria-hidden="true" />
            <span>Website</span>
          </a>
        )}

        {project.sourceUrl && (
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "xs" }),
              "h-6 rounded px-2.5 text-xs"
            )}
          >
            <Code2 className="size-3.5" aria-hidden="true" />
            <span>Source</span>
          </a>
        )}
      </CardFooter>
    </Card>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  return (
    <section
      id="projects"
      className="scroll-mt-16 flex flex-col items-center gap-6 pt-4"
    >
      <div className="flex flex-col items-center text-center gap-2">
        <Badge className="h-6 rounded px-3 text-xs font-medium">
          My Projects
        </Badge>

        <h2 className="text-[28px] sm:text-4xl font-bold leading-[32px] sm:leading-[40px] tracking-[-0.5px] sm:tracking-[-1px] text-foreground text-balance">
          Things I&apos;ve built
        </h2>

        <p className="text-base leading-6 text-muted-foreground max-w-prose text-pretty">
          Web apps I&apos;ve shipped for real use, machine learning experiments,
          and OpenGL scene work from graphics coursework.
        </p>
      </div>

      <Tabs
        value={filter}
        onValueChange={(value) => setFilter(value as ProjectCategory)}
        className="w-full items-center gap-6"
      >
        <TabsList
          aria-label="Filter projects"
          className="h-auto gap-1 rounded border border-border bg-muted p-1"
        >
          {FILTER_TABS.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="h-auto rounded px-3 py-1 text-xs"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {FILTER_TABS.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-stretch">
              {PROJECTS.filter(
                (project) => tab.id === "all" || project.category === tab.id
              ).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
