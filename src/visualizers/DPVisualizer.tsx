import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export function DPVisualizer() {
    const [n, setN] = useState(6);
    const [speed] = useState(500);
    const [logs, setLogs] = useState<string[]>([]);
    const [memo, setMemo] = useState<(number | null)[]>([]);
    const [activeNode, setActiveNode] = useState<number | null>(null);
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState<'recursive' | 'memo'>('memo');

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const runFib = async () => {
        setIsRunning(true);
        setLogs([]);
        setMemo(new Array(n + 1).fill(null));
        setActiveNode(null);

        const log = (msg: string) => setLogs(prev => [...prev, msg]);

        const fibRecursive = async (k: number): Promise<number> => {
            setActiveNode(k);
            await sleep(speed);

            if (k <= 1) {
                log(`Base case: fib(${k}) = ${k}`);
                return k;
            }

            log(`Calculating fib(${k}) = fib(${k - 1}) + fib(${k - 2})`);

            const res1 = await fibRecursive(k - 1);
            setActiveNode(k); // Refocus parent

            const res2 = await fibRecursive(k - 2);
            setActiveNode(k); // Refocus parent

            const res = res1 + res2;
            log(`Result: fib(${k}) = ${res}`);
            return res;
        };

        if (mode === 'memo') {
            // Tabulation Visualization
            const table = new Array(n + 1).fill(null);
            setMemo(table);

            table[0] = 0;
            setMemo([...table]);
            log(`fib(0) = 0`);
            setActiveNode(0);
            await sleep(speed);

            if (n > 0) {
                table[1] = 1;
                setMemo([...table]);
                log(`fib(1) = 1`);
                setActiveNode(1);
                await sleep(speed);
            }

            for (let i = 2; i <= n; i++) {
                setActiveNode(i);
                log(`fib(${i}) = fib(${i - 1}) + fib(${i - 2})`);
                await sleep(speed);

                table[i] = table[i - 1] + table[i - 2];
                setMemo([...table]);
                log(`fib(${i}) = ${table[i]}`);
                await sleep(speed);
            }
        } else {
            await fibRecursive(n);
        }

        setIsRunning(false);
        setActiveNode(null);
    };

    return (
        <div className="space-y-6 font-mono">
            <div className="flex items-center gap-4 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <label className="text-black text-sm font-bold uppercase">N:</label>
                <input
                    type="number"
                    min="1"
                    max="20"
                    value={n}
                    onChange={(e) => setN(Number(e.target.value))}
                    disabled={isRunning}
                    className="w-16 bg-white border-2 border-black p-1 text-black font-bold"
                />

                <div className="flex items-center gap-2 bg-white border-2 border-black p-1">
                    <button
                        onClick={() => setMode('memo')}
                        className={`px-3 py-1 text-sm font-bold uppercase ${mode === 'memo' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black'}`}
                    >Tabulation</button>
                    <button
                        onClick={() => setMode('recursive')}
                        className={`px-3 py-1 text-sm font-bold uppercase ${mode === 'recursive' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black'}`}
                    >Recursion</button>
                </div>

                <div className="flex-1" />

                <button
                    onClick={isRunning ? undefined : runFib}
                    disabled={isRunning}
                    className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase disabled:opacity-50 transition-colors border-2 border-transparent"
                >
                    <Play size={16} /> Calculate
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h3 className="text-sm font-bold text-black uppercase mb-4 border-b-2 border-black inline-block">
                        {mode === 'memo' ? 'DP Table (Tabulation)' : 'Recursion Stack (Simplified)'}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: n + 1 }).map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    backgroundColor: activeNode === i ? '#000000' : memo[i] !== null ? '#e4e4e7' : '#ffffff',
                                    scale: activeNode === i ? 1.1 : 1,
                                    borderColor: '#000000'
                                }}
                                className="w-12 h-12 flex items-center justify-center border-2 font-bold text-sm relative"
                            >
                                <span className={`z-10 ${activeNode === i ? 'text-white' : 'text-black'}`}>{memo[i] !== null ? memo[i] : '?'}</span>
                                <span className="absolute -bottom-5 text-[10px] text-zinc-500 font-bold">{i}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="bg-zinc-50 p-4 border-2 border-black h-64 overflow-y-auto font-mono text-xs space-y-1">
                    {logs.map((log, i) => (
                        <div key={i} className="text-black border-l-4 border-black pl-2">
                            {log}
                        </div>
                    ))}
                    <div ref={(el) => el?.scrollIntoView({ behavior: 'smooth' })} />
                </div>
            </div>
        </div>
    );
}
