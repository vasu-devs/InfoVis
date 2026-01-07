import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function BoxStackingVisualizer() {
    const [boxes, setBoxes] = useState([
        { h: 4, w: 6, d: 7 },
        { h: 1, w: 2, d: 3 }
    ]);
    const [rotations, setRotations] = useState<any[]>([]);
    const [stack, setStack] = useState<any[]>([]);

    const solve = () => {
        // 1. Generate rotations
        let all: any[] = [];
        boxes.forEach(b => {
            all.push({ h: b.h, w: Math.min(b.w, b.d), d: Math.max(b.w, b.d) });
            all.push({ h: b.w, w: Math.min(b.h, b.d), d: Math.max(b.h, b.d) });
            all.push({ h: b.d, w: Math.min(b.h, b.w), d: Math.max(b.h, b.w) });
        });
        // 2. Sort by base area (w*d) descending
        all.sort((a, b) => (b.w * b.d) - (a.w * a.d));
        setRotations(all);

        // 3. LIS
        const n = all.length;
        const msh = all.map(x => x.h);
        const parent = Array(n).fill(-1);

        for (let i = 1; i < n; i++) {
            for (let j = 0; j < i; j++) {
                if (all[i].w < all[j].w && all[i].d < all[j].d && msh[i] < msh[j] + all[i].h) {
                    msh[i] = msh[j] + all[i].h;
                    parent[i] = j;
                }
            }
        }

        let maxH = -1, maxIdx = -1;
        for (let i = 0; i < n; i++) {
            if (msh[i] > maxH) { maxH = msh[i]; maxIdx = i; }
        }

        // Reconstruct
        const res = [];
        let curr = maxIdx;
        while (curr !== -1) {
            res.push(all[curr]);
            curr = parent[curr];
        }
        setStack(res);
    };

    return (
        <div className="flex flex-col gap-6 items-center font-mono">
            <button onClick={solve} className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-bold uppercase border-2 border-transparent shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all">Stack Boxes</button>

            <div className="flex gap-8 items-start">
                {/* Rotations List */}
                <div className="flex flex-col gap-2">
                    <h4 className="text-black font-bold text-xs uppercase border-b-2 border-black inline-block">All Rotations (Sorted)</h4>
                    {rotations.map((b, i) => (
                        <div key={i} className="text-xs font-bold text-black bg-zinc-100 border border-black p-1">
                            {b.w}x{b.d} (h:{b.h})
                        </div>
                    ))}
                </div>

                {/* Visual Stack (2D Projection) */}
                <div className="flex flex-col-reverse items-center justify-end min-h-[200px] border-b-4 border-black px-10">
                    {stack.map((b, i) => (
                        <motion.div
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.2 }}
                            key={i}
                            className="bg-white border-2 border-black flex items-center justify-center text-black text-xs font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            style={{
                                width: Math.min(b.w * 20, 150),
                                height: Math.min(b.h * 20, 60),
                                marginBottom: 2
                            }}
                        >
                            {b.w}x{b.d}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
