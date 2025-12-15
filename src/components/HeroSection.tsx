import { useEffect, useState } from "react";
import { ChevronDown, Download, Rocket, MapPin, Code, Database, Sparkles } from "lucide-react";

const HeroSection = () => {
  const [showCursor, setShowCursor] = useState(true);
  const [typedText, setTypedText] = useState("");
  const fullText = "CS Student & Data Storyteller";

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 80);

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(typeInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid bg-animated"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-48 h-48 bg-secondary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* XP Indicator */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full animate-pulse-glow">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-heading text-sm text-primary uppercase tracking-wider">
              Level 2 · Data Analyst
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-glow">
            Sushanth Kumar
          </h1>

          {/* Animated Tagline */}
          <p className="font-heading text-2xl md:text-3xl text-secondary mb-6 h-10">
            {typedText}
            <span
              className={`inline-block w-0.5 h-8 bg-primary ml-1 ${
                showCursor ? "opacity-100" : "opacity-0"
              }`}
            />
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Second-year Computer Science student turning messy data into clear, visual stories.
            Passionate about data analytics, product thinking, and green tech.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => handleScroll("#projects")}
              className="btn-neon-solid flex items-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              Start Quest
            </button>
            <a href="#" className="btn-accent flex items-center gap-2">
              <Download className="w-5 h-5" />
              Download CV
            </a>
          </div>

          {/* Player Stats Panel */}
          <div className="panel-glow p-6 max-w-2xl mx-auto">
            <h3 className="font-heading text-lg text-primary uppercase tracking-wider mb-4 text-glow">
              Player Stats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Role</p>
                  <p className="font-heading text-foreground">Data Analyst / Aspiring PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Code className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Languages</p>
                  <p className="font-heading text-foreground">Python, SQL, Java, C</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Tools</p>
                  <p className="font-heading text-foreground">Pandas, Streamlit, Power BI, Tableau</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Location</p>
                  <p className="font-heading text-foreground">India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button
            onClick={() => handleScroll("#skills")}
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll down"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
