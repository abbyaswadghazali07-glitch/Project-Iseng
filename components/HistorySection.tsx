"use client";
import { motion } from "framer-motion";
type HistorySectionProps = {
    id?: string;
    active?: boolean;
    year: string;
    title: string;
    description: string;
    color?: string;
};
export default function HistorySection({
    id,
    active = false,
    year,
    title,
    description,
    color = "from-gray-900 to-black",
}: HistorySectionProps) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 80, scale: 0.98 }}
            animate={
                active
                    ? { opacity: 1, y: 0, scale: 1.02 }
                    : { opacity: 0.6, y: 20, scale: 0.98 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`min-h-screen flex items-center bg-gradient-to-b ${color} px-10 relative overflow-hidden`}>

            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500 blur-[140px]" />
            </div>
            {/* TIMELINE LEFT */}
            <div className="flex flex-col items-center mr-10">
                <div className={`
                    w-4 h-4 rounded-full transition-all duration-500 ${active
                        ? "bg-cyan-300 shadow-[0_0_25px_rgba(34,211,238,1)] scale-125 animate-pulse"
                        : "bg-cyan-500/60 shadow-[0_0_10px_rgba(34,211,238,0.4)]"}
                    `} />
            </div>
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-cyan-500 blur-[140px] -translate-x-1/2" />
            </div>
            {/* CONTENT */}
            <div className="max-w-4xl relative z-10">
                <div className="text-cyan-400 text-lg font-semibold mb-3 tracking-wider">
                    {year}
                </div>
                <div className="text-5xl font-bold mb-6 leading-tight">
                    {title}
                </div>
                <div className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                    {description}
                </div>
            </div>
        </motion.section>
    );
}