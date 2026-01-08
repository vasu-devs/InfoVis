import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function SumStringVisualizer() {
    const [input, setInput] = useState("12243660");
    const [result, setResult] = useState<string | null>(null);

    const check = () => {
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
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col">
                    <label className="text-xs text-black font-bold uppercase">String Input</label>
                    <input
                        value={input} onChange={e => setInput(e.target.value)}
                        className="w-48 bg-white border-2 border-black p-1 text-black font-bold"
                    />
                </div>
                <button onClick={check} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase border-2 border-transparent">Check</button>
            </div>
            <div className="text-xl font-bold text-black mt-4 bg-zinc-100 px-4 py-2 border-2 border-black">{result}</div>
            <div className="text-xs text-zinc-500 font-bold uppercase">
                Constraint: Valid if string can be split into S1, S2, S3... where S3 = S1 + S2
            </div>
        </div>
    );
}
