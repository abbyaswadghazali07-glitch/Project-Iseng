"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
const data = [
    {year: "2020", population: 270.20},
    {year: "2021", population: 273},
    {year: "2022", population: 278.8},
    {year: "2023", population: 281.2},
    {year: "2024", population: 283.5},
    {year: "2025", population: 288.3},
    {year: "2026", population: 287.9},
];
export default function PopulationChart() {
    return (
        <section className="mt-24">
            <h2 className="text-4xl font-bold mb-10">Population Growth</h2>

            <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8 h-[500px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis
                            dataKey="year"
                            stroke="#2a2a2a"
                            tick={{ fill: "#9ca3af" }}
                        />

                        <YAxis
                            stroke="#2a2a2a"
                            tick={{ fill: "#9ca3af" }}
                        />
                        <Tooltip 
                            contentStyle={{
                                backgroundColor: "#0f172a",
                                border: "1px solid #1e293b",
                                borderRadius: "12px",
                                color: "white",
                            }}
                            labelStyle={{ color: "white" }}
                            itemStyle={{ color: "#22d3ee" }}
                        />
                        <Line
                            type="monotone" dataKey="population"
                            stroke="#06b6d4" strokeWidth={4} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}