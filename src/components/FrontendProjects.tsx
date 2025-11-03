import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

const FrontendProjects = () => {
  return (
    <section id="frontend" className="py-20 relative bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient-frontend">Frontend</span> Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Beautiful, responsive user interfaces built with modern frameworks
              and best practices
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-card border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 card-glow group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <>
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm bg-primary/10 text-primary border border-primary/30 rounded-full"
                        >
                          {tech}
                        </span>
                      </>
                    ))}
                  </div>
                  <div className="flex gap-4 pt-2">
                    <a href={project.liveDemo} target="_blank">
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan"
                        disabled={project.liveDemo === ""}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                    </a>
                    <a href={project.githubLink} target="_blank">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/30 hover:border-primary hover:bg-primary/10"
                        disabled={project.githubLink === ""}
                      >
                        <Github className="h-4 w-4 mr-2" />
                        {project.githubLink === "" ? "Private-Code" : "Code"}
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrontendProjects;
