import type { WaterUsageData, AreaData, LeakAlert } from '../types/water';

export const MOCK_USAGE_TRENDS: WaterUsageData[] = [
    { date: 'Jan', usage: 450, supply: 500 },
    { date: 'Feb', usage: 480, supply: 490 },
    { date: 'Mar', usage: 520, supply: 480 },
    { date: 'Apr', usage: 590, supply: 600 },
    { date: 'May', usage: 610, supply: 620 },
    { date: 'Jun', usage: 650, supply: 630 },
    { date: 'Jul', usage: 680, supply: 640 },
];

export const MOCK_AREAS: AreaData[] = [
    {
        id: '1',
        name: 'Downtown Core',
        currentUsage: 12500,
        monthlyUsage: 380000,
        supplyStatus: 'Normal',
        source: 'Central Reservoir',
        capitaUsage: 145,
        conservationScore: 82,
        qualityIndex: 94,
    },
    {
        id: '2',
        name: 'Westside Heights',
        currentUsage: 8200,
        monthlyUsage: 250000,
        supplyStatus: 'Low',
        source: 'Mountain Springs',
        capitaUsage: 160,
        conservationScore: 65,
        qualityIndex: 88,
    },
    {
        id: '3',
        name: 'South Industrial',
        currentUsage: 21000,
        monthlyUsage: 640000,
        supplyStatus: 'Critical',
        source: 'River Extraction',
        capitaUsage: 190,
        conservationScore: 45,
        qualityIndex: 72,
    },
    {
        id: '4',
        name: 'East Gardens',
        currentUsage: 5400,
        monthlyUsage: 165000,
        supplyStatus: 'Normal',
        source: 'Groundwater Well',
        capitaUsage: 120,
        conservationScore: 91,
        qualityIndex: 96,
    },
];

export const MOCK_LEAK_ALERTS: LeakAlert[] = [
    {
        id: '1',
        areaId: '2',
        severity: 'High',
        detectedAt: '2026-01-28 09:15',
        probability: 0.89,
        description: 'Sudden pressure drop detected in Main Conduit 7B.',
    },
    {
        id: '2',
        areaId: '3',
        severity: 'Medium',
        detectedAt: '2026-01-28 11:30',
        probability: 0.65,
        description: 'Continuous overnight flow suggests minor residential leak.',
    },
];
