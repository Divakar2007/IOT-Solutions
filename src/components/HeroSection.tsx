"use client";

import { motion } from "framer-motion";
import { Cpu, Wifi, Server, Database, Activity, Code2 } from "lucide-react";

export default function HeroSection() {
    const floatVariants = {
        animate: {
            y: [0, -20, 0],
            transition: {
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
            },
        },
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background Gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-neon-blue)]/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-[var(--color-neon-cyan)]/20 rounded-full blur-[100px] -z-10" />

            {/* Floating Background Icons */}
            <div className="absolute inset-0 z-0 overflow-hidden opacity-20 pointer-events-none">
                <motion.div variants={floatVariants} animate="animate" className="absolute top-[20%] left-[15%] text-[var(--color-neon-cyan)]">
                    <Cpu size={64} />
                </motion.div>
                <motion.div variants={floatVariants} animate="animate" transition={{ delay: 1 }} className="absolute bottom-[25%] left-[20%] text-[var(--color-neon-blue)]">
                    <Database size={56} />
                </motion.div>
                <motion.div variants={floatVariants} animate="animate" transition={{ delay: 2 }} className="absolute top-[30%] right-[15%] text-[var(--color-neon-cyan)]">
                    <Wifi size={72} />
                </motion.div>
                <motion.div variants={floatVariants} animate="animate" transition={{ delay: 0.5 }} className="absolute bottom-[20%] right-[25%] text-[var(--color-neon-blue)]">
                    <Activity size={48} />
                </motion.div>
                <motion.div variants={floatVariants} animate="animate" transition={{ delay: 1.5 }} className="absolute top-[10%] left-[50%] text-slate-500">
                    <Server size={40} />
                </motion.div>
                <motion.div variants={floatVariants} animate="animate" transition={{ delay: 2.5 }} className="absolute bottom-[10%] right-[40%] text-slate-500">
                    <Code2 size={50} />
                </motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-[var(--color-neon-cyan)]/30 text-[var(--color-neon-cyan)] text-sm font-medium mb-8 shadow-glow-cyan"
                >
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-neon-cyan)] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-neon-cyan)]"></span>
                    </span>
                    Next-Gen Hardware & Software Agency
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-5xl"
                >
                    Hardware Engineered to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-blue)]">Perfection</span>.
                    <br className="hidden md:block" /> Software Delivered Instantly.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl leading-relaxed"
                >
                    End-to-end IoT, Robotics, and Embedded System solutions. From final-year academic projects to rugged industrial prototypes.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-5"
                >
                    <a
                        href="#contact"
                        className="group relative px-8 py-4 rounded-lg bg-[var(--color-neon-blue)] text-white font-bold text-lg overflow-hidden transition-all hover:scale-105 shadow-glow-blue active:scale-95 flex items-center justify-center gap-2"
                    >
                        <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
                        <span className="relative">Get a Free Project Consultation</span>
                    </a>

                    <a
                        href="#services"
                        className="group px-8 py-4 rounded-lg bg-transparent border-2 border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] font-bold text-lg transition-all hover:scale-105 hover:bg-[var(--color-neon-cyan)]/10 hover:shadow-glow-cyan active:scale-95 flex items-center justify-center gap-2 glass"
                    >
                        View Services
                    </a>
                </motion.div>
            </div>

            {/* Decorative Bottom Line */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-neon-cyan)]/50 to-transparent" />
        </section>
    );
}
