import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function PartitionVisualizer() {
    const [arr, setArr] = useState([1, 5, 11, 5]);
    const [canPartition, setCanPartition] = useState<boolean | null>(null);
    const [subset, setSubset] = useState<number[]>([]);

    const check = () => {
        const sum = arr.reduce((a, b) => a + b, 0);
        if (sum % 2 !== 0) {
            setCanPartition(false);
            return;
        }

        const target = sum / 2;
        const n = arr.length;
        const dp = Array(n + 1).fill(0).map(() => Array(target + 1).fill(false));

        for (let i = 0; i <= n; i++) dp[i][0] = true;

        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= target; j++) {
                if (arr[i - 1] <= j) {
                    dp[i][j] = dp[i - 1][j] || dp[i - 1][j - arr[i - 1]];
                } else {
                    dp[i][j] = dp[i - 1][j];
                }
            }
        }

        setCanPartition(dp[n][target]);

        if (dp[n][target]) {
            const s1 = [];
            let i = n, j = target;
            while (i > 0 && j > 0) {
                if (!dp[i - 1][j]) {
                    s1.push(arr[i - 1]);
                    j -= arr[i - 1];
                }
                i--;
            }
            setSubset(s1);
        } else {
            setSubset([]);
        }
    };

    return (
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col">
                    <label className="text-xs text-black font-bold uppercase">Array</label>
                    <input
                        value={arr.join(',')}
                        onChange={e => setArr(e.target.value.split(',').map(Number).filter(n => !isNaN(n)))}
                        className="w-48 bg-white border-2 border-black p-1 text-black font-bold"
                    />
                </div>
                <button onClick={check} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase border-2 border-transparent">Check</button>
            </div>

            {canPartition !== null && (
                <div className={`text-xl font-bold uppercase border-2 px-4 py-2 ${canPartition ? 'text-black border-black bg-white shadow-[4px_4px_0px_0px_black]' : 'text-zinc-500 border-zinc-400 bg-zinc-100'}`}>
                    {canPartition ? "Possible!" : "Not Possible"}
                </div>
            )}

            {canPartition && (
                <div className="flex items-center gap-4 mt-4">
                    <div className="p-4 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <h4 className="text-xs text-black font-bold uppercase mb-2">Subset 1 (Sum: {arr.reduce((a, b) => a + b, 0) / 2})</h4>
                        <div className="flex gap-2">
                            {subset.map((x, i) => <div key={i} className="w-8 h-8 flex items-center justify-center bg-black text-white font-bold border-2 border-transparent">{x}</div>)}
                        </div>
                    </div>
                    <div className="text-black font-bold text-xl">VS</div>
                    <div className="p-4 bg-zinc-100 border-2 border-zinc-400 opacity-75">
                        <h4 className="text-xs text-zinc-600 font-bold uppercase mb-2">Subset 2 (Remaining)</h4>
                        <div className="flex gap-2">
                            <div className="text-xs text-zinc-500 font-bold">Total Sum / 2</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
