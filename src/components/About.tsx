import { Code, Database, Palette, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const skills = [
    {
      icon: Palette,
      title: "Frontend Development",
      description:
        "Creating stunning, responsive UIs with React, TypeScript, and modern CSS frameworks",
      color: "primary",
    },
    {
      icon: Database,
      title: "Backend Development",
      description:
        "Building robust APIs and databases with Node.js, Python, and cloud services",
      color: "secondary",
    },
    {
      icon: Code,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code following best practices and design patterns",
      color: "primary",
    },
    {
      icon: Rocket,
      title: "Performance",
      description:
        "Optimizing applications for speed, efficiency, and exceptional user experience",
      color: "secondary",
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient-primary">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              I'm a passionate full-stack developer with expertise in building
              modern web applications that combine beautiful design with
              powerful functionality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <Card
                  key={index}
                  className={`p-6 bg-card border-${skill.color}/20 hover:border-${skill.color}/50 transition-all duration-300 hover:scale-105 card-glow group animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg bg-${
                        skill.color
                      }/10 border border-${skill.color}/30 group-hover:glow-${
                        skill.color === "primary" ? "cyan" : "purple"
                      } transition-all`}
                    >
                      <Icon className={`h-6 w-6 text-${skill.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
                      <p className="text-muted-foreground">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Tech Stack */}
          <div className="mt-16 animate-fade-in">
            <h3 className="text-2xl font-bold text-center mb-8">
              Tech <span className="text-gradient-primary">Stack</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "React",
                "Next.js",
                "JavaScript",
                "TypeScript",
                "Node.js",
                "C",
                "PostgreSQL",

                "Express",
              ].map((tech, index) => (
                <div
                  key={tech}
                  className="px-6 py-3 bg-card border border-primary/20 rounded-lg hover:border-primary/50 hover:glow-cyan transition-all cursor-default animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <span className="font-semibold">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
