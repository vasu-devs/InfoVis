import React from 'react';
import { Target, Cpu, GitBranch, Activity, Binary, SortAsc } from 'lucide-react';
import { motion } from 'framer-motion';

export function Home() {
  const outcomes = [
    { title: 'CO1: Complexity Analysis', desc: 'Space & Time complexity graphs', icon: Activity },
    { title: 'CO2: Primality Testing', desc: 'Sieve of Eratosthenes & Fermat', icon: Binary },
    { title: 'CO3: Recursion Mastery', desc: 'Recursion trees & memory stack', icon: GitBranch },
    { title: 'CO4: DP Techniques', desc: 'Tabulation vs Memoization', icon: Cpu },
    { title: 'CO5: Efficient Sorting', desc: 'O(n log n) comparison sorts', icon: SortAsc },
    { title: 'CO6: Real World Apps', desc: 'Algorithms in production systems', icon: Target },
  ];

  return (
    <div className="space-y-12 font-mono">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden p-10 border-2 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:16px_16px]" />

        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-xs font-bold mb-6 uppercase tracking-wider"
          >
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 bg-white"></span>
            </span>
            Interactive Learning Platform
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tighter uppercase leading-none">
            Competitive <br />
            Coding <br />
            <span className="text-zinc-500">Simplify.</span>
          </h1>

          <p className="text-lg text-black leading-relaxed mb-8 font-sans border-l-4 border-black pl-4">
            Dive deep into algorithms. Master <span className="font-bold border-b-2 border-black">Time Complexity</span>, <span className="font-bold border-b-2 border-black">Dynamic Programming</span>, and <span className="font-bold border-b-2 border-black">Graph Theory</span> through pure visualization.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-black text-white font-bold uppercase hover:bg-zinc-800 transition-colors shadow-[4px_4px_0px_0px_rgba(100,100,100,1)] active:translate-y-1 active:shadow-none">
              Start Learning
            </button>
            <button className="px-6 py-3 bg-white border-2 border-black text-black font-bold uppercase hover:bg-zinc-50 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none">
              View Syllabus
            </button>
          </div>
        </div>
      </motion.div>

      <div>
        <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-3 uppercase tracking-tighter border-b-2 border-black pb-2">
          <Activity className="text-black" />
          Course Outcomes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((co, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="p-6 border-2 border-black bg-white hover:bg-zinc-50 transition-colors"
            >
              <div className="mb-4 p-3 bg-black text-white w-fit">
                <co.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-black mb-2 uppercase">{co.title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed font-sans">{co.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
