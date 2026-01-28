import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { MOCK_USAGE_TRENDS } from '../../data/mockData';

export const UsageTrendChart = () => {
    return (
        <div className="h-[400px] w-full p-4">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_USAGE_TRENDS}>
                    <defs>
                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--foreground)', opacity: 0.3, fontSize: 10, fontWeight: 700 }}
                        dy={15}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--foreground)', opacity: 0.3, fontSize: 10, fontWeight: 700 }}
                    />
                    <Tooltip
                        cursor={{ stroke: 'var(--primary)', strokeWidth: 1, strokeDasharray: '4 4' }}
                        contentStyle={{
                            backgroundColor: 'var(--card)',
                            borderColor: 'var(--border)',
                            borderRadius: '16px',
                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                            border: '1px solid var(--border)',
                            padding: '12px'
                        }}
                        itemStyle={{ fontWeight: 800, fontSize: '12px' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="usage"
                        stroke="var(--primary)"
                        fillOpacity={1}
                        fill="url(#colorUsage)"
                        strokeWidth={4}
                        animationDuration={2000}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const SupplyVsDemandChart = () => {
    return (
        <div className="h-[400px] w-full p-4">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_USAGE_TRENDS} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--foreground)', opacity: 0.3, fontSize: 10, fontWeight: 700 }}
                        dy={15}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--foreground)', opacity: 0.3, fontSize: 10, fontWeight: 700 }}
                    />
                    <Tooltip
                        cursor={{ fill: 'var(--primary)', opacity: 0.05 }}
                        contentStyle={{
                            backgroundColor: 'var(--card)',
                            borderColor: 'var(--border)',
                            borderRadius: '16px',
                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                            border: '1px solid var(--border)',
                            padding: '12px'
                        }}
                    />
                    <Bar dataKey="usage" fill="var(--primary)" radius={[6, 6, 0, 0]} name="Demand" barSize={32} />
                    <Bar dataKey="supply" fill="var(--secondary)" radius={[6, 6, 0, 0]} name="Supply" barSize={32} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
