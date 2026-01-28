import { Trophy, Heart, Lightbulb, Star, Shield, ArrowUpRight, Award, Flame } from 'lucide-react';
import { MOCK_AREAS } from '../../data/mockData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const CommunityView = () => {
    // Sort areas by conservation score for the leaderboard
    const rankedAreas = [...MOCK_AREAS].sort((a, b) => b.conservationScore - a.conservationScore);
    const topThree = rankedAreas.slice(0, 3);
    const others = rankedAreas.slice(3);

    const conservationTips = [
        {
            icon: Heart,
            title: "Smart irrigation",
            desc: "Water your garden during early morning or late evening to reduce evaporation loss.",
            impact: "High Impact"
        },
        {
            icon: Lightbulb,
            title: "Leak detection",
            desc: "A small drip can waste 20 gallons of water per day. Check your faucets regularly.",
            impact: "Medium Impact"
        },
        {
            icon: Shield,
            title: "Full loads only",
            desc: "Only run your dishwasher and washing machine when they are completely full.",
            impact: "High Impact"
        }
    ];

    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/10 pb-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 bg-rose-500/10 text-rose-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-rose-500/10">Community Hub</div>
                        <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Active Members: 12.4k</span>
                    </div>
                    <h3 className="text-5xl font-black font-display tracking-tighter leading-none">Conservation Unity</h3>
                    <p className="text-foreground/40 text-sm font-medium italic max-w-xl">
                        Celebrating regional milestones and driving collective resource preservation.
                    </p>
                </div>

                <div className="shrink-0 flex items-center gap-4 px-6 py-4 bg-amber-500/5 border border-amber-500/10 rounded-[2rem]">
                    <Trophy size={24} className="text-amber-500" />
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em]">Global Goal</span>
                        <span className="text-xl font-black text-amber-500 leading-tight">Silver Tier Reached</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
                {/* Leaderboard Section */}
                <div className="xl:col-span-2 space-y-8">
                    <div className="flex items-center justify-between">
                        <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                            <Star size={24} className="text-amber-500" />
                            Regional Leaderboard
                        </h4>
                        <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Season 04 • Week 12</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {topThree.map((area, index) => (
                            <div key={area.id} className={cn(
                                "relative card p-8 rounded-[2.5rem] flex flex-col items-center text-center transition-all hover:-translate-y-2 duration-500",
                                index === 0 ? "bg-amber-500 text-white shadow-2xl shadow-amber-500/20" :
                                    index === 1 ? "bg-slate-200 dark:bg-slate-800 border-border" :
                                        "bg-orange-700/10 dark:bg-orange-900/10 border-orange-500/20"
                            )}>
                                {index === 0 && <Award className="text-white/20 absolute top-4 right-4" size={48} />}
                                <div className={cn(
                                    "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-2xl font-black",
                                    index === 0 ? "bg-white/20" : "bg-foreground/5"
                                )}>
                                    {index + 1}
                                </div>
                                <h5 className="text-xl font-black font-display mb-1">{area.name}</h5>
                                <p className={cn("text-[10px] font-bold uppercase tracking-widest mb-6", index === 0 ? "text-white/60" : "text-foreground/30")}>Top Performer</p>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-black font-display">{area.conservationScore}</span>
                                    <span className="text-xs font-bold opacity-60">pts</span>
                                </div>
                                <div className={cn(
                                    "mt-6 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest",
                                    index === 0 ? "bg-white/20" : "bg-status-normal/10 text-status-normal"
                                )}>
                                    +12% Efficiency
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card shadow-2xl p-0 rounded-[3rem] bg-white/50 backdrop-blur-xl border border-white/20 overflow-hidden">
                        <div className="p-8 border-b border-border/5">
                            <h4 className="font-black text-lg text-foreground/40 uppercase tracking-widest">Contenders</h4>
                        </div>
                        <div className="divide-y divide-border/5">
                            {others.map((area, index) => (
                                <div key={area.id} className="flex items-center justify-between p-6 hover:bg-primary/5 transition-colors group">
                                    <div className="flex items-center gap-6">
                                        <span className="text-lg font-black text-foreground/20 w-6">{index + 4}</span>
                                        <div className="flex flex-col">
                                            <span className="font-black text-lg group-hover:text-primary transition-colors">{area.name}</span>
                                            <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Active Conservation</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8 text-right">
                                        <div className="flex flex-col items-end">
                                            <span className="text-xl font-black font-display">{area.conservationScore}</span>
                                            <span className="text-[9px] font-black text-foreground/20 uppercase tracking-tighter">Points</span>
                                        </div>
                                        <ArrowUpRight size={20} className="text-foreground/10 group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Section */}
                <div className="space-y-12">
                    <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                        <h4 className="text-2xl font-black font-display tracking-tight mb-8 flex items-center gap-4">
                            <Lightbulb size={24} className="text-amber-500" />
                            Daily Insights
                        </h4>
                        <div className="space-y-6">
                            {conservationTips.map((tip, i) => (
                                <div key={i} className="group p-6 rounded-3xl bg-foreground/5 border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                            <tip.icon size={20} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-black text-sm">{tip.title}</span>
                                            <span className="text-[9px] font-black text-primary/60 uppercase tracking-widest">{tip.impact}</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-foreground/60 leading-relaxed font-medium">
                                        {tip.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-4 bg-card border border-border rounded-2xl font-black text-[10px] uppercase tracking-widest hover:border-primary/30 hover:text-primary transition-all">
                            View Knowledge Base
                        </button>
                    </div>

                    <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-slate-950 text-white border-none relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <Flame size={24} className="text-orange-500 animate-pulse" />
                                <h4 className="text-2xl font-black font-display tracking-tight">Efficiency Streak</h4>
                            </div>
                            <p className="text-white/50 text-sm font-medium leading-relaxed mb-8">
                                You have maintained a <span className="text-white font-black">12-day streak</span> of below-average consumption. Keep it up to unlock the "Ocean Guardian" badge!
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-4/5 shadow-[0_0_12px_rgba(14,165,233,0.8)]" />
                                </div>
                                <span className="font-black text-sm text-primary">80%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
