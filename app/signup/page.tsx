"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const SignupPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "candidate",
    agreeToTerms: false,
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);

    // Handle signup logic here
    console.log("Signup data:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-black flex items-center justify-center p-4">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-6 left-6 z-20"
      >
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800/50 border border-zinc-600 rounded-xl text-white hover:border-zinc-500 hover:bg-zinc-700/50 transition-all duration-300 backdrop-blur-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </Link>
      </motion.div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[color:var(--accent)]/10 rounded-full blur-3xl"></div>
        {/* <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div> */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[color:var(--accent)]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-lg mx-auto lg:mx-0"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left mb-8"
            >
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                Create Account
              </h1>
              <p className="text-zinc-400">
                Join thousands of developers and companies
              </p>
            </motion.div>

            {/* Signup Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/90 rounded-2xl border border-zinc-700/50 p-6 lg:p-8 shadow-2xl backdrop-blur-sm"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* User Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-3">
                    I am a...
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="relative">
                      <input
                        type="radio"
                        name="userType"
                        value="candidate"
                        checked={formData.userType === "candidate"}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          formData.userType === "candidate"
                            ? "border-[color:var(--accent)] bg-[color:var(--accent)]/10"
                            : "border-zinc-600 hover:border-zinc-500"
                        }`}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-2">👨‍💻</div>
                          <div className="text-sm font-medium text-white">
                            Developer
                          </div>
                          <div className="text-xs text-zinc-400">
                            Take assessments
                          </div>
                        </div>
                      </div>
                    </label>
                    <label className="relative">
                      <input
                        type="radio"
                        name="userType"
                        value="company"
                        checked={formData.userType === "company"}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          formData.userType === "company"
                            ? "border-[color:var(--accent)] bg-[color:var(--accent)]/10"
                            : "border-zinc-600 hover:border-zinc-500"
                        }`}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-2">🏢</div>
                          <div className="text-sm font-medium text-white">
                            Company
                          </div>
                          <div className="text-xs text-zinc-400">
                            Hire developers
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)]/20 transition-all duration-300"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)]/20 transition-all duration-300"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)]/20 transition-all duration-300"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)]/20 transition-all duration-300"
                    placeholder="••••••••"
                    required
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-[color:var(--accent)] focus:ring-1 focus:ring-[color:var(--accent)]/20 transition-all duration-300"
                    placeholder="••••••••"
                    required
                  />
                </div>

                {/* Terms Agreement */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 mt-1 text-[color:var(--accent)] bg-zinc-800 border-zinc-600 rounded focus:ring-[color:var(--accent)]/20 focus:ring-2"
                    required
                  />
                  <label className="text-sm text-zinc-300">
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      className="text-[color:var(--accent)] hover:underline"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-[color:var(--accent)] hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[color:var(--accent)] to-orange-500 text-black py-3 px-6 rounded-xl font-semibold hover:from-[color:var(--accent)]/90 hover:to-orange-400 transition-all duration-300 shadow-lg hover:shadow-[color:var(--accent)]/25 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin mr-2"></div>
                      Creating Account...
                    </div>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-zinc-900/90 text-zinc-400">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Social Login */}
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-zinc-800/50 border border-zinc-600 rounded-xl text-white hover:border-zinc-500 transition-all duration-300">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </button>
              </div>
            </motion.div>

            {/* Login Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-6"
            >
              <p className="text-zinc-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-[color:var(--accent)] hover:underline font-medium"
                >
                  Sign in
                </Link>
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side - Developer Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg">
              {/* Developer Illustration */}
              <div className="relative bg-gradient-to-br from-zinc-800/40 to-zinc-900/40 rounded-3xl p-8 border border-zinc-700/30 backdrop-blur-sm">
                {/* Terminal Window */}
                <div className="bg-zinc-900/90 rounded-2xl border border-zinc-700/50 overflow-hidden mb-6">
                  {/* Terminal Header */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800/50 border-b border-zinc-700/50">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="text-xs text-zinc-400 ml-4">
                      developer@skillassess:~
                    </div>
                  </div>
                  {/* Terminal Content */}
                  <div className="p-4 font-mono text-sm space-y-2">
                    <div className="text-green-400">$ npm run assessment</div>
                    <div className="text-zinc-300">
                      Starting skill assessment...
                    </div>
                    <div className="text-blue-400">
                      ✓ JavaScript fundamentals
                    </div>
                    <div className="text-blue-400">✓ React components</div>
                    <div className="text-blue-400">✓ API integration</div>
                    <div className="text-[color:var(--accent)]">
                      ⚡ Score: 95/100
                    </div>
                    <div className="text-green-400 flex items-center gap-2">
                      <span>$</span>
                      <div className="w-2 h-4 bg-[color:var(--accent)] animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Technology Icons */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { name: "React", icon: "/icons/react.svg" },
                    { name: "Node.js", icon: "/icons/nodejs.svg" },
                    { name: "TypeScript", icon: "/icons/typescript.svg" },
                    { name: "Python", icon: "/icons/python.svg" },
                  ].map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      className="flex flex-col items-center p-3 bg-zinc-800/40 rounded-xl border border-zinc-700/30 hover:border-[color:var(--accent)]/30 transition-all duration-300"
                    >
                      <div className="w-8 h-8 mb-1 flex items-center justify-center">
                        <Image
                          src={tech.icon}
                          alt={tech.name}
                          width={32}
                          height={32}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="text-xs text-zinc-400">{tech.name}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Code Stats */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300">Code Quality</span>
                    <span className="text-[color:var(--accent)]">
                      Excellent
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300">Problem Solving</span>
                    <span className="text-green-400">Advanced</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300">Team Collaboration</span>
                    <span className="text-blue-400">Expert</span>
                  </div>
                </div>

                {/* Floating Code Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-[color:var(--accent)]/20 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-[color:var(--accent)]">
                    &lt;/&gt;
                  </span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-purple-400">&lt;/&gt;</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
