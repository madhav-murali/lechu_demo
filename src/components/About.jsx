import { motion } from "framer-motion"
import { Code2, Palette, Globe, Terminal } from "lucide-react"

const skills = [
    { name: "Frontend", icon: Palette, desc: "React, Tailwind, Framer Motion" },
    { name: "Backend", icon: Terminal, desc: "Node.js, Express, Postgres" },
    { name: "Architecture", icon: Code2, desc: "Clean Code, Scalable Systems" },
    { name: "Deployment", icon: Globe, desc: "Vercel, Docker, CI/CD" },
]

export default function About() {
    return (
        <section id="about" className="py-24 bg-muted/30">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        I'm a passionate developer who bridges the gap between design and engineering.
                        I love solving complex problems with simple, elegant solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors shadow-sm hover:shadow-lg group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                <skill.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                            <p className="text-muted-foreground text-sm">{skill.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
