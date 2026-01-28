import { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { MOCK_AREAS } from '../../data/mockData';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const AreasView = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAreas = MOCK_AREAS.filter(area =>
        area.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-12 animate-fade-in pb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/10 pb-8">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-[10px] font-black uppercase tracking-widest border border-secondary/10">Regional Sectors</div>
                        <div className="w-1.5 h-1.5 bg-status-normal rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest">Active nodes: {MOCK_AREAS.length}</span>
                    </div>
                    <h3 className="text-5xl font-black font-display tracking-tighter leading-none">Sector Monitoring</h3>
                    <p className="text-foreground/40 text-sm font-medium italic max-w-xl">
                        Real-time telemetry and conservation metrics for all regulated water districts.
                    </p>
                </div>

                <div className="shrink-0">
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="Identify sector..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full lg:w-80 px-12 py-4 bg-card border-2 border-border rounded-[2rem] focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-semibold shadow-sm"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/20 group-hover:text-primary transition-colors" size={20} />
                    </div>
                </div>
            </div>

            <div className="card shadow-2xl p-10 rounded-[3rem] bg-white/50 backdrop-blur-xl border border-white/20 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border/10 text-left">
                                <th className="py-6 px-4 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Sector Name</th>
                                <th className="py-6 px-4 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Conservation Score</th>
                                <th className="py-6 px-4 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Resource Status</th>
                                <th className="py-6 px-4 text-right text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Health Factor</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/5">
                            {filteredAreas.map((area) => (
                                <tr key={area.id} className="group hover:bg-primary/5 transition-colors duration-300">
                                    <td className="py-6 px-4">
                                        <div className="flex flex-col">
                                            <span className="font-black text-lg group-hover:text-primary transition-colors">{area.name}</span>
                                            <span className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">Zone Identification: {area.id}</span>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 h-3 bg-foreground/5 rounded-full overflow-hidden border border-border/10">
                                                <div
                                                    className={cn(
                                                        "h-full rounded-full transition-all duration-1000",
                                                        area.conservationScore >= 80 ? "bg-status-normal shadow-[0_0_12px_rgba(16,185,129,0.3)]" :
                                                            area.conservationScore >= 60 ? "bg-status-low shadow-[0_0_12px_rgba(245,158,11,0.3)]" :
                                                                "bg-status-critical shadow-[0_0_12px_rgba(239,68,68,0.3)]"
                                                    )}
                                                    style={{ width: `${area.conservationScore}%` }}
                                                />
                                            </div>
                                            <span className="font-black text-sm w-12">{area.conservationScore}%</span>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4">
                                        <div className={cn(
                                            "inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all",
                                            area.supplyStatus === 'Normal'
                                                ? "bg-status-normal/10 text-status-normal border-status-normal/20 group-hover:bg-status-normal/20"
                                                : "bg-status-low/10 text-status-low border-status-low/20 group-hover:bg-status-low/20"
                                        )}>
                                            <div className={cn("w-1.5 h-1.5 rounded-full", area.supplyStatus === 'Normal' ? "bg-status-normal animate-pulse" : "bg-status-low")} />
                                            {area.supplyStatus}
                                        </div>
                                    </td>
                                    <td className="py-6 px-4 text-right">
                                        <div className="flex items-center justify-end gap-3 text-foreground/40 group-hover:text-primary transition-colors">
                                            <span className="font-black text-xl font-display">99.9%</span>
                                            <ArrowUpRight size={20} className="translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
