import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';

export function FreqSortVisualizer() {
    const [arr, setArr] = useState([2, 5, 2, 8, 5, 2, 8, 8, 1]);
    const [isSorted, setIsSorted] = useState(false);

    // Count Frequencies: 2->3, 5->2, 8->3, 1->1
    // Sorted by count (DESC) then Value (ASC):
    // 2 (3), 8 (3), 5 (2), 1 (1) -> [2,2,2, 8,8,8, 5,5, 1] OR similar depending on stability.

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
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4">
                <button onClick={sort} disabled={isSorted} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex gap-2"><Play size={16} /> Sort by Freq</button>
                <button onClick={reset} className="px-4 py-2 bg-slate-700 text-white rounded-lg"><RotateCcw size={16} /></button>
            </div>

            <div className="flex gap-2 items-end h-64 border-b border-white/20 px-8">
                {arr.map((val, idx) => (
                    <motion.div
                        layout
                        key={idx} // Using idx but layout animation handles moves
                        className="w-12 bg-indigo-500 rounded-t-lg flex flex-col items-center justify-end pb-2 text-white font-bold"
                        style={{ height: `${freqMap[val] * 40}px` }}
                    >
                        <span>{val}</span>
                        <span className="text-[10px] text-indigo-200 opacity-70">x{freqMap[val]}</span>
                    </motion.div>
                ))}
            </div>
            <div className="text-sm text-slate-400">
                Higher frequency elements move to the left.
            </div>
        </div>
    );
}
