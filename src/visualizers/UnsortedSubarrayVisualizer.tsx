import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, ChevronRight, ChevronLeft } from 'lucide-react';
import clsx from 'clsx';

export function UnsortedSubarrayVisualizer() {
    const [arr, setArr] = useState([10, 12, 20, 30, 25, 40, 32, 31, 35, 50, 60]);
    const [left, setLeft] = useState<number | null>(null);
    const [right, setRight] = useState<number | null>(null);
    const [message, setMessage] = useState("Ready to Find Unsorted Subarray");
    const [isComputing, setIsComputing] = useState(false);

    // Logic to visualize:
    // 1. Scan from left to find first element smaller than next.
    // 2. Scan from right to find first element greater than prev.
    // 3. Highlight range.

    const start = async () => {
        setIsComputing(true);
        const n = arr.length;
        let s = 0, e = n - 1;

        // Find s
        setMessage("Scanning from Left...");
        for (s = 0; s < n - 1; s++) {
            setLeft(s);
            await new Promise(r => setTimeout(r, 300));
            if (arr[s] > arr[s + 1]) {
                setMessage(`Found dip at index ${s} (${arr[s]} > ${arr[s + 1]})`);
                break;
            }
        }

        if (s === n - 1) {
            setMessage("Array is already sorted!");
            setIsComputing(false);
            return;
        }

        // Find e
        setMessage("Scanning from Right...");
        for (e = n - 1; e > 0; e--) {
            setRight(e);
            await new Promise(r => setTimeout(r, 300));
            if (arr[e] < arr[e - 1]) {
                setMessage(`Found rise at index ${e} (${arr[e]} < ${arr[e - 1]})`);
                break;
            }
        }

        // Visual simplification: Just highlighting range [s..e] + Min/Max expansion logic would effectively range be typically slightly wider
        // For viz, showing s and e is key.

        setMessage(`Unsorted Subarray is from Index ${s} to ${e}. Sorting this makes array sorted.`);
        setLeft(s);
        setRight(e);
        setIsComputing(false);
    };

    const reset = () => {
        setLeft(null);
        setRight(null);
        setMessage("Ready");
        setIsComputing(false);
    };

    return (
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4">
                <button onClick={start} disabled={isComputing} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex gap-2"><Play size={16} /> Find Subarray</button>
                <button onClick={reset} disabled={isComputing} className="px-4 py-2 bg-slate-700 text-white rounded-lg"><RotateCcw size={16} /></button>
            </div>

            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700 text-slate-300 font-mono text-sm min-h-[40px] flex items-center justify-center">
                {message}
            </div>

            <div className="flex gap-2">
                {arr.map((val, idx) => {
                    let status = "neutral";
                    if (left !== null && right !== null && idx >= left && idx <= right) status = "unsorted";
                    if (left === idx) status = "pointer";
                    if (right === idx) status = "pointer";

                    return (
                        <motion.div
                            key={idx}
                            className={clsx(
                                "w-10 h-10 flex items-center justify-center rounded border font-mono transition-colors",
                                status === "unsorted" ? "bg-red-500/20 border-red-500 text-red-100" :
                                    status === "pointer" ? "bg-indigo-500 border-indigo-400 text-white" : "bg-slate-800 border-slate-600 text-slate-400"
                            )}
                            animate={{ scale: status === "pointer" ? 1.2 : 1 }}
                        >
                            {val}
                        </motion.div>
                    );
                })}
            </div>
            <div className="text-xs text-slate-500">
                Left Index: {left ?? '-'}, Right Index: {right ?? '-'}
            </div>
        </div>
    );
}
