    "use client";

    import { useEffect, useState } from "react";
    import Link from "next/link";
    type SidebarProps = {
        active: string;
    };
    export default function Sidebar({ active }: SidebarProps) {
        const [activeSection, setActiveSection] = useState("ancient");

        useEffect(() => {
            if (active !== "history") return;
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
                { threshold: 0.4 }
            );
            sections.forEach((id) =>{
                const el = document.getElementById(id);
                if (el) observer.observe(el);
            });
            return () => observer.disconnect();
        }, [active]);
        return (
            <aside className="w-64 min-h-screen border-r border-gray-800 p-8 bg-black/40 backdrop-blur-xl">
                <h2 className="text-3xl font-bold mb-12 text-white">
                    INDONESIA
                </h2>
                <nav className="flex flex-col gap-6 text-gray-300">
                    <Link
                        href="/"
                        className={active === "dashboard"
                            ? "text-cyan-400 font-semibold"
                            : "hover:text-white transition"
                        }>Dashboard</Link>
                    <Link
                        href="/economy"
                        className={active === "economy"
                            ? "text-cyan-400 font-semibold"
                            : "hover:text-white transition"
                        }>Economy</Link>
                    <Link
                        href="/population"
                        className={active === "population"
                            ? "text-cyan-400 font-semibold"
                            : "hover:text-white transition"
                        }>Population</Link>
                    <Link
                        href="/technology"
                        className={active === "technology"
                            ? "text-cyan-400 font-semibold"
                            : "hover:text-white transition"
                        }>Technology</Link>
                    <Link
                        href="/history"
                        className={active === "history"
                            ? "text-cyan-400 font-semibold"
                            : "hover:text-white transition"
                        }>History</Link>
                        {active === "history" && (
                    <div className="mt-6 flex flex-col gap-3 text-sm">
                        <a href="#ancient"
                            className={activeSection === "ancient"
                                ? "text-cyan-400 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                : "hover:text-white transition"}>Ancient</a>
                        <a href="#srivijaya"
                            className={activeSection === "srivijaya"
                                ? "text-cyan-400 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                : "hover:text-white transition"}>Srivijaya</a>
                        <a href="#majapahit"
                            className={activeSection === "majapahit"
                                ? "text-cyan-400 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                : "hover:text-white transition"}>Majapahit</a>
                        <a href="#colonial"
                            className={activeSection === "colonial"
                                ? "text-cyan-400 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                : "hover:text-white transition"}>Colonial</a>
                        <a href="#independence"
                            className={activeSection === "independence"
                                ? "text-cyan-400 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                : "hover:text-white transition"}>Independence</a>
                        <a href="#modern"
                            className={activeSection === "modern"
                                ? "text-cyan-400 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                : "hover:text-white transition"}>Modern</a>
                    </div>
                )}
                    <Link
                        href="/reference"
                        className={active === "reference"
                            ? "text-cyan-400 font-semibold"
                            : "hover:text-white transition"
                        }>Reference</Link>
                </nav>
            </aside>
        );
    }