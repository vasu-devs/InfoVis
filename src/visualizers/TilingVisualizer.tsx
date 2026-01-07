import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function TilingVisualizer() {
    const [N, setN] = useState(4);
    const [ways, setWays] = useState<number>(0);

    const calculate = () => {
        let dp = new Array(N + 1).fill(0);
        dp[0] = 1;
        dp[1] = 1;
        for (let i = 2; i <= N; i++) dp[i] = dp[i - 1] + dp[i - 2];
        setWays(dp[N]);
    };

    return (
        <div className="flex flex-col gap-6 items-center font-mono">
            <h3 className="text-black font-bold uppercase border-b-2 border-black">Tiling 2xN Board</h3>
            <div className="flex gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col">
                    <label className="text-xs text-zinc-500 font-bold uppercase">N (Width)</label>
                    <input
                        type="number" value={N} onChange={e => setN(Number(e.target.value))}
                        className="w-16 bg-white border-2 border-black p-1 text-center text-black font-bold"
                    />
                </div>
                <button onClick={calculate} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase border-2 border-transparent transition-all active:translate-y-0.5">Count Ways</button>
            </div>

            <div className="text-3xl font-bold text-black bg-zinc-100 px-4 py-2 border-2 border-black">
                Ways: {ways}
            </div>

            {/* Visual of the Board */}
            <div className="relative border-2 border-black bg-white" style={{ width: Math.min(N * 40, 300), height: 80 }}>
                <div className="absolute inset-0 grid grid-rows-2 border-black" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
                    {Array(N * 2).fill(0).map((_, i) => (
                        <div key={i} className="border border-zinc-200" />
                    ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-black font-bold text-xs uppercase bg-white/50 backdrop-blur-sm">
                    2 x {N} Grid
                </div>
            </div>
            <p className="text-xs text-zinc-600 font-bold text-center max-w-md">
                Logic: Same as Fibonacci. To fill position i, we can place one vertical tile (remaining i-1) or two horizontal tiles (remaining i-2).
            </p>
        </div>
    );
}
