"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fish,
  Cpu,
  BookOpen,
  Users,
  Puzzle,
  Activity,
  Clock,
  Trophy,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Menu,
  X,
} from "lucide-react";

import ChallengeSection from "@/components/ChallengeSection";
// --- Components ---

// 1. Background Decoration (The Fun/Fish/Tech Vibe)
const BackgroundDecor = () => (
  <div className="fixed inset-0 pointer-events-none z-100 overflow-hidden opacity-10">
    {/* Floating Bubbles */}
    {[...Array(10)].map((_, i) => (
      <motion.div
        key={`bubble-${i}`}
        className="absolute rounded-full border-2 border-white"
        style={{
          width: Math.random() * 50 + 20,
          height: Math.random() * 50 + 20,
          left: `${Math.random() * 100}%`,
          top: "100%",
        }}
        animate={{ top: "-10%" }}
        transition={{
          duration: Math.random() * 10 + 10,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 5,
        }}
      />
    ))}
    {/* Tech Lines */}
    <svg className="absolute w-full h-full text-[#264653]" opacity="0.3">
      <pattern
        id="grid"
        x="0"
        y="0"
        width="40"
        height="40"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M 40 0 L 0 0 0 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </pattern>
      <rect x="0" y="0" width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>
);

// 2. Navbar
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-teal-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-[#2A9D8F] font-bold text-2xl">
          <div className="bg-white text-white p-1 rounded-lg">
            <img src="/tanikan.png" className="w-4" />
          </div>
          Tanikan
        </div>
        <div className="hidden md:flex md:items-center gap-8 text-gray-600 font-medium">
          <a href="#challenge" className="hover:text-[#2A9D8F] transition">
            Challenge
          </a>
          <a href="#simulation" className="hover:text-[#2A9D8F] transition">
            Simulation
          </a>
          <a href="#advantage" className="hover:text-[#2A9D8F] transition">
            Advantage
          </a>
          <button className="bg-[#2A9D8F] text-white px-5 py-2 rounded-full hover:bg-[#21867a] transition shadow-lg shadow-teal-200">
            Join Waitlist
          </button>
        </div>
        <div className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </div>
      </div>
    </nav>
  );
};

// 3. Section Wrapper
const Section = ({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) => (
  <section id={id} className={`relative z-10 py-24 px-6 ${className}`}>
    <div className="max-w-7xl mx-auto">{children}</div>
  </section>
);

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<"fishedu" | "fishcam">("fishedu");
  const [simState, setSimState] = useState<"asis" | "possible">("possible");

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-[#2A9D8F] selection:text-white">
      <BackgroundDecor />
      <Navbar />

      {/* --- HERO SECTION --- */}
      <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Placeholder for your image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hl.png" // Replace with your actual hero image
            alt="Biofloc Farming"
            className="w-full h-full object-cover"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-[#38397C] to-[#1d1d42]" /> */}
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-6">
              <Cpu size={16} className="text-[#E9C46A]" />
              <span className="text-sm font-medium tracking-wide">
                Next-Gen Aquaculture Tech
              </span>
            </div> */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Learn. Simulate. <span className="text-[#E9C46A]">Sustain.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto">
              Simplifying sustainable Biofloc aquaculture for everyone through
              immersive simulation and smart monitoring.
            </p>
            {/* <button className="bg-[#2A9D8F] hover:bg-[#21867a] text-white text-lg px-8 py-4 rounded-full font-bold transition transform hover:scale-105 shadow-xl flex items-center gap-2 mx-auto">
              Start Simulation <ArrowRight />
            </button> */}
          </motion.div>
        </div>
      </div>

      {/* --- PROBLEM SECTION (The Challenge) --- */}
      {/* <Section id="challenge">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#264653] mb-4">
            The Biofloc Challenge
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Why is sustainable farming so hard to adopt? We identified three
            core barriers preventing mass adoption.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              title: "Knowledge Transfer",
              desc: "Experienced farmers struggle to pass on practical nuances, leading to costly mistakes for beginners.",
              color: "bg-blue-100 text-blue-600",
            },
            {
              icon: Puzzle,
              title: "Steep Learning Curve",
              desc: "Biofloc is complex. Without hands-on experience, the science can feel overwhelming and abstract.",
              color: "bg-purple-100 text-purple-600",
            },
            {
              icon: Users,
              title: "Generational Gap",
              desc: "A disconnect between traditional wisdom and modern, tech-savvy youth stalls innovation.",
              color: "bg-orange-100 text-orange-600",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ delay: idx * 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div
                className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6`}
              >
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                {item.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section> */}
      <ChallengeSection />
      {/* --- SOLUTION SIMULATION (Before vs After) --- */}
      <Section id="simulation" className="bg-[#2A9D8F]/5">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Left: Interactive Toggle Text */}
          <div className="flex-1">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-[#264653] mb-6">
                The First In-Depth <br /> Biofloc Simulation
              </h2>
              <p className="text-gray-600 mb-8">
                We replace months of risky trial-and-error with hours of
                risk-free digital training. See the difference.
              </p>

              {/* The Toggle Switch UI */}
              <div className="bg-white p-1 rounded-xl inline-flex shadow-sm border border-gray-200 mb-8">
                <button
                  onClick={() => setSimState("asis")}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    simState === "asis"
                      ? "bg-red-50 text-red-600 shadow-sm"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Current State (As-Is)
                </button>
                <button
                  onClick={() => setSimState("possible")}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    simState === "possible"
                      ? "bg-[#2A9D8F] text-white shadow-md"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  With Tanikan (Possible)
                </button>
              </div>

              {/* Dynamic Content Area */}
              <div className="relative h-64">
                <AnimatePresence mode="wait">
                  {simState === "asis" ? (
                    <motion.div
                      key="asis"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-4"
                    >
                      <FeatureRow
                        icon={XCircle}
                        color="text-red-500"
                        title="Limited Experience"
                        desc="Textbook learning lacks the 'feel' of real farming."
                      />
                      <FeatureRow
                        icon={Clock}
                        color="text-red-500"
                        title="Months to Learn"
                        desc="One cycle takes 4-6 months to understand basic outcomes."
                      />
                      <FeatureRow
                        icon={Activity}
                        color="text-red-500"
                        title="Costly Mistakes"
                        desc="Real fish die when you make errors during learning."
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="possible"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <FeatureRow
                        icon={CheckCircle2}
                        color="text-[#2A9D8F]"
                        title="Hands-on Simulation"
                        desc="Immersive digital twin of a real pond system."
                      />
                      <FeatureRow
                        icon={Clock}
                        color="text-[#2A9D8F]"
                        title="Accelerated Time"
                        desc="Experience months of farming decisions in just hours."
                      />
                      <FeatureRow
                        icon={Activity}
                        color="text-[#2A9D8F]"
                        title="Safe Muscle Memory"
                        desc="Train emergency responses without losing a single fish."
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Right: Visual Placeholder (Laptop/Phone) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 bg-gray-900 rounded-2xl p-2 shadow-2xl border-4 border-gray-800 rotate-1 hover:rotate-0 transition-transform duration-500">
              {/* This represents the screen content */}
              <div className="bg-[#1a1a1a] rounded-xl overflow-hidden aspect-video flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2A9D8F]/20 to-purple-500/20"></div>
                <video
                  src="/2025-11-14 10-42-39.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                {/* Floating Elements on top of screen */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur text-green-400 text-xs px-2 py-1 rounded border border-green-500/30">
                  pH: 7.4 • O2: 5.2mg/L
                </div>
              </div>
            </div>
            {/* Decorative blob behind */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#2A9D8F] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          </motion.div>
        </div>
      </Section>

      {/* --- FEATURES GRID --- */}
      <Section id="features">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#264653]">
            Empowering Enthusiasts
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Complete Workflow",
              icon: Activity,
              desc: "From setup to harvest, covering daily routines.",
            },
            {
              title: "Time Acceleration",
              icon: Clock,
              desc: "Condense months of waiting into fast-paced lessons.",
            },
            {
              title: "Formal Modules",
              icon: BookOpen,
              desc: "Step-by-step tutorials, quizzes, and certifications.",
            },
            {
              title: "Gamified Challenges",
              icon: Trophy,
              desc: "Earn achievements for sustainability & efficiency.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-[#2A9D8F] mb-4 group-hover:bg-[#2A9D8F] group-hover:text-white transition-colors">
                <f.icon />
              </div>
              <h4 className="font-bold text-lg mb-2">{f.title}</h4>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* --- COMPETITIVE ADVANTAGE (Reimagined Tables) --- */}
      <Section id="advantage" className="bg-[#264653] text-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Tanikan Stands Out
          </h2>
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setActiveTab("fishedu")}
              className={`px-6 py-2 rounded-full border border-[#2A9D8F] transition ${
                activeTab === "fishedu"
                  ? "bg-[#2A9D8F] text-white"
                  : "bg-transparent text-gray-300 hover:text-white"
              }`}
            >
              Education (Fishedu)
            </button>
            <button
              onClick={() => setActiveTab("fishcam")}
              className={`px-6 py-2 rounded-full border border-[#2A9D8F] transition ${
                activeTab === "fishcam"
                  ? "bg-[#2A9D8F] text-white"
                  : "bg-transparent text-gray-300 hover:text-white"
              }`}
            >
              Monitoring (Fishcam)
            </button>
          </div>
        </div>

        {/* Comparison Cards Container */}
        <div className="grid md:flex md:flex-row md:items-center md:justify-left gap-4 max-w-5xl mx-auto md:pl-32">
          {/* Label Column (Hidden on mobile, shown on md) */}
          <div className="hidden md:flex flex-col gap-4 text-right pt-14 text-gray-300 font-medium text-sm">
            <div className="h-16 flex items-center justify-end">
              Accessibility
            </div>
            <div className="h-16 flex items-center justify-end">
              Depth of Knowledge
            </div>
            <div className="h-16 flex items-center justify-end">
              Practicality
            </div>
            <div className="h-16 flex items-center justify-end">
              Cost / 5 Yrs
            </div>
          </div>

          {/* Competitor Card */}
          <motion.div
            key={activeTab + "comp"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-4"
          >
            <div className="h-10 flex items-center justify-center font-bold text-gray-400 border-b border-white/10 pb-4 mb-2">
              {activeTab === "fishedu"
                ? "Workshops / Consultants"
                : "Traditional CCTV / Staff"}
            </div>

            {/* Data Rows */}
            <div className="h-16 flex items-center justify-center text-center text-sm">
              {activeTab === "fishedu" ? "Location Bound" : "Requires Operator"}
            </div>
            <div className="h-16 flex items-center justify-center text-center text-sm">
              {activeTab === "fishedu" ? "Theory Heavy" : "Visual Only"}
            </div>
            <div className="h-16 flex items-center justify-center text-center text-sm">
              {activeTab === "fishedu" ? "Time-Restricted" : "Limited Scope"}
            </div>
            <div className="h-16 flex items-center justify-center text-center text-xl font-bold text-gray-400">
              {activeTab === "fishedu" ? "$250 - $7,000+" : "$7,000+"}
            </div>
          </motion.div>

          {/* Tanikan Card (Highlighted) */}
          <motion.div
            key={activeTab + "our"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-b from-[#2A9D8F] to-[#21867a] rounded-2xl p-6 flex flex-col gap-4 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-[#E9C46A] text-[#264653] text-xs font-bold px-3 py-1 rounded-bl-lg">
              WINNER
            </div>
            <div className="h-10 flex items-center justify-center font-bold text-white border-b border-white/20 pb-4 mb-2">
              Tanikan {activeTab === "fishedu" ? "Edu" : "Cam"}
            </div>

            {/* Data Rows */}
            <div className="h-16 flex items-center justify-center text-center font-medium">
              <CheckCircle2 size={16} className="mr-2 text-[#E9C46A]" />
              {activeTab === "fishedu" ? "Online, Anytime" : "24/7 Autonomous"}
            </div>
            <div className="h-16 flex items-center justify-center text-center font-medium">
              <CheckCircle2 size={16} className="mr-2 text-[#E9C46A]" />
              {activeTab === "fishedu" ? "Full Simulation" : "Full Scope AI"}
            </div>
            <div className="h-16 flex items-center justify-center text-center font-medium">
              <CheckCircle2 size={16} className="mr-2 text-[#E9C46A]" />
              {activeTab === "fishedu"
                ? "Theory + Practice"
                : "No Operator Needed"}
            </div>
            <div className="h-16 flex items-center justify-center text-center text-3xl font-bold text-white">
              {activeTab === "fishedu" ? "$80" : "$250"}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* --- CTA / FOOTER --- */}
      <footer className="bg-slate-900 text-white py-20 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Modernize Aquaculture?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join us in empowering Indonesia's aspiring aquaculture enthusiasts
            with the tools they need to succeed.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-[#2A9D8F] hover:bg-[#21867a] text-white px-8 py-4 rounded-full font-bold text-lg transition shadow-lg shadow-teal-900/50">
              Get Started Now
            </button>
            <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white px-8 py-4 rounded-full font-bold text-lg transition">
              Contact Sales
            </button>
          </div>
          <div className="mt-16 text-gray-600 text-sm">
            © {new Date().getFullYear()} Tanikan. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

// Helper for the Toggle Section
const FeatureRow = ({
  icon: Icon,
  color,
  title,
  desc,
}: {
  icon: any;
  color: string;
  title: string;
  desc: string;
}) => (
  <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/50 transition-colors">
    <div className={`mt-1 ${color}`}>
      <Icon size={20} />
    </div>
    <div>
      <h4 className="font-bold text-slate-700">{title}</h4>
      <p className="text-sm text-slate-500">{desc}</p>
    </div>
  </div>
);
