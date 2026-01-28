import { BarChart3, TrendingUp, Zap, PieChart, Activity } from 'lucide-react';
import { UsageTrendChart, SupplyVsDemandChart } from './UsageCharts';

export const AnalyticsView = () => {
    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/10 pb-8">
                <div className="space-y-2">
                    <h3 className="text-4xl font-black font-display tracking-tight flex items-center gap-4">
                        <BarChart3 size={40} className="text-primary" />
                        Strategic Insights
                    </h3>
                    <p className="text-foreground/40 text-sm font-medium italic max-w-lg">
                        Comparative demand forecasting and multi-dimensional usage analytics.
                    </p>
                </div>
                <div className="shrink-0">
                    <div className="px-6 py-3 bg-card border border-border rounded-2xl flex items-center gap-4 shadow-sm hover:border-primary/30 transition-colors">
                        <div className="flex flex-col">
                            <span className="text-[9px] font-black text-foreground/30 uppercase tracking-widest">Data Quality Index</span>
                            <span className="text-sm font-black text-status-normal">99.8% Optimized</span>
                        </div>
                        <div className="p-2 bg-status-normal/10 rounded-xl text-status-normal">
                            <Activity size={20} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
                <div className="xl:col-span-2 card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex flex-col">
                            <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                                <TrendingUp size={24} className="text-primary" />
                                Demand Projection
                            </h4>
                            <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] mt-1">Q3/Q4 Forecasting</p>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_12px_rgba(14,165,233,0.5)] animate-pulse" />
                        </div>
                    </div>
                    <UsageTrendChart />
                </div>

                <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-gradient-to-b from-card to-background border-border flex flex-col h-full">
                    <div className="mb-10">
                        <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                            <PieChart size={24} className="text-secondary" />
                            Sector Distribution
                        </h4>
                        <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] mt-1">Resource allocation</p>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-foreground/5 rounded-[2rem] border border-dashed border-foreground/10 group mb-10">
                        <div className="relative">
                            <PieChart size={84} className="text-foreground/5 group-hover:scale-110 transition-transform duration-500 group-hover:text-secondary/20" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Activity size={32} className="text-foreground/10 group-hover:text-secondary group-hover:animate-pulse transition-colors" />
                            </div>
                        </div>
                        <span className="mt-8 text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em] text-center">Telemetry Visualizer</span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 mt-auto">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-primary/5 border border-primary/10">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-primary rounded-full" />
                                <span className="text-xs font-black text-foreground/40 uppercase tracking-tighter">Residential</span>
                            </div>
                            <span className="font-black text-primary">64%</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/5 border border-secondary/10">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-secondary rounded-full" />
                                <span className="text-xs font-black text-foreground/40 uppercase tracking-tighter">Industrial</span>
                            </div>
                            <span className="font-black text-secondary">22%</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 border-white/20">
                    <div className="mb-10">
                        <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                            <Zap size={24} className="text-status-low" />
                            Capacity Overhead
                        </h4>
                        <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] mt-1">Supply vs Demand Ratio</p>
                    </div>
                    <SupplyVsDemandChart />
                </div>
                <div className="card bg-primary text-white border-none shadow-2xl p-12 rounded-[3rem] relative overflow-hidden flex flex-col justify-center min-h-[500px]">
                    <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-white/10 rounded-full blur-3xl opacity-50" />
                    <div className="absolute -left-10 -top-10 w-64 h-64 bg-primary-dark/30 rounded-full blur-2xl opacity-40" />

                    <div className="relative z-10">
                        <h4 className="text-5xl font-black font-display tracking-tighter mb-8 leading-none">Performance Report</h4>
                        <p className="text-white/80 text-xl font-medium leading-relaxed mb-12 max-w-sm">
                            System performance has exceeded KPIs for the 4th consecutive month. Conservation efforts in the <span className="text-white font-black border-b-4 border-secondary/50">North District</span> led to 12% surplus.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 hover:bg-white/20 transition-colors">
                                <span className="block text-[10px] uppercase font-black tracking-widest opacity-60 mb-2">Efficiency Rating</span>
                                <span className="text-5xl font-black font-display tracking-tighter">A+</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 hover:bg-white/20 transition-colors">
                                <span className="block text-[10px] uppercase font-black tracking-widest opacity-60 mb-2">Supply Surplus</span>
                                <span className="text-5xl font-black font-display tracking-tighter">12%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
