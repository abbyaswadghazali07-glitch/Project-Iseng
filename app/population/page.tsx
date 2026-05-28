import PopulationChart from "@/components/PopulationChart";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
export default function PopulationPage() {
    const stats = [
        { title: "Population", value: "285", prefix: "", suffix: " Million", trend: "+1.1% yearly growth", color: "green", direction: "up" },
        { title: "Urban Population", value: "59", prefix: "", suffix: " %", trend: "+2.4% urbanization", color: "green", direction: "up" },
        { title: "Median Age", value: "31.2", prefix: "", suffix: " Years", trend: "productive population", color: "cyan", direction: "up" },
        { title: "Birth Rate", value: "16.8", prefix: "", suffix: " /1000", trend: "stable fertility", color: "yellow", direction: "up" },
        { title: "Life Expectancy", value: "74.5", prefix: "", suffix: " Years", trend: "+0.6 years", color: "green", direction: "up" },
        { title: "Literacy Rate", value: "97.10", prefix: "", suffix: " %", trend: "99.83% youth literacy", color: "green", direction: "up" },
        { title: "Workforce", value: "157", prefix: "", suffix: " Million", trend: "Labor market improving • Unemployment 4.68%", color: "green", direction: "up" },
        { title: "Internet Users", value: "235.26", prefix: "", suffix: " Million", trend: "+6 Million y-o-y", color: "green", direction: "up" },
        { title: "Population Density", value: "152", prefix: "", suffix: " people/km²", trend: "+0.8% annual increase", color: "yellow", direction: "up" },
        { title: "Poverty Rate", value: "8.25", prefix: "", suffix: " %", trend: "Historic low • Extreme poverty targeted by 2026", color: "green", direction: "down" },

    ];
    return (
        <main className="flex min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">

            {/* SIDEBAR */}
            <Sidebar active="population" />

            {/* CONTENT */}
                <div className="flex-1 p-10">
            {/* HEADER */}
                <section>
                    <h1 className="text-6xl font-bold">
                        Population
                    </h1>
                    <p className="mt-6 text-gray-400 text-lg max-w-3xl">
                        Indonesia population statistics, demographic growth,
                        urbanization, workforce distribution,
                        education level, and future demographic projections.
                    </p>
                </section>

            {/* STATS */}
                <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-24">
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
            <section className="mt-24">
                    <h2 className="text-4xl font-bold mb-10">World Population Ranking</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full border border-gray-800 rounded-2xl overflow-hidden">
                            <thead className="bg-gray-900 text-gray-300">
                                <tr>
                                    <th className="py-5 text-left">Rank</th>
                                    <th className="py-5 text-left">Country</th>
                                    <th className="py-5 text-left">Population</th>
                                    <th className="py-5 text-left">Growth</th>
                                    <th className="py-5 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">1</td>
                                    <td className="p-5">India</td>
                                    <td className="p-5">1.46 Billion</td>
                                    <td className="p-5 text-green-400">+0.8%</td>
                                    <td className="p-5 text-cyan-400">Growing</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">2</td>
                                    <td className="p-5">China</td>
                                    <td className="p-5">1.41 Billion</td>
                                    <td className="p-5 text-green-400">-0.1%</td>
                                    <td className="p-5 text-cyan-400">Aging</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">3</td>
                                    <td className="p-5">United States</td>
                                    <td className="p-5">347 Million</td>
                                    <td className="p-5 text-green-400">+0.5%</td>
                                    <td className="p-5 text-cyan-400">Stable</td>
                                </tr>
                                <tr className="border-t border-cyan-500/30 bg-cyan-500/5">
                                    <td className="p-5">4</td>
                                    <td className="p-5">Indonesia</td>
                                    <td className="p-5">285 Million</td>
                                    <td className="p-5 text-green-400">+1.1%</td>
                                    <td className="p-5 text-cyan-400">Young Population</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
                <PopulationChart />
                {/* SECTORS */}
                <section className="mt-24">
                    <h2 className="text-4xl font-bold mb-10">
                        Demographic Structure
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-cyan-400">Urban Population</h3>
                            <p className="mt-4 text-gray-400">
                                Jakarta, Surabaya, Bandung,
                                and metropolitan expansion continue
                                to drive urban population growth.
                            </p>
                        </div>
                        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-cyan-400">Workforce</h3>
                            <p className="mt-4 text-gray-400">
                                Indonesia maintains a large productive-age
                                population supporting industrial and
                                digital economic expansion.
                            </p>
                        </div>
                        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
                            <h3 className="text-2xl font-bold text-cyan-400">Education</h3>
                            <p className="mt-4 text-gray-400">
                                Higher literacy rate, improved university
                                access, and digital education transformation.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}