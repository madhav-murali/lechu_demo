import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"

const projects = [
    {
        title: "E-Commerce Platform",
        desc: "A full-scale e-commerce solution with real-time inventory management.",
        tags: ["React", "Node.js", "MongoDB"],
        gradient: "from-pink-500 to-rose-500"
    },
    {
        title: "AI Task Manager",
        desc: "Smart task prioritization app using local LLMs.",
        tags: ["Python", "TensorFlow", "React Native"],
        gradient: "from-purple-500 to-indigo-500"
    },
    {
        title: "Crypto Dashboard",
        desc: "Real-time cryptocurrency tracking and portfolio analysis.",
        tags: ["Next.js", "Web3", "Tailwind"],
        gradient: "from-blue-500 to-cyan-500"
    },
]

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-muted/30">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        A selection of my recent works demonstrating my improved skills.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group rounded-3xl bg-card border border-border overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Image Placeholder */}
                            <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground mb-4 flex-grow">{project.desc}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-secondary/20 text-secondary text-xs rounded-full font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4 mt-auto">
                                    <button className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                                        <ExternalLink size={16} /> Live Demo
                                    </button>
                                    <button className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                                        <Github size={16} /> Code
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
