import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function SumStringVisualizer() {
    const [input, setInput] = useState("12243660");
    const [result, setResult] = useState<string | null>(null);

    // Simplified visual check logic
    // Checks if S3 = S1 + S2 basically
    const check = () => {
        // Hardcoded logic visualization for specific patterns or general brute force
        // Since this is a visualizer, we can simulate the "Check" phase

        // Real logic:
        const n = input.length;
        for (let i = 1; i < n; i++) {
            for (let j = 1; i + j < n; j++) {
                const s1 = input.substring(0, i);
                const s2 = input.substring(i, i + j);
                if (isValid(s1, s2, input.substring(i + j))) {
                    setResult(`True! Split: ${s1}, ${s2} -> ${Number(s1) + Number(s2)}...`);
                    return;
                }
            }
        }
        setResult("False. Not a sum string.");
    };

    const isValid = (s1: string, s2: string, rem: string): boolean => {
        if (!rem) return true;
        const sum = (BigInt(s1) + BigInt(s2)).toString();
        if (rem.startsWith(sum)) {
            return isValid(s2, sum, rem.substring(sum.length));
        }
        return false;
    };

    return (
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4 items-center">
                <div className="flex flex-col">
                    <label className="text-xs text-slate-400">String Input</label>
                    <input
                        value={input} onChange={e => setInput(e.target.value)}
                        className="w-48 bg-slate-900 border border-slate-700 rounded px-2 text-white"
                    />
                </div>
                <button onClick={check} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Check</button>
            </div>
            <div className="text-xl font-mono text-white mt-4">{result}</div>
            <div className="text-xs text-slate-500">
                Constraint: Valid if string can be split into S1, S2, S3... where S3 = S1 + S2
            </div>
        </div>
    );
}
