import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2 } from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    title: "Computer Engineering Degree",
    subtitle: "Bachelor's in Computer Engineering",
    desc: "Solid foundation in algorithms, data structures, networking, and system design.",
    accent: "primary" as const,
  },
  {
    icon: Briefcase,
    title: "One Year Professional Experience",
    subtitle: "Full-Stack Development",
    desc: "Building production-grade applications with modern frameworks and best practices.",
    accent: "secondary" as const,
  },
  {
    icon: Code2,
    title: "Full-Stack Expertise",
    subtitle: "Frontend & Backend Mastery",
    desc: "From responsive UIs with React to robust APIs with Laravel and Node.js, delivering end-to-end solutions.",
    accent: "accent" as const,
  },
];

const colorMap = {
  primary: "border-primary/40 text-primary bg-primary/10",
  secondary: "border-secondary/40 text-secondary bg-secondary/10",
  accent: "border-accent/40 text-accent bg-accent/10",
};

const ExperienceSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-primary">// about_me</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Experience & Background
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${colorMap[item.accent]}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                <p className="text-sm text-primary font-mono mb-3">{item.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
