"use client";

import { Map, Coffee, Users } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: <Map className="w-6 h-6 text-[#E89A5A]" />,
        step: "01",
        title: "Browse the Menu",
        description: "Search for mentors based on industry, expertise, and company. It's like reading a menu of incredible experiences."
    },
    {
        icon: <Coffee className="w-6 h-6 text-[#4A2C2A]" />,
        step: "02",
        title: "Order a Coffee",
        description: "Find a time that works for you both. Book a 15, 30, or 60-minute session directly through the platform."
    },
    {
        icon: <Users className="w-6 h-6 text-[#E89A5A]" />,
        step: "03",
        title: "Enjoy the Conversation",
        description: "Meet via our built-in video call feature. Get the guidance you need in a relaxed, friendly atmosphere."
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function Features() {
    return (
        <section id="how-it-works" className="w-full py-24 px-6 lg:px-20 bg-[#faf5ef] relative">
            {/* Subtle background orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E89A5A]/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <h2 className="text-[#4A2C2A] font-bold text-4xl md:text-5xl tracking-tight mb-6 font-[var(--font-outfit)]">
                        The Pathway
                    </h2>
                    <p className="text-lg text-[#4A2C2A]/60 font-medium">
                        From browsing the menu to sipping coffee, here&apos;s how you connect.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className="flex flex-col items-start p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-[#4A2C2A]/[0.06] hover:border-[#E89A5A]/30 hover:shadow-lg hover:shadow-[#E89A5A]/[0.06] transition-all duration-300 group relative"
                        >
                            {/* Step number watermark */}
                            <span className="absolute top-6 right-6 text-5xl font-extrabold text-[#4A2C2A]/[0.04] font-[var(--font-outfit)]">
                                {feature.step}
                            </span>

                            <div className="w-14 h-14 bg-[#faf5ef] rounded-2xl flex items-center justify-center border border-[#4A2C2A]/[0.06] shadow-sm mb-6 group-hover:bg-[#E89A5A]/10 group-hover:border-[#E89A5A]/20 group-hover:shadow-[0_0_20px_rgba(232,154,90,0.1)] transition-all duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-[#4A2C2A] mb-3 font-[var(--font-outfit)]">
                                {feature.title}
                            </h3>
                            <p className="text-[#4A2C2A]/55 font-medium leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
