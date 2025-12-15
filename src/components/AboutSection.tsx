import { useEffect, useRef, useState } from "react";
import { User, Target, Leaf, Bus, Lightbulb } from "lucide-react";

const interests = [
  { icon: <Target className="w-5 h-5" />, label: "Data Analytics" },
  { icon: <Lightbulb className="w-5 h-5" />, label: "Product Management" },
  { icon: <Leaf className="w-5 h-5" />, label: "Green Tech" },
  { icon: <Bus className="w-5 h-5" />, label: "Public Mobility" },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-2">Background</p>
          <h2 className="section-title">Player Lore</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className={`panel-glow p-8 md:p-12 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Avatar */}
              <div className="relative">
                <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center animate-pulse-glow">
                  <User className="w-20 h-20 text-primary/60" />
                </div>
                <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-heading uppercase">
                  Lvl 2
                </div>
              </div>

              {/* Bio */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Sushanth Kumar
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Second-year <span className="text-primary font-medium">BE CSE</span> student with a passion for 
                  transforming complex datasets into compelling dashboards and stories. 
                  I bridge the gap between raw data and non-technical stakeholders, 
                  making insights accessible and actionable.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Interested in the intersection of <span className="text-secondary font-medium">data analytics</span>, 
                  <span className="text-secondary font-medium"> product management</span>, and 
                  <span className="text-secondary font-medium"> AI</span>. I'm particularly drawn to sustainability 
                  and green tech, believing that data can drive meaningful environmental change.
                </p>

                {/* Interest Tags */}
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  {interests.map((interest) => (
                    <div
                      key={interest.label}
                      className="flex items-center gap-2 px-4 py-2 bg-muted/30 border border-border/50 rounded-lg text-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                    >
                      {interest.icon}
                      <span className="font-heading">{interest.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
