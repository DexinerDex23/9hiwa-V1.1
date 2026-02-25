"use client";

import { Globe, Code2, TrendingUp, Plane, Target, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

const topics = [
    {
        icon: <Globe className="w-6 h-6 text-[#E89A5A]" />,
        title: "Languages",
        description: "Darija, French, English"
    },
    {
        icon: <Code2 className="w-6 h-6 text-[#4A2C2A]" />,
        title: "Tech & Coding",
        description: "Web Dev, Data Science, UX Design"
    },
    {
        icon: <TrendingUp className="w-6 h-6 text-[#E89A5A]" />,
        title: "Career Growth",
        description: "Resume Review, Interview Prep"
    },
    {
        icon: <Plane className="w-6 h-6 text-[#4A2C2A]" />,
        title: "Study Abroad",
        description: "Campus France, Visas, Tips"
    },
    {
        icon: <Target className="w-6 h-6 text-[#E89A5A]" />,
        title: "Marketing",
        description: "Social Media, SEO, Branding"
    },
    {
        icon: <Lightbulb className="w-6 h-6 text-[#E89A5A]" />,
        title: "Entrepreneurship",
        description: "Startups, Funding, Strategy"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
};

export default function ExploreTopics() {
    return (
        <section className="w-full py-24 px-6 lg:px-20 bg-white">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
                >
                    <div className="max-w-2xl">
                        <h2 className="text-[#4A2C2A] font-bold text-4xl md:text-5xl tracking-tight mb-4 font-[var(--font-outfit)]">
                            Explore Topics
                        </h2>
                        <p className="text-lg text-[#4A2C2A]/60 font-medium">
                            Whatever you want to learn, there&apos;s a table open for you.
                        </p>
                    </div>
                    <a href="#" className="font-bold text-[#E89A5A] hover:text-[#d48844] transition-colors duration-300 border-b-2 border-[#E89A5A] pb-1">
                        View all categories
                    </a>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {topics.map((topic, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            className="p-8 rounded-3xl bg-[#faf5ef] border border-[#4A2C2A]/[0.06] hover:border-[#E89A5A]/40 hover:shadow-lg hover:shadow-[#E89A5A]/[0.06] transition-all duration-300 flex items-start gap-5 cursor-pointer group"
                        >
                            <div className="w-12 h-12 shrink-0 bg-white rounded-2xl flex items-center justify-center border border-[#4A2C2A]/[0.06] shadow-sm group-hover:bg-[#E89A5A]/10 group-hover:border-[#E89A5A]/20 transition-all duration-300">
                                {topic.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-[#4A2C2A] mb-1 font-[var(--font-outfit)]">
                                    {topic.title}
                                </h3>
                                <p className="text-[#4A2C2A]/55 font-medium">
                                    {topic.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
