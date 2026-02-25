import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-[#4A2C2A] text-white pt-1 pb-16 px-6 lg:px-20 relative overflow-hidden">
            {/* Top accent gradient line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#E89A5A]/50 to-transparent mb-16" />

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
                <div className="col-span-1 md:col-span-2">
                    <span className="text-3xl font-bold tracking-tighter text-white mb-4 block font-[var(--font-outfit)]">
                        9hiwa
                    </span>
                    <p className="text-white/70 font-medium max-w-sm leading-relaxed">
                        Authentic mentorship for the Moroccan creative and tech community. No fluff, just real conversations.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-4 font-[var(--font-outfit)]">Platform</h4>
                    <ul className="space-y-3 font-medium text-white/70">
                        <li><Link href="/mentors" className="hover:text-[#E89A5A] transition-colors duration-300">Find a Mentor</Link></li>
                        <li><a href="mailto:hello@9hiwa.com?subject=Application%20to%20Become%20a%20Mentor" className="hover:text-[#E89A5A] transition-colors duration-300">Become a Mentor</a></li>
                        <li><Link href="/#how-it-works" className="hover:text-[#E89A5A] transition-colors duration-300">How it works</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-4 font-[var(--font-outfit)]">Company</h4>
                    <ul className="space-y-3 font-medium text-white/70">
                        <li><Link href="/about" className="hover:text-[#E89A5A] transition-colors duration-300">About Us</Link></li>
                        <li><a href="mailto:hello@9hiwa.com" className="hover:text-[#E89A5A] transition-colors duration-300">Contact</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-6xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-white/40 font-medium text-sm">
                <p>© 2026 9hiwa. All rights reserved.</p>
                <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-[#E89A5A] transition-colors duration-300">Twitter</a>
                    <a href="#" className="hover:text-[#E89A5A] transition-colors duration-300">LinkedIn</a>
                    <a href="https://instagram.com/9hiwa.off" target="_blank" rel="noopener noreferrer" className="hover:text-[#E89A5A] transition-colors duration-300">Instagram</a>
                </div>
            </div>
        </footer>
    );
}
