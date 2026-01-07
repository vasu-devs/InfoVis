import React from 'react';
import { StudyHub, type Topic } from '../components/StudyHub';
import { SieveVisualizer } from '../visualizers/SieveVisualizer';

// --- VISUALIZERS / PLACEHOLDERS ---
const CodeBlock = ({ code }: { code: string }) => (
    <div className="bg-slate-900 p-4 rounded-lg font-mono text-sm text-indigo-300 whitespace-pre-wrap">
        {code}
    </div>
);

// --- CONTENT DATA ---

// 1. Sieve of Eratosthenes
const sieveCode = `#include <iostream>
#include <vector>
using namespace std;

void sieveOfEratosthenes(int n) {
    vector<bool> prime(n + 1, true);
    for (int p = 2; p * p <= n; p++) {
        if (prime[p] == true) {
            for (int i = p * p; i <= n; i += p)
                prime[i] = false;
        }
    }
    for (int p = 2; p <= n; p++)
        if (prime[p]) cout << p << " ";
}`;

const sieveNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Sieve of Eratosthenes</h3>
        <ul className="list-disc pl-5 space-y-2 text-slate-300">
            <li><strong>Time Complexity:</strong> O(N log(log N))</li>
            <li><strong>Space Complexity:</strong> O(N)</li>
            <li>Efficient for generating primes up to 10^7.</li>
        </ul>
    </div>
);

// 2. Mansi and Her Series (Hypothetical Problem Description based on typical CP patterns)
// Usually "Mansi and series" refers to a pattern finding or prime-related series in university contest archives.
// Assuming it's a "Next Prime" or "Prime Generating" series problem.
const mansiCode = `#include <iostream>
using namespace std;

// Problem: Find the Nth term of the series: 2, 3, 5, 7, 11... (Primes)
// Or a specific variation. Here is Nth Prime Logic.

bool isPrime(int n) {
    if (n <= 1) return false;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}

int mansiSeries(int n) {
    int count = 0, num = 2;
    while (count < n) {
        if (isPrime(num)) {
            count++;
        }
        num++;
    }
    return num - 1;
}

int main() {
    int n;
    cin >> n;
    cout << mansiSeries(n) << endl;
    return 0;
}`;

const mansiNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Mansi and her Series</h3>
        <p className="text-slate-300">
            This typically refers to a problem sequence involving prime numbers or specific number theory patterns.
            Common variations include finding the Nth prime, or primes satisfying a specific modulo condition.
        </p>
        <div className="bg-slate-800 p-4 rounded-lg">
            <h4 className="text-indigo-400 font-bold">Key Pattern</h4>
            <p className="text-sm text-slate-400">Often involves pre-computing primes using Sieve and then answering queries in O(1).</p>
        </div>
    </div>
);

// 3. Sieve of Atkins (Advanced)
const atkinsCode = `#include <iostream>
#include <vector>
using namespace std;

void SieveOfAtkin(int limit) {
    if (limit > 2) cout << 2 << " ";
    if (limit > 3) cout << 3 << " ";
 
    vector<bool> sieve(limit + 1, false);
 
    for (int x = 1; x * x < limit; x++) {
        for (int y = 1; y * y < limit; y++) {
            int n = (4 * x * x) + (y * y);
            if (n <= limit && (n % 12 == 1 || n % 12 == 5))
                sieve[n] = sieve[n] ^ true;
 
            n = (3 * x * x) + (y * y);
            if (n <= limit && n % 12 == 7)
                sieve[n] = sieve[n] ^ true;
 
            n = (3 * x * x) - (y * y);
            if (x > y && n <= limit && n % 12 == 11)
                sieve[n] = sieve[n] ^ true;
        }
    }
 
    for (int r = 5; r * r < limit; r++) {
        if (sieve[r]) {
            for (int i = r * r; i < limit; i += r * r)
                sieve[i] = false;
        }
    }
 
    for (int a = 5; a < limit; a++)
        if (sieve[a])
            cout << a << " ";
}`;

const atkinsNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Sieve of Atkin</h3>
        <p className="text-slate-300">
            A modern algorithm (developed in 2003) that is theoretically optimized than Sieve of Eratosthenes.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-slate-300">
            <li><strong>Time Complexity:</strong> O(N / log log N)</li>
            <li>Based on quadratic forms like <code className="text-pink-400">4x² + y²</code>.</li>
        </ul>
    </div>
);

// 4. Fermat's Method
const fermatCode = `#include <iostream>
#include <cmath>
using namespace std;

// Modular Exponentiation: (a^b) % m
long long power(long long a, long long b, long long m) {
    long long res = 1;
    a %= m;
    while (b > 0) {
        if (b & 1) res = (res * a) % m;
        a = (a * a) % m;
        b >>= 1;
    }
    return res;
}

bool isPrimeFermat(int n, int k=3) {
    if (n <= 1 || n == 4) return false;
    if (n <= 3) return true;
    
    while (k > 0) {
        // Pick a random number in [2..n-2]
        int a = 2 + rand() % (n - 4);
        
        // Fermat's Little Theorem: a^(n-1) ≡ 1 (mod n)
        if (power(a, n - 1, n) != 1)
            return false;
        k--;
    }
    return true;
}`;

const fermatNotes = (
    <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Fermat’s Primality Test</h3>
        <p className="text-slate-300">A probabilistic test to determine whether a number is a probable prime.</p>
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg">
            <h4 className="text-red-400 font-bold">Carmichael Numbers</h4>
            <p className="text-sm text-red-200/70">
                Fermat's test fails for Carmichael numbers (composites that satisfy the modular condition for all 'a' coprime to n), e.g., 561.
            </p>
        </div>
    </div>
);

const topics: Topic[] = [
    {
        id: 'sieve',
        title: 'Sieve of Eratosthenes',
        visualizer: <SieveVisualizer />,
        code: sieveCode,
        notes: sieveNotes,
        viva: [
            { id: 'q1', question: 'Time Complexity?', answer: 'O(N log log N)' },
            { id: 'q2', question: 'Max value of N?', answer: 'Around 10^7 due to memory O(N).' }
        ]
    },
    {
        id: 'mansi',
        title: 'Mansi & Her Series',
        visualizer: <div className="p-8 text-center text-slate-400 border border-slate-700 rounded-xl bg-slate-900">Pattern: Nth Term Analysis provided in Code</div>,
        code: mansiCode,
        notes: mansiNotes,
        viva: [
            { id: 'qm1', question: 'Pattern approach?', answer: 'Pre-compute primes then index them.' }
        ]
    },
    {
        id: 'atkin',
        title: 'Sieve of Atkin',
        visualizer: <div className="p-8 text-center text-slate-400 border border-slate-700 rounded-xl bg-slate-900">Advanced Sieve Logic Visualization Not Available</div>,
        code: atkinsCode,
        notes: atkinsNotes,
        viva: [
            { id: 'qa1', question: 'Optimality?', answer: 'Theoretical O(N) but complex to implement.' }
        ]
    },
    {
        id: 'fermat',
        title: 'Fermat Method',
        visualizer: <div className="p-8 text-center text-slate-400 border border-slate-700 rounded-xl bg-slate-900">Probabilistic Test Logic</div>,
        code: fermatCode,
        notes: fermatNotes,
        viva: [
            { id: 'qf1', question: 'Is it deterministic?', answer: 'No, it is probabilistic.' },
            { id: 'qf2', question: 'Carmichael failure?', answer: 'Yes, fails for 561, 1105, etc.' }
        ]
    }
];

export function Unit2() {
    return (
        <StudyHub
            title="Unit II: Primality Testing"
            description="Comprehensive guide to Primality Testing algorithms from basic Sieves to probabilistic methods."
            topics={topics}
        />
    );
}
