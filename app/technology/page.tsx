import TechnologyChart from "@/components/TechnologyChart";
import StatCard from "@/components/StatCard";
import SectionCard from "@/components/SectionCard";
import PageHeader from "@/components/PageHeader";
import DashboardLayout from "@/components/DashboardLayout";
const techData = [
  { year: "2020", techLevel: 42 },
  { year: "2021", techLevel: 47 },
  { year: "2022", techLevel: 53 },
  { year: "2023", techLevel: 61 },
  { year: "2024", techLevel: 68 },
  { year: "2025", techLevel: 74 },

];

export default function TechnologyPage() {
    const stats = [
        { title: "Internet Penetration", value: "79.5", prefix: "", suffix: " %", trend: "+1.2% yearly growth", color: "green", direction: "up" },
        { title: "5G Coverage", value: "10", prefix: "", suffix: " %", trend: "limited urban rollout", color: "yellow", direction: "up" },
        { title: "AI Adoption (Enterprise)", value: "25", prefix: "", suffix: " %", trend: "early-stage adoption", color: "cyan", direction: "up" },
        { title: "Data Centers", value: "120+", prefix: "", suffix: " facilities", trend: "Jakarta hub dominance", color: "cyan", direction: "up" },
        { title: "Startup Ecosystem", value: "1", prefix: "", suffix: " SEA rank", trend: "multiple unicorns", color: "green", direction: "up" },
        { title: "Digital Economy", value: "8.0", prefix: "", suffix: " % of GDP", trend: "fastest growing sector", color: "green", direction: "up" },
        { title: "Internet Users", value: "223", prefix: "", suffix: " Million", trend: "largest digital population in SEA", color: "green", direction: "up" },
        { title: "Cybersecurity Index", value: "76", prefix: "", suffix: " /100", trend: "ITU global improvement", color: "green", direction: "up" },

    ];
    return (
        <DashboardLayout active="technology">
            {/* HEADER */}
                <PageHeader
                    title="Technology"
                    description="Indonesia technology statistics, AI development, semiconductor industry,
                    internet infrastructure, startup ecosystem, and future digital transformation."
                />
            {/* STATS */}
                <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-16">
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
            {/* CHART */}
            <div className="mt-24">
                <TechnologyChart data={techData} />
            </div>
                <section className="mt-20">
                    <h2 className="text-4xl font-bold mb-10">
                        Global Innovation & Technology Leaders
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full border border-gray-800 rounded-2xl overflow-hidden">
                            <thead className="bg-gray-900 text-gray-300">
                                <tr>
                                    <th className="py-5 text-left">Rank</th>
                                    <th className="py-5 text-left">Country</th>
                                    <th className="py-5 text-left">Innovation Score</th>
                                    <th className="py-5 text-left">Main Strength</th>
                                    <th className="py-5 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">1</td>
                                    <td className="p-5">Switzerland</td>
                                    <td className="p-5">67.5</td>
                                    <td className="p-5 text-cyan-400">Scientific R&D</td>
                                    <td className="p-5 text-green-400">Global Innovation Leader</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">2</td>
                                    <td className="p-5">Sweden</td>
                                    <td className="p-5">64.5</td>
                                    <td className="p-5 text-cyan-400">Advanced Technology</td>
                                    <td className="p-5 text-green-400">High-Tech Economy</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">3</td>
                                    <td className="p-5">United States</td>
                                    <td className="p-5">62.4</td>
                                    <td className="p-5 text-cyan-400">AI & Semiconductor</td>
                                    <td className="p-5 text-green-400">Technology Superpower</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">4</td>
                                    <td className="p-5">Singapore</td>
                                    <td className="p-5">61.2</td>
                                    <td className="p-5 text-cyan-400">Digital Infrastructure</td>
                                    <td className="p-5 text-green-400">Asian Innovation Hub</td>
                                </tr>
                                <tr className="border-t border-cyan-500/30 bg-cyan-500/5">
                                    <td className="p-5">5</td>
                                    <td className="p-5">United Kingdom</td>
                                    <td className="p-5">60.9</td>
                                    <td className="p-5 text-cyan-400">Research & AI</td>
                                    <td className="p-5 text-cyan-400">Innovation Economy</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">6</td>
                                    <td className="p-5">South Korea</td>
                                    <td className="p-5">60.0</td>
                                    <td className="p-5 text-cyan-400">Electronics & Chips</td>
                                    <td className="p-5 text-yellow-400">Advanced Manufacturing</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">7</td>
                                    <td className="p-5">Finland</td>
                                    <td className="p-5">57.7</td>
                                    <td className="p-5 text-cyan-400">Telecommunications</td>
                                    <td className="p-5 text-yellow-400">Digital Society</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">8</td>
                                    <td className="p-5">Netherlands</td>
                                    <td className="p-5">57.0</td>
                                    <td className="p-5 text-cyan-400">High-Tech Industry</td>
                                    <td className="p-5 text-yellow-400">Innovation Hub</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">9</td>
                                    <td className="p-5">Germany</td>
                                    <td className="p-5">56.8</td>
                                    <td className="p-5 text-cyan-400">Industrial Technology</td>
                                    <td className="p-5 text-yellow-400">Engineering Powerhouse</td>
                                </tr>
                                <tr className="border-t border-gray-800 hover:bg-gray-900/50 transition">
                                    <td className="p-5">10</td>
                                    <td className="p-5">Denmark</td>
                                    <td className="p-5">56.5</td>
                                    <td className="p-5 text-cyan-400">Green Technology</td>
                                    <td className="p-5 text-yellow-400">Sustainable Innovation</td>
                                </tr>
                                <tr className="border-t border-cyan-500/30 bg-cyan-500/5">
                                    <td className="p-5">55</td>
                                    <td className="p-5">Indonesia</td>
                                    <td className="p-5">31.3</td>
                                    <td className="p-5 text-cyan-400">Digital Economy</td>
                                    <td className="p-5 text-yellow-400">Emerging Innovation Market</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
                {/* SECTORS */}
                <section className="mt-20">
                    <h2 className="text-4xl font-bold mb-10">
                        National Innovation
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <SectionCard>
                            <h3 className="text-2xl font-bold text-cyan-400">Digital Infrastructure</h3>
                            <p className="mt-4 text-gray-400">
                                Indonesia continues expanding fiber optic networks,
                                5G infrastructure, cloud computing facilities,
                                and national digital connectivity projects.
                            </p>
                        </SectionCard>
                        <SectionCard>
                            <h3 className="text-2xl font-bold text-cyan-400">AI & Innovation</h3>
                            <p className="mt-4 text-gray-400">
                                Artificial intelligence adoption continues to grow
                                across fintech, e-commerce, healthcare,
                                and government digital services.
                            </p>
                        </SectionCard>
                        <SectionCard>
                            <h3 className="text-2xl font-bold text-cyan-400">Technology Education</h3>
                            <p className="mt-4 text-gray-400">
                                Universities and digital bootcamps are accelerating
                                Indonesia's technology workforce development
                                for the future digital economy.
                            </p>
                        </SectionCard>
                    </div>
                </section>
        </DashboardLayout>
    );
}