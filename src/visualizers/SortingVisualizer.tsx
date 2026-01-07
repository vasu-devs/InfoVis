import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, BarChart2 } from 'lucide-react';

type SortAlgorithm = 'bubble' | 'quick' | 'merge';

export function SortingVisualizer() {
    const [array, setArray] = useState<number[]>([]);
    const [size, setSize] = useState(20);
    const [speed] = useState(50);
    const [sorting, setSorting] = useState(false);
    const [algorithm, setAlgorithm] = useState<SortAlgorithm>('bubble');
    const [activeIndices, setActiveIndices] = useState<number[]>([]);

    useEffect(() => {
        resetArray();
    }, [size]);

    const resetArray = () => {
        const newArray = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 5);
        setArray(newArray);
        setSorting(false);
        setActiveIndices([]);
    };

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const bubbleSort = async () => {
        setSorting(true);
        const arr = [...array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                setActiveIndices([j, j + 1]);
                await sleep(100 - speed);

                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    setArray([...arr]);
                }
            }
        }
        setActiveIndices([]);
        setSorting(false);
    };

    const handleSort = () => {
        if (algorithm === 'bubble') bubbleSort();
    };

    return (
        <div className="space-y-6 font-mono">
            <div className="flex flex-wrap items-center gap-4 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-2">
                    <span className="text-black text-sm font-bold uppercase">Algorithm:</span>
                    <select
                        value={algorithm}
                        onChange={(e) => setAlgorithm(e.target.value as SortAlgorithm)}
                        disabled={sorting}
                        className="bg-white text-black rounded-none px-2 py-1 border-2 border-black text-sm font-bold focus:outline-none"
                    >
                        <option value="bubble">Bubble Sort</option>
                        <option value="quick" disabled>Quick Sort (Coming Soon)</option>
                        <option value="merge" disabled>Merge Sort (Coming Soon)</option>
                    </select>
                </div>

                <div className="w-px h-8 bg-black mx-2" />

                <div className="flex items-center gap-2">
                    <span className="text-black text-sm font-bold uppercase">Size:</span>
                    <input
                        type="range"
                        min="10"
                        max="50"
                        value={size}
                        onChange={(e) => setSize(Number(e.target.value))}
                        disabled={sorting}
                        className="w-24 accent-black"
                    />
                </div>

                <div className="flex-1" />

                <button
                    onClick={sorting ? undefined : handleSort}
                    disabled={sorting}
                    className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase disabled:opacity-50 transition-colors border-2 border-transparent"
                >
                    <BarChart2 size={16} /> Sort
                </button>

                <button
                    onClick={resetArray}
                    disabled={sorting}
                    className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-zinc-100 text-black border-2 border-black font-bold uppercase transition-colors"
                >
                    <RotateCcw size={16} /> Reset
                </button>
            </div>

            <div className="h-64 flex items-end justify-center gap-1 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <AnimatePresence>
                    {array.map((value, idx) => (
                        <motion.div
                            layout
                            key={idx}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{
                                opacity: 1,
                                height: `${value}%`,
                                backgroundColor: activeIndices.includes(idx) ? '#000000' : '#e4e4e7' // Black active, Zinc-200 inactive
                            }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className="w-full max-w-[20px] rounded-none border border-black"
                        />
                    ))}
                </AnimatePresence>
            </div>

            <div className="flex gap-4 text-sm font-bold uppercase">
                <div className="flex items-center gap-2 text-zinc-600">
                    <div className="w-4 h-4 bg-zinc-200 border border-black"></div> Unsorted
                </div>
                <div className="flex items-center gap-2 text-black">
                    <div className="w-4 h-4 bg-black border border-black"></div> Compare / Swap
                </div>
            </div>
        </div>
    );
}
