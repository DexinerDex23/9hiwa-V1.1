"use client";

import { motion } from "framer-motion";

export default function Waitlist() {
    return (
        <section id="waitlist" className="w-full py-24 px-6 lg:px-20 bg-[#faf5ef]">
            <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-16">

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-1/2"
                >
                    <span className="text-[#E89A5A] font-bold tracking-widest uppercase text-sm mb-4 block">Get in Touch</span>
                    <h2 className="text-[#4A2C2A] font-bold text-4xl md:text-5xl tracking-tight mb-6 font-[var(--font-outfit)]">
                        Join our Waiting List
                    </h2>
                    <p className="text-lg text-[#4A2C2A]/60 font-medium max-w-md">
                        Be the first to know when we launch and secure your spot at the café.
                    </p>

                    <div className="mt-12 hidden lg:block">
                        <h3 className="text-2xl font-bold text-[#4A2C2A] mb-4 font-[var(--font-outfit)]">Follow our journey</h3>
                        <p className="text-[#4A2C2A]/55 font-medium mb-6">
                            Follow our journey on Instagram and be part of the 9hiwa community.
                        </p>
                        <a href="https://instagram.com/9hiwa.off" target="_blank" rel="noopener noreferrer" className="inline-block bg-white border border-[#4A2C2A]/[0.08] px-6 py-3 rounded-full text-[#4A2C2A] font-bold hover:bg-[#F2E6D8] hover:border-[#E89A5A]/30 transition-all duration-300 shadow-sm">
                            @9hiwa.off
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full lg:w-1/2"
                >
                    <div className="bg-white p-8 md:p-10 rounded-3xl border border-[#4A2C2A]/[0.06] shadow-[0_8px_40px_rgba(74,44,42,0.05)]">
                        <form className="flex flex-col gap-6">

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="firstName" className="text-sm font-bold text-[#4A2C2A] ml-1">User Name</label>
                                    <input type="text" id="firstName" placeholder="Your name" className="w-full bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 px-5 py-4 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] transition-all duration-300" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="surname" className="text-sm font-bold text-[#4A2C2A] ml-1">Surname</label>
                                    <input type="text" id="surname" placeholder="Your surname" className="w-full bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 px-5 py-4 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] transition-all duration-300" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#4A2C2A] ml-1">Date of Birth</label>
                                <div className="flex items-center gap-3">
                                    <input type="text" placeholder="mm" maxLength={2} className="w-20 bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 px-4 py-4 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] text-center transition-all duration-300" />
                                    <span className="text-[#4A2C2A]/30 font-bold">/</span>
                                    <input type="text" placeholder="dd" maxLength={2} className="w-20 bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 px-4 py-4 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] text-center transition-all duration-300" />
                                    <span className="text-[#4A2C2A]/30 font-bold">/</span>
                                    <input type="text" placeholder="yyyy" maxLength={4} className="flex-1 bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 px-4 py-4 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] text-center transition-all duration-300" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-bold text-[#4A2C2A] ml-1">Email Address</label>
                                <input type="email" id="email" placeholder="you@example.com" className="w-full bg-[#faf5ef] border border-[#4A2C2A]/[0.08] text-[#4A2C2A] placeholder-[#4A2C2A]/35 px-5 py-4 rounded-2xl outline-none focus:border-[#E89A5A] focus:shadow-[0_0_0_3px_rgba(232,154,90,0.1)] transition-all duration-300" />
                            </div>

                            <button type="button" className="w-full btn-warm py-4 mt-4 rounded-2xl text-lg">
                                Reserve My Chair
                            </button>

                            <p className="text-xs font-medium text-[#4A2C2A]/40 text-center mt-2">
                                By joining, you agree to receive updates about 9hiwa. No spam, just authentic news.
                            </p>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
