export interface WaterUsageData {
  date: string;
  usage: number;
  supply: number;
}

export interface AreaData {
  id: string;
  name: string;
  currentUsage: number;
  monthlyUsage: number;
  supplyStatus: 'Normal' | 'Low' | 'Critical';
  source: string;
  capitaUsage: number;
  conservationScore: number;
  qualityIndex: number; // WQI 0-100
}

export interface QualityMetrics {
  pH: number;
  turbidity: number; // NTU
  chlorine: number; // mg/L
  lastTested: string;
}

export interface LeakAlert {
  id: string;
  areaId: string;
  severity: 'Low' | 'Medium' | 'High';
  detectedAt: string;
  probability: number;
  description: string;
}
