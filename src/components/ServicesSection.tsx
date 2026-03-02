"use client";

import { motion } from "framer-motion";
import { Wrench, Settings, Rocket } from "lucide-react";

export default function ServicesSection() {
    const services = [
        {
            title: "School & Hobby Projects",
            description:
                "Fun, educational science fair builds and mini-kits. Perfect for sparking curiosity and learning the basics of electronics and coding.",
            icon: <Wrench size={40} className="text-[var(--color-neon-cyan)] mb-4" />,
            features: ["Basic Circuitry", "Arduino Fundamentals", "Science Fair Ready"],
            glowClass: "hover:shadow-glow-cyan",
            borderClass: "group-hover:border-[var(--color-neon-cyan)]",
        },
        {
            title: "Diploma Grade Models",
            description:
                "Robust prototypes with industrial-grade sensors. Designed for intermediate academic requirements and proof-of-concept validations.",
            icon: <Settings size={40} className="text-[var(--color-neon-blue)] mb-4" />,
            features: ["Advanced Sensors", "Motor Control", "Data Logging"],
            glowClass: "hover:shadow-glow-blue",
            borderClass: "group-hover:border-[var(--color-neon-blue)]",
        },
        {
            title: "Premium Final Year Projects",
            description:
                "High-end integrated systems, custom PCBs, cloud IoT, and instant web dashboards via Vibe Coding. Top-tier engineering for ultimate impact.",
            icon: <Rocket size={40} className="text-[var(--color-neon-cyan)] mb-4" />,
            features: ["Custom PCB Design", "Cloud IoT Integration", "AI/Web Dashboards"],
            glowClass: "hover:shadow-glow-cyan",
            borderClass: "group-hover:border-[var(--color-neon-cyan)]",
            isPremium: true,
        },
    ];

    return (
        <section id="services" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Engineering Tiers for Every Need
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        From basic educational kits to highly complex industrial prototypes, we deliver scalable hardware and software systems tailored to your project requirements.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.2 }}
                            className={`group glass p-8 rounded-2xl border border-[rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-2 relative ${service.glowClass} ${service.borderClass}`}
                        >
                            {service.isPremium && (
                                <div className="absolute top-0 right-0 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-blue)] text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="transform transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2 origin-left">
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[var(--color-neon-cyan)] group-hover:to-[var(--color-neon-blue)] transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-slate-400 mb-6 group-hover:text-slate-300 transition-colors">
                                {service.description}
                            </p>

                            <ul className="space-y-2 mb-8">
                                {service.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-center text-sm text-slate-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-neon-cyan)] mr-2 shadow-glow-cyan"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className="inline-block w-full text-center py-3 rounded-lg border border-slate-600 text-white font-medium hover:bg-white/5 transition-colors group-hover:border-[var(--color-neon-cyan)] group-hover:text-[var(--color-neon-cyan)] group-hover:shadow-glow-cyan"
                            >
                                Inquire Now
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute -left-[300px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-neon-blue)]/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
            <div className="absolute -right-[300px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-neon-cyan)]/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
        </section>
    );
}
