"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
export default function SectorChart() {
    const data = [
        { name: "Technology", value: 35 },
        { name: "Manufacturing", value: 40 },
        { name: "Energy", value: 25 },
    ];
    const COLORS = ["#22d3ee", "#3b82f6", "#10b981"];
    return (
        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8 mt-20">
            <h2 className="text-3xl font-bold mb-8">Economic Sector Distribution</h2>
            <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            outerRadius={140}
                            dataKey="value"
                            label
                        >
                            {data.map((entry, index) => (
                                <Cell 
                                    key={`cell-${index}`} 
                                    fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}