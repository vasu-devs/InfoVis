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
        <div className="flex flex-col gap-6 items-center font-mono">
            <div className="flex gap-4 items-center bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col">
                    <label className="text-xs text-black font-bold uppercase">Number</label>
                    <input
                        type="number" value={startNum} onChange={e => setStartNum(Number(e.target.value))}
                        className="w-20 bg-white border-2 border-black p-1 text-center text-black font-bold"
                    />
                </div>
                <button onClick={calculate} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase rounded-none border-2 border-transparent flex gap-2"><Play size={16} /> Check</button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 p-6 bg-white border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full">
                {sequence.map((num, idx) => (
                    <React.Fragment key={idx}>
                        {idx > 0 && <ArrowRight className="text-black" size={20} />}
                        <motion.div
                            initial={{ scale: 0 }} animate={{ scale: 1 }}
                            className={`w-12 h-12 flex items-center justify-center font-bold border-2 text-sm
                            ${idx === sequence.length - 1 && status === 'happy' ? 'border-black bg-black text-white' :
                                    idx === sequence.length - 1 && status === 'unhappy' ? 'border-black bg-zinc-300 text-black' :
                                        'border-black bg-white text-black'}`}
                        >
                            {num}
                        </motion.div>
                    </React.Fragment>
                ))}
            </div>
            {status === 'happy' && <div className="text-black bg-white border-2 border-black px-4 py-2 font-bold text-xl shadow-[4px_4px_0px_0px_black] uppercase">😊 Happy Number!</div>}
            {status === 'unhappy' && <div className="text-black bg-white border-2 border-black px-4 py-2 font-bold text-xl shadow-[4px_4px_0px_0px_black] uppercase">😞 Sad (Cycle Detected)</div>}
        </div>
    );
}
