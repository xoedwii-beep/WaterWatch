import { Pipette, FlaskConical, CheckCircle2, AlertCircle, Activity } from 'lucide-react';

interface QualityMetricProps {
    label: string;
    value: string | number;
    unit: string;
    status: 'Safe' | 'Warning' | 'Action Required';
    icon: React.ElementType;
}

const QualityMetric = ({ label, value, unit, status, icon: Icon }: QualityMetricProps) => (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border">
        <div className="p-3 bg-primary/10 rounded-lg text-primary">
            <Icon size={20} />
        </div>
        <div className="flex-1">
            <p className="text-xs font-medium text-foreground/40 uppercase">{label}</p>
            <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold">{value}</span>
                <span className="text-[10px] text-foreground/40 font-medium">{unit}</span>
            </div>
        </div>
        <div className="text-right">
            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${status === 'Safe' ? 'bg-status-normal/10 text-status-normal' :
                status === 'Warning' ? 'bg-status-low/10 text-status-low' :
                    'bg-status-critical/10 text-status-critical'
                }`}>
                {status}
            </span>
        </div>
    </div>
);

export const WaterQualityDashboard = () => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold flex items-center gap-2">
                    <Pipette size={18} className="text-primary" />
                    Real-time Water Quality
                </h3>
                <span className="text-[10px] font-bold text-foreground/40">SENSORS ONLINE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <QualityMetric
                    label="pH Level"
                    value="7.2"
                    unit="pH"
                    status="Safe"
                    icon={FlaskConical}
                />
                <QualityMetric
                    label="Turbidity"
                    value="0.8"
                    unit="NTU"
                    status="Safe"
                    icon={Activity}
                />
                <QualityMetric
                    label="Chlorine"
                    value="1.5"
                    unit="mg/L"
                    status="Safe"
                    icon={CheckCircle2}
                />
            </div>

            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 mt-4">
                <div className="flex gap-3">
                    <AlertCircle size={20} className="text-primary shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-primary">Analyst Note</h4>
                        <p className="text-xs text-foreground/70 leading-relaxed">
                            Water quality parameters across all main reservoirs are currently within optimal regulatory limits.
                            Next automated testing sequence in 45 minutes.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
