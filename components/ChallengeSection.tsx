"use client";
import { motion } from "framer-motion";
// Add these imports to your existing list at the top
import {
  AlertTriangle,
  Unplug,
  BrainCircuit,
  ScanLine,
  RefreshCcw,
} from "lucide-react";

// --- NEW CREATIVE CHALLENGE SECTION ---

const ChallengeSection = () => {
  // Data for the "Glitches"
  const challenges = [
    {
      id: "err_01",
      icon: Unplug,
      title: "Connection_Lost",
      subtitle: "Generational Gap",
      desc: "Traditional wisdom is offline. Young tech-savvy farmers cannot access the old data logs from experienced generations.",
      stat: "40% Dropout Rate",
    },
    {
      id: "err_02",
      icon: BrainCircuit,
      title: "Processing_Error",
      subtitle: "Knowledge Transfer",
      desc: "Biofloc physics are too complex to compile manually. Beginners crash their systems without real-time debugging (feedback).",
      stat: "6 Mo. Learning Curve",
    },
    {
      id: "err_03",
      icon: AlertTriangle,
      title: "System_Failure",
      subtitle: "High Risk of Loss",
      desc: "Trial-and-error in production leads to critical resource loss. Real fish die when the simulation is missing.",
      stat: "High Financial Risk",
    },
  ];

  return (
    <section
      id="challenge"
      className="relative py-24 bg-[#264653] overflow-hidden"
    >
      {/* Background Tech Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(#2A9D8F 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      ></div>

      {/* The Scanning Laser Effect */}
      <motion.div
        className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A9D8F] to-transparent shadow-[0_0_20px_#2A9D8F] z-0"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header: Designed like a System Terminal */}
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end border-b border-[#2A9D8F]/30 pb-4">
          <div>
            <div className="flex items-center gap-2 text-[#E9C46A] mb-2 font-mono text-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              SYSTEM DIAGNOSTIC: AQUACULTURE V1.0
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Identified{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2A9D8F] to-[#48cae4]">
                Critical Failures
              </span>
            </h2>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[#2A9D8F] font-mono text-xs">
              SCANNING SECTOR 7...
            </div>
            <div className="text-gray-400 font-mono text-xs">
              3 ERRORS FOUND
            </div>
          </div>
        </div>

        {/* The "Glitch" Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {challenges.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-[#1d3540] border border-red-500/20 hover:border-[#2A9D8F] rounded-xl overflow-hidden transition-all duration-300"
            >
              {/* Card Header (Terminal Style) */}
              <div className="bg-black/30 p-3 flex justify-between items-center border-b border-white/5">
                <span className="font-mono text-xs text-red-400 group-hover:text-[#2A9D8F] transition-colors">
                  Error Code: {item.id}
                </span>
                <item.icon
                  size={18}
                  className="text-gray-500 group-hover:text-[#2A9D8F]"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 relative">
                {/* Glitch Effect Text (Background) */}
                <h3 className="absolute top-6 left-6 text-3xl font-bold text-red-500/10 select-none blur-sm pointer-events-none group-hover:opacity-0 transition-opacity">
                  {item.title}
                </h3>

                {/* Real Text */}
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[#2A9D8F] transition-colors relative z-10">
                  {item.subtitle}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6 relative z-10">
                  {item.desc}
                </p>

                {/* "Fix" Button / Stat */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <span className="text-xs font-mono text-gray-500">
                    Impact: <span className="text-red-400">{item.stat}</span>
                  </span>
                  <div className="w-8 h-8 rounded bg-[#2A9D8F]/10 flex items-center justify-center group-hover:bg-[#2A9D8F] transition-colors">
                    <RefreshCcw
                      size={14}
                      className="text-[#2A9D8F] group-hover:text-white group-hover:rotate-180 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Hover Decorative Glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#2A9D8F] rounded-full filter blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>

        {/* Connecting Line to next section */}
        <div className="absolute bottom-0 left-1/2 w-px h-24 bg-gradient-to-b from-transparent to-[#2A9D8F]"></div>
      </div>
    </section>
  );
};

export default ChallengeSection;
