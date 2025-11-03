import { ExternalLink, Github, Server } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BackendProjects = () => {
  const projects = [
    {
      title: "Chat App",
      description:
        "Real-time messaging application with features like private chats, group conversations, and real-time notifications.",
      tech: ["Node.js", "Socket.io", "PostgreSQL", "JWT"],
      stats: { requests: "10M+", uptime: "99.9%" },
      docLink:
        "https://postman-1110.postman.co/workspace/PostMan-Workspace~bc9b89bd-5fc7-4f51-8581-ccb6a20ea7dc/collection/39672691-79a133f5-86ed-481c-99c7-db85a6f3b7b8?action=share&source=copy-link&creator=39672691",
      githubLink: "https://github.com/3brazek234/Chat-real",
    },
  ];

  return (
    <section id="backend" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient-backend">Backend</span> Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Robust, scalable backend systems designed for performance and
              reliability
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-secondary/20 hover:border-secondary/50 transition-all duration-300 hover:scale-105 card-glow group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/30 group-hover:glow-purple transition-all">
                      <Server className="h-6 w-6 text-secondary" />
                    </div>
                    <div className="flex gap-2 text-muted-foreground">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div
                          key={key}
                          className="px-3 py-1 bg-secondary/10 border border-secondary/30 rounded-lg text-sm"
                        >
                          <span className="text-secondary font-semibold">
                            {value}
                          </span>{" "}
                          {key}
                        </div>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold group-hover:text-secondary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-secondary/10 text-secondary border border-secondary/30 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-2">
                    <a href={project.docLink} target="_blank">
                      <Button
                        size="sm"
                        className="bg-secondary text-secondary-foreground hover:bg-secondary/90 glow-purple"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Documentation
                      </Button>
                    </a>
                 <a href={project.githubLink} target="_blank">
                 <Button
                 size="sm"
                 variant="outline"
                 className="border-secondary/30 hover:border-secondary hover:bg-secondary/10"
               >
                 <Github className="h-4 w-4 mr-2" />
                 Code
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

export default BackendProjects;
