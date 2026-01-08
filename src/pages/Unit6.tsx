import React from 'react';
import { StudyHub, type Topic } from '../components/StudyHub';
import { SortingVisualizer } from '../visualizers/SortingVisualizer';
import { FreqSortVisualizer } from '../visualizers/FreqSortVisualizer';
import { UnsortedSubarrayVisualizer } from '../visualizers/UnsortedSubarrayVisualizer';
import { DiffKVisualizer } from '../visualizers/DiffKVisualizer';

// --- VISUALIZERS ---
const VisualizerPlaceholder = ({ name }: { name: string }) => (
    <div className="h-[300px] w-full bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center justify-center text-slate-400 font-mono">
        Visualizer for {name}
    </div>
);

// --- CONTENT ---

// 1. Efficient Sorting (Merge/Quick)
const standardSortCode = `// Merge Sort (O(N log N))
void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int L[n1], R[n2];
    for(int i = 0; i < n1; i++) L[i] = arr[l + i];
    for(int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
    
    int i = 0, j = 0, k = l;
    while(i < n1 && j < n2) {
        if(L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    while(i < n1) arr[k++] = L[i++];
    while(j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if(l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

// Quick Sort (O(N log N) avg)
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = (low - 1);
    for (int j = low; j <= high - 1; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return (i + 1);
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`;

// 2. Sort Elements by Frequency
const freqSortCode = `// Sort elements by frequency
// Input:  {2, 5, 2, 8, 5, 6, 8, 8}
// Output: {8, 8, 8, 2, 2, 5, 5, 6}

struct Element {
    int val, count, index;
};

bool comp(Element a, Element b) {
    if (a.count != b.count) return a.count > b.count; // Higher freq first
    return a.index < b.index; // Keep original order (Stable)
}

void sortByFreq(int arr[], int n) {
    unordered_map<int, int> m, idx;
    for(int i=0; i<n; i++) {
        m[arr[i]]++;
        if(idx.find(arr[i]) == idx.end()) idx[arr[i]] = i;
    }
    // Vector of Elements + Sort
}
`;

// 3. Min Length Unsorted Subarray
const subArrayCode = `// Find the Minimum length Unsorted Subarray, sorting which makes the complete array sorted
// 1. Find the first element from left which is greater than the next element (s)
// 2. Find the first element from right which is smaller than the next element (e)
// 3. Find min and max in arr[s..e]
// 4. Expand s and e based on min/max
`;

// 4. Count Distinct Pairs with Difference K
const pairCode = `// Count pairs with difference K
int countPairs(int arr[], int n, int k) {
    int count = 0;
    sort(arr, arr+n); // O(N log N)
    
    int l = 0, r = 0;
    while(r < n) {
        if(arr[r] - arr[l] == k) {
            count++;
            l++; r++;
        }
        else if(arr[r] - arr[l] > k) l++;
        else r++;
    }
    return count;
}`;


const topics: Topic[] = [
    {
        id: 'standard', title: 'O(N log N) Algos',
        visualizer: <SortingVisualizer />, code: standardSortCode,
        notes: <div>comparison of Quick Sort vs Merge Sort.</div>,
        viva: [{ id: 's1', question: 'Worst case Quick Sort?', answer: 'O(N^2) when sorted.' }]
    },
    {
        id: 'freq', title: 'Sort by Frequency',
        visualizer: <FreqSortVisualizer />, code: freqSortCode,
        notes: <div>Use Hash Map to store counts. Then custom comparator sort.</div>,
        viva: [{ id: 'f1', question: 'Stable sort needed?', answer: 'Yes, to maintain original order of same-frequency elements.' }]
    },
    {
        id: 'subarray', title: 'Min Unsorted Subarray',
        visualizer: <UnsortedSubarrayVisualizer />, code: subArrayCode,
        notes: <div>Crucial problem. Logic: Scan from left (find first dip), Scan from right (find first rise). Expand.</div>,
        viva: [{ id: 'sub1', question: 'Time Complexity?', answer: 'O(N) - Linear scan.' }]
    },
    {
        id: 'pairs', title: 'Pairs with Diff K',
        visualizer: <DiffKVisualizer />, code: pairCode,
        notes: <div>Use Two Pointer technique after sorting. Or Hash Map O(N).</div>,
        viva: [{ id: 'p1', question: 'Why sort first?', answer: 'To enable Two Pointer approach.' }]
    }
];

export function Unit6() {
    return (
        <StudyHub
            title="Unit VI: Efficient Sorting"
            description="Analysis of O(N log N) algorithms and sorting-based interview problems."
            topics={topics}
        />
    );
}
