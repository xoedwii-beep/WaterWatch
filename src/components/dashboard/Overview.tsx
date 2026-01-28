import { Droplets, Activity, TrendingDown } from 'lucide-react';
import { StatCard } from '../ui/Cards';
import { UsageTrendChart, SupplyVsDemandChart } from './UsageCharts';
import { WaterQualityDashboard } from '../quality/WaterQuality';

export const Overview = () => {
    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/10 pb-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/10">Network Hub</div>
                        <div className="w-1.5 h-1.5 bg-status-normal rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Global Status: Optimal</span>
                    </div>
                    <h3 className="text-5xl font-black font-display tracking-tighter leading-none">Regional Overview</h3>
                    <p className="text-foreground/40 text-sm font-medium italic max-w-xl">
                        Holistic monitoring of resource consumption and infrastructure health.
                    </p>
                </div>

                <div className="shrink-0 flex gap-4">
                    <div className="px-6 py-4 bg-card border border-border rounded-[2rem] flex items-center gap-5 shadow-sm">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                            <Droplets size={24} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.2em]">Usage Index</span>
                            <div className="flex items-center gap-2">
                                <span className="text-xl font-black">94.2</span>
                                <span className="text-[10px] font-black text-status-normal flex items-center gap-0.5">
                                    <TrendingDown size={12} />
                                    5.2%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="dashboard-grid">
                <StatCard
                    label="Supply Availability"
                    value="94%"
                    subValue="Total source capacity"
                    icon={Droplets}
                    status="Normal"
                />
                <StatCard
                    label="Average Water Quality"
                    value="88/100"
                    subValue="Safe (WQI)"
                    icon={Activity}
                />
                <StatCard
                    label="System Health"
                    value="Stable"
                    subValue="2 active alerts"
                    icon={Activity}
                    status="Normal"
                />
                <StatCard
                    label="Conservation Goal"
                    value="82%"
                    subValue="Target: 85%"
                    icon={Droplets}
                    trend={{ value: 5.2, isUp: false }}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                    <div className="flex items-center justify-between mb-8">
                        <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                            <Activity size={24} className="text-primary" />
                            Consumption Trend
                        </h4>
                        <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Last 7 Months</span>
                    </div>
                    <div className="h-[400px]">
                        <UsageTrendChart />
                    </div>
                </div>
                <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                    <div className="flex items-center justify-between mb-8">
                        <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                            <Activity size={24} className="text-secondary" />
                            Supply vs Demand
                        </h4>
                        <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Volume in m³</span>
                    </div>
                    <div className="h-[400px]">
                        <SupplyVsDemandChart />
                    </div>
                </div>
            </div>

            <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                <WaterQualityDashboard />
            </div>
        </div>
    );
};
