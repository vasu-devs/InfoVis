import { StudyHub } from '../components/StudyHub';
import { DPVisualizer } from '../visualizers/DPVisualizer';
import { TilingVisualizer } from '../visualizers/TilingVisualizer';

// ... (props code)

const dpCode = `#include <iostream>
#include <vector>
using namespace std;

// 1. Recursive Approach (Exponential Time) - O(2^N)
int fibRecursive(int n) {
    if (n <= 1) return n;
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}

// 2. Top-Down Approach (Memoization) - O(N)
vector < int > memo;
int fibMemo(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n]; // Return cached value
    return memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
}

// 3. Bottom-Up Approach (Tabulation) - O(N)
int fibTabulation(int n) {
    vector < int > dp(n + 1);
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}

int main() {
    int n = 10;
    memo.resize(n + 1, -1);

    cout << "Fib(" << n << ") = " << fibTabulation(n) << endl;
    return 0;
} `;

const notes = (
    <div className="space-y-6">
        <section>
            <h3 className="text-xl font-bold text-white mb-2">1. Dynamic Programming Properties</h3>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
                <li><strong>Optimal Substructure:</strong> A problem has this if an optimal solution can be constructed from optimal solutions of its subproblems.</li>
                <li><strong>Overlapping Subproblems:</strong> A problem has this if recursive solutions re-solve the same subproblems again and again.</li>
            </ul>
        </section>

        <section>
            <h3 className="text-xl font-bold text-white mb-2">2. Approaches</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-bold text-indigo-400 mb-2">Top-Down (Memoization)</h4>
                    <p className="text-sm text-slate-400">Recursive + Caching. Solves subproblems only when needed (Lazy).</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-bold text-pink-400 mb-2">Bottom-Up (Tabulation)</h4>
                    <p className="text-sm text-slate-400">Iterative. Solves ALL subproblems from base case up to N.</p>
                </div>
            </div>
        </section>

        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
            <h4 className="text-emerald-400 font-bold mb-1">Pass Trick ✅</h4>
            <p className="text-emerald-200/80 text-sm">Memoization is usually easier to write if you already have the recursive logic. Just add a \`dp\` array check at the start!</p>
        </div>
    </div>
);

const viva = [
    {
        id: 'q1',
        question: 'How is DP different from Divide & Conquer?',
        answer: 'In Divide & Conquer (like Merge Sort), subproblems are independent. In DP, subproblems share common sub-subproblems (Overlapping), so we save results to avoid re-computation.'
    },
    {
        id: 'q2',
        question: 'When should you use DP?',
        answer: 'When the problem asks for Optimization (Min/Max) or Counting (Total ways), and satisfies the two properties: Optimal Substructure & Overlapping Subproblems.'
    },
    {
        id: 'q3',
        question: 'Space Complexity difference between Tabulation and Memoization?',
        answer: 'Both use O(N) space for the array/map. However, Memoization (recursion) uses extra O(N) stack space, potentially causing Stack Overflow for very large N.'
    }
];

const topics = [
    {
        id: 'fib', title: 'Fibonacci (Memo/Tab)',
        visualizer: <DPVisualizer />, code: dpCode,
        notes: notes,
        viva: viva
    },
    {
        id: 'tiling', title: 'Tiling Problem',
        visualizer: <TilingVisualizer />,
        code: `// Tiling Logic same as Fib\nint ways(int n) { return fib(n+1); }`,
        notes: <div className="p-4 text-slate-300">Ways to tile 2xN board = Ways(N-1) + Ways(N-2).</div>,
        viva: [{ id: 't1', question: 'Relation to Fib?', answer: 'Exactly the same recurrence.' }]
    }
];

export function Unit4() {
    return (
        <StudyHub
            title="Unit IV: Basic Dynamic Programming"
            description="Understand the core concepts of DP: moving from inefficient recursion to optimized solutions."
            topics={topics}
        />
    );
}

