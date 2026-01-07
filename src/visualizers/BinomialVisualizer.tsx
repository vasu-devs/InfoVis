import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function BinomialVisualizer() {
    const [N, setN] = useState(5);
    const [K, setK] = useState(2);
    const [grid, setGrid] = useState<number[][]>([]);

    const generate = () => {
        const g: number[][] = [];
        for (let i = 0; i <= N; i++) {
            const row = [];
            for (let j = 0; j <= i; j++) {
                if (j === 0 || j === i) row.push(1);
                else row.push(g[i - 1][j - 1] + g[i - 1][j]);
            }
            g.push(row);
        }
        setGrid(g);
    };

    return (
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <input type="number" value={N} onChange={e => setN(Number(e.target.value))} className="w-12 bg-white border-2 border-black p-1 text-center text-black font-bold" placeholder="N" />
                <span className="text-black font-bold uppercase">Choose</span>
                <input type="number" value={K} onChange={e => setK(Number(e.target.value))} className="w-12 bg-white border-2 border-black p-1 text-center text-black font-bold" placeholder="K" />
                <button onClick={generate} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase border-2 border-transparent">Compute</button>
            </div>

            <div className="flex flex-col items-center gap-2">
                {grid.map((row, i) => (
                    <div key={i} className="flex gap-2">
                        {row.map((val, j) => {
                            const isTarget = i === N && j === K;
                            return (
                                <div key={j} className={`w-8 h-8 flex items-center justify-center border-2 border-black text-xs font-bold transition-all
                                ${isTarget ? 'bg-black text-white scale-125 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-white text-zinc-600'}`}>
                                    {val}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}
