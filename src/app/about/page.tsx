"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[#faf5ef]">
            <Navbar />

            <main className="flex-1 w-full pb-24">
                {/* Header Section */}
                <section className="relative pt-32 pb-20 px-6 lg:px-20 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-[-50px] left-[-100px] w-[500px] h-[500px] bg-[#E89A5A]/10 blur-[120px] rounded-full pointer-events-none animate-float"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                        className="absolute top-[100px] right-[-50px] w-[400px] h-[400px] bg-[#F2E6D8]/60 blur-[100px] rounded-full pointer-events-none animate-float-delayed"
                    />

                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-[#4A2C2A] font-extrabold text-5xl md:text-7xl tracking-tight mb-8 font-[var(--font-outfit)]"
                        >
                            Our Story
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-[#4A2C2A]/60 font-medium leading-relaxed"
                        >
                            We built 9hiwa to bring the warmth of a Moroccan café to the digital world. A place where meaningful connections happen, knowledge is shared freely, and careers are transformed through authentic mentorship.
                        </motion.p>
                    </div>
                </section>

                {/* Vision & Mission Image Section */}
                <section className="px-6 lg:px-20 mb-24">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-[#4A2C2A]/10 mb-16 border border-[#4A2C2A]/[0.06]"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200"
                                alt="People conversing in a warm cafe environment"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/60 via-transparent to-transparent" />
                            <div className="absolute bottom-10 left-10 right-10">
                                <h3 className="text-white font-bold text-3xl md:text-4xl font-[var(--font-outfit)]">Building tables, not walls.</h3>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                            >
                                <h3 className="text-[#E89A5A] font-bold text-lg uppercase tracking-widest mb-4">The Problem</h3>
                                <h4 className="text-[#4A2C2A] font-bold text-3xl mb-6 font-[var(--font-outfit)]">Navigating success shouldn&apos;t be a solo journey.</h4>
                                <p className="text-[#4A2C2A]/60 text-lg leading-relaxed">
                                    Too many talented Moroccans struggle to find the right guidance. Formal networking events can feel stiff and transactional, while reaching out on LinkedIn often leads to ignored messages. There was a missing bridge between ambition and experience.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <h3 className="text-[#E89A5A] font-bold text-lg uppercase tracking-widest mb-4">Our Solution</h3>
                                <h4 className="text-[#4A2C2A] font-bold text-3xl mb-6 font-[var(--font-outfit)]">A virtual café for authentic conversations.</h4>
                                <p className="text-[#4A2C2A]/60 text-lg leading-relaxed">
                                    9hiwa removes the friction. We&apos;ve created a space where you can sit down with industry leaders, ask the hard questions, and get genuine advice. It&apos;s mentorship stripped of pretense, built on the Moroccan value of welcoming dialogue.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Global Impact */}
                <section className="bg-white py-24 px-6 lg:px-20 border-y border-[#4A2C2A]/[0.06] relative overflow-hidden">
                    {/* Subtle orb */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E89A5A]/5 blur-[150px] rounded-full pointer-events-none" />

                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="text-[#4A2C2A] font-bold text-4xl mb-8 font-[var(--font-outfit)]"
                        >
                            For Moroccans, Everywhere.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-[#4A2C2A]/60 text-xl leading-relaxed max-w-2xl mx-auto"
                        >
                            Whether you&apos;re studying in Casablanca, interning in Paris, or building a startup in Silicon Valley, 9hiwa connects the diaspora. The collective knowledge of our community is our greatest asset.
                        </motion.p>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
