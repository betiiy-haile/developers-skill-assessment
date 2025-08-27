import React, { useState } from "react";
import { motion } from "framer-motion";

const Faq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is the platform free to use?",
      answer:
        "We offer a comprehensive free trial for both companies and candidates. The trial includes full access to all features for 14 days. After that, we have flexible pricing plans starting from $29/month for individuals and custom enterprise plans for companies.",
      icon: "💰",
      category: "Pricing",
    },
    {
      question: "How does AI generate questions?",
      answer:
        "Our AI uses advanced language models trained on millions of coding problems and real-world scenarios. It analyzes your chosen tech stack, experience level, and specific requirements to generate relevant, challenging questions that accurately assess your skills.",
      icon: "🤖",
      category: "Technology",
    },
    {
      question: "Can I customize tests?",
      answer:
        "Absolutely! Admins can create custom test templates, set specific time limits, choose question types, and even add company-specific scenarios. You can also import your own questions or modify existing ones to match your exact requirements.",
      icon: "⚙️",
      category: "Customization",
    },
    {
      question: "How accurate are the results?",
      answer:
        "Our AI-powered assessment system provides highly accurate results by analyzing multiple factors including code quality, problem-solving approach, and time efficiency. We continuously improve our algorithms based on real-world performance data.",
      icon: "📊",
      category: "Accuracy",
    },
    {
      question: "What programming languages are supported?",
      answer:
        "We support 20+ programming languages including JavaScript, Python, Java, C++, Go, Rust, and more. Our platform also supports popular frameworks like React, Angular, Django, and Node.js. New languages are added regularly based on demand.",
      icon: "💻",
      category: "Languages",
    },
    {
      question: "How secure is my data?",
      answer:
        "Security is our top priority. We use enterprise-grade encryption, secure cloud infrastructure, and follow industry best practices. All data is encrypted in transit and at rest, and we're fully compliant with GDPR and SOC 2 standards.",
      icon: "🔒",
      category: "Security",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="section w-full max-w-6xl mx-auto py-24 px-4 md:px-0">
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
          Frequently Asked Questions
        </h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Everything you need to know about our platform and how it works
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group"
          >
            <div
              className={`relative bg-gradient-to-br from-zinc-900/90 to-zinc-800/90 rounded-2xl border border-zinc-700/50 p-6 transition-all duration-300 cursor-pointer ${
                openFaq === i
                  ? "border-[color:var(--accent)]/50 shadow-[color:var(--accent)]/20 shadow-lg"
                  : "hover:border-[color:var(--accent)]/30"
              }`}
              onClick={() => toggleFaq(i)}
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br from-[color:var(--accent)]/5 via-transparent to-purple-500/5 transition-opacity duration-300 rounded-2xl ${
                  openFaq === i
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              ></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 bg-[color:var(--accent)]/20 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
                      openFaq === i
                        ? "scale-110 bg-[color:var(--accent)]/30"
                        : "group-hover:scale-110"
                    }`}
                  >
                    {faq.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-[color:var(--accent)]/20 text-[color:var(--accent)] text-xs rounded-full font-medium">
                        {faq.category}
                      </span>
                      <motion.div
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-zinc-400 group-hover:text-[color:var(--accent)] transition-colors duration-300"
                      >
                        ▼
                      </motion.div>
                    </div>
                    <h3
                      className={`text-lg font-semibold transition-colors duration-300 ${
                        openFaq === i
                          ? "text-[color:var(--accent)]"
                          : "text-white group-hover:text-[color:var(--accent)]"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>
                </div>

                {/* Answer */}
                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === i ? "auto" : 0,
                    opacity: openFaq === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                    {faq.answer}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-center mt-16"
      >
        <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/90 rounded-3xl border border-zinc-700/50 p-8 shadow-2xl">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-3xl">💬</span>
            <h3 className="text-2xl font-bold text-white">
              Still have questions?
            </h3>
          </div>
          <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
            Our support team is here to help you get the most out of our
            platform. We typically respond within 2 hours during business hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-[color:var(--accent)] to-orange-500 text-black px-8 py-3 rounded-xl font-semibold hover:from-[color:var(--accent)]/80 hover:to-orange-400 transition-all duration-300 shadow-lg hover:shadow-[color:var(--accent)]/25">
              Contact Support
            </button>
            <button className="border border-zinc-600 text-zinc-300 px-8 py-3 rounded-xl font-semibold hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-all duration-300">
              View Documentation
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Faq;
