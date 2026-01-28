import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface StatCardProps {
    label: string;
    value: string | number;
    subValue?: string;
    icon: LucideIcon;
    trend?: {
        value: number;
        isUp: boolean;
    };
    status?: 'Normal' | 'Low' | 'Critical';
}

export const StatCard = ({ label, value, subValue, icon: Icon, trend, status }: StatCardProps) => {
    const getStatusColor = () => {
        switch (status) {
            case 'Normal': return 'text-status-normal';
            case 'Low': return 'text-status-low';
            case 'Critical': return 'text-status-critical';
            default: return 'text-primary';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="card flex flex-col gap-6"
        >
            <div className="flex items-center justify-between">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <Icon size={24} />
                </div>
                {trend && (
                    <div className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-black",
                        trend.isUp ? "bg-status-critical/10 text-status-critical" : "bg-status-normal/10 text-status-normal"
                    )}>
                        {trend.isUp ? '↑' : '↓'} {Math.abs(trend.value)}%
                    </div>
                )}
            </div>
            <div className="space-y-1">
                <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">{label}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className={cn("text-4xl font-black font-display tracking-tight", getStatusColor())}>{value}</h3>
                    {subValue && <span className="text-xs text-foreground/30 font-bold">{subValue}</span>}
                </div>
            </div>
        </motion.div>
    );
};
