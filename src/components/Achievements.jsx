import { motion } from "framer-motion"
import { Trophy, Star, Award } from "lucide-react"

const achievements = [
    {
        title: "Hackathon Winner",
        desc: "First place in National Web Dev Hackathon 2025",
        icon: Trophy,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10"
    },
    {
        title: "Open Source Contributor",
        desc: "Active contributor to major React ecosystems",
        icon: Star,
        color: "text-purple-500",
        bg: "bg-purple-500/10"
    },
    {
        title: "Best UI/UX Design",
        desc: "Awarded for exceptional user interface design",
        icon: Award,
        color: "text-pink-500",
        bg: "bg-pink-500/10"
    }
]

export default function Achievements() {
    return (
        <section id="achievements" className="py-24 relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[5%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Achievements</h2>
                    <div className="h-1 w-20 bg-primary rounded-full" />
                </motion.div>

                <div className="grid gap-8 md:grid-cols-3">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.3)]"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <item.icon className={`w-7 h-7 ${item.color}`} />
                            </div>
                            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                            <p className="text-muted-foreground">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
