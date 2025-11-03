import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground flex items-center gap-2">
              © {currentYear} Full-Stack Developer. Built with{" "}
              <Heart className="h-4 w-4 text-primary animate-pulse" /> and modern
              tech
            </p>

            <div className="flex gap-4">
              <a
                href="https://github.com/3brazek234"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all hover:glow-cyan"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ahmed-hamdy-3bdelrazek/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all hover:glow-cyan"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:ahmedhamdyz22435@gmail.com"
                className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all hover:glow-cyan"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
