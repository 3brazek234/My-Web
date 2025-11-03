import { Briefcase, Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { experiences } from "@/lib/data";

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-4">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              Career Journey
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient-primary">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A track record of building innovative solutions and driving
            technical excellence
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary opacity-30 hidden sm:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative animate-fade-in opacity-0`}
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationFillMode: "forwards",
                }}
              >
                <div
                  className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-primary glow-cyan hidden sm:block z-10" />

                  {/* Content card */}
                  <div className="w-full md:w-[calc(50%-2rem)] ml-16 sm:ml-0">
                    <Card className="group hover:scale-[1.02] transition-all duration-300 border-primary/20 bg-card/50 backdrop-blur-sm hover:glow-cyan">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <CardTitle className="text-2xl group-hover:text-gradient-primary transition-all">
                            {exp.role}
                          </CardTitle>
                          <div className="flex items-center gap-1 text-muted-foreground text-sm whitespace-nowrap">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                        <CardDescription className="text-primary font-medium text-base">
                          {exp.company}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {exp.description}
                        </p>
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-foreground">
                            Key Achievements:
                          </p>
                          <ul className="space-y-1">
                            {exp.highlights.map((highlight, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-muted-foreground flex items-start gap-2"
                              >
                                <span className="text-primary mt-1">▹</span>
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
