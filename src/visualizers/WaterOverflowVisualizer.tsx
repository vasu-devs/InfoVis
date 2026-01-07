import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';

export function WaterOverflowVisualizer() {
    const [K, setK] = useState(7); // Litres
    const [glasses, setGlasses] = useState<number[][]>([]);
    const [isComputing, setIsComputing] = useState(false);

    // Simulation logic matches C++ exactly
    const simulate = async () => {
        setIsComputing(true);
        // 10 rows is enough for demo
        const R = 7;
        const state: number[][] = Array(R).fill(0).map((_, i) => Array(i + 1).fill(0));
        setGlasses(JSON.parse(JSON.stringify(state)));

        state[0][0] = K;

        // Animate flow row by row
        for (let i = 0; i < R - 1; i++) {
            let changed = false;
            for (let j = 0; j <= i; j++) {
                if (state[i][j] > 1.0) {
                    const excess = state[i][j] - 1.0;
                    state[i][j] = 1.0;
                    state[i + 1][j] += excess / 2.0;
                    state[i + 1][j + 1] += excess / 2.0;
                    changed = true;
                }
            }
            setGlasses(JSON.parse(JSON.stringify(state)));
            if (changed) await new Promise(r => setTimeout(r, 600));
        }
        setIsComputing(false);
    };

    const reset = () => {
        setGlasses([]);
        setIsComputing(false);
    };

    return (
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4 items-center">
                <div className="flex flex-col">
                    <label className="text-xs text-slate-400">Water (K)</label>
                    <input
                        type="number" value={K} onChange={e => setK(Number(e.target.value))}
                        className="w-16 bg-slate-900 border border-slate-700 rounded text-center text-white"
                    />
                </div>
                <button onClick={simulate} disabled={isComputing} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex gap-2"><Play size={16} /> Pour Water</button>
                <button onClick={reset} className="px-4 py-2 bg-slate-700 text-white rounded-lg"><RotateCcw size={16} /></button>
            </div>

            <div className="flex flex-col items-center gap-1 mt-4">
                {glasses.length > 0 ? glasses.map((row, r) => (
                    <div key={r} className="flex gap-2">
                        {row.map((amount, c) => {
                            const fill = Math.min(amount, 1.0) * 100;
                            const isOverflowing = amount > 1.0;
                            return (
                                <div key={c} className="relative w-12 h-16 border-b-2 border-l border-r border-slate-500 rounded-b-lg overflow-hidden bg-slate-800/30">
                                    {/* Water Level */}
                                    <motion.div
                                        className="absolute bottom-0 left-0 right-0 bg-cyan-500/80"
                                        initial={{ height: 0 }}
                                        animate={{ height: `${fill}%` }}
                                        transition={{ duration: 0.5 }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-mono z-10">
                                        {amount.toFixed(1)}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )) : <div className="text-slate-500 py-10">Click Pour to visualize pyramid</div>}
            </div>
        </div>
    );
}
