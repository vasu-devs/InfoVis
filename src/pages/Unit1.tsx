import React from 'react';
import { StudyHub } from '../components/StudyHub';
import { motion } from 'framer-motion';

const visualizer = (
    <div className="h-[400px] w-full bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-x-6 top-6 flex justify-between text-xs font-mono text-slate-500">
            <span>Time (Operations)</span>
            <span>Input Size (N)</span>
        </div>

        {/* Simplified Chart Representation */}
        <div className="relative w-full h-full mt-6 border-l-2 border-b-2 border-black bg-white">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] bg-[size:20px_20px]" />

            {/* O(n^2) */}
            <div className="absolute left-0 bottom-0 text-black text-xs font-bold bg-white px-1 border border-black z-10" style={{ left: '80%', bottom: '90%' }}>O(n²)</div>
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 500 400" preserveAspectRatio="none">
                <motion.path
                    d="M 0 400 Q 250 380 500 0"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                />
            </svg>

            {/* O(n) */}
            <div className="absolute left-0 bottom-0 text-zinc-600 text-xs font-bold bg-white px-1 border border-zinc-400 z-10" style={{ left: '90%', bottom: '45%' }}>O(n)</div>
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 500 400" preserveAspectRatio="none">
                <motion.path
                    d="M 0 400 L 500 100"
                    fill="none"
                    stroke="#52525b"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.5 }}
                />
            </svg>

            {/* O(log n) */}
            <div className="absolute left-0 bottom-0 text-zinc-400 text-xs font-bold bg-white px-1 border border-zinc-200 z-10" style={{ left: '95%', bottom: '10%' }}>O(log n)</div>
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 500 400" preserveAspectRatio="none">
                <motion.path
                    d="M 0 400 Q 100 390 500 350"
                    fill="none"
                    stroke="#a1a1aa"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 1.0 }}
                />
            </svg>
        </div>

        <div className="absolute bottom-4 right-4 bg-white p-3 border-2 border-black text-xs text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
            <div className="flex items-center gap-2 mb-1"><span className="w-2 h-2 bg-zinc-400 border border-black"></span> Excellent (Log N)</div>
            <div className="flex items-center gap-2 mb-1"><span className="w-2 h-2 bg-zinc-600 border border-black"></span> Fair (N)</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 bg-black border border-black"></span> Horrible (N²)</div>
        </div>
    </div>
);

const code = `// 1. O(1) - Constant Time
int getFirst(vector<int>& arr) {
    return arr[0]; 
}

// 2. O(N) - Linear Time
int findSum(vector<int>& arr) {
    int sum = 0;
    for(int x : arr) sum += x;
    return sum;
}

// 3. O(N^2) - Quadratic Time
void printPairs(vector<int>& arr) {
    int n = arr.size();
    for(int i=0; i<n; i++) {
        for(int j=0; j<n; j++) {
            cout << arr[i] << " " << arr[j] << endl;
        }
    }
}

// 4. O(log N) - Logarithmic Time
int binarySearch(vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while(left <= right) {
        int mid = left + (right - left) / 2;
        if(arr[mid] == target) return mid;
        if(arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`;

const notes = (
    <div className="space-y-6 font-mono">
        <section>
            <h3 className="text-xl font-bold text-black mb-2 uppercase border-b-2 border-black inline-block">Master Theorem</h3>
            <p className="text-zinc-600 mb-2 font-sans">Used for solving recurrences of the form: <code className="text-black bg-zinc-100 px-1 border border-black">T(n) = aT(n/b) + f(n)</code></p>
            <p className="text-sm text-zinc-500 mb-4 font-sans">where a ≥ 1, b &gt; 1</p>

            <div className="space-y-3">
                <div className="bg-white p-3 border-2 border-black">
                    <h4 className="font-bold text-black uppercase">Case 1: Leaf Heavy</h4>
                    <p className="text-zinc-600 text-sm font-sans">If f(n) = O(n^log_b(a - ε)), then <span className="text-black font-bold">T(n) = Θ(n^log_b(a))</span></p>
                </div>
                <div className="bg-white p-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h4 className="font-bold text-black uppercase">Case 2: Balanced</h4>
                    <p className="text-zinc-600 text-sm font-sans">If f(n) = Θ(n^log_b(a)), then <span className="text-black font-bold">T(n) = Θ(n^log_b(a) * log n)</span></p>
                    <p className="text-xs text-zinc-500 mt-1 font-sans">Example: Merge Sort (a=2, b=2, f(n)=n) &rarr; O(n log n)</p>
                </div>
                <div className="bg-white p-3 border-2 border-black">
                    <h4 className="font-bold text-black uppercase">Case 3: Root Heavy</h4>
                    <p className="text-zinc-600 text-sm font-sans">If f(n) = Ω(n^log_b(a + ε)), then <span className="text-black font-bold">T(n) = Θ(f(n))</span></p>
                </div>
            </div>
        </section>

        <section>
            <h3 className="text-xl font-bold text-black mb-2 uppercase border-b-2 border-black inline-block">Asymptotic Notations</h3>
            <ul className="list-disc pl-5 space-y-2 text-zinc-700 font-sans">
                <li><strong className="text-black uppercase">Big O (O):</strong> Upper bound. Worst case complexity. "Algorithm will not take MORE than this."</li>
                <li><strong className="text-black uppercase">Omega (Ω):</strong> Lower bound. Best case complexity. "Algorithm will take AT LEAST this."</li>
                <li><strong className="text-black uppercase">Theta (Θ):</strong> Tight bound. Average case.</li>
            </ul>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-white p-4 border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 uppercase">Space-Time Trade-off</h3>
                <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                    A fundamental concept where we can improve <strong>Time Efficiency</strong> by consuming more <strong>Memory (Space)</strong>, and vice versa.
                </p>
                <div className="mt-2 text-xs font-bold text-black border-t border-zinc-200 pt-2">Example: Hash Maps (O(1) Time, O(N) Space).</div>
            </div>
            <div className="bg-white p-4 border-2 border-black">
                <h3 className="text-lg font-bold text-black mb-2 uppercase">Taxonomy in Worst Case</h3>
                <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                    Classifying algorithms based on their worst-case behavior ensures reliability.
                </p>
                <ul className="mt-2 text-xs text-zinc-600 list-disc pl-4 space-y-1 font-sans">
                    <li><span className="text-black font-bold">Tractable:</span> Polynomial Time (P) - O(n^k)</li>
                    <li><span className="text-black font-bold">Intractable:</span> Exponential Time - O(k^n) (e.g., N-Queens)</li>
                </ul>
            </div>
        </section>
    </div>
);

const viva = [
    {
        id: 'q1',
        question: 'What is the Time Complexity of Merge Sort?',
        answer: 'O(N log N) in all cases (Best, Average, Worst). This is because it always divides the array into two halves.'
    },
    {
        id: 'q2',
        question: 'Solve recurrence T(n) = 2T(n/2) + n using Master Theorem.',
        answer: 'Here a=2, b=2, f(n)=n. log_b(a) = log_2(2) = 1. Since f(n) = n^1, this matches Case 2 (Balanced). So T(n) = O(n log n).'
    },
    {
        id: 'q3',
        question: 'Difference between Space Complexity and Auxiliary Space?',
        answer: 'Space Complexity = Input Space + Auxiliary Space. Auxiliary Space is the EXTRA space or temporary space used by an algorithm.'
    }
];

export function Unit1() {
    return (
        <StudyHub
            title="Unit I: Complexity Analysis"
            description="Understand how to evaluate algorithms based on their Time and Space efficiency using Asymptotic Notations."
            visualizer={visualizer}
            code={code}
            notes={notes}
            viva={viva}
        />
    );
}
