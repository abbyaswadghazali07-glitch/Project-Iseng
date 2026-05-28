"use client";
import { useState } from "react";
export default function Home() {
  const [mode, setMode] = useState("reality");

  const realityData = [
    {year: 2015, height: 20, value: "$0.86T"},
    {year: 2016, height: 22, value: "$0.93T"},
    {year: 2017, height: 24, value: "$1.01T"},
    {year: 2018, height: 26, value: "$1.04T"},
    {year: 2019, height: 28, value: "$1.11T"},
    {year: 2020, height: 25, value: "$1.06T"},
    {year: 2021, height: 30, value: "$1.18T"},
    {year: 2022, height: 34, value: "$1.31T"},
    {year: 2023, height: 36, value: "$1.39T"},
    {year: 2024, height: 38, value: "$1.45T"},
    {year: 2025, height: 40, value: "$1.52T"},
    {year: 2026, height: 42, value: "$1.60T"},
  ];

  const roleplayData = [
    {year: 2026, height: 42, value: "$1.6T"},
    {year: 2027, height: 46, value: "$1.8T"},
    {year: 2028, height: 50, value: "$2.0T"},
    {year: 2029, height: 54, value: "$2.3T"},
    {year: 2030, height: 58, value: "$2.6T"},
    {year: 2031, height: 62, value: "$2.9T"},
    {year: 2032, height: 66, value: "$3.2T"},
    {year: 2033, height: 70, value: "$3.6T"},
    {year: 2034, height: 74, value: "$4.0T"},
    {year: 2035, height: 78, value: "$4.5T"},
    {year: 2036, height: 82, value: "$5.0T"},
    {year: 2037, height: 86, value: "$5.5T"},
    {year: 2038, height: 90, value: "$6.0T"},
    {year: 2039, height: 94, value: "$6.6T"},
    {year: 2040, height: 100, value: "$7.2T"},
  ];

  const currentData = mode === "reality" ? realityData : roleplayData;
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white flex">
      {/* Sidebar */}
      <aside className="w-72 min-h-screen border-r border-gray-800 p-8 bg-black/40 backdrop-blur-xl">
        <h1 className="text-3xl font-bold mb-12">INDONESIA</h1>
        <div className="flex flex-col gap-6 text-gray-300">
          <a href="/" className="text-cyan-400 font-semibold cursor-pointer">Dashboard</a>
          <a href="/economy" className="hover:text-cyan-400 transition">Economy</a>
          <a href="/population" className="hover:text-cyan-400 transition">Population</a>
          <a href="/technology" className="hover:text-cyan-400 transition">Technology</a>
          <a href="/history" className="hover:text-cyan-400 transition">History</a>
          <a href="/reference" className="hover:text-cyan-400 transition">Reference</a>
        </div>
      </aside>

    <div className="flex-1">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-40 px-6">
        <h2 className="text-7xl font-bold">INDONESIA</h2>
        <p className="mt-6 text-gray-400 max-w-2xl text-lg">
          National Development & Strategic Data System
        </p>
        <div className="mt-10 flex gap-4 mt-8">
          <button
            onClick={() => setMode("reality")}
            className={`px-6 py-3 rounded-xl font-semibold transition ${
              mode === "reality"
                ? "bg-cyan-500 text-black"
                : "border border-gray-700"
            }`}
          >
            Reality
          </button>

          <button
            onClick={() => setMode("roleplay")}
            className={`px-6 py-3 rounded-xl font-semibold transition ${
              mode === "roleplay"
                ? "bg-yellow-500 text-black"
                : "border border-gray-700"
            }`}
          >
            Roleplay
          </button>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 px-10 mt-20 ">
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6 hover:border-cyan-800
        rounded-2xl p-6 hover:border-cyan-400 transition duration-300 hover:-translate-y-2">
          <h3 className="text-gray-400 text-sm">GDP</h3>
          <p className="text-3xl font-bold mt-2">$1.54 Trillion</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6 hover:border-cyan-800
        rounded-2xl p-6 hover:border-cyan-400 transition duration-300 hover:-translate-y-2">
          <h3 className="text-gray-400 text-sm">Population</h3>
          <p className="text-3xl font-bold mt-2">287.73 Million</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6 hover:border-cyan-800
        rounded-2xl p-6 hover:border-cyan-400 transition duration-300 hover:-translate-y-2">
          <h3 className="text-gray-400 text-sm">Rupiah</h3>
          <p className="text-3xl font-bold mt-2">Rp 17.700/USD</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6 hover:border-cyan-800
        rounded-2xl p-6 hover:border-cyan-400 transition duration-300 hover:-translate-y-2">
          <h3 className="text-gray-400 text-sm">Technology Index</h3>
          <p className="text-3xl font-bold mt-2">Advanced</p>
        </div>
      </section>
      {/* GDP Chart Section */}
      <section className="px-10 mt-40">
        <h2 className="text-4xl font-bold mb-10">GDP Growth Over Time</h2>
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-10">
        <div className="flex items-end gap-3 h-[350px] overflow-x-auto">

          {currentData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center">

              <p className="mb-2 text-cyan-400 text-xs">
                {item.value}</p>

              <div
                className="w-10 bg-cyan-500 rounded-t-xl"
                style={{ height: `${item.height * 2}px` }}
              ></div>

              <p className="mt-2 text-gray-400 text-sm">{item.year}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="px-10 mt-40 mb-32">
        <h2 className="text-5xl font-bold mb-12">Reality vs Roleplay</h2>
        <div className="grid grid-cols-1 md:gridcols-2 gap-8">
          {/* Reality */}
          <div className="bg-cyan-950/30 border border-cyan-800 rounded-3xl p-10">
          <h3 className="text-3xl font-bold text-cyan-400 mb-6">Reality Indonesia</h3>
          <div className="space-y-4 text-gray-300">
            <p>GDP: $1.6 T</p>
            <p>Rupiah: Rp 17.700/USD</p>
            <p>Technology: Developing</p>
            <p>Infrastructure: Growing</p>
            <p>Military: Regional Power</p>
          </div>
        </div>

        {/* Roleplay */}
        <div className="bg-yellow-950/30 border border-yellow-700 rounded-3xl p-10">
          <h3 className="text-3xl font-bold text-yellow-400 mb-6">Roleplay Indonesia</h3>
          <div className="space-y-4 text-gray-300">
            <p>GDP: $7.2 T</p>
            <p>Rupiah: Rp 8.500/USD</p>
            <p>Technology: Advanced</p>
            <p>Infrastructure: Mega Modern</p>
            <p>Military: Global Power</p>
          </div>
        </div>
        </div>
      </section>
    </div>
    </main>
  );
}