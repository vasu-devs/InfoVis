import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, BookOpen, HelpCircle, MonitorPlay, Copy, Check } from 'lucide-react';
import clsx from 'clsx';

type Tab = 'visualizer' | 'code' | 'notes' | 'viva';

interface VivaQuestion {
    id: string;
    question: string;
    answer: string;
}

export interface Topic {
    id: string;
    title: string;
    visualizer: React.ReactNode;
    code: string;
    notes: React.ReactNode;
    viva: VivaQuestion[];
}

interface StudyHubProps {
    title: string;
    description: string;
    topics?: Topic[]; // New prop for multi-topic units
    visualizer?: React.ReactNode; // Optional now
    code?: string; // Optional now
    notes?: React.ReactNode; // Optional now
    viva?: VivaQuestion[]; // Optional now
}

export function StudyHub({ title, description, topics, visualizer, code, notes, viva }: StudyHubProps) {
    const [activeTab, setActiveTab] = useState<Tab>('visualizer');
    const [activeTopicId, setActiveTopicId] = useState<string>(topics?.[0]?.id || '');
    const [copied, setCopied] = useState(false);

    // Determine current content based on active topic or fallback to props
    const currentTopic = topics?.find(t => t.id === activeTopicId);
    const currentVisualizer = currentTopic ? currentTopic.visualizer : visualizer;
    const currentCode = currentTopic ? currentTopic.code : code;
    const currentNotes = currentTopic ? currentTopic.notes : notes;
    const currentViva = currentTopic ? currentTopic.viva : viva;

    const copyCode = () => {
        if (currentCode) {
            navigator.clipboard.writeText(currentCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const tabs: { id: Tab; label: string; icon: React.FC<any> }[] = [
        { id: 'visualizer', label: 'Visualizer', icon: MonitorPlay },
        { id: 'code', label: 'C++ Code', icon: Code },
        { id: 'notes', label: 'Revision Notes', icon: BookOpen },
        { id: 'viva', label: 'Viva Q&A', icon: HelpCircle },
    ];

    return (
        <div className="space-y-6 font-mono">
            {/* Header */}
            <div className="bg-white border-2 border-black p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h1 className="text-3xl font-bold text-black mb-2 tracking-tighter uppercase">
                    {title}
                </h1>
                <p className="text-zinc-600 max-w-3xl leading-relaxed font-sans">
                    {description}
                </p>

                {/* Topic Selector */}
                {topics && topics.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                        {topics.map(topic => (
                            <button
                                key={topic.id}
                                onClick={() => setActiveTopicId(topic.id)}
                                className={clsx(
                                    "px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all border-2",
                                    activeTopicId === topic.id
                                        ? "bg-black text-white border-black"
                                        : "bg-white text-black border-black hover:bg-zinc-100"
                                )}
                            >
                                {topic.title}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b-2 border-black pb-0">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={clsx(
                            'flex items-center gap-2 px-6 py-3 font-bold uppercase tracking-wider transition-all relative top-[2px] border-t-2 border-x-2',
                            activeTab === tab.id
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-zinc-500 border-transparent hover:border-zinc-300'
                        )}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="min-h-[500px] border-2 border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <AnimatePresence mode="wait">
                    {activeTab === 'visualizer' && (
                        <motion.div
                            key={`visualizer-${activeTopicId}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {currentVisualizer}
                        </motion.div>
                    )}

                    {activeTab === 'code' && (
                        <motion.div
                            key={`code-${activeTopicId}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="relative"
                        >
                            <div className="absolute right-4 top-4 z-10">
                                <button
                                    onClick={copyCode}
                                    className="p-2 bg-white border-2 border-black text-black hover:bg-zinc-100 transition-colors shadow-sm"
                                >
                                    {copied ? <Check size={18} /> : <Copy size={18} />}
                                </button>
                            </div>
                            <pre className="p-6 bg-zinc-50 border-2 border-black overflow-x-auto text-sm font-mono leading-relaxed text-black">
                                <code>{currentCode || '// No code available'}</code>
                            </pre>
                        </motion.div>
                    )}

                    {activeTab === 'notes' && (
                        <motion.div
                            key={`notes-${activeTopicId}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="prose prose-zinc max-w-none prose-headings:font-bold prose-headings:uppercase prose-p:font-sans"
                        >
                            {currentNotes}
                        </motion.div>
                    )}

                    {activeTab === 'viva' && (
                        <motion.div
                            key={`viva-${activeTopicId}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid gap-4"
                        >
                            {currentViva?.map((q, idx) => (
                                <details
                                    key={q.id}
                                    className="group bg-white border-2 border-black cursor-pointer"
                                >
                                    <summary className="flex items-center justify-between p-6 font-bold text-black list-none select-none hover:bg-zinc-50">
                                        <span className="flex items-center gap-3">
                                            <span className="flex items-center justify-center w-8 h-8 bg-black text-white text-sm font-bold">
                                                {idx + 1}
                                            </span>
                                            {q.question}
                                        </span>
                                        <span className="transition-transform group-open:rotate-180">
                                            ▼
                                        </span>
                                    </summary>
                                    <div className="px-6 pb-6 pt-4 text-zinc-800 leading-relaxed border-t-2 border-black font-sans">
                                        {q.answer}
                                    </div>
                                </details>
                            )) || <div className="text-zinc-500 italic">No viva questions available.</div>}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
