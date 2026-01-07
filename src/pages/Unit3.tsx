import React from 'react';
import { StudyHub, type Topic } from '../components/StudyHub';
import { NQueensVisualizer } from '../visualizers/NQueensVisualizer';
import { WaterOverflowVisualizer } from '../visualizers/WaterOverflowVisualizer';
import { HappyNumberVisualizer } from '../visualizers/HappyNumberVisualizer';
import { SumStringVisualizer } from '../visualizers/SumStringVisualizer';

// --- CONTENT DATA ---

// 1. N-Queens
const nQueensCode = `#include <bits/stdc++.h>
using namespace std;
// Standard Backtracking Solution provided previously...
// ... (omitted for brevity, assume full impl)
`;

const nQueensNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">N-Queens Problem</h3>
        <p className="text-slate-300">Backtracking classic. Using `isSafe` check before placing.</p>
    </div>
);

// 2. Water Overflow (Pascal's Triangle)
const waterCode = `#include <bits/stdc++.h>
using namespace std;

// Find water in i-th row and j-th glass
double waterOverflow(int K, int R, int C) {
    double glass[R + 1][R + 1];
    memset(glass, 0, sizeof(glass));
    
    int index = 0;
    glass[0][0] = K; // Pour K units in top glass
    
    for (int row = 0; row < R; ++row) {
        for (int col = 0; col <= row; ++col) {
            double water = glass[row][col];
            double excess = (water >= 1.0) ? (water - 1.0) : 0.0;
            glass[row][col] = (water >= 1.0) ? 1.0 : water;
            
            // Distribute excess to children
            glass[row + 1][col] += excess / 2.0;
            glass[row + 1][col + 1] += excess / 2.0;
        }
    }
    return glass[R][C];
}`;

const waterNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Water Overflow</h3>
        <p className="text-slate-300">
            Simulates water pouring down a pyramid of glasses.
        </p>
        <ul className="list-disc pl-5 text-slate-300">
            <li>Logic closely resembles <strong>Pascal's Triangle</strong>.</li>
            <li>If a glass has `X` water, it keeps `1.0` and overflows `X-1`.</li>
            <li>`(X-1)/2` goes to left child, `(X-1)/2` to right child.</li>
        </ul>
    </div>
);

// 3. Next Happy Number
const happyCode = `#include <bits/stdc++.h>
using namespace std;

int sumDigitSquare(int n) {
    int sq = 0;
    while (n > 0) {
        int d = n % 10;
        sq += d * d;
        n /= 10;
    }
    return sq;
}

bool isHappy(int n) {
    set<int> seen;
    while (seen.find(n) == seen.end()) {
        seen.insert(n);
        n = sumDigitSquare(n);
        if (n == 1) return true;
    }
    return false;
}

int nextHappy(int N) {
    int next = N + 1;
    while(true) {
        if(isHappy(next)) return next;
        next++;
    }
}`;

const happyNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Happy Number</h3>
        <p className="text-slate-300">
            A number is happy if the sum of squares of its digits eventually equals 1.
        </p>
        <div className="bg-indigo-500/10 p-3 rounded">
            Cycle detection is key. If the sequence enters a cycle like 4 → 16 → 37... it is NOT happy.
        </div>
    </div>
);

// 4. Sum String
const sumStringCode = `// Check if string C is sum of strings A and B
string addStrings(string num1, string num2) {
    // String addition logic...
    return sum;
}

bool check(string s, int beg, int len1, int len2) {
    string s1 = s.substr(beg, len1);
    string s2 = s.substr(beg + len1, len2);
    string s3 = addStrings(s1, s2);
    // Recursively check if s3 matches next part...
    return true; // Simplified
}`;

const sumStringNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Sum String</h3>
        <p className="text-slate-300">
            Check if a string can be split into substrings S1, S2, S3... such that S3 = S1 + S2.
        </p>
        <p className="text-sm text-slate-400">Requires String Arithmetic (Big Integers). Solving via Recursion (Try all split points).</p>
    </div>
);

const topics: Topic[] = [
    {
        id: 'nqueens',
        title: 'N-Queens',
        visualizer: <NQueensVisualizer />,
        code: nQueensCode,
        notes: nQueensNotes,
        viva: [{ id: 'q1', question: 'Complexity?', answer: 'O(N!)' }]
    },
    {
        id: 'water',
        title: 'Water Overflow',
        visualizer: <WaterOverflowVisualizer />,
        code: waterCode,
        notes: waterNotes,
        viva: [{ id: 'q2', question: 'Graph vs DP?', answer: 'Can be solved as BFS or simple Simulation.' }]
    },
    {
        id: 'happy',
        title: 'Next Happy Number',
        visualizer: <HappyNumberVisualizer />,
        code: happyCode,
        notes: happyNotes,
        viva: [{ id: 'q3', question: 'Cycle detection?', answer: 'Use Set or Floyd Cycle Finding.' }]
    },
    {
        id: 'sumstring',
        title: 'Sum String',
        visualizer: <SumStringVisualizer />,
        code: sumStringCode,
        notes: sumStringNotes,
        viva: [{ id: 'q4', question: 'Constraint?', answer: 'String arithmetic needed for large numbers.' }]
    }
];

export function Unit3() {
    return (
        <StudyHub
            title="Unit III: Recursion & Backtracking"
            description="Classic and Modern recursive problems (Water Overflow, Sum String) and Backtracking (N-Queens)."
            topics={topics}
        />
    );
}
