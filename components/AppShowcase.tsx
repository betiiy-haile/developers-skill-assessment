import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const AppShowcase: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState(0);

  const screens = [
    {
      id: 0,
      title: "Dashboard Overview",
      description:
        "Comprehensive admin dashboard with real-time analytics and insights",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&crop=center",
      category: "Admin Panel",
      features: [
        "Real-time Analytics",
        "User Management",
        "Performance Metrics",
      ],
    },
    {
      id: 1,
      title: "Test Interface",
      description:
        "Clean and intuitive test-taking experience with real-time progress",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop&crop=center",
      category: "Assessment",
      features: ["Live Progress", "Timer Display", "Auto-save"],
    },
    {
      id: 2,
      title: "Results & Analytics",
      description: "Detailed performance insights with comprehensive reporting",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&crop=center",
      category: "Analytics",
      features: ["Performance Charts", "Detailed Reports", "Export Options"],
    },
    {
      id: 3,
      title: "User Profile",
      description:
        "Personalized user dashboard with skill tracking and history",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop&crop=center",
      category: "User Experience",
      features: ["Skill Progress", "Test History", "Achievements"],
    },
    {
      id: 4,
      title: "Settings & Configuration",
      description: "Advanced settings panel for customization and preferences",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&crop=center",
      category: "Configuration",
      features: ["Theme Options", "Notification Settings", "Privacy Controls"],
    },
  ];

  return (
    <section className="section w-full max-w-7xl mx-auto py-18 px-4 md:px-0">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ textShadow: "0 2px 24px var(--accent-glow)" }}
        >
          See It In Action
        </h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Explore our platform{"'"}s beautiful interface and powerful features
        </p>
      </motion.div>

      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {screens.slice(0, 3).map((screen, i) => (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-gradient-to-br from-zinc-900/90 to-zinc-800/90 rounded-3xl border border-zinc-700/50 p-6 shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative bg-zinc-800 rounded-2xl overflow-hidden mb-6 shadow-lg">
                  <div className="flex items-center gap-2 p-4 bg-gradient-to-r from-zinc-700 to-zinc-600">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80 animate-pulse"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80 animate-pulse"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80 animate-pulse"></div>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="w-full h-3 bg-zinc-600/70 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-yellow-500/50 to-orange-500/50 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-zinc-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-zinc-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-zinc-500 rounded-full"></div>
                    </div>
                  </div>

                  {/* Screen Image */}
                  <div className="relative overflow-hidden">
                    <Image
                      src={screen.image}
                      alt={screen.title}
                      height={600}
                      width={700}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Floating UI Elements */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-lg backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-2 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full font-medium">
                      {screen.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                    {screen.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {screen.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {screen.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-zinc-500"
                      >
                        <div className="w-1.5 h-1.5 bg-yellow-500/60 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-yellow-500/30 rounded-full blur-sm group-hover:bg-yellow-500/50 transition-all duration-300"></div>
                <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-purple-500/30 rounded-full blur-sm group-hover:bg-purple-500/50 transition-all duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/90 rounded-3xl border border-zinc-700/50 p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">
                Interactive Preview
              </h3>
              <p className="text-zinc-400">
                Click on screens to explore different views
              </p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex justify-center mb-8">
              <div className="flex gap-2 bg-zinc-800/50 rounded-xl p-1">
                {screens.map((screen, i) => (
                  <button
                    key={screen.id}
                    onClick={() => setActiveScreen(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      activeScreen === i
                        ? "bg-yellow-500 text-black shadow-lg"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-700/50"
                    }`}
                  >
                    {screen.title.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Screen Display */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-4xl">
                <motion.div
                  key={activeScreen}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative bg-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <Image
                    src={screens[activeScreen].image}
                    alt={screens[activeScreen].title}
                    width={700}
                    height={600}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-2xl font-bold text-white mb-2">
                      {screens[activeScreen].title}
                    </h4>
                    <p className="text-zinc-300 text-sm">
                      {screens[activeScreen].description}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center mt-8"
        >
          <div className="inline-flex items-center gap-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-3xl px-8 py-6 shadow-2xl">
            <span className="text-3xl">🚀</span>
            <div className="text-left">
              <p className="text-zinc-300 font-semibold text-lg">
                Ready to explore?
              </p>
              <p className="text-zinc-400 text-sm">
                Start your free trial today
              </p>
            </div>
            <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-8 py-3 rounded-xl font-semibold hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 shadow-lg hover:shadow-yellow-500/25">
              Try Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppShowcase;
