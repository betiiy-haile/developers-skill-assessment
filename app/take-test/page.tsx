"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TestFlow() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
  });
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [questions] = useState([
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Trainer Marking Language",
        "Hyper Text Markup Language",
        "Hyper Text Marketing Language",
        "Hyper Text Markup Leveler",
      ],
      answer: 1,
    },
    {
      question: "Which CSS property controls text size?",
      options: ["font-weight", "font-size", "text-style", "text-size"],
      answer: 1,
    },
  ]);
  const [currentQ, setCurrentQ] = useState(0);

  useEffect(() => {
    if (step >= 3 && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-[#0f0f1a] to-[#050505] text-white p-8 flex items-center justify-center">
      <div className="w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="space-y-8"
            >
              <h1 className="text-4xl font-bold">Welcome</h1>
              <p className="opacity-70">
                Please fill in your details to begin.
              </p>

              <input
                className="bg-white/5 border border-white/10 rounded-xl p-4 w-full focus:outline-none focus:border-[var(--accent)]"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
              <input
                type="email"
                className="bg-white/5 border border-white/10 rounded-xl p-4 w-full focus:outline-none focus:border-[var(--accent)]"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />

              {/* Skills Dropdown */}
              <select
                className="bg-white/5 border border-white/10 rounded-xl p-4 w-full focus:outline-none focus:border-[var(--accent)]"
                value={formData.skills}
                onChange={(e) => handleChange("skills", e.target.value)}
              >
                <option value="">Select your main skill</option>
                <option value="frontend">Frontend Development</option>
                <option value="backend">Backend Development</option>
                <option value="fullstack">Full Stack Development</option>
                <option value="design">UI/UX Design</option>
              </select>

              {/* Experience Level */}
              <div>
                <h2 className="text-xl mb-4">Experience Level</h2>
                <div className="grid grid-cols-2 gap-4">
                  {["Beginner", "Intermediate", "Advanced", "Expert"].map(
                    (level) => (
                      <div
                        key={level}
                        onClick={() => handleChange("experience", level)}
                        className={`cursor-pointer rounded-xl p-6 border text-center ${
                          formData.experience === level
                            ? "border-[var(--accent)] bg-[var(--accent)]/20"
                            : "border-white/10 bg-white/5"
                        } hover:border-[var(--accent)] transition`}
                      >
                        {level}
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="bg-[var(--accent)] text-black px-8 py-3 rounded-full font-bold"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="instructions"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <h1 className="text-4xl font-bold">Instructions</h1>
              <ul className="space-y-4 text-lg opacity-80">
                <li>• You have 10 minutes to complete the test.</li>
                <li>• Each question has only one correct answer.</li>
                <li>
                  • Timer will start once you click {"'"}Start Test{"'"}.
                </li>
              </ul>
              <button
                onClick={() => setStep(3)}
                className="bg-[var(--accent)] text-black px-8 py-3 rounded-full font-bold"
              >
                Start Test
              </button>
            </motion.div>
          )}

          {step >= 3 && step < questions.length + 3 && (
            <motion.div
              key={`question-${currentQ}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center">
                <span className="text-lg opacity-70">
                  Question {currentQ + 1} of {questions.length}
                </span>
                <span className="text-xl font-bold text-[var(--accent)]">
                  {formatTime(timeLeft)}
                </span>
              </div>
              <h2 className="text-2xl font-semibold">
                {questions[currentQ].question}
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {questions[currentQ].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (currentQ + 1 < questions.length) {
                        setCurrentQ((q) => q + 1);
                      } else {
                        setStep(questions.length + 3);
                      }
                    }}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:border-[var(--accent)] transition"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === questions.length + 3 && (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[70vh] space-y-4"
            >
              <h1 className="text-4xl font-bold">Test Complete 🎉</h1>
              <p className="opacity-70">Your answers have been submitted.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
