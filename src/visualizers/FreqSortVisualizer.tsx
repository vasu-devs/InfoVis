import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';

export function FreqSortVisualizer() {
    const [arr, setArr] = useState([2, 5, 2, 8, 5, 2, 8, 8, 1]);
    const [isSorted, setIsSorted] = useState(false);

    const sort = () => {
        const freq: Record<number, number> = {};
        arr.forEach(x => freq[x] = (freq[x] || 0) + 1);

        const newArr = [...arr].sort((a, b) => {
            if (freq[b] !== freq[a]) return freq[b] - freq[a];
            return a - b;
        });
        setArr(newArr);
        setIsSorted(true);
    };

    const reset = () => {
        setArr([2, 5, 2, 8, 5, 2, 8, 8, 1]);
        setIsSorted(false);
    };

    const freqMap: Record<number, number> = {};
    arr.forEach(x => freqMap[x] = (freqMap[x] || 0) + 1);

    return (
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 p-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <button onClick={sort} disabled={isSorted} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase flex gap-2 border-2 border-transparent"><Play size={16} /> Sort by Freq</button>
                <button onClick={reset} className="px-4 py-2 bg-white hover:bg-zinc-100 border-2 border-black text-black font-bold uppercase"><RotateCcw size={16} /></button>
            </div>

            <div className="flex gap-2 items-end h-64 border-b-2 border-black px-8">
                {arr.map((val, idx) => (
                    <motion.div
                        layout
                        key={idx}
                        className="w-12 bg-zinc-800 border-2 border-black flex flex-col items-center justify-end pb-2 text-white font-bold"
                        style={{ height: `${freqMap[val] * 40}px` }}
                    >
                        <span>{val}</span>
                        <span className="text-[10px] text-zinc-300">x{freqMap[val]}</span>
                    </motion.div>
                ))}
            </div>
            <div className="text-sm text-zinc-500 font-bold uppercase">
                Higher frequency elements move to the left.
            </div>
        </div>
    );
}
