import libraryImg from "../assets/images/library.png";
import weatherImg from "../assets/images/weather.jpeg";
import foodImg from "../assets/images/food.png";
import centerImg from "../assets/images/center.png";

import { motion } from "framer-motion";
import { ExternalLink, Github, BookOpen, CloudSun, UtensilsCrossed, School, ImageIcon } from "lucide-react";

const projects = [
  {
    title: "Library Management System",
    desc: "Full-stack CRUD application...",
    tags: ["React", "MySQL", "Php", "REST API"],
    icon: BookOpen,
    image: libraryImg,
  },
  {
    title: "Weather App",
    desc: "Real-time weather dashboard...",
    tags: ["React", "OpenWeather API", "CSS3"],
    icon: CloudSun,
    image: weatherImg,
  },
  {
    title: "Food Blog",
    desc: "A WordPress-powered food blog...",
    tags: ["WordPress", "MySQL", "Responsive-Design"],
    icon: UtensilsCrossed,
    image: foodImg,
  },
  {
    title: "Center Formation Platform",
    desc: "Management system...",
    tags: ["React", "Node.js", "MySQL", "Modern-Dashboard"],
    icon: School,
    image: centerImg,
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
                <div className="h-[200px] overflow-hidden border-b border-border">
                  <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                   />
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
