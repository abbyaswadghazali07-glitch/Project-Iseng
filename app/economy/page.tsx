import Dashboard from "@/components/DashboardLayout";
import SectorChart from "@/components/SectorChart";
import StatCard from "@/components/StatCard";
import GDPChart from "@/components/GDPChart";
export default function EconomyPage() {
    const data = [
        { year: "2020", GDP: 1.060 },
        { year: "2021", GDP: 1.187 },
        { year: "2022", GDP: 1.319 },
        { year: "2023", GDP: 1.370 },
        { year: "2024", GDP: 1.350 },
        { year: "2025", GDP: 1.450 },
        { year: "2026", GDP: 1.540 },
    ];
    const stats = [
        { title: "GDP", value: "1.54", prefix: "$", suffix: " Trillion", trend: "+5.2% growth", color: "green", direction: "up" },
        { title: "Currency Strength", value: "17700", prefix: "Rp. ", suffix: " /USD", trend: "+0.5% depreciation", color: "yellow", direction: "down" },
        { title: "Inflation", value: "3.48", prefix: "", suffix: "%", trend: "-1.28% from Feb 2026", color: "green", direction: "down" },
        { title: "Trade Balance", value: "3.32", prefix: "$", suffix: " billion surplus", trend: "+159% m-o-m", color: "green", direction: "up" },
        { title: "Unemployment Rate", value: "4.68", prefix: "", suffix: "%", trend: "-0.17% from Feb 2025", color: "green", direction: "down" },
        { title: "Poverty Rate", value: "8.25", prefix: "", suffix: "%", trend: "lowest since Mar 2023", color: "green", direction: "down" },
        { title: "Government Debt", value: "41", prefix: "", suffix: " % of GDP", trend: "+0.8% from 2024", color: "red", direction: "up" },
        { title: "Government Budget", value: "-2.92", prefix: "", suffix: " % of GDP", trend: "deficit wider from -2.30% in 2024", color: "red", direction: "up" },
    ];
    return (
        <Dashboard active="economy">

            {/* CONTENT */}
                <div className="flex-1 px-12 py-10">
            {/* HEADER */}
                <section>
                    <h1 className="text-6xl font-bold">
                        Economy
                    </h1>
                    <p className="mt-6 text-gray-400 text-lg max-w-3xl">
                        Indonesia economic statistics, GDP growth,
                        currency strength, trade balance,
                        infrastructure development, and future projections.
                    </p>
                </section>
            {/* STATS */}
                <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">
                    {stats.map((stat, index) => (
                        <StatCard
                            key={index}
                            title={stat.title}
                            value={stat.value}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            trend={stat.trend}
                            color={stat.color}
                            direction={stat.direction}
                        />
                    ))}
                </section>
                <div className="mt-16">
                    <GDPChart data={data} />
                </div>
                <div className="mt-16">
                    <SectorChart />
                </div>
            <section className="mt-24">
                    <h2 className="text-4xl font-bold mb-10">World Economic Ranking</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full border border-gray-800 rounded-2xl overflow-hidden">
                            <thead className="bg-gray-900 text-gray-300">
                                <tr>
                                    <th className="py-5 text-left">Rank</th>
                                    <th className="py-5 text-left">Country</th>
                                    <th className="py-5 text-left">GDP</th>
                                    <th className="py-5 text-left">Growth</th>
                                    <th className="py-5 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">1</td>
                                    <td className="p-5">United States</td>
                                    <td className="p-5">$30.5 Trillion</td>
                                    <td className="p-5 text-green-400">+2.8%</td>
                                    <td className="p-5 text-cyan-400">Stable</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">2</td>
                                    <td className="p-5">China</td>
                                    <td className="p-5">$19.2 Trillion</td>
                                    <td className="p-5 text-green-400">+4.6%</td>
                                    <td className="p-5 text-cyan-400">Slowing</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">3</td>
                                    <td className="p-5">Germany</td>
                                    <td className="p-5">$4.7 Trillion</td>
                                    <td className="p-5 text-green-400">+0.8%</td>
                                    <td className="p-5 text-cyan-400">Weak Growth</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">4</td>
                                    <td className="p-5">Japan</td>
                                    <td className="p-5">$4.4 Trillion</td>
                                    <td className="p-5 text-green-400">+0.8%</td>
                                    <td className="p-5 text-cyan-400">Slow Recovery</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">5</td>
                                    <td className="p-5">India</td>
                                    <td className="p-5">$4.3 Trillion</td>
                                    <td className="p-5 text-green-400">+6.5%</td>
                                    <td className="p-5 text-cyan-400">Fast Growing</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">6</td>
                                    <td className="p-5">United Kingdom</td>
                                    <td className="p-5">$3.8 Trillion</td>
                                    <td className="p-5 text-green-400">+1.1%</td>
                                    <td className="p-5 text-cyan-400">Moderate</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">7</td>
                                    <td className="p-5">France</td>
                                    <td className="p-5">$3.2 Trillion</td>
                                    <td className="p-5 text-green-400">+1.0%</td>
                                    <td className="p-5 text-cyan-400">Moderate</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">8</td>
                                    <td className="p-5">Italy</td>
                                    <td className="p-5">$2.4 Trillion</td>
                                    <td className="p-5 text-green-400">+0.7%</td>
                                    <td className="p-5 text-cyan-400">Weak Growth</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">9</td>
                                    <td className="p-5">Canada</td>
                                    <td className="p-5">$2.3 Trillion</td>
                                    <td className="p-5 text-green-400">+1.9%</td>
                                    <td className="p-5 text-cyan-400">Stable</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">10</td>
                                    <td className="p-5">Brazil</td>
                                    <td className="p-5">$2.2 Trillion</td>
                                    <td className="p-5 text-green-400">+2.5%</td>
                                    <td className="p-5 text-cyan-400">Recovering</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
                {/* SECTORS */}
                <section className="mt-24">
                    <h2 className="text-4xl font-bold mb-10">
                        Major Economic Sectors
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-cyan-400">Technology</h3>
                            <p className="mt-4 text-gray-400">
                                Digital transformation, AI development,
                                semiconductor expansion, startup growth.
                            </p>
                        </div>
                        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-cyan-400">Manufacturing</h3>
                            <p className="mt-4 text-gray-400">
                                EV production, smart factories,
                                industrial modernization.
                            </p>
                        </div>
                        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-cyan-400">Energy & Resources</h3>
                            <p className="mt-4 text-gray-400">
                                Renewable energy, nickel processing,
                                resource management.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
    </Dashboard>
);
}