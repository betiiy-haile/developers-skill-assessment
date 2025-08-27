import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const AVATARS = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
];

const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative section flex flex-col items-start justify-center min-h-[90vh] mt-24 pt-40 px-6 md:px-24 lg:px-32"
    >
      {/* Orange radial gradient bottom right */}
      <div
        className="pointer-events-none select-none absolute right-0 bottom-0 w-[1200px] h-[1200px] z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 80% 90%, var(--accent) 0%, #1a1208 70%, transparent 100%)",
          opacity: 0.6,
          filter: "blur(0px)",
        }}
      />
      <div className="relative z-10 max-w-3xl w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[color:var(--accent)] font-light text-xl md:text-2xl mb-4 tracking-wide"
        >
          The Ultimate Developer Assessment Platform
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-bold text-zinc-300 mb-6 leading-tight"
        >
          Give your team the <br /> assessment it deserves
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-zinc-400 text-lg mb-8"
        >
          Professionally designed tests and instant AI feedback for modern tech
          stacks. No login required for candidates. Beautiful, real-time
          experience.
        </motion.p>
        <div className="flex gap-4 mb-8">
          <Link
            href="/sign-up"
            className="px-6 py-3 rounded-md text-base font-medium bg-white text-zinc-900 shadow hover:scale-105 transition-transform border border-transparent"
          >
            Get Started
          </Link>
          <Link
            href="/take-test"
            className="px-6 py-3 rounded-md text-base font-medium bg-zinc-900/80 text-white border border-zinc-700 hover:scale-105 transition-transform flex items-center gap-2"
          >
            Take Test
          </Link>
        </div>
        <div className="flex items-center gap-2 mt-2">
          {AVATARS.map((src, i) => (
            <Image
              key={i}
              src={src}
              alt="avatar"
              width={20}
              height={20}
              className="w-9 h-9 rounded-full border-2 border-zinc-800 -ml-2 first:ml-0"
            />
          ))}
          <span className="ml-2 text-yellow-400 text-lg">★★★★★</span>
          <span className="text-zinc-400 text-sm ml-2">
            Used by many developers and teams
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
