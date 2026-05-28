"use client";

import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from "recharts";

type TechnologyChartProps = {
  data: {
    year: string;
    techLevel: number;
  }[];
};

export default function TechnologyChart({ data }: TechnologyChartProps) {
  return (
    <div className="w-full h-[500px] bg-gray-900/80 border border-gray-800 rounded-2xl p-6">

      {/* TITLE */}
      <h2 className="text-xl font-semibold text-white mb-5">
        Technology Growth Index
      </h2>

      {/* CHART */}
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis
            dataKey="year"
            stroke="#aaa"/>
          <YAxis stroke="#aaa" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#111",
              border: "1px solid #333",
              color: "#fff",}} />
          <Line
            type="monotone"
            dataKey="techLevel"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}