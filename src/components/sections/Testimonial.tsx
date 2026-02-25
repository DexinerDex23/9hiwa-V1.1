"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonial() {
    return (
        <section className="w-full py-24 px-6 lg:px-20 bg-white relative">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E89A5A]/25 to-transparent" />

            <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-[#4A2C2A] font-bold text-4xl md:text-5xl tracking-tight mb-12 font-[var(--font-outfit)]"
                >
                    Community Chatter
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="relative bg-[#faf5ef] p-12 rounded-3xl border border-[#4A2C2A]/[0.06] border-l-[3px] border-l-[#E89A5A]/50 shadow-sm"
                >
                    <Quote className="absolute top-8 left-8 w-10 h-10 text-[#E89A5A]/20" />
                    <p className="text-xl md:text-2xl text-[#4A2C2A] font-medium leading-relaxed mb-8 relative z-10">
                        &ldquo;I was stuck in my career path, unsure of the next step. One 30-minute coffee with Omar gave me more clarity than 3 months of wondering alone. It felt like talking to an old friend.&rdquo;
                    </p>
                    <div className="flex flex-col items-center justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200"
                            alt="Nadia K."
                            className="w-16 h-16 rounded-full mb-4 object-cover border-2 border-[#E89A5A]/30 shadow-[0_0_15px_rgba(232,154,90,0.1)]"
                        />
                        <h4 className="font-bold text-[#4A2C2A] text-lg">Nadia K.</h4>
                        <span className="text-[#4A2C2A]/50 font-medium">Marketing Specialist</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
