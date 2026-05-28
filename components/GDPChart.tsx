"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
type GDPChartProps = {
    data?: {
        year: string;
        GDP: number;
    }[];
};
export default function GDPChart({
    data = [],
}: GDPChartProps) {
    return (
        <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-5 text-white">GDP Growth</h2>
            <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                       <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                       <XAxis
                            dataKey="year"
                            stroke="#9CA3AF" 
                        />
                        <YAxis
                            stroke="#9CA3AF" 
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
                            type="monotone" 
                            dataKey="GDP" 
                            stroke="#22d3ee" 
                            strokeWidth={3} 
                            dot={{ r: 5 }}
                         />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}