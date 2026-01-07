import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export function DiffKVisualizer() {
    const [arr, setArr] = useState([1, 5, 3, 4, 2]);
    const [k, setK] = useState(3);
    const [sortedArr, setSortedArr] = useState<number[]>([]);
    const [l, setL] = useState<number | null>(null);
    const [r, setR] = useState<number | null>(null);
    const [pairs, setPairs] = useState<string[]>([]);
    const [step, setStep] = useState(0); // 0: input, 1: sorted, 2: scanning
    const [message, setMessage] = useState("Click Start");

    const start = async () => {
        // Sort
        const sorted = [...arr].sort((a, b) => a - b);
        setSortedArr(sorted);
        setStep(1);
        setMessage("Step 1: Sort the array");
        await new Promise(r => setTimeout(r, 1000));

        setStep(2);
        let left = 0;
        let right = 0; // standard two pointer for diff often starts r=1 or check diff
        // Standard approach for Count Pairs w Diff K:
        // if arr[r] - arr[l] == k: count++, l++, r++
        // < k: r++
        // > k: l++

        const found: string[] = [];

        while (right < sorted.length) {
            setL(left);
            setR(right);
            const diff = sorted[right] - sorted[left];

            if (diff === k && left !== right) {
                found.push(`(${sorted[left]}, ${sorted[right]})`);
                setPairs([...found]);
                setMessage(`Found pair (${sorted[left]}, ${sorted[right]})! Diff is ${k}. Move both.`);
                left++;
                right++;
                await new Promise(r => setTimeout(r, 800));
            } else if (diff < k) {
                setMessage(`Diff ${diff} < ${k}. Need larger gap. Move Right.`);
                right++;
                await new Promise(r => setTimeout(r, 500));
            } else {
                setMessage(`Diff ${diff} > ${k}. Gap too big. Move Left.`);
                left++;
                // Ensure l <= r
                if (left > right) right = left;
                await new Promise(r => setTimeout(r, 500));
            }
        }
        setMessage(`Scan Complete. Found ${found.length} pairs.`);
        setL(null); setR(null);
    };

    const reset = () => {
        setStep(0);
        setSortedArr([]);
        setPairs([]);
        setL(null); setR(null);
        setMessage("Ready");
    };

    return (
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4 items-center">
                <div className="flex flex-col">
                    <label className="text-xs text-slate-400">Target K</label>
                    <input
                        type="number" value={k} onChange={e => setK(Number(e.target.value))}
                        className="w-16 bg-slate-900 border border-slate-700 rounded text-center text-white"
                    />
                </div>
                <button onClick={start} disabled={step > 0} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex gap-2"><Play size={16} /> Find Pairs</button>
                <button onClick={reset} className="px-4 py-2 bg-slate-700 text-white rounded-lg"><RotateCcw size={16} /></button>
            </div>

            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700 text-slate-300 font-mono text-sm min-h-[40px]">
                {message}
            </div>

            {/* Display Array */}
            <div className="flex gap-2">
                {(step === 0 ? arr : sortedArr).map((val, idx) => {
                    const isL = idx === l;
                    const isR = idx === r;
                    return (
                        <div key={idx} className="flex flex-col items-center gap-1">
                            <div className={clsx(
                                "w-10 h-10 flex items-center justify-center rounded border font-bold transition-all",
                                (isL || isR) ? "bg-indigo-500 border-indigo-400 text-white scale-110" : "bg-slate-800 border-slate-600 text-slate-400"
                            )}>
                                {val}
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono">
                                {isL && 'L'} {isR && 'R'}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Pairs Found */}
            <div className="w-full max-w-sm bg-black/20 p-4 rounded-lg min-h-[60px]">
                <h4 className="text-xs text-slate-400 mb-2">Pairs Found:</h4>
                <div className="flex gap-2 flex-wrap">
                    {pairs.map((p, i) => (
                        <span key={i} className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded text-xs">{p}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
