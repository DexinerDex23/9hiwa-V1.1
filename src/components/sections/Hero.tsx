"use client";

import { Play } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function Hero() {
    return (
        <section className="relative w-full min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-[#faf5ef] px-6 py-20">
            {/* Animated gradient orbs */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute top-[-15%] right-[5%] w-[600px] h-[600px] bg-[#E89A5A]/15 blur-[120px] rounded-full animate-float"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                    className="absolute bottom-[-15%] left-[0%] w-[500px] h-[500px] bg-[#4A2C2A]/8 blur-[120px] rounded-full animate-float-delayed"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
                    className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-[#F2E6D8]/60 blur-[100px] rounded-full animate-float-slow"
                />

                {/* Floating Avatars */}
                <motion.img
                    initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }}
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150" alt="Mentor"
                    className="absolute top-[20%] left-[15%] w-16 h-16 rounded-full object-cover border-[3px] border-white shadow-lg shadow-[#4A2C2A]/10 hidden lg:block hover:scale-110 transition-transform cursor-pointer"
                />
                <motion.img
                    initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.7 }}
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150" alt="Mentor"
                    className="absolute top-[30%] right-[12%] w-20 h-20 rounded-full object-cover border-[3px] border-white shadow-lg shadow-[#4A2C2A]/10 hidden lg:block hover:scale-110 transition-transform cursor-pointer"
                />
                <motion.img
                    initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.9 }}
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150" alt="Mentor"
                    className="absolute bottom-[25%] left-[20%] w-14 h-14 rounded-full object-cover border-[3px] border-white shadow-lg shadow-[#4A2C2A]/10 hidden lg:block hover:scale-110 transition-transform cursor-pointer"
                />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10 gap-8"
            >
                {/* Badge */}
                <motion.div variants={itemVariants} className="flex items-center gap-2 bg-[#E89A5A]/10 border border-[#E89A5A]/25 px-4 py-1.5 rounded-full text-[#E89A5A] font-semibold text-sm animate-pulse-glow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
                    Moroccan authenticity.
                </motion.div>

                {/* Headlines */}
                <motion.h1 variants={itemVariants} className="text-[48px] md:text-[72px] lg:text-[84px] leading-[1.05] font-extrabold text-[#4A2C2A] tracking-tight font-[var(--font-outfit)]">
                    Real conversations.<br />
                    <span className="gradient-text-warm">Real mentors.</span>
                </motion.h1>

                <motion.p variants={itemVariants} className="text-lg md:text-xl text-[#4A2C2A]/60 max-w-2xl font-medium leading-relaxed">
                    Connect with experienced professionals who understand your journey. No fluff, just authentic advice and actionable insight tailored to the Moroccan market.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4 w-full sm:w-auto">
                    <Link href="/mentors" className="btn-dark w-full sm:w-auto px-8 py-4 rounded-full text-lg text-center inline-block">
                        Find your mentor
                    </Link>
                    <Link href="/#how-it-works" className="flex items-center justify-center gap-2 border-2 border-[#F2E6D8] bg-white/60 backdrop-blur-md w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-[#4A2C2A] text-lg hover:bg-white hover:border-[#E89A5A]/40 transition-all duration-300 shadow-sm group">
                        <Play className="w-5 h-5 text-[#E89A5A] group-hover:scale-110 transition-transform" fill="currentColor" />
                        See how it works
                    </Link>
                </motion.div>
            </motion.div>

            {/* Featured Hero Image */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="w-full max-w-5xl mx-auto mt-16 relative rounded-3xl overflow-hidden shadow-2xl shadow-[#4A2C2A]/10 z-10 border border-[#4A2C2A]/[0.06]"
            >
                <div className="aspect-[16/9] md:aspect-[21/9] w-full relative">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200"
                        alt="Mentorship session at a cafe"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/30 via-transparent to-transparent" />
                </div>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                className="w-full max-w-4xl mx-auto mt-20 p-6 md:p-8 glass-card rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-[#4A2C2A]/[0.06] z-10"
            >
                <div className="flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-bold text-[#E89A5A]">50+</span>
                    <span className="text-sm text-[#4A2C2A]/50 mt-1">Verified Mentors</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-bold text-[#E89A5A]">1.2k+</span>
                    <span className="text-sm text-[#4A2C2A]/50 mt-1">Sessions Held</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center pb-2">
                    <span className="text-3xl font-bold text-[#E89A5A]">4.9/5</span>
                    <span className="text-sm text-[#4A2C2A]/50 mt-1">Average Rating</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-bold text-[#E89A5A]">24h</span>
                    <span className="text-sm text-[#4A2C2A]/50 mt-1">Avg Response</span>
                </div>
            </motion.div>
        </section>
    );
}
