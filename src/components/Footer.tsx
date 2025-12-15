import { Gamepad2, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-primary" />
            <span className="font-heading text-lg font-bold text-foreground">
              Sushanth <span className="text-primary">//</span>{" "}
              <span className="text-muted-foreground text-sm">Data Player</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-destructive" fill="currentColor" /> by Sushanth Kumar
            <span className="mx-2">•</span>
            © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
