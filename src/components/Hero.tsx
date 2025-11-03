import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import headshot from "@/assets/WhatsApp Image 2025-11-01 at 8.32.20 AM.jpeg";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left: Text Content */}
          <div className="space-y-6 animate-fade-in ">
            <div className="space-y-2">
              <p className="text-primary text-lg font-semibold animate-fade-in-up">
                Hello, I'm Ahmed Hamdy Abd-ELrazek
              </p>
              <h1 className="text-5xl md:text-7xl font-black animate-fade-in-up">
                <span className="text-gradient-primary">Full-Stack</span>
                <br />
                Developer
              </h1>
            </div>

            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed animate-fade-in-up">
              Crafting exceptional digital experiences with modern technologies.
              Specialized in building scalable web applications from frontend to
              backend.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan group"
              >
                View My Work
                <Download className="ml-2 h-4 w-4 group-hover:animate-bounce" />
              </Button>
              <a
                href="https://drive.google.com/file/d/1HvTfTGu40AXe1tXJNVSr8k7vFxfCkgRY/view?usp=sharing"
                download
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10"
                >
                  CV
                </Button>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/3brazek234"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all hover:glow-cyan"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ahmed-hamdy-3bdelrazek/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all hover:glow-cyan"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:ahmedhamdyz22435@gmail.com"
                className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all hover:glow-cyan"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right: Headshot */}
          <div className="relative animate-fade-in-up">
            <div className="relative w-full max-w-md mx-auto">
              {/* Glowing border effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full blur-lg opacity-75 animate-glow-pulse" />
              <div className="relative">
                <img
                  src={headshot}
                  alt="Developer Portrait"
                  className="relative rounded-full w-full h-auto border-4 border-card shadow-2xl"
                />
              </div>
            </div>

            {/* Floating tech badges */}
            <div className="absolute -top-4 -right-4 bg-card border border-primary/30 rounded-lg px-4 py-2 shadow-lg animate-float glow-cyan">
              <p className="text-primary font-semibold">5+ Years</p>
            </div>
            <div
              className="absolute -bottom-4 -left-4 bg-card border border-secondary/30 rounded-lg px-4 py-2 shadow-lg animate-float glow-purple"
              style={{ animationDelay: "1s" }}
            >
              <p className="text-secondary font-semibold">50+ Projects</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
