// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
//       <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start"></main>
//     </div>
//   );
// }

"use client";
import React from "react";

import Navbar from "@/components/Navbar";
import TrailCursor from "@/components/TrailCursor";
import HeroSection from "@/components/HeroSection";
import SkillSetsSection from "@/components/SkillSetsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import Features from "@/components/Features";
import AppShowcase from "@/components/AppShowcase";
import Faq from "@/components/Faq";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-black overflow-hidden">
      <Navbar />
      <TrailCursor />
      <HeroSection />
      <HowItWorksSection />
      <SkillSetsSection />
      <Features />
      <AppShowcase />
      <Faq />

      {/* Footer */}
      <footer className="w-full py-8 text-center text-zinc-500 text-sm">
        &copy; {new Date().getFullYear()} Developer Skill Assessment Platform.
        All rights reserved.
      </footer>
    </div>
  );
}
