import React, { useState } from "react";
import { SKILLS_DATA } from "@/lib/data";
import Image from "next/image";

const getMarqueeRows = (skills: typeof SKILLS_DATA) => {
  const perRow = Math.ceil(skills.length / 3);
  return [
    skills.slice(0, perRow),
    skills.slice(perRow, 2 * perRow),
    skills.slice(2 * perRow),
  ];
};

const SkillSetsSection: React.FC = () => {
  const [hovered, setHovered] = useState<{ row: number; idx: number } | null>(
    null
  );
  const marqueeRows = getMarqueeRows(SKILLS_DATA);
  return (
    <section className="section w-full max-w-7xl mx-auto py-24 px-4 md:px-0">
      <h2
        className="text-3xl md:text-4xl font-bold text-zinc-300 mb-16 text-center"
        style={{ textShadow: "0 2px 24px var(--accent-glow)" }}
      >
        Explore Our Tech Stacks
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
        {/* Left Side - Marquee */}
        <div className="lg:col-span-3 overflow-hidden space-y-4">
          {marqueeRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className={`flex gap-8 whitespace-nowrap ${
                rowIdx % 2 === 1 ? "animate-marquee-reverse" : "animate-marquee"
              }`}
            >
              {row.map((skill, idx) => (
                <div
                  key={skill.name}
                  className="relative inline-flex items-center bg-zinc-900/80 rounded-xl border border-zinc-800 shadow px-8 py-5 min-w-[180px] max-w-xs mx-2 hover:scale-105 transition-transform cursor-pointer"
                  onMouseEnter={() => setHovered({ row: rowIdx, idx })}
                  onMouseLeave={() => setHovered(null)}
                >
                  <Image
                    src={skill.icon}
                    alt={skill.name}
                    width={16}
                    height={16}
                    className="w-8 h-8 mr-3"
                  />
                  <span className="text-white font-light text-lg text-left">
                    {skill.name}
                  </span>
                  {/* Tooltip */}
                  {hovered && hovered.row === rowIdx && hovered.idx === idx && (
                    <div className="absolute left-1/2 -translate-x-1/2 -top-3 md:-top-6  px-3 py-2 bg-zinc-950 text-white text-xs rounded shadow-lg border border-zinc-800 whitespace-normal min-w-[160px] max-w-xs pointer-events-none animate-fade-in z-30">
                      <div className="absolute left-1/2 -translate-x-1/2 top-full w-3 h-3 bg-zinc-950 border-l border-b border-zinc-800 rotate-45 -mt-1" />
                      {skill.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Right Side - Image */}
        <div className="lg:col-span-2 flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-80 bg-gradient-to-br from-yellow-500/20 to-transparent rounded-full blur-3xl absolute inset-0"></div>
            <div className="relative bg-zinc-900/80 rounded-2xl border border-zinc-800 p-8 shadow-xl">
              <img
                src="/images/place-2.jpg"
                alt="Tech Stack Visualization"
                className="w-full h-64 object-cover rounded-xl"
              />
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-white mb-2">
                  Modern Tech Stack
                </h3>
                <p className="text-zinc-400 text-sm">
                  Discover the latest technologies and frameworks we use to
                  build cutting-edge applications
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillSetsSection;
