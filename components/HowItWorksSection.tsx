import Image from "next/image";
import React from "react";

const stages = [
  {
    title: "Fill Form",
    card: {
      status: "Step 1",
      project: "Personal Details",
      description:
        "Enter your name, email, experience level, and preferred tech stack",
      progress: "33%",
      icon: "📝",
      details: [
        "Name & Email",
        "Experience Level",
        "Tech Stack Preferences",
        "Framework Selection",
      ],
    },
  },
  {
    title: "Take Test",
    card: {
      status: "Step 2",
      project: "AI-Powered Assessment",
      evaluation: "Beautiful real-time interface",
      progress: "66%",
      satisfaction: "Answer customized questions with live feedback",
      icon: "💻",
      details: [
        "AI-Generated Questions",
        "Real-time Interface",
        "Live Feedback",
        "Progress Tracking",
      ],
    },
  },
  {
    title: "Get Results",
    card: {
      status: "Step 3",
      project: "Instant Results",
      evaluation: "Results sent to your email",
      progress: "100%",
      satisfaction: "Detailed analysis and recommendations",
      icon: "📊",
      details: [
        "Instant Email Delivery",
        "Detailed Analysis",
        "Skill Breakdown",
        "Improvement Tips",
      ],
    },
  },
];

const HowItWorksSection: React.FC = () => (
  <section className="w-full max-w-7xl flex flex-col items-center justify-center mx-auto py-24 px-4 md:px-0 relative">
    {/* Chain SVG Background */}
    <div className="absolute top-36 flex items-center justify-center  pointer-events-none">
      <Image src="/chain.svg" alt="" width={800} height={100} />
    </div>

    <div className="relative z-10">
      <div className="text-center mb-4">
        <h2
          className="text-3xl md:text-4xl font-bold text-white text-center"
          style={{ textShadow: "0 2px 24px var(--accent-glow)" }}
        >
          How it works
        </h2>
      </div>

      <div className="relative pt-[88px] grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {stages.map((stage, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="w-full bg-zinc-900 rounded-xl border border-zinc-800 p-6 min-h-[200px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{stage.card.icon}</span>
                    <span className="text-white font-semibold">
                      {stage.card.status}
                    </span>
                  </div>
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
                    <span className="text-yellow-500 font-semibold">
                      {stage.card.progress}
                    </span>
                  </div>
                </div>

                <h4 className="text-xl font-semibold text-white">
                  {stage.card.project}
                </h4>

                {stage.card.description && (
                  <p className="text-gray-400">{stage.card.description}</p>
                )}

                {stage.card.evaluation && (
                  <p className="text-yellow-500 text-sm">
                    {stage.card.evaluation}
                  </p>
                )}

                {stage.card.satisfaction && (
                  <p className="text-gray-400 text-sm">
                    {stage.card.satisfaction}
                  </p>
                )}

                {stage.card.details && (
                  <div className="space-y-2">
                    {stage.card.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                        <span className="text-gray-300 text-sm">{detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 z-0">
        <div className="flex justify-between items-center">
          <div className="w-1/3 h-0.5 bg-gradient-to-r from-teal-400 to-transparent"></div>
          <div className="w-1/3 h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
          <div className="w-1/3 h-0.5 bg-gradient-to-l from-yellow-500 to-transparent"></div>
        </div>
      </div> */}
    </div>
  </section>
);

export default HowItWorksSection;
