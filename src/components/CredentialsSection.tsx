"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Trophy, Microchip, Users } from "lucide-react";

export default function CredentialsSection() {
    const stats = [
        {
            icon: <Users size={32} className="text-[var(--color-neon-blue)]" />,
            value: "Core Developer",
            label: "iQube & Qbotics Member",
        },
        {
            icon: <Trophy size={32} className="text-yellow-400" />,
            value: "13th Globally",
            label: "International Rover Challenge",
        },
    ];

    const technologies = [
        "ESP32",
        "STM32",
        "C/C++",
        "Python",
        "PCB Design",
        "Next.js",
        "Tailwind CSS",
        "AI Dashboards",
    ];

    return (
        <section id="credentials" className="py-24 bg-gradient-to-b from-transparent to-[var(--color-neon-blue)]/5 relative border-y border-[rgba(255,255,255,0.02)]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left Column - Text content */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <ShieldCheck className="text-[var(--color-neon-cyan)]" size={36} />
                                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                                    Battle-Tested <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-cyan)]">
                                        Engineering
                                    </span>
                                </h2>
                            </div>

                            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                                Hardware is hard, but it doesn't have to be. I bring years of rigorous competitive robotics experience directly to your projects.
                                As a Core Robotics Developer at <span className="text-white font-semibold">iQube</span> and an integral member of the <span className="text-white font-semibold">Qbotics</span> team,
                                I've built systems that perform under immense pressure.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className="glass p-5 rounded-xl border border-[rgba(255,255,255,0.05)] flex flex-col gap-2">
                                        <div className="mb-2">{stat.icon}</div>
                                        <div className="text-2xl font-bold text-white tracking-tight">{stat.value}</div>
                                        <div className="text-sm text-slate-400">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Tech Stack */}
                    <div className="lg:w-1/2 w-full">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="glass p-8 md:p-10 rounded-2xl border border-[rgba(255,255,255,0.1)] shadow-2xl relative overflow-hidden"
                        >
                            {/* Background Glow */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--color-neon-cyan)]/20 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[var(--color-neon-blue)]/20 rounded-full blur-3xl pointer-events-none" />

                            <div className="flex items-center gap-3 mb-8 relative z-10">
                                <Microchip className="text-[var(--color-neon-blue)]" size={28} />
                                <h3 className="text-2xl font-bold text-white">Full-Stack Expertise</h3>
                            </div>

                            <p className="text-slate-400 mb-8 relative z-10">
                                From low-level microcontrollers to high-performance, AI-driven web dashboards. Seamlessly bridging the gap between embedded hardware and instant web accessibility.
                            </p>

                            <div className="flex flex-wrap gap-3 relative z-10">
                                {technologies.map((tech, index) => (
                                    <motion.span
                                        key={index}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        className="px-4 py-2 rounded-full border border-slate-700 bg-[rgba(15,23,42,0.5)] text-slate-200 text-sm font-medium hover:border-[var(--color-neon-cyan)] hover:text-white transition-colors cursor-default shadow-sm hover:shadow-glow-cyan"
                                    >
                                        {tech}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
