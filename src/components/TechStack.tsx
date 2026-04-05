import { motion } from "framer-motion";

const techs = [
  { name: "HTML5", color: "#E34F26" },
  { name: "CSS3", color: "#1572B6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "React", color: "#61DAFB" },
  { name: "Python", color: "#3776AB" },
  { name: "PHP", color: "#777BB4" },
  { name: "MySQL", color: "#4479A1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Laravel", color: "#FF2D20" },
  { name: "Node.js", color: "#339933" },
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
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: tech.color }}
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
              className="group flex flex-col items-center gap-3 bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:glow-primary transition-all cursor-default"
            >
              <div
                className="w-4 h-4 rounded-full group-hover:scale-125 transition-transform"
                style={{ backgroundColor: tech.color }}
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
