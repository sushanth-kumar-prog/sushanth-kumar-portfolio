import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, Folder, Filter } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: string;
  github: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Netflix Data Cleaning",
    description:
      "Cleaned and standardized a raw Netflix titles dataset using Python, handling missing values, removing duplicates, and converting dates for downstream analysis.",
    tech: ["Python", "Pandas", "CSV"],
    category: "Data",
    github: "https://github.com/sushanth-kumar-prog/https---github.com-sushanth-kumar-prog-elevate-internship-task-1",
  },
  {
    id: 2,
    title: "AI-Augmented DevOps Framework",
    description:
      "Simulated an AI-augmented DevOps pipeline with ML models for carbon-aware scheduling, security scanning, and an explainable Streamlit dashboard.",
    tech: ["Python", "LSTM", "DQN", "CNN", "Streamlit"],
    category: "DevOps",
    github: "https://github.com/sushanth-kumar-prog/devops",
  },
  {
    id: 3,
    title: "Public Transport Optimization",
    description:
      "Analyzed ridership, delay, and congestion data to build forecasting and clustering models, with insights surfaced through a Streamlit dashboard.",
    tech: ["Python", "Time Series", "Clustering", "Streamlit"],
    category: "Data",
    github: "https://github.com/sushanth-kumar-prog/DATA-ANALYSIS-PTS",
  },
  {
    id: 4,
    title: "Mall Customer Segmentation",
    description:
      "Applied K-Means clustering to segment mall customers by income and spending behavior, deriving targeted marketing strategies for each group.",
    tech: ["Python", "K-Means", "EDA", "Visualization"],
    category: "ML",
    github: "#",
  },
  {
    id: 5,
    title: "Iris Species Classification",
    description:
      "Built a Decision Tree classifier on the Iris dataset to predict flower species from measurements, with visual decision explanations.",
    tech: ["Python", "Scikit-learn", "Decision Tree"],
    category: "ML",
    github: "#",
  },
];

const categories = ["All", "Data", "ML", "DevOps"];

const ProjectCard = ({
  project,
  isVisible,
  delay,
}: {
  project: Project;
  isVisible: boolean;
  delay: number;
}) => {
  return (
    <div
      className={`panel-glow p-6 group hover:scale-[1.02] transition-all duration-500 card-glow-hover ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-primary/10 rounded-lg">
          <Folder className="w-6 h-6 text-primary" />
        </div>
        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="View on GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Open project"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span key={tech} className="badge">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" ref={sectionRef} className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="section-subtitle mb-2">Portfolio</p>
          <h2 className="section-title">Active Quests</h2>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-heading text-sm uppercase tracking-wider transition-all duration-300 ${
                activeFilter === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              {category === "All" && <Filter className="w-4 h-4" />}
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isVisible={isVisible}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
