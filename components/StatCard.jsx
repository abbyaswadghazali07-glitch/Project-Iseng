"use client";
import CountUp from "react-countup";
export default function StatCard({
    title,
    value,
    prefix,
    suffix,
    trend,
    color,
    direction,
}) {

    const trendColor =
        color === "green"
            ? "text-green-400"
            : color === "red"
            ? "text-red-400"
            : color === "yellow"
            ? "text-yellow-400"
            : "text-gray-400";
    const borderGlow =
        color === "green"
            ? "hover:border-green-400"
            : color === "red"
            ? "hover:border-red-400"
            : color === "yellow"
            ? "hover:border-yellow-400"
            : "hover:border-cyan-400";
    const trendIcon =
        color === "green"
            ? "↑"
            : color === "red"
            ? "↓"
            : color === "yellow"
            ? "⚠"
            : "•";

    return (
        <div className={`bg-gray-900/80 border border-gray-800 rounded-2xl p-6 ${borderGlow}
        hover:-translate-y-2 transition duration-300`}>

            <h3 className="text-gray-400 text-sm">
                {title}
            </h3>

            <p className="text-3xl font-bold mt-2">
                <CountUp start={0} end={value} duration={2} decimals={2} separator="," prefix={prefix} suffix={suffix} />
            </p>

            <div className={"mt-4 flex flex items-center gap-2"}>
                <span className={`text-lg ${trendColor}`}>
                    {trendIcon}
                </span>
                <p className={`text-sm ${trendColor}`}>
                    {trend}
                </p>
            </div>
        </div>
    );
}