"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { mentors } from "@/data/mentors";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
    Star,
    MapPin,
    Calendar,
    Clock,
    Video,
    ChevronLeft,
    CheckCircle2,
    Briefcase
} from "lucide-react";

export default function MentorProfile({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const mentor = mentors.find((m) => m.id === resolvedParams.id);

    if (!mentor) {
        notFound();
    }

    return (
        <div className="flex min-h-screen flex-col bg-[#faf5ef]">
            <Navbar />

            <main className="flex-1 w-full pb-24">
                {/* Back Navigation */}
                <div className="max-w-7xl mx-auto px-6 lg:px-20 pt-8 pb-4">
                    <Link href="/mentors" className="inline-flex items-center gap-2 text-[#4A2C2A]/50 hover:text-[#E89A5A] font-medium transition-colors duration-300">
                        <ChevronLeft className="w-5 h-5" />
                        Back to Mentors
                    </Link>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col lg:flex-row gap-8 lg:gap-12 mt-4">

                    {/* Left Column: Mentor Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-8"
                    >
                        {/* Header Profile Section */}
                        <div className="bg-white rounded-3xl p-8 border border-[#4A2C2A]/[0.06] shadow-sm flex flex-col md:flex-row gap-8 items-start">
                            <img
                                src={mentor.imageUrl}
                                alt={mentor.name}
                                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-[3px] border-[#F2E6D8] shadow-lg shrink-0"
                            />
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#4A2C2A] tracking-tight font-[var(--font-outfit)]">{mentor.name}</h1>
                                    <CheckCircle2 className="w-6 h-6 text-green-500" fill="currentColor" />
                                </div>
                                <div className="flex items-center gap-2 text-lg font-medium text-[#E89A5A] mb-4">
                                    <Briefcase className="w-5 h-5" />
                                    {mentor.role} @ {mentor.company}
                                </div>
                                <div className="flex flex-wrap items-center gap-4 text-[#4A2C2A]/50 font-medium text-sm">
                                    <div className="flex items-center gap-1.5">
                                        <Star className="w-4 h-4 text-[#E89A5A]" fill="currentColor" />
                                        <span className="text-[#4A2C2A] font-bold">{mentor.rating}</span>
                                        <span>({mentor.reviews} reviews)</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4" />
                                        Remote / Global
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Video className="w-4 h-4" />
                                        Video Call
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* About Section */}
                        <div className="bg-white rounded-3xl p-8 border border-[#4A2C2A]/[0.06] shadow-sm">
                            <h2 className="text-2xl font-bold text-[#4A2C2A] mb-4 font-[var(--font-outfit)]">About Me</h2>
                            <p className="text-[#4A2C2A]/65 text-lg leading-relaxed whitespace-pre-line">
                                {mentor.bio}
                                {"\n\n"}
                                I&apos;m passionate about helping fellow Moroccans navigate the tech industry, whether you&apos;re breaking into product, preparing for rigorous system design interviews, or looking to successfully scale your startup MVP.
                            </p>
                        </div>

                        {/* Topics Section */}
                        <div className="bg-white rounded-3xl p-8 border border-[#4A2C2A]/[0.06] shadow-sm">
                            <h2 className="text-2xl font-bold text-[#4A2C2A] mb-6 font-[var(--font-outfit)]">Expertise Topics</h2>
                            <div className="flex flex-wrap gap-3">
                                {mentor.topics.map((topic, i) => (
                                    <span key={i} className="text-sm font-bold text-[#4A2C2A]/60 bg-[#faf5ef] border border-[#4A2C2A]/[0.06] px-4 py-2 rounded-xl hover:border-[#E89A5A]/30 transition-colors duration-300">
                                        {topic}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Booking Widget */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full lg:w-[400px] shrink-0"
                    >
                        <div className="bg-white rounded-3xl p-8 border border-[#E89A5A]/20 shadow-xl shadow-[#E89A5A]/[0.05] sticky top-28">
                            <h2 className="text-2xl font-bold text-[#4A2C2A] mb-2 font-[var(--font-outfit)]">Book a Session</h2>
                            <p className="text-[#4A2C2A]/50 font-medium mb-8">Schedule a 1-on-1 video call.</p>

                            <div className="flex items-center justify-between p-4 bg-[#faf5ef] border border-[#4A2C2A]/[0.06] rounded-2xl mb-6">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-[#4A2C2A]">Duration</span>
                                    <span className="flex items-center gap-1.5 text-[#4A2C2A]/50 mt-1">
                                        <Clock className="w-4 h-4" /> 45 Minutes
                                    </span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-sm font-bold text-[#4A2C2A]">Rate</span>
                                    <span className="text-lg font-extrabold text-[#E89A5A] mt-1">{mentor.price} DH</span>
                                </div>
                            </div>

                            <div className="mb-8">
                                <h3 className="font-bold text-[#4A2C2A] mb-4 flex items-center gap-2 font-[var(--font-outfit)]">
                                    <Calendar className="w-5 h-5 text-[#E89A5A]" />
                                    Available Next Dates
                                </h3>
                                <div className="grid grid-cols-3 gap-2">
                                    {["Mon 12", "Tue 13", "Wed 14"].map((date, i) => (
                                        <div key={i} className={`p-3 rounded-xl border text-center cursor-pointer transition-all duration-300 ${i === 0 ? 'bg-[#4A2C2A] border-[#4A2C2A] text-white font-bold shadow-lg shadow-[#4A2C2A]/15' : 'bg-white border-[#4A2C2A]/[0.08] text-[#4A2C2A]/60 hover:border-[#E89A5A]/40'}`}>
                                            <span className="block text-xs mb-1 font-medium">{date.split(' ')[0]}</span>
                                            <span className="block font-bold">{date.split(' ')[1]}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-2">
                                    {["09:00 AM", "11:30 AM", "02:00 PM", "05:00 PM"].map((time, i) => (
                                        <div key={i} className={`p-3 rounded-xl border text-center cursor-pointer transition-all duration-300 font-bold text-sm ${i === 2 ? 'bg-[#E89A5A]/10 border-[#E89A5A] text-[#E89A5A]' : 'bg-white border-[#4A2C2A]/[0.08] text-[#4A2C2A]/55 hover:border-[#E89A5A]/40'}`}>
                                            {time}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button className="w-full btn-dark py-4 rounded-xl text-lg">
                                Confirm & Pay
                            </button>

                            <p className="text-center text-xs text-[#4A2C2A]/35 mt-4 font-medium">
                                You won&apos;t be charged until the request is accepted.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
