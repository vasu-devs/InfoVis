import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Brain, Activity, Layers, SortAsc, Binary } from 'lucide-react';
import clsx from 'clsx';

const units = [
    { path: '/', label: 'Overview', icon: BookOpen },
    { path: '/unit-1', label: 'I: Analysis', icon: Activity },
    { path: '/unit-2', label: 'II: Primality', icon: Binary },
    { path: '/unit-3', label: 'III: Recursion', icon: Layers },
    { path: '/unit-4', label: 'IV: Basic DP', icon: Brain },
    { path: '/unit-5', label: 'V: DP Problems', icon: Brain },
    { path: '/unit-6', label: 'VI: Sorting', icon: SortAsc },
];

export function Sidebar() {
    return (
        <div className="w-64 h-screen flex flex-col fixed left-0 top-0 border-r border-black bg-white z-50">
            <div className="p-6 border-b border-black">
                <h1 className="text-2xl font-bold text-black tracking-tighter uppercase">
                    InfoVis
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-black mt-1 font-mono">CSE330: Competitive Coding</p>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {units.map((unit) => (
                    <NavLink
                        key={unit.path}
                        to={unit.path}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 group border-l-2',
                                isActive
                                    ? 'bg-zinc-100 text-black border-black border-y border-r'
                                    : 'text-zinc-500 hover:text-black hover:bg-zinc-50 border-transparent hover:border-zinc-200'
                            )
                        }
                    >
                        <unit.icon size={18} className={clsx("transition-transform group-hover:scale-105 duration-300", { "text-black": true })} />
                        {unit.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-black bg-white">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-black flex items-center justify-center font-bold text-xs text-white">
                        VS
                    </div>
                    <div>
                        <p className="text-xs font-bold text-black uppercase">System Online</p>
                        <p className="text-[10px] text-zinc-500 font-mono">v2.0.0 [MONO]</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
