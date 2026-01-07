import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export function LISVisualizer() {
    const [inputStr, setInputStr] = useState("10, 22, 9, 33, 21, 50, 41, 60");
    const [arr, setArr] = useState<number[]>([]);
    const [lis, setLis] = useState<number[]>([]);
    const [currentI, setCurrentI] = useState<number | null>(null);
    const [currentJ, setCurrentJ] = useState<number | null>(null);
    const [isComputing, setIsComputing] = useState(false);
    const [message, setMessage] = useState("Enter numbers");
    const [speed, setSpeed] = useState(500);

    useEffect(() => {
        parseInput();
    }, [inputStr]);

    const parseInput = () => {
        const nums = inputStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
        setArr(nums);
        setLis(Array(nums.length).fill(1));
        setCurrentI(null);
        setCurrentJ(null);
        setIsComputing(false);
        setMessage("Ready");
    };

    const startAlgo = async () => {
        if (isComputing) return;
        setIsComputing(true);
        const n = arr.length;
        const dp = Array(n).fill(1);
        setLis([...dp]);

        for (let i = 1; i < n; i++) {
            setCurrentI(i);
            setMessage(`Checking LIS ending at index ${i} (Value: ${arr[i]})`);

            for (let j = 0; j < i; j++) {
                setCurrentJ(j);
                await new Promise(r => setTimeout(r, speed));

                if (arr[i] > arr[j] && dp[i] < dp[j] + 1) {
                    dp[i] = dp[j] + 1;
                    setMessage(`Found smaller element ${arr[j]} at ${j}. Update LIS[${i}] = ${dp[i]}`);
                    setLis([...dp]);
                }
            }
        }
        setCurrentI(null);
        setCurrentJ(null);
        setMessage(`Max LIS Length: ${Math.max(...dp)}`);
        setIsComputing(false);
    };

    return (
        <div className="flex flex-col gap-6 font-mono">
            <div className="flex flex-wrap gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col gap-1 flex-1">
                    <label className="text-xs text-black font-bold uppercase">Array (comma separated)</label>
                    <input
                        value={inputStr}
                        onChange={e => setInputStr(e.target.value)}
                        className="bg-white border-2 border-black p-1 text-black font-bold w-full font-mono"
                        disabled={isComputing}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-zinc-500 text-sm font-bold uppercase">Speed</span>
                    <input
                        type="range" min="50" max="1000" step="50"
                        value={1050 - speed} onChange={(e) => setSpeed(1050 - Number(e.target.value))}
                        className="w-24 accent-black"
                    />
                </div>
                <button
                    onClick={startAlgo}
                    disabled={isComputing}
                    className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 disabled:opacity-50 text-white font-bold uppercase border-2 border-transparent"
                >
                    <Play size={16} /> Start
                </button>
                <button
                    onClick={parseInput}
                    disabled={isComputing}
                    className="px-4 py-2 bg-white hover:bg-zinc-100 border-2 border-black text-black font-bold"
                >
                    <RotateCcw size={16} />
                </button>
            </div>

            <div className="bg-zinc-100 border-2 border-black p-3 text-black font-bold text-sm min-h-[50px] flex items-center justify-center">
                {message}
            </div>

            <div className="flex flex-wrap justify-center gap-2 p-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-[150px] items-end">
                {arr.map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                        <motion.div
                            initial={{ height: 40 }}
                            animate={{
                                height: 40 + (lis[idx] * 20),
                                backgroundColor: idx === currentI ? '#000000' : (idx === currentJ ? '#a1a1aa' : '#e4e4e7'),
                                color: idx === currentI ? '#ffffff' : '#000000'
                            }}
                            className="w-12 border-2 border-black flex items-end justify-center pb-2 font-bold transition-colors"
                        >
                            {val}
                        </motion.div>
                        <div className="text-xs font-mono text-zinc-500 font-bold">Idx: {idx}</div>
                        <div className="text-xs font-mono text-black font-bold border border-black px-1">LIS: {lis[idx]}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
