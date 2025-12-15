import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap, Rocket } from "lucide-react";

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  icon: React.ReactNode;
  type: "work" | "academic";
}

const experiences: Experience[] = [
  {
    id: 1,
    title: "Digital Government Advisory",
    company: "KPMG India",
    period: "Intern / Consultant",
    description:
      "Data analysis, dashboards, and insights for digital government and public sector problems. Contributed to strategic decision-making through data-driven recommendations.",
    icon: <Briefcase className="w-5 h-5" />,
    type: "work",
  },
  {
    id: 2,
    title: "Data / Tech Role",
    company: "Avio",
    period: "~6 months",
    description:
      "Data analysis and contributing to technology projects. Worked on building analytical solutions and supporting data infrastructure.",
    icon: <Briefcase className="w-5 h-5" />,
    type: "work",
  },
  {
    id: 3,
    title: "Academic & Personal Projects",
    company: "Self-Directed",
    period: "Ongoing",
    description:
      "Public Transport Optimization, AI-Augmented DevOps, analytics dashboards, and experiments. Building practical skills through hands-on projects.",
    icon: <GraduationCap className="w-5 h-5" />,
    type: "academic",
  },
];

const TimelineItem = ({
  experience,
  index,
  isVisible,
}: {
  experience: Experience;
  index: number;
  isVisible: boolean;
}) => {
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`relative flex items-center justify-center mb-12 last:mb-0 ${
        isVisible
          ? isLeft
            ? "animate-slide-right"
            : "animate-slide-left"
          : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 200}ms` }}
    >
      {/* Desktop Layout */}
      <div className="hidden md:flex items-center w-full">
        {/* Left Side */}
        <div className={`w-5/12 ${isLeft ? "pr-8" : ""}`}>
          {isLeft && (
            <div className="panel-glow p-6 text-right">
              <div className="flex items-center justify-end gap-3 mb-2">
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {experience.title}
                  </h3>
                  <p className="text-primary font-heading">{experience.company}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  {experience.icon}
                </div>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                {experience.period}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {experience.description}
              </p>
            </div>
          )}
        </div>

        {/* Center Dot */}
        <div className="relative w-2/12 flex justify-center">
          <div className="timeline-dot z-10" />
        </div>

        {/* Right Side */}
        <div className={`w-5/12 ${!isLeft ? "pl-8" : ""}`}>
          {!isLeft && (
            <div className="panel-glow p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                  {experience.icon}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {experience.title}
                  </h3>
                  <p className="text-secondary font-heading">{experience.company}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                {experience.period}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {experience.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden w-full pl-8">
        <div className="absolute left-0 top-0">
          <div className="timeline-dot" />
        </div>
        <div className="panel-glow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-primary/10 rounded-lg text-primary">
              {experience.icon}
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {experience.title}
              </h3>
              <p className="text-primary font-heading text-sm">{experience.company}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
            {experience.period}
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {experience.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 md:py-32 bg-grid relative"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-2">Journey</p>
          <h2 className="section-title">Career Log</h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block timeline-line" />
          <div className="md:hidden absolute left-[7px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

          {/* Timeline Items */}
          {experiences.map((experience, index) => (
            <TimelineItem
              key={experience.id}
              experience={experience}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
