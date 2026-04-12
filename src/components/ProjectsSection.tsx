import { motion } from "framer-motion";
import { ExternalLink, Github, BookOpen, CloudSun, UtensilsCrossed, School, ImageIcon } from "lucide-react";

const projects = [
  {
    title: "Library Management System",
    desc: "Full-stack CRUD application for managing books, members, and borrowing records with role-based access control.",
    tags: ["Laravel", "MySQL", "React", "REST API"],
    icon: BookOpen,
    gradient: "from-primary/20 to-primary/5",
  },
  {
    title: "Weather App",
    desc: "Real-time weather dashboard with API integration, location search, forecasts, and beautiful data visualizations.",
    tags: ["React", "OpenWeather API", "CSS3"],
    icon: CloudSun,
    gradient: "from-accent/20 to-accent/5",
  },
  {
    title: "Food Blog",
    desc: "A WordPress-powered food blog with a responsive UI, recipe categorization, search functionality, and social sharing.",
    tags: ["WordPress", "PHP", "MySQL", "Responsive"],
    icon: UtensilsCrossed,
    gradient: "from-secondary/20 to-secondary/5",
  },
  {
    title: "Center Formation Platform",
    desc: "Management system for educational centers handling courses, students, instructors, scheduling, and enrollment.",
    tags: ["Laravel", "Node.js", "MongoDB", "Dashboard"],
    icon: School,
    gradient: "from-primary/20 to-secondary/5",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-primary">// projects</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all"
              >
                {/* Image placeholder */}
                <div className={`relative bg-gradient-to-br ${project.gradient} h-[200px] flex flex-col items-center justify-center gap-3 border-b border-border`}>
                  <Icon size={40} className="text-muted-foreground/60" />
                  <div className="flex items-center gap-2 text-muted-foreground/50">
                    <ImageIcon size={14} />
                    <span className="font-mono text-xs">Screenshot coming soon</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors">
                      <Github size={18} />
                    </a>
                    <a href="#" className="hover:text-primary transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
