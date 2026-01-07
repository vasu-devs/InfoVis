import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export function KnapsackVisualizer() {
    const [capacity, setCapacity] = useState(7);
    const [items, setItems] = useState([
        { weight: 1, value: 1 },
        { weight: 3, value: 4 },
        { weight: 4, value: 5 },
        { weight: 5, value: 7 }
    ]);
    const [dp, setDp] = useState<number[][]>([]);
    const [currentCell, setCurrentCell] = useState<{ i: number, w: number } | null>(null);
    const [isComputing, setIsComputing] = useState(false);
    const [speed, setSpeed] = useState(500);
    const [explanation, setExplanation] = useState("Ready to start");

    useEffect(() => {
        reset();
    }, [items, capacity]);

    const reset = () => {
        const rows = items.length + 1;
        const cols = capacity + 1;
        const initialDp = Array(rows).fill(0).map(() => Array(cols).fill(0));
        setDp(initialDp);
        setCurrentCell(null);
        setIsComputing(false);
        setExplanation("Ready to start");
    };

    const startVisualization = async () => {
        if (isComputing) return;
        setIsComputing(true);
        reset();

        const rows = items.length + 1;
        const cols = capacity + 1;
        let localDp = Array(rows).fill(0).map(() => Array(cols).fill(0));
        setDp(localDp);

        for (let i = 1; i < rows; i++) {
            for (let w = 0; w < cols; w++) {
                if (!isComputing) break;

                setCurrentCell({ i, w });
                const item = items[i - 1];

                let valWithout = localDp[i - 1][w];
                let valWith = 0;
                let msg = "";

                if (item.weight <= w) {
                    valWith = item.value + localDp[i - 1][w - item.weight];
                    msg = `Weight (${item.weight}) <= Capacity (${w}). Max of Included (${valWith}) vs Excluded (${valWithout})`;
                } else {
                    msg = `Weight (${item.weight}) > Capacity (${w}). Cannot include item. Copy from above.`;
                }

                setExplanation(msg);

                await new Promise(r => setTimeout(r, speed));

                if (item.weight <= w) {
                    localDp[i][w] = Math.max(valWithout, valWith);
                } else {
                    localDp[i][w] = valWithout;
                }

                const newDp = localDp.map(row => [...row]);
                setDp(newDp);
            }
        }

        setExplanation(`Max Value: ${localDp[items.length][capacity]}`);
        setIsComputing(false);
        setCurrentCell(null);
    };

    return (
        <div className="flex flex-col gap-6 font-mono">
            {/* Controls */}
            <div className="flex flex-wrap gap-6 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div>
                    <label className="text-xs text-black font-bold uppercase block mb-1">Knapsack Capacity (W)</label>
                    <input
                        type="number"
                        value={capacity}
                        onChange={(e) => setCapacity(Math.min(10, Math.max(1, Number(e.target.value))))}
                        className="bg-white border-2 border-black p-1 w-20 text-black font-bold"
                        disabled={isComputing}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-zinc-500 text-sm font-bold uppercase">Speed</span>
                    <input
                        type="range"
                        min="100"
                        max="1000"
                        step="50"
                        value={1100 - speed}
                        onChange={(e) => setSpeed(1100 - Number(e.target.value))}
                        className="w-24 accent-black"
                    />
                </div>

                <button
                    onClick={startVisualization}
                    disabled={isComputing}
                    className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 disabled:opacity-50 text-white font-bold uppercase ml-auto border-2 border-transparent transition-all active:translate-y-0.5"
                >
                    <Play size={16} /> Start
                </button>
                <button
                    onClick={reset}
                    disabled={isComputing}
                    className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-zinc-100 disabled:opacity-50 text-black border-2 border-black font-bold uppercase transition-colors"
                >
                    <RotateCcw size={16} /> Reset
                </button>
            </div>

            {/* Explanation Box */}
            <div className="bg-zinc-100 border-2 border-black p-4 text-black font-bold text-sm min-h-[60px] flex items-center">
                {explanation}
            </div>

            {/* Items & Table Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Items List */}
                <div className="lg:col-span-1 space-y-2">
                    <h4 className="text-black font-bold mb-2 uppercase border-b-2 border-black inline-block">Items</h4>
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            className={clsx(
                                "flex justify-between p-3 border-2 transition-all",
                                currentCell && currentCell.i === idx + 1
                                    ? "bg-black border-black text-white shadow-[4px_4px_0px_0px_rgba(100,100,100,1)]"
                                    : "bg-white border-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            )}
                        >
                            <span className="font-bold">Item {idx + 1}</span>
                            <span className="font-mono text-xs flex gap-2 font-bold">
                                <span className={clsx("px-1 border border-current", currentCell && currentCell.i === idx + 1 ? "bg-white text-black" : "bg-zinc-100")}>Wt: {item.weight}</span>
                                <span className={clsx("px-1 border border-current", currentCell && currentCell.i === idx + 1 ? "bg-white text-black" : "bg-zinc-100")}>Val: {item.value}</span>
                            </span>
                        </div>
                    ))}
                </div>

                {/* DP Table */}
                <div className="lg:col-span-3 overflow-x-auto bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr>
                                <th className="p-2 border-2 border-black bg-zinc-100 text-black text-xs font-bold uppercase">i \ w</th>
                                {Array.from({ length: capacity + 1 }).map((_, w) => (
                                    <th key={w} className="p-2 border-2 border-black bg-zinc-100 text-black font-bold text-sm">{w}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {dp.map((row, i) => (
                                <tr key={i}>
                                    <td className="p-2 border-2 border-black bg-zinc-100 text-black text-xs font-bold text-center uppercase">
                                        {i === 0 ? "0" : `Item ${i}`}
                                    </td>
                                    {row.map((val, w) => {
                                        const isActive = currentCell?.i === i && currentCell?.w === w;
                                        return (
                                            <motion.td
                                                key={w}
                                                initial={{ backgroundColor: '#ffffff' }}
                                                animate={{
                                                    backgroundColor: isActive ? '#000000' : '#ffffff',
                                                    scale: isActive ? 1.1 : 1
                                                }}
                                                className={clsx(
                                                    "p-2 border-2 border-black text-center font-bold text-sm transition-colors duration-200",
                                                    isActive ? "text-white" : "text-black"
                                                )}
                                            >
                                                {val}
                                            </motion.td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
