import { useEffect, useRef, useState } from "react";
import { Database, Brain, Code, MessageSquare } from "lucide-react";

interface Skill {
  name: string;
  level: number;
  description: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Data & Analytics",
    icon: <Database className="w-6 h-6" />,
    color: "primary",
    skills: [
      { name: "Data Analysis (Python, Pandas, NumPy)", level: 90, description: "Expert in data manipulation and analysis" },
      { name: "SQL & Databases", level: 85, description: "Proficient in complex queries and database design" },
      { name: "Data Visualization", level: 88, description: "Matplotlib, Seaborn, Power BI, Tableau" },
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: <Brain className="w-6 h-6" />,
    color: "secondary",
    skills: [
      { name: "ML Fundamentals", level: 75, description: "Classification, regression, clustering" },
      { name: "Deep Learning Basics", level: 60, description: "Neural networks, CNNs, LSTMs" },
      { name: "Model Evaluation", level: 70, description: "Cross-validation, metrics, tuning" },
    ],
  },
  {
    title: "Development",
    icon: <Code className="w-6 h-6" />,
    color: "accent",
    skills: [
      { name: "Python", level: 92, description: "Primary language for data and automation" },
      { name: "SQL", level: 85, description: "Complex queries and optimization" },
      { name: "Java & C", level: 65, description: "Core programming fundamentals" },
      { name: "Streamlit & APIs", level: 78, description: "Interactive dashboards and integrations" },
    ],
  },
  {
    title: "Product & Communication",
    icon: <MessageSquare className="w-6 h-6" />,
    color: "primary",
    skills: [
      { name: "Product Thinking", level: 80, description: "User-centric approach to solutions" },
      { name: "Data Storytelling", level: 88, description: "Translating insights for stakeholders" },
      { name: "Stakeholder Communication", level: 82, description: "Clear, actionable presentations" },
    ],
  },
];

const SkillBar = ({
  skill,
  isVisible,
  delay,
}: {
  skill: Skill;
  isVisible: boolean;
  delay: number;
}) => {
  const [width, setWidth] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setWidth(skill.level);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.level, delay]);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-heading text-sm text-foreground">{skill.name}</span>
        <span className="font-heading text-sm text-primary">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{ width: `${width}%`, transitionDelay: `${delay}ms` }}
        />
      </div>
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-card border border-border rounded-lg text-xs text-muted-foreground whitespace-nowrap z-10 animate-fade-in">
          {skill.description}
        </div>
      )}
    </div>
  );
};

const SkillTree = () => {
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
      id="skills"
      ref={sectionRef}
      className="py-20 md:py-32 bg-grid relative"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-2">Abilities</p>
          <h2 className="section-title">Skill Tree</h2>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`panel-glow p-6 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-3 rounded-lg ${
                    category.color === "primary"
                      ? "bg-primary/10 text-primary"
                      : category.color === "secondary"
                      ? "bg-secondary/10 text-secondary"
                      : "bg-accent/10 text-accent"
                  }`}
                >
                  {category.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    isVisible={isVisible}
                    delay={categoryIndex * 150 + skillIndex * 100}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillTree;
