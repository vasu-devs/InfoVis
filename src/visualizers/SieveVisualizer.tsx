import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';

export function SieveVisualizer() {
    const [n, setN] = useState(50);
    const [grid, setGrid] = useState<{ val: number; status: 'prime' | 'composite' | 'pending' | 'checking' }[]>([]);
    const [currentPrime, setCurrentPrime] = useState<number | null>(null);
    const [isRunning, setIsRunning] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    // Initialize Grid
    useEffect(() => {
        resetGrid();
    }, [n]);

    const resetGrid = () => {
        const newGrid = Array.from({ length: n }, (_, i) => ({
            val: i + 1,
            status: ((i + 1) === 1 ? 'composite' : 'pending') as 'prime' | 'composite' | 'pending' | 'checking',
        }));
        setGrid(newGrid);
        setCurrentPrime(null);
        setIsComplete(false);
        setIsRunning(false);
    };

    const runSieve = async () => {
        setIsRunning(true);
        let tempGrid = [...grid];

        // Reset checking
        tempGrid = tempGrid.map(c => ({
            ...c,
            status: (c.val === 1 ? 'composite' : 'pending') as 'composite' | 'pending' | 'checking' | 'prime'
        }));

        // Sieve Logic
        for (let i = 2; i * i <= n; i++) {
            // If pending, it's a prime to check
            if (tempGrid[i - 1].status === 'pending') {
                setCurrentPrime(i);

                // Highlight checking
                tempGrid[i - 1].status = 'checking';
                setGrid([...tempGrid]);
                await new Promise(r => setTimeout(r, 500));

                // Mark composites
                for (let j = i * i; j <= n; j += i) {
                    tempGrid[j - 1].status = 'composite';
                    setGrid([...tempGrid]);
                    await new Promise(r => setTimeout(r, 100));
                }

                tempGrid[i - 1].status = 'prime';
                setGrid([...tempGrid]);
            }
        }

        // Mark remaining pending as prime
        tempGrid = tempGrid.map(c => ({
            ...c,
            status: (c.status === 'pending' ? 'prime' : c.status) as 'composite' | 'pending' | 'checking' | 'prime'
        }));
        setGrid(tempGrid);
        setIsComplete(true);
        setIsRunning(false);
        setCurrentPrime(null);
    };

    return (
        <div className="space-y-6 font-mono">
            <div className="flex items-center gap-4 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <label className="text-black text-sm font-bold uppercase">Max Number (N):</label>
                <input
                    type="range"
                    min="10"
                    max="100"
                    value={n}
                    onChange={(e) => setN(Number(e.target.value))}
                    disabled={isRunning}
                    className="w-32 accent-black h-2 bg-zinc-200 rounded-none appearance-none cursor-pointer"
                />
                <span className="text-black font-bold min-w-[3ch]">{n}</span>

                <div className="w-px h-8 bg-black mx-4" />

                <div className="flex items-center gap-3">
                    <span className="text-zinc-500 text-sm uppercase tracking-wider font-bold">Target</span>
                    <span className="text-black font-bold bg-white px-3 py-1 border-2 border-black">
                        {currentPrime ? `MULTIPLES OF ${currentPrime}` : isComplete ? 'DONE' : 'READY'}
                    </span>
                </div>

                <div className="flex-1" />

                <button
                    onClick={isRunning ? undefined : runSieve}
                    disabled={isRunning || isComplete}
                    className="flex items-center gap-2 px-6 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed border-2 border-transparent transition-all active:translate-y-0.5"
                >
                    <Play size={18} className="fill-current" /> Start
                </button>

                <button
                    onClick={resetGrid}
                    disabled={isRunning}
                    className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-zinc-100 text-black font-bold uppercase border-2 border-black transition-colors"
                >
                    <RotateCcw size={18} />
                </button>
            </div>

            <div className="grid grid-cols-10 gap-2 p-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <AnimatePresence>
                    {grid.map((cell) => (
                        <motion.div
                            key={cell.val}
                            layout
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{
                                scale: 1,
                                opacity: 1,
                                backgroundColor:
                                    cell.status === 'prime' ? '#000000' : // Black
                                        cell.status === 'composite' ? '#d4d4d8' : // Zinc-300
                                            cell.status === 'checking' ? '#ffffff' : // White
                                                '#ffffff' // White
                            }}
                            style={{
                                color:
                                    cell.status === 'prime' ? '#ffffff' : // White text
                                        cell.status === 'composite' ? '#52525b' : // Zinc-600 text
                                            cell.status === 'checking' ? '#000000' : // Black text
                                                '#000000', // Black text
                                borderColor: '#000000', // Always black border
                                borderWidth: cell.status === 'checking' ? '4px' : '1px'
                            }}
                            className="aspect-square flex items-center justify-center font-bold text-sm transition-colors duration-300 relative overflow-hidden"
                        >
                            <span className="relative z-10">{cell.val}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm font-bold uppercase">
                <div className="flex items-center gap-2 text-black">
                    <div className="w-4 h-4 bg-white border border-black"></div> Pending
                </div>
                <div className="flex items-center gap-2 text-black">
                    <div className="w-4 h-4 bg-white border-4 border-black"></div> Checking
                </div>
                <div className="flex items-center gap-2 text-black">
                    <div className="w-4 h-4 bg-black border border-black"></div> Prime
                </div>
                <div className="flex items-center gap-2 text-zinc-500">
                    <div className="w-4 h-4 bg-zinc-300 border border-black"></div> Composite
                </div>
            </div>
        </div>
    );
}
