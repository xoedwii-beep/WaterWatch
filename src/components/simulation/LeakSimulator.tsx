import { useState, useEffect } from 'react';
import { ShieldCheck, Activity, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LeakSimulator = () => {
    const [isSimulating, setIsSimulating] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [scanStep, setScanStep] = useState('');

    useEffect(() => {
        let interval: any;
        if (isSimulating) {
            setScanProgress(0);
            setScanStep('Initializing Acoustic Sensors...');
            interval = setInterval(() => {
                setScanProgress(prev => {
                    if (prev >= 100) {
                        setIsSimulating(false);
                        setScanStep('Analysis Complete');
                        return 100;
                    }
                    if (prev === 20) setScanStep('Analyzing Pressure Deltas...');
                    if (prev === 50) setScanStep('Correlating Flow Patterns...');
                    if (prev === 80) setScanStep('Finalizing AI Inference...');
                    return prev + 1;
                });
            }, 60);
        }
        return () => clearInterval(interval);
    }, [isSimulating]);

    return (
        <div className="flex flex-col h-full space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <h3 className="text-2xl font-black font-display tracking-tight flex items-center gap-2">
                        <ShieldCheck size={28} className="text-secondary" />
                        Leak Analysis AI
                    </h3>
                    <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest mt-1">Satellite Correlated</p>
                </div>
                <button
                    onClick={() => setIsSimulating(true)}
                    disabled={isSimulating}
                    className={`px-8 py-3 rounded-2xl text-xs font-black tracking-widest transition-all duration-500 uppercase ${isSimulating
                        ? 'bg-foreground/5 text-foreground/20 cursor-not-allowed'
                        : 'bg-secondary text-white shadow-xl shadow-secondary/40 hover:scale-105 active:scale-95 hover:shadow-secondary/60'
                        }`}
                >
                    {isSimulating ? 'ANALYZING...' : 'RUN SCAN'}
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center gap-10 py-4">
                <div className="relative w-48 h-48 flex items-center justify-center">
                    {/* Radar Circles */}
                    <div className="absolute inset-0 border-[1px] border-secondary/10 rounded-full" />
                    <div className="absolute inset-6 border-[1px] border-secondary/10 rounded-full" />
                    <div className="absolute inset-12 border-[1px] border-secondary/10 rounded-full" />

                    {isSimulating && (
                        <>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                                className="absolute inset-0 border-t-2 border-secondary rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]"
                            />
                            <motion.div
                                initial={{ scale: 0, opacity: 0.5 }}
                                animate={{ scale: 1.5, opacity: 0 }}
                                transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                                className="absolute inset-0 bg-secondary/20 rounded-full"
                            />
                        </>
                    )}

                    <div className="z-10 flex flex-col items-center">
                        <div className="relative">
                            <Activity size={48} className={isSimulating ? "text-secondary animate-pulse" : "text-foreground/10"} />
                            {isSimulating && (
                                <motion.div
                                    className="absolute -top-2 -right-2"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                >
                                    <Search size={20} className="text-secondary opacity-50" />
                                </motion.div>
                            )}
                        </div>
                        <div className="mt-4 flex flex-col items-center">
                            <span className="text-3xl font-black font-display text-secondary tracking-tighter">
                                {isSimulating ? `${scanProgress}%` : '00'}
                            </span>
                            <span className="text-[9px] font-black text-foreground/30 uppercase tracking-[0.3em]">
                                {isSimulating ? 'Active' : 'Standby'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-full space-y-5">
                    <div className="flex justify-between items-end">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-foreground/20 uppercase tracking-widest mb-1">Current Task</span>
                            <span className="text-xs font-bold text-foreground/60 h-4 transition-all">
                                {isSimulating ? scanStep : (scanProgress === 100 ? 'Analysis Complete' : 'System Ready for Injection')}
                            </span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] font-black text-foreground/20 uppercase tracking-widest mb-1">Accuracy</span>
                            <span className="text-xs font-black text-secondary">99.4%</span>
                        </div>
                    </div>
                    <div className="h-2 bg-foreground/5 rounded-full overflow-hidden p-[1px] border border-foreground/5">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: isSimulating ? `${scanProgress}%` : (scanProgress === 100 ? '100%' : '0%') }}
                            className="h-full bg-gradient-to-r from-secondary/50 via-secondary to-primary rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                        />
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {!isSimulating && scanProgress === 100 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="p-5 rounded-3xl bg-status-normal/5 border border-status-normal/10 flex gap-4 items-center shadow-lg shadow-status-normal/5"
                    >
                        <div className="p-2 bg-status-normal/10 rounded-xl">
                            <ShieldCheck size={20} className="text-status-normal" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-status-normal/60 uppercase tracking-widest">Health Verdict</span>
                            <span className="text-sm font-black text-status-normal">No major anomalies detected. System integrity at 100%.</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
