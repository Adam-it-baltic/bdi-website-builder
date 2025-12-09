import { Button } from "@/components/ui/button";

const ProjectBadges = () => {
  const projects = [
    { label: "Bezpłatne Szkolenia Cyfrowe", href: "#" },
    { label: "AI dla NGO", href: "#" },
    { label: "AI dla Ciebie", href: "#" },
    { label: "AI dla Prawników", href: "#" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
      <span className="text-sm text-muted-foreground">Aktualne projekty:</span>
      <div className="flex flex-wrap gap-2">
        {projects.map((project) => (
          <Button
            key={project.label}
            variant="badge"
            asChild
          >
            <a href={project.href}>{project.label}</a>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ProjectBadges;
