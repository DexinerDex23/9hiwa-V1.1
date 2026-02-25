"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MentorCard from "@/components/mentors/MentorCard";
import { mentors } from "@/data/mentors";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

export default function MentorsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredMentors = mentors.filter((m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="flex min-h-screen flex-col bg-[#faf5ef]">
            <Navbar />

            <main className="flex-1 w-full pb-24">
                {/* Header Section */}
                <section className="pt-20 pb-12 px-6 lg:px-20 bg-white border-b border-[#4A2C2A]/[0.06]">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-2xl"
                        >
                            <h1 className="text-[#4A2C2A] font-extrabold text-4xl md:text-5xl tracking-tight mb-4 font-[var(--font-outfit)]">
                                Find your mentor
                            </h1>
                            <p className="text-[#4A2C2A]/60 text-lg font-medium">
                                Connect with experienced Moroccan professionals across the globe. Filter by industry, role, or specific topics you need help with.
                            </p>
                        </motion.div>

                        {/* Search and Filter */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-4"
                        >
                            <div className="relative w-full sm:w-80">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A2C2A]/35" />
                                <input
                                    type="text"
                                    placeholder="Search by name, role, or topic..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 pl-12 pr-4 py-3.5 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] transition-all duration-300"
                                />
                            </div>
                            <button className="flex items-center gap-2 bg-white border border-[#4A2C2A]/[0.08] px-6 py-3.5 rounded-2xl text-[#4A2C2A] font-bold hover:bg-[#F2E6D8] hover:border-[#E89A5A]/30 transition-all duration-300 w-full sm:w-auto justify-center">
                                <SlidersHorizontal className="w-5 h-5" />
                                Filters
                            </button>
                        </motion.div>
                    </div>
                </section>

                {/* Mentors Grid */}
                <section className="pt-12 px-6 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-[#4A2C2A] font-bold text-xl font-[var(--font-outfit)]">
                                {filteredMentors.length} Mentors available
                            </h2>
                            <div className="flex items-center gap-2 text-[#4A2C2A]/50 text-sm font-medium">
                                <span>Sort by:</span>
                                <select className="bg-transparent font-bold text-[#4A2C2A] outline-none cursor-pointer">
                                    <option>Recommended</option>
                                    <option>Highest Rated</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {filteredMentors.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredMentors.map((mentor) => (
                                    <MentorCard key={mentor.id} mentor={mentor} />
                                ))}
                            </div>
                        ) : (
                            <div className="w-full py-24 flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 bg-[#F2E6D8] rounded-full flex items-center justify-center mb-6">
                                    <Search className="w-8 h-8 text-[#4A2C2A]/35" />
                                </div>
                                <h3 className="text-[#4A2C2A] font-bold text-2xl mb-2 font-[var(--font-outfit)]">No mentors found</h3>
                                <p className="text-[#4A2C2A]/50 font-medium">Try adjusting your search terms or filters.</p>
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="mt-6 text-[#E89A5A] font-bold hover:underline"
                                >
                                    Clear search
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
