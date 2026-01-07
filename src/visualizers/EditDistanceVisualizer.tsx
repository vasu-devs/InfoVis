import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export function EditDistanceVisualizer() {
    const [s1, setS1] = useState("SUNDAY");
    const [s2, setS2] = useState("SATURDAY");
    const [dp, setDp] = useState<number[][]>([]);
    const [currentCell, setCurrentCell] = useState<{ i: number, j: number } | null>(null);
    const [isComputing, setIsComputing] = useState(false);
    const [speed, setSpeed] = useState(500);
    const [message, setMessage] = useState("Ready");

    useEffect(() => {
        reset();
    }, [s1, s2]);

    const reset = () => {
        const m = s1.length;
        const n = s2.length;
        const grid = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
        setDp(grid);
        setCurrentCell(null);
        setIsComputing(false);
        setMessage("Ready");
    };

    const startAlgo = async () => {
        if (isComputing) return;
        setIsComputing(true);
        const m = s1.length;
        const n = s2.length;
        const grid = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));

        setDp(JSON.parse(JSON.stringify(grid)));

        for (let i = 0; i <= m; i++) {
            for (let j = 0; j <= n; j++) {
                setCurrentCell({ i, j });

                if (i === 0) {
                    grid[i][j] = j;
                    setMessage(`Base: Inserting ${j} chars`);
                } else if (j === 0) {
                    grid[i][j] = i;
                    setMessage(`Base: Removing ${i} chars`);
                } else if (s1[i - 1] === s2[j - 1]) {
                    grid[i][j] = grid[i - 1][j - 1];
                    setMessage(`Match '${s1[i - 1]}'! No Op cost. Copy diagonal (${grid[i - 1][j - 1]})`);
                } else {
                    const insert = grid[i][j - 1];
                    const remove = grid[i - 1][j];
                    const replace = grid[i - 1][j - 1];
                    grid[i][j] = 1 + Math.min(insert, remove, replace);
                    setMessage(`Mismatch. 1 + Min(Ins:${insert}, Del:${remove}, Rep:${replace}) = ${grid[i][j]}`);
                }

                setDp([...grid.map(row => [...row])]);
                await new Promise(r => setTimeout(r, speed));
            }
        }

        setIsComputing(false);
        setCurrentCell(null);
        setMessage(`Min Operations: ${grid[m][n]}`);
    };

    return (
        <div className="flex flex-col gap-6 font-mono">
            <div className="flex flex-wrap gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-black font-bold uppercase">Word 1</label>
                    <input
                        value={s1}
                        onChange={e => setS1(e.target.value.toUpperCase().slice(0, 10))}
                        className="bg-white border-2 border-black p-1 text-black font-bold w-32 tracking-widest"
                        disabled={isComputing}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-xs text-black font-bold uppercase">Word 2</label>
                    <input
                        value={s2}
                        onChange={e => setS2(e.target.value.toUpperCase().slice(0, 10))}
                        className="bg-white border-2 border-black p-1 text-black font-bold w-32 tracking-widest"
                        disabled={isComputing}
                    />
                </div>
                <div className="flex items-center gap-2 ml-4">
                    <span className="text-zinc-500 text-sm font-bold uppercase">Speed</span>
                    <input
                        type="range"
                        min="50"
                        max="1000"
                        step="50"
                        value={1050 - speed}
                        onChange={(e) => setSpeed(1050 - Number(e.target.value))}
                        className="w-24 accent-black"
                    />
                </div>
                <button onClick={startAlgo} disabled={isComputing} className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 disabled:opacity-50 text-white font-bold uppercase ml-auto border-2 border-transparent"><Play size={16} /> Start</button>
                <button onClick={reset} disabled={isComputing} className="px-4 py-2 bg-white hover:bg-zinc-100 border-2 border-black text-black text-lg"><RotateCcw size={16} /></button>
            </div>

            <div className="bg-zinc-100 border-2 border-black p-3 text-black font-bold text-sm min-h-[50px] flex items-center justify-center">
                {message}
            </div>

            <div className="overflow-x-auto p-4 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="inline-block min-w-full">
                    <div className="grid gap-1" style={{ gridTemplateColumns: `auto repeat(${s2.length + 1}, minmax(40px, 1fr))` }}>
                        <div className="h-10"></div>
                        <div className="h-10 flex items-center justify-center font-bold text-zinc-400">#</div>
                        {s2.split('').map((char, i) => (
                            <div key={i} className="h-10 flex items-center justify-center font-bold text-black border border-black bg-zinc-100">{char}</div>
                        ))}
                        {dp.map((row, i) => (
                            <React.Fragment key={i}>
                                <div className="h-10 flex items-center justify-center font-bold px-2">
                                    {i === 0 ? <span className="text-zinc-400">#</span> : <span className="text-black border border-black bg-zinc-100 w-full text-center py-1">{s1[i - 1]}</span>}
                                </div>
                                {row.map((val, j) => {
                                    const isActive = currentCell?.i === i && currentCell?.j === j;
                                    return (
                                        <motion.div
                                            key={j}
                                            animate={{
                                                backgroundColor: isActive ? '#000000' : '#ffffff',
                                                scale: isActive ? 1.1 : 1
                                            }}
                                            className={clsx(
                                                "h-10 flex items-center justify-center border-2 border-black text-sm font-bold transition-colors",
                                                isActive ? "text-white" : "text-black"
                                            )}
                                        >
                                            {val}
                                        </motion.div>
                                    );
                                })}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
