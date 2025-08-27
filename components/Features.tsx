import React from "react";
import { motion } from "framer-motion";
import { FEATURES_DATA } from "@/lib/data";

const Features = () => {
  return (
    <section
      id="features"
      className="section w-full max-w-7xl mx-auto py-16 px-4 md:px-0"
    >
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
          Platform Features
        </h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Discover the powerful tools and capabilities that make our platform
          the ultimate choice for skill assessment
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES_DATA.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 + i * 0.1 }}
            className={`group relative bg-zinc-900/80 rounded-2xl p-8 border ${feature.borderColor} hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden`}
            style={{ boxShadow: "0 4px 32px rgba(0, 0, 0, 0.3)" }}
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            ></div>

            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className="w-16 h-16 bg-zinc-800/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">{feature.icon}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-300 transition-all duration-300">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-zinc-400 text-sm leading-relaxed  group-hover:text-zinc-300 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Hover Effect Line */}
              <div className="absolute -bottom-2 left-0  w-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent group-hover:w-full transition-all duration-500"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-center mt-16"
      >
        <div className="inline-block bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-2xl px-8 py-4">
          <p className="text-zinc-300 text-lg">
            Ready to experience the future of skill assessment?
            <span className="text-yellow-500 font-semibold ml-2">
              Get Started Today
            </span>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Features;
