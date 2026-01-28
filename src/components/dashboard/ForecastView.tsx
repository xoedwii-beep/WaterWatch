import { useState } from 'react';
import { TrendingUp, Layers, Calendar, ArrowRightLeft, Info, CloudRain, Sun } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { MOCK_AREAS } from '../../data/mockData';

// Generate 7-day forecast data
const forecastData = [
    { day: 'Mon', demand: 1200, capacity: 1500, weather: 'Sunny' },
    { day: 'Tue', demand: 1350, capacity: 1500, weather: 'Sunny' },
    { day: 'Wed', demand: 1100, capacity: 1500, weather: 'Rainy' },
    { day: 'Thu', demand: 1250, capacity: 1500, weather: 'Cloudy' },
    { day: 'Fri', demand: 1400, capacity: 1500, weather: 'Sunny' },
    { day: 'Sat', demand: 1600, capacity: 1500, weather: 'Sunny' },
    { day: 'Sun', demand: 1450, capacity: 1500, weather: 'Cloudy' },
];

export const ForecastView = () => {
    const [selectedDistrict1, setSelectedDistrict1] = useState(MOCK_AREAS[0].id);
    const [selectedDistrict2, setSelectedDistrict2] = useState(MOCK_AREAS[1].id);

    const district1 = MOCK_AREAS.find(a => a.id === selectedDistrict1)!;
    const district2 = MOCK_AREAS.find(a => a.id === selectedDistrict2)!;

    const comparisonData = [
        { name: 'Conservation', d1: district1.conservationScore, d2: district2.conservationScore },
        { name: 'Usage Index', d1: (district1.currentUsage / 100000) * 10, d2: (district2.currentUsage / 100000) * 10 },
        { name: 'Supply Health', d1: district1.supplyStatus === 'Normal' ? 90 : 40, d2: district2.supplyStatus === 'Normal' ? 90 : 40 },
    ];

    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/10 pb-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/10">Predictive AI</div>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.5)]" />
                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Model: DeepHydro-v4</span>
                    </div>
                    <h3 className="text-5xl font-black font-display tracking-tighter leading-none">Demand Projection</h3>
                    <p className="text-foreground/40 text-sm font-medium italic max-w-xl">
                        Advanced 7-day forecasting correlating historical telemetry with meteorological data.
                    </p>
                </div>

                <div className="shrink-0 flex items-center gap-4 px-6 py-4 bg-primary/5 border border-primary/10 rounded-[2rem]">
                    <Calendar size={24} className="text-primary" />
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em]">Next Update</span>
                        <span className="text-xl font-black text-primary leading-tight">in 02:14:45</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
                <div className="xl:col-span-2 card shadow-2xl p-10 rounded-[3rem] bg-white/50 backdrop-blur-xl border border-white/20">
                    <div className="flex items-center justify-between mb-12">
                        <div className="flex flex-col">
                            <h4 className="text-2xl font-black font-display tracking-tight flex items-center gap-3">
                                <TrendingUp size={24} className="text-primary" />
                                7-Day Demand Forecast
                            </h4>
                            <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em] mt-2">Volume in Cubic Meters (m³)</p>
                        </div>
                        <div className="flex items-center gap-4 px-4 py-2 bg-foreground/5 rounded-2xl border border-border">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-primary rounded-full" />
                                <span className="text-[9px] font-black uppercase opacity-40">Demand</span>
                            </div>
                            <div className="w-[1px] h-4 bg-border" />
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-primary/20 rounded-full" />
                                <span className="text-[9px] font-black uppercase opacity-40">Cap Limit</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={forecastData}>
                                <defs>
                                    <linearGradient id="forecastColor" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fontWeight: 900, fill: 'var(--foreground)', opacity: 0.3 }}
                                />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderRadius: '1.5rem',
                                        border: '1px solid var(--border)',
                                        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                                        padding: '1rem'
                                    }}
                                    itemStyle={{ fontSize: '12px', fontWeight: 900, color: 'var(--primary)', textTransform: 'uppercase' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="demand"
                                    stroke="var(--primary)"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#forecastColor)"
                                    animationDuration={2000}
                                />
                                <Area
                                    type="stepAfter"
                                    dataKey="capacity"
                                    stroke="var(--primary)"
                                    strokeWidth={1}
                                    strokeDasharray="10 10"
                                    fill="none"
                                    opacity={0.2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-7 gap-4 mt-8">
                        {forecastData.map((d, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 p-4 bg-foreground/5 rounded-2xl border border-transparent hover:border-primary/20 transition-all">
                                <span className="text-[10px] font-black text-foreground/20 uppercase">{d.day}</span>
                                {d.weather === 'Sunny' ? <Sun size={20} className="text-amber-500" /> :
                                    d.weather === 'Rainy' ? <CloudRain size={20} className="text-primary" /> :
                                        <Layers size={20} className="text-foreground/20" />}
                                <span className="font-black text-xs text-foreground/60">{d.demand}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-12">
                    <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-white/50 backdrop-blur-xl border border-white/20">
                        <h4 className="text-2xl font-black font-display tracking-tight mb-8 flex items-center gap-4">
                            <ArrowRightLeft size={24} className="text-secondary" />
                            District Duel
                        </h4>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 gap-4">
                                <select
                                    value={selectedDistrict1}
                                    onChange={(e) => setSelectedDistrict1(e.target.value)}
                                    className="w-full p-4 bg-card border-2 border-border rounded-2xl focus:outline-none focus:border-primary transition-all font-bold text-sm"
                                >
                                    {MOCK_AREAS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                                </select>
                                <div className="flex justify-center">
                                    <div className="w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center text-foreground/20 italic font-black">vs</div>
                                </div>
                                <select
                                    value={selectedDistrict2}
                                    onChange={(e) => setSelectedDistrict2(e.target.value)}
                                    className="w-full p-4 bg-card border-2 border-border rounded-2xl focus:outline-none focus:border-secondary transition-all font-bold text-sm"
                                >
                                    {MOCK_AREAS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                                </select>
                            </div>

                            <div className="h-[250px] mt-8">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={comparisonData} layout="vertical">
                                        <XAxis type="number" hide />
                                        <YAxis
                                            dataKey="name"
                                            type="category"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 9, fontWeight: 900, fill: 'var(--foreground)', opacity: 0.4 }}
                                            width={80}
                                        />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '1rem', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
                                        />
                                        <Bar dataKey="d1" fill="var(--primary)" radius={[0, 10, 10, 0]} barSize={12} />
                                        <Bar dataKey="d2" fill="var(--secondary)" radius={[0, 10, 10, 0]} barSize={12} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-2xl p-10 rounded-[2.5rem] bg-secondary text-white border-none relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]" />
                        <div className="relative z-10">
                            <h4 className="text-2xl font-black font-display tracking-tight mb-4">Correlation Insight</h4>
                            <p className="text-white/70 text-sm font-medium leading-relaxed italic border-l-4 border-white/20 pl-4">
                                "Forecasted precipitation on Wednesday suggests a <span className="text-white font-black">15% reduction</span> in agricultural irrigation demand."
                            </p>
                            <div className="flex items-center gap-3 mt-8 text-[10px] font-black uppercase tracking-widest text-white/40">
                                <Info size={14} />
                                confidence rating: 94%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
