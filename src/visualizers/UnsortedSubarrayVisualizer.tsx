import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export function UnsortedSubarrayVisualizer() {
    const [arr, setArr] = useState([10, 12, 20, 30, 25, 40, 32, 31, 35, 50, 60]);
    const [left, setLeft] = useState<number | null>(null);
    const [right, setRight] = useState<number | null>(null);
    const [message, setMessage] = useState("Ready to Find Unsorted Subarray");
    const [isComputing, setIsComputing] = useState(false);

    const start = async () => {
        setIsComputing(true);
        const n = arr.length;
        let s = 0, e = n - 1;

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

        setMessage("Scanning from Right...");
        for (e = n - 1; e > 0; e--) {
            setRight(e);
            await new Promise(r => setTimeout(r, 300));
            if (arr[e] < arr[e - 1]) {
                setMessage(`Found rise at index ${e} (${arr[e]} < ${arr[e - 1]})`);
                break;
            }
        }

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
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <button onClick={start} disabled={isComputing} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase flex gap-2 border-2 border-transparent"><Play size={16} /> Find Subarray</button>
                <button onClick={reset} disabled={isComputing} className="px-4 py-2 bg-white hover:bg-zinc-100 border-2 border-black text-black font-bold uppercase"><RotateCcw size={16} /></button>
            </div>

            <div className="bg-zinc-100 p-3 border-2 border-black text-black font-bold text-sm min-h-[40px] flex items-center justify-center">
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
                                "w-10 h-10 flex items-center justify-center border-2 font-bold transition-colors",
                                status === "unsorted" ? "bg-zinc-300 border-black text-black" :
                                    status === "pointer" ? "bg-black border-black text-white" : "bg-white border-black text-black"
                            )}
                            animate={{ scale: status === "pointer" ? 1.2 : 1 }}
                        >
                            {val}
                        </motion.div>
                    );
                })}
            </div>
            <div className="text-xs text-zinc-500 font-bold uppercase">
                Left Index: {left ?? '-'}, Right Index: {right ?? '-'}
            </div>
        </div>
    );
}
