import { AlertTriangle, Activity } from 'lucide-react';
import { LeakSimulator } from '../simulation/LeakSimulator';

export const LeaksView = () => {
    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/10 pb-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-[10px] font-black uppercase tracking-widest border border-accent/10">Anomaly Detection</div>
                        <div className="w-1.5 h-1.5 bg-status-critical rounded-full animate-ping shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Active Scan: Enabled</span>
                    </div>
                    <h3 className="text-5xl font-black font-display tracking-tighter leading-none">Acoustic Analysis</h3>
                    <p className="text-foreground/40 text-sm font-medium italic max-w-xl">
                        AI-powered leak identification and infrastructure vulnerability screening.
                    </p>
                </div>

                <div className="shrink-0 flex items-center gap-4 px-6 py-4 bg-status-critical/5 border border-status-critical/10 rounded-[2rem]">
                    <div className="p-2 bg-status-critical/10 rounded-xl text-status-critical">
                        <Activity size={24} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em]">Risk Factor</span>
                        <span className="text-xl font-black text-status-critical leading-tight">Low Probability</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
                <div className="xl:col-span-2 card shadow-2xl p-0 rounded-[3rem] bg-slate-950 border-white/5 overflow-hidden flex flex-col justify-center min-h-[600px] group relative">
                    <div className="absolute top-8 left-8 z-20">
                        <h4 className="text-white text-2xl font-black font-display tracking-tight flex items-center gap-3">
                            <div className="w-1 h-8 bg-primary rounded-full group-hover:h-12 transition-all duration-500 shadow-[0_0_12px_rgba(14,165,233,0.5)]" />
                            Sensor Mesh AI
                        </h4>
                        <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Active Telemetry Stream</p>
                    </div>
                    <LeakSimulator />
                </div>

                <div className="space-y-12">
                    <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                        <h4 className="text-2xl font-black font-display tracking-tight mb-8 flex items-center gap-4">
                            <AlertTriangle size={24} className="text-status-low" />
                            Incident Report
                        </h4>
                        <div className="space-y-6">
                            <div className="p-6 bg-foreground/5 rounded-3xl border border-border border-dashed hover:border-primary/30 transition-colors">
                                <span className="text-[10px] font-black text-foreground/30 uppercase tracking-widest mb-2 block">Detected Anomalies</span>
                                <p className="text-sm font-bold text-foreground/60 leading-relaxed italic">
                                    "Pressure delta of 0.8 bar observed in Sector 42B. Inconsistency suggests potential minor corrosion or valve wear."
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-5 bg-card border border-border rounded-2xl shadow-sm">
                                    <span className="text-[9px] font-black text-foreground/30 uppercase block mb-1">Confidence</span>
                                    <span className="font-black text-xl text-primary">82%</span>
                                </div>
                                <div className="p-5 bg-card border border-border rounded-2xl shadow-sm">
                                    <span className="text-[9px] font-black text-foreground/30 uppercase block mb-1">Impact</span>
                                    <span className="font-black text-xl text-status-normal">Low</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-primary text-white border-none relative overflow-hidden group min-h-[250px] flex flex-col justify-center">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        <h4 className="text-2xl font-black font-display tracking-tight mb-4 relative z-10">Preventative Maintenance</h4>
                        <p className="text-white/70 text-sm font-medium leading-relaxed mb-8 relative z-10">
                            Our AI suggests scheduling a visual inspection for the North Distribution Hub within the next 14 days.
                        </p>
                        <button className="w-full py-4 bg-white text-primary rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all relative z-10">
                            Schedule Audit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
