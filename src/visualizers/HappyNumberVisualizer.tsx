import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, ArrowRight } from 'lucide-react';

export function HappyNumberVisualizer() {
    const [startNum, setStartNum] = useState(19);
    const [sequence, setSequence] = useState<number[]>([]);
    const [status, setStatus] = useState<'idle' | 'happy' | 'unhappy'>('idle');

    const calculate = async () => {
        setSequence([startNum]);
        setStatus('idle');
        let curr = startNum;
        const seen = new Set<number>();
        seen.add(curr);

        while (curr !== 1) {
            let sum = 0;
            let temp = curr;
            while (temp > 0) {
                const digit = temp % 10;
                sum += digit * digit;
                temp = Math.floor(temp / 10);
            }
            curr = sum;

            setSequence(prev => [...prev, curr]);
            await new Promise(r => setTimeout(r, 600));

            if (curr === 1) {
                setStatus('happy');
                return;
            }
            if (seen.has(curr)) {
                setStatus('unhappy');
                return;
            }
            seen.add(curr);
        }
    };

    return (
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4 items-center">
                <div className="flex flex-col">
                    <label className="text-xs text-slate-400">Number</label>
                    <input
                        type="number" value={startNum} onChange={e => setStartNum(Number(e.target.value))}
                        className="w-20 bg-slate-900 border border-slate-700 rounded text-center text-white"
                    />
                </div>
                <button onClick={calculate} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex gap-2"><Play size={16} /> Check</button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 p-6 glass rounded-xl min-h-[100px] w-full">
                {sequence.map((num, idx) => (
                    <React.Fragment key={idx}>
                        {idx > 0 && <ArrowRight className="text-slate-600" size={20} />}
                        <motion.div
                            initial={{ scale: 0 }} animate={{ scale: 1 }}
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 
                            ${idx === sequence.length - 1 && status === 'happy' ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300' :
                                    idx === sequence.length - 1 && status === 'unhappy' ? 'border-red-500 bg-red-500/20 text-red-300' :
                                        'border-indigo-500/50 text-indigo-200'}`}
                        >
                            {num}
                        </motion.div>
                    </React.Fragment>
                ))}
            </div>
            {status === 'happy' && <div className="text-emerald-400 font-bold text-xl">😊 Happy Number!</div>}
            {status === 'unhappy' && <div className="text-red-400 font-bold text-xl">😞 Sad (Cycle Detected)</div>}
        </div>
    );
}
