"use client";
import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import HistorySection from "@/components/HistorySection";

export default function HistoryPage() {
    const [activeSection, setActiveSection] = useState("ancient");
    const [scrollProgress, setScrollProgress] = useState(0);
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollTop / docHeight;
            setScrollProgress(progress);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        const sections = [
            "ancient", "srivijaya", "majapahit", "colonial", "independence", "modern",
        ];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5 }
        );
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    const eraColors: Record<string, string> = {
        ancient: "from-amber-900 via-black to-black",
        srivijaya: "from-yellow-900 via-black to-black",
        majapahit: "from-red-900 via-black to-black",
        colonial: "from-gray-900 via-black to-black",
        independence: "from-red-800 via-black to-black",
        modern: "from-cyan-900 via-black to-black",
    };
    const activeBg = eraColors[activeSection];
    return (
        <DashboardLayout active="history">
            <div className={`relative min-h-screen transition-all duration-700 ${activeBg}`}>
                <div className="absolute inset-0 bg-black/40 pointer-events-none" />
                <div className="absolute left-[57px] top-0 w-[2px] h-full bg-cyan-400/20 pointer-events-none overflow-hidden">

                    <div
                        className="w-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] transition-all duration-200"
                        style={{
                            height: `${scrollProgress * 100}%`,
                        }}
                    />
                </div>
            {/* HEADER */}
            <PageHeader 
                title="History" 
                description="The historical journey of Indonesia, from ancient kingdoms to the modern republic." />

            <div className="mt-24" />

            {/* ANCIENT */}
            <HistorySection
                id="ancient"
                active={activeSection === "ancient"}
                year="Before 7th Century"
                title="Ancient Nusantara"
                description="Early Austronesian civilizations established
                maritime trade networks across the Indonesian archipelago,
                forming the cultural foundations of Nusantara."
                color="from-amber-900 via-black to-black" />

            {/* SRIVIJAYA */}
            <HistorySection
                id="srivijaya"
                active={activeSection === "srivijaya"}
                year="7th - 13th Century"
                title="Srivijaya Empire"
                description="Srivijaya emerged as a dominant maritime and Buddhist empire,
                controlling vital trade routes across Southeast Asia
                and the Malacca Strait."
                color="from-yellow-950 via-black to-black" />

            {/* MAJAPAHIT */}
            <HistorySection
                id="majapahit"
                active={activeSection === "majapahit"}
                year="1293 - 1527"
                title="Majapahit Empire"
                description="Majapahit became one of the greatest empires in Southeast Asian history,
                expanding Nusantara influence through trade,
                diplomacy, and military power."
                color="from-red-950 via-black to-black" />

            {/* COLONIAL */}
            <HistorySection
                id="colonial"
                active={activeSection === "colonial"}
                year="1602 - 1945"
                title="Colonial Era"
                description="European colonial powers, led by the Dutch East India Company,
                dominated the archipelago for centuries,
                reshaping Indonesia's political and economic systems."
                color="from-gray-950 via-black to-black" />

            {/* INDEPENDENCE  */}
            <HistorySection
                id="independence"
                active={activeSection === "independence"}
                year="1945 - 1967   "
                title="Independence Era"
                description="Indonesia proclaimed independence in 1945,
                beginning a revolutionary struggle that established
                the modern Republic of Indonesia."
                color="from-red-950 via-black to-black" />

            {/* MODERN */}
            <HistorySection
                id="modern"
                active={activeSection === "modern"}
                year="1998 - Present"
                title="Modern Indonesia"
                description="The Reformasi era transformed Indonesia into
                one of the world's largest democracies,
                supported by rapid economic and technological growth."
                color="from-cyan-950 via-black to-black" />
        </div>
    </DashboardLayout>
    );
}