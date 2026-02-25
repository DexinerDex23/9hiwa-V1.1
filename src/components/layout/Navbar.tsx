import { Menu } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full h-20 px-6 lg:px-20 flex items-center justify-between bg-[#faf5ef]/80 backdrop-blur-xl border-b border-[#4A2C2A]/[0.06] sticky top-0 z-50">
            <Link href="/" className="flex items-center gap-2">
                <span className="text-[#4A2C2A] font-[var(--font-outfit)] font-bold text-2xl tracking-tighter">
                    9hiwa
                </span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-[#4A2C2A]/65 font-medium">
                <Link href="/mentors" className="hover:text-[#E89A5A] transition-colors duration-300">Mentors</Link>
                <Link href="/#how-it-works" className="hover:text-[#E89A5A] transition-colors duration-300">How it works</Link>
                <Link href="/about" className="hover:text-[#E89A5A] transition-colors duration-300">About</Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/#waitlist" className="btn-warm px-6 py-2.5 rounded-full text-sm">
                    Join the Waitlist
                </Link>
                <button className="md:hidden text-[#4A2C2A]">
                    <Menu size={24} />
                </button>
            </div>
        </nav>
    );
}
