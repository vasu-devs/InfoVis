import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

export function NQueensVisualizer() {
    const [n, setN] = useState(4);
    const [board, setBoard] = useState<number[][]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(500);
    const [message, setMessage] = useState("Click Play to start visualization");
    const [steps, setSteps] = useState<any[]>([]);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        resetBoard();
    }, [n]);

    const resetBoard = () => {
        const newBoard = Array(n).fill(0).map(() => Array(n).fill(0));
        setBoard(newBoard);
        setIsPlaying(false);
        setSteps([]);
        setCurrentStep(0);
        setMessage("Ready to start");
    };

    const solveNQueens = async () => {
        const newSteps: any[] = [];
        const board = Array(n).fill(0).map(() => Array(n).fill(0));

        const isSafe = (row: number, col: number) => {
            // Check this row on left side
            for (let i = 0; i < col; i++) {
                newSteps.push({ type: 'check', row, col, conflictRow: row, conflictCol: i, safe: false });
                if (board[row][i] === 1) return false;
            }

            // Check upper diagonal on left side
            for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
                newSteps.push({ type: 'check', row, col, conflictRow: i, conflictCol: j, safe: false });
                if (board[i][j] === 1) return false;
            }

            // Check lower diagonal on left side
            for (let i = row, j = col; j >= 0 && i < n; i++, j--) {
                newSteps.push({ type: 'check', row, col, conflictRow: i, conflictCol: j, safe: false });
                if (board[i][j] === 1) return false;
            }

            newSteps.push({ type: 'safe', row, col });
            return true;
        };

        const solve = (col: number) => {
            if (col >= n) return true;

            for (let i = 0; i < n; i++) {
                newSteps.push({ type: 'try', row: i, col });

                if (isSafe(i, col)) {
                    board[i][col] = 1;
                    newSteps.push({ type: 'place', row: i, col });

                    if (solve(col + 1)) return true;

                    board[i][col] = 0; // Backtrack
                    newSteps.push({ type: 'backtrack', row: i, col });
                }
            }
            return false;
        };

        solve(0);
        setSteps(newSteps);
        setIsPlaying(true);
    };

    useEffect(() => {
        if (isPlaying && steps.length > 0 && currentStep < steps.length) {
            const timer = setTimeout(() => {
                const step = steps[currentStep];
                const newBoard = [...board];

                if (step.type === 'place') {
                    newBoard[step.row][step.col] = 1;
                    setMessage(`Placed Queen at (${step.row}, ${step.col})`);
                } else if (step.type === 'backtrack') {
                    newBoard[step.row][step.col] = 0;
                    setMessage(`Backtracking from (${step.row}, ${step.col})`);
                } else if (step.type === 'try') {
                    setMessage(`Trying to place at (${step.row}, ${step.col})...`);
                } else if (step.type === 'check') {
                    // Visualize check if needed
                }

                setBoard(newBoard);
                setCurrentStep(prev => prev + 1);
            }, speed);
            return () => clearTimeout(timer);
        } else if (currentStep >= steps.length && isPlaying) {
            setIsPlaying(false);
            setMessage("Solution Found!");
        }
    }, [isPlaying, currentStep, steps, board, speed]);

    return (
        <div className="flex flex-col items-center gap-8 font-mono">
            {/* Controls */}
            <div className="flex flex-wrap gap-4 items-center justify-center bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-2">
                    <span className="text-black text-sm font-bold uppercase">Size:</span>
                    <select
                        value={n}
                        onChange={(e) => setN(Number(e.target.value))}
                        className="bg-white text-black border-2 border-black px-3 py-1 text-sm font-bold outline-none"
                        disabled={isPlaying}
                    >
                        <option value="4">4x4</option>
                        <option value="5">5x5</option>
                        <option value="6">6x6</option>
                        <option value="8">8x8</option>
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-black text-sm font-bold uppercase">Speed:</span>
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

                <div className="h-6 w-px bg-black mx-2" />

                <button
                    onClick={solveNQueens}
                    disabled={isPlaying || currentStep > 0}
                    className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 disabled:opacity-50 text-white font-bold uppercase tracking-wider transition-colors"
                >
                    <Play size={16} /> Start
                </button>

                <button
                    onClick={resetBoard}
                    className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-zinc-100 text-black border-2 border-black font-bold uppercase transition-colors"
                >
                    <RotateCcw size={16} /> Reset
                </button>
            </div>

            {/* Status Message */}
            <div className="h-8 text-black font-bold text-sm tracking-wider uppercase">
                {message}
            </div>

            {/* Board */}
            <div className="relative p-2 bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div
                    className="grid gap-0 border-2 border-black"
                    style={{
                        gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
                        width: 'min(80vw, 400px)',
                        height: 'min(80vw, 400px)'
                    }}
                >
                    {board.map((row, r) => (
                        row.map((cell, c) => {
                            const isDark = (r + c) % 2 === 1;
                            return (
                                <div
                                    key={`${r}-${c}`}
                                    className={clsx(
                                        "flex items-center justify-center transition-colors duration-300 relative",
                                        isDark ? "bg-zinc-300" : "bg-white",
                                        cell === 1 && "bg-black"
                                    )}
                                >
                                    <AnimatePresence>
                                        {cell === 1 && (
                                            <motion.div
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0, opacity: 0 }}
                                                transition={{ type: "spring", bounce: 0.5 }}
                                            >
                                                <span className="text-2xl lg:text-3xl text-white drop-shadow-sm">♛</span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })
                    ))}
                </div>
            </div>
        </div>
    );
}
