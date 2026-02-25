export interface Mentor {
    id: string;
    name: string;
    role: string;
    company: string;
    bio: string;
    imageUrl: string;
    price: number;
    rating: number;
    reviews: number;
    topics: string[];
}

export const mentors: Mentor[] = [
    {
        id: "m1",
        name: "Yassine Benkirane",
        role: "Senior Software Engineer",
        company: "Google",
        bio: "Ex-startup founder and current senior engineer at Google. Passionate about helping Moroccan devs crack big tech interviews and build scalable systems.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
        price: 300,
        rating: 4.9,
        reviews: 42,
        topics: ["Career Guidance", "System Design", "Interview Prep"]
    },
    {
        id: "m2",
        name: "Amina Tazi",
        role: "Product Manager",
        company: "Stripe",
        bio: "Building financial products for emerging markets. I can help you transition from engineering to product, or refine your startup's MVP strategy.",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200",
        price: 350,
        rating: 5.0,
        reviews: 28,
        topics: ["Product Strategy", "Career Transitions", "Startup MVP"]
    },
    {
        id: "m3",
        name: "Omar Kabbage",
        role: "Founder & CEO",
        company: "Local Tech Ventures",
        bio: "Raised over $2M for my series A in the MENA region. Let's talk about fundraising, pitching to investors, and building a high-performing team.",
        imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200",
        price: 450,
        rating: 4.8,
        reviews: 15,
        topics: ["Fundraising", "Leadership", "Business Strategy"]
    },
    {
        id: "m4",
        name: "Fatima Zahra El Fassi",
        role: "Lead UX Researcher",
        company: "Spotify",
        bio: "Understanding users is the key to any successful product. I mentor designers and researchers on crafting studies that drive strategic product decisions.",
        imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200",
        price: 250,
        rating: 4.9,
        reviews: 56,
        topics: ["UX Research", "Portfolio Review", "Design Thinking"]
    },
    {
        id: "m5",
        name: "Karim Alaoui",
        role: "Engineering Manager",
        company: "Meta",
        bio: "Managing distributed engineering teams. I can provide actionable feedback on your leadership skills, handling 1-on-1s, and navigating corporate structures.",
        imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200",
        price: 400,
        rating: 4.7,
        reviews: 31,
        topics: ["Engineering Management", "Leadership", "Career Growth"]
    },
    {
        id: "m6",
        name: "Salma Chraibi",
        role: "Data Scientist",
        company: "Netflix",
        bio: "Specializing in recommendation algorithms. I love helping aspiring data scientists build strong portfolios and understand the intersection of data and product.",
        imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
        price: 280,
        rating: 4.9,
        reviews: 19,
        topics: ["Data Science", "Machine Learning", "Interview Prep"]
    }
];
