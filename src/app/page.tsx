import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import ExploreTopics from "@/components/sections/ExploreTopics";
import Features from "@/components/sections/Features";
import Testimonial from "@/components/sections/Testimonial";
import Waitlist from "@/components/sections/Waitlist";
import CallToAction from "@/components/sections/CallToAction";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <ExploreTopics />
        <Features />
        <Testimonial />
        <Waitlist />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
