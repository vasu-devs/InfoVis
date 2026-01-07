import React from 'react';
import { StudyHub, type Topic } from '../components/StudyHub';
import { KnapsackVisualizer } from '../visualizers/KnapsackVisualizer';
import { LCSVisualizer } from '../visualizers/LCSVisualizer';
import { EditDistanceVisualizer } from '../visualizers/EditDistanceVisualizer';
import { LISVisualizer } from '../visualizers/LISVisualizer';
import { BinomialVisualizer } from '../visualizers/BinomialVisualizer';
import { BoxStackingVisualizer } from '../visualizers/BoxStackingVisualizer';
import { PartitionVisualizer } from '../visualizers/PartitionVisualizer';

// --- PLACEHOLDERS --
const VisualizerPlaceholder = ({ name }: { name: string }) => (
    <div className="h-[300px] w-full bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center justify-center text-slate-400 font-mono">
        Visualizer for {name}
    </div>
);



// --- CONTENT ---

// 1. 0/1 Knapsack
const codes = {
    knapsack: `// Standard 0/1 Knapsack DP
int knapsack(int W, int wt[], int val[], int n) {
   int i, w;
   int K[n+1][W+1];
   for (i = 0; i <= n; i++) {
       for (w = 0; w <= W; w++) {
           if (i==0 || w==0) K[i][w] = 0;
           else if (wt[i-1] <= w)
                 K[i][w] = max(val[i-1] + K[i-1][w-wt[i-1]],  K[i-1][w]);
           else
                 K[i][w] = K[i-1][w];
       }
   }
   return K[n][W];
}`,
    lcs: `// Longest Common Subsequence
int lcs( char *X, char *Y, int m, int n ) {
   int L[m+1][n+1];
   for (int i=0; i<=m; i++) {
     for (int j=0; j<=n; j++) {
       if (i == 0 || j == 0) L[i][j] = 0;
       else if (X[i-1] == Y[j-1]) L[i][j] = L[i-1][j-1] + 1;
       else L[i][j] = max(L[i-1][j], L[i][j-1]);
     }
   }
   return L[m][n];
}`,
    lis: `// Longest Increasing Subsequence (O(N^2))
int lis( int arr[], int n ) {
    int lis[n];
    lis[0] = 1;
    for (int i = 1; i < n; i++) {
        lis[i] = 1;
        for (int j = 0; j < i; j++)
            if (arr[i] > arr[j] && lis[i] < lis[j] + 1)
                lis[i] = lis[j] + 1;
    }
    return *max_element(lis, lis+n);
}`,
    editDist: `// Edit Distance (Min operations to convert str1 to str2)
int editDist(string str1, string str2, int m, int n) {
    int dp[m+1][n+1];
    for (int i=0; i<=m; i++) {
        for (int j=0; j<=n; j++) {
            if (i==0) dp[i][j] = j; // Insert j chars
            else if (j==0) dp[i][j] = i; // Remove i chars
            else if (str1[i-1] == str2[j-1]) dp[i][j] = dp[i-1][j-1];
            else dp[i][j] = 1 + min({dp[i][j-1], dp[i-1][j], dp[i-1][j-1]});
        }
    }
    return dp[m][n];
}`,
    boxStack: `// Box Stacking - Generate 3 rotations for each box, sort by base area, then LIS
struct Box { int h, w, d; };
// Logic involved...
// 1. Generate 3 instances: {h,w,d}, {w,h,d}, {d,w,h} (ensure w<d)
// 2. Sort by w*d descending
// 3. Apply LIS based on dimensions
`,
    binomial: `// Binomial Coefficient C(n, k)
int C(int n, int k) {
    int C[n+1][k+1];
    for (int i=0; i<=n; i++) {
        for (int j=0; j<=min(i, k); j++) {
            if (j==0 || j==i) C[i][j] = 1;
            else C[i][j] = C[i-1][j-1] + C[i-1][j];
        }
    }
    return C[n][k];
}`
};


const topics: Topic[] = [
    {
        id: 'knapsack', title: '0/1 Knapsack',
        visualizer: <KnapsackVisualizer />, code: codes.knapsack,
        notes: <div>Select items to max value &lt;= Capacity. Time: O(nW).</div>,
        viva: [{ id: 'k1', question: 'NP Complete?', answer: 'Yes, pseudo-polynomial.' }]
    },
    {
        id: 'lcs', title: 'LCS (Subsequence)',
        visualizer: <LCSVisualizer />, code: codes.lcs,
        notes: <div>Find longest sequence present in both strings (order matters, continuity doesn't).</div>,
        viva: [{ id: 'l1', question: 'Diff vs Substring?', answer: 'Substring must be continuous.' }]
    },
    {
        id: 'lis', title: 'LIS (Increasing)',
        visualizer: <LISVisualizer />, code: codes.lis,
        notes: <div>Find length of longest strictly increasing subsequence. Can be O(N log N) with Binary Search.</div>,
        viva: [{ id: 'li1', question: 'O(N log N) approach?', answer: 'Use Patience Sorting / Binary Search.' }]
    },
    {
        id: 'edit', title: 'Edit Distance',
        visualizer: <EditDistanceVisualizer />, code: codes.editDist,
        notes: <div>Min ops (Insert, Remove, Replace) to convert S1 to S2. Used in spell checkers.</div>,
        viva: [{ id: 'e1', question: 'What is Levenshtein Distance?', answer: 'Same as Edit Distance.' }]
    },
    {
        id: 'box', title: 'Box Stacking',
        visualizer: <BoxStackingVisualizer />, code: codes.boxStack,
        notes: <div>Variation of LIS. Box A can go on Box B if width(A) &lt; width(B) and depth(A) &lt; depth(B).</div>,
        viva: [{ id: 'b1', question: 'Trick?', answer: 'Generate 3 rotations for every box.' }]
    },
    {
        id: 'binomial', title: 'Binomial Coeff',
        visualizer: <BinomialVisualizer />, code: codes.binomial,
        notes: <div>Computes nCk. Same as Pascal Triangle. C(n,k) = C(n-1, k-1) + C(n-1, k).</div>,
        viva: [{ id: 'bc1', question: 'Space Optimization?', answer: 'Use 1D array since we only need prev row.' }]
    },
    {
        id: 'partition', title: 'Balanced Partition',
        visualizer: <PartitionVisualizer />, code: codes.knapsack,
        notes: <div>Partition set into two subsets with equal sum. Same as Subset Sum.</div>,
        viva: [{ id: 'p1', question: 'Reduction?', answer: 'Reduce to 0/1 Knapsack with Capacity = Sum/2.' }]
    }
];

export function Unit5() {
    return (
        <StudyHub
            title="Unit V: Advanced DP"
            description="The most important unit. Covers variations of Knapsack, LCS, LIS, and Matrix DP."
            topics={topics}
        />
    );
}
