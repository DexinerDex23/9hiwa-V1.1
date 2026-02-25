"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CallToAction() {
    return (
        <section className="w-full py-24 px-6 lg:px-20 bg-[#4A2C2A] relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200"
                    alt="Coffee shop meeting"
                    className="w-full h-full object-cover opacity-15"
                />
                <div className="absolute inset-0 bg-[#4A2C2A]/80" />
            </div>

            {/* Animated glow orbs */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2 }}
                className="absolute -top-40 -left-40 w-96 h-96 bg-[#E89A5A]/25 blur-[120px] rounded-full pointer-events-none animate-float"
            />
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
                className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F2E6D8]/15 blur-[120px] rounded-full pointer-events-none animate-float-delayed"
            />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10"
            >
                <h2 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6 font-[var(--font-outfit)]">
                    Ready for your coffee break?
                </h2>
                <p className="text-lg md:text-xl text-white/75 font-medium max-w-2xl mb-12">
                    Join the community of ambitious Moroccans leveling up their careers, one conversation at a time.
                </p>
            </motion.div>
        </section>
    );
}
