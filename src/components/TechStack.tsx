import { motion } from "framer-motion";

const techs = [
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css3", color: "1572B6" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Java", slug: "openjdk", color: "ED8B00" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "PHP", slug: "php", color: "777BB4" },
  { name: "MySQL", slug: "mysql", color: "4479A1" },
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "Laravel", slug: "laravel", color: "FF2D20" },
  { name: "Node.js", slug: "nodedotjs", color: "339933" },
  { name: "WordPress", slug: "wordpress", color: "21759B" },
  { name: "GitHub", slug: "github", color: "F8FAFC" },
  { name: "GitLab", slug: "gitlab", color: "FC6D26" },
  { name: "Docker", slug: "docker", color: "2496ED" },
  { name: "ArgoCD", slug: "argo", color: "EF7B4D" },
  { name: "N8N", slug: "n8n", color: "EA4B71" },
  { name: "Claude", slug: "anthropic", color: "D4A574" },
];

const TechStack = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-primary">// tech_stack</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Technologies I Work With
          </h2>
        </motion.div>

        {/* Marquee */}
        <div className="overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-marquee w-max gap-6">
            {[...techs, ...techs].map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4 min-w-[180px] hover:border-primary/50 transition-colors"
              >
                <img
                  src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                  alt={tech.name}
                  className="w-8 h-8 shrink-0"
                  loading="lazy"
                />
                <span className="font-mono text-sm font-medium text-foreground">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-12">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col items-center gap-3 bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all cursor-default"
            >
              <img
                src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                alt={tech.name}
                className="w-10 h-10 group-hover:scale-125 transition-transform"
                loading="lazy"
              />
              <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
