"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Mentor } from "@/data/mentors";
import Link from "next/link";

export default function MentorCard({ mentor }: { mentor: Mentor }) {
    return (
        <Link href={`/mentors/${mentor.id}`} className="block h-full group">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl border border-[#4A2C2A]/[0.06] p-6 hover:border-[#E89A5A]/30 hover:shadow-xl hover:shadow-[#E89A5A]/[0.06] transition-all duration-300 flex flex-col h-full cursor-pointer"
            >
                <div className="flex items-start gap-4 mb-4">
                    <img
                        src={mentor.imageUrl}
                        alt={mentor.name}
                        className="w-16 h-16 rounded-full object-cover border border-[#4A2C2A]/[0.08]"
                    />
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-[#4A2C2A] text-lg truncate group-hover:text-[#E89A5A] transition-colors duration-300 font-[var(--font-outfit)]">{mentor.name}</h3>
                        <p className="text-[#4A2C2A]/55 text-sm font-medium truncate">{mentor.role}</p>
                        <p className="text-[#E89A5A] text-sm font-bold truncate">@ {mentor.company}</p>
                    </div>
                </div>

                <p className="text-[#4A2C2A]/60 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                    {mentor.bio}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {mentor.topics.slice(0, 2).map((topic, i) => (
                        <span key={i} className="text-xs font-bold text-[#4A2C2A]/55 bg-[#faf5ef] border border-[#4A2C2A]/[0.06] px-3 py-1 rounded-full group-hover:border-[#E89A5A]/25 transition-colors duration-300">
                            {topic}
                        </span>
                    ))}
                    {mentor.topics.length > 2 && (
                        <span className="text-xs font-bold text-[#4A2C2A]/40 bg-[#faf5ef] border border-[#4A2C2A]/[0.06] px-3 py-1 rounded-full">
                            +{mentor.topics.length - 2}
                        </span>
                    )}
                </div>

                <div className="pt-6 border-t border-[#4A2C2A]/[0.06] flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#E89A5A]" fill="currentColor" />
                        <span className="font-bold text-[#4A2C2A] text-sm">{mentor.rating}</span>
                        <span className="text-[#4A2C2A]/35 text-xs font-medium">({mentor.reviews})</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-xs text-[#4A2C2A]/45 font-medium tracking-wide">from</span>
                        <span className="font-bold text-[#4A2C2A] text-lg">{mentor.price} DH</span>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
