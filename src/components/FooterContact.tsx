"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Cpu } from "lucide-react";

export default function FooterContact() {
    // Replace with actual WhatsApp number
    const whatsappNumber = "919488976268";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi!%20I'm%20interested%20in%20a%20project%20consultation.`;

    return (
        <footer id="contact" className="pt-24 pb-12 relative overflow-hidden bg-[var(--color-deep-black)]">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-neon-blue)]/50 to-transparent" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto glass rounded-3xl p-10 md:p-16 border border-[rgba(255,255,255,0.05)] text-center mb-20 relative overflow-hidden">
                    {/* Subtle glow inside card */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[var(--color-neon-cyan)]/10 rounded-full blur-[80px] pointer-events-none" />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="relative z-10"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            Ready to Build the Future?
                        </h2>
                        <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                            Whether it's a critical final-year project, a complex rover sub-system, or an automated industrial dashboard — drop a message. Let's make it a reality.
                        </p>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#25D366] text-white font-bold text-lg transition-all hover:scale-105 hover:bg-[#1ebe5d] shadow-[0_0_20px_rgba(37,211,102,0.4)] active:scale-95 group"
                        >
                            <MessageCircle size={24} className="group-hover:animate-bounce" />
                            Start Chat on WhatsApp
                        </a>
                    </motion.div>
                </div>

                {/* Bottom Footer Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-5 border-t border-slate-800 pt-10">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 group">
                            <div className="text-[var(--color-neon-cyan)] shadow-glow-cyan rounded-full p-1 border border-transparent group-hover:border-[var(--color-neon-cyan)] transition-colors">
                                <Cpu size={24} />
                            </div>
                            <span className="text-xl font-bold tracking-wider text-white">
                                Vibe<span className="text-[var(--color-neon-blue)]">Tech</span>
                            </span>
                        </div>
                        <p className="text-slate-500 text-sm max-w-xs">
                            Next-generation hardware and software engineering agency. From idea to prototype.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:justify-around">
                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-semibold mb-2">Connect</h4>
                            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm flex items-center gap-2">
                                <MessageCircle size={16} /> WhatsApp
                            </a>
                            <a href="mailto:hello@vibetech.dev" className="text-slate-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm flex items-center gap-2">
                                <Mail size={16} /> hello@vibetech.dev
                            </a>
                            <p className="text-slate-400 text-sm flex items-center gap-2">
                                <MapPin size={16} /> Global Remote
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-semibold mb-2">Navigation</h4>
                            <a href="#home" className="text-slate-400 hover:text-white transition-colors text-sm">Home</a>
                            <a href="#services" className="text-slate-400 hover:text-white transition-colors text-sm">Services</a>
                            <a href="#credentials" className="text-slate-400 hover:text-white transition-colors text-sm">Credentials</a>
                        </div>
                    </div>
                </div>

                <div className="text-center text-slate-600 text-xs mt-16 pt-6 border-t border-slate-900 border-dashed">
                    &copy; {new Date().getFullYear()} VibeTech Agency. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
