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
        const sorted = [...arr].sort((a, b) => a - b);
        setSortedArr(sorted);
        setStep(1);
        setMessage("Step 1: Sort the array");
        await new Promise(r => setTimeout(r, 1000));

        setStep(2);
        let left = 0;
        let right = 0;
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
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col">
                    <label className="text-xs text-black font-bold uppercase">Target K</label>
                    <input
                        type="number" value={k} onChange={e => setK(Number(e.target.value))}
                        className="w-16 bg-white border-2 border-black p-1 text-center text-black font-bold"
                    />
                </div>
                <button onClick={start} disabled={step > 0} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase rounded-none border-2 border-transparent flex gap-2"><Play size={16} /> Find Pairs</button>
                <button onClick={reset} className="px-4 py-2 bg-white hover:bg-zinc-100 border-2 border-black text-black font-bold uppercase rounded-none"><RotateCcw size={16} /></button>
            </div>

            <div className="bg-zinc-100 p-3 border-2 border-black text-black font-bold text-sm min-h-[40px]">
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
                                "w-10 h-10 flex items-center justify-center border-2 font-bold transition-all",
                                (isL || isR) ? "bg-black border-black text-white scale-110 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" : "bg-white border-black text-black"
                            )}>
                                {val}
                            </div>
                            <div className="text-[10px] text-zinc-500 font-bold">
                                {isL && 'L'} {isR && 'R'}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Pairs Found */}
            <div className="w-full max-w-sm bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-[60px]">
                <h4 className="text-xs text-black font-bold uppercase mb-2 border-b-2 border-black inline-block">Pairs Found:</h4>
                <div className="flex gap-2 flex-wrap">
                    {pairs.map((p, i) => (
                        <span key={i} className="px-2 py-1 bg-black text-white font-bold text-xs">{p}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
