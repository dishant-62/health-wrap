import { useState } from 'react';
import { HealthData, YearlyInsights } from '../types/health';
import { generateMockHealthData, addVariation } from '../utils/mockData';
import { generateYearlyInsights } from '../utils/insightGenerator';

export function useHealthData(year: number = 2025) {
  const [healthData, setHealthData] = useState<HealthData[]>([]);
  const [insights, setInsights] = useState<YearlyInsights | null>(null);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState('');

  const generateData = async (userId: string = 'demo-user', realHealthData?: HealthData[]) => {
    setLoading(true);

    setStage('Analyzing your health data...');
    await sleep(800);

    let fullData: HealthData[];

    if (realHealthData && realHealthData.length > 0) {
      fullData = realHealthData;
    } else {
      const mockData = generateMockHealthData(year);
      const dataWithVariation = addVariation(mockData, 'improvement');
      fullData = dataWithVariation.map(d => ({
        ...d,
        id: crypto.randomUUID(),
        user_id: userId,
        created_at: new Date().toISOString(),
      }));
    }

    setHealthData(fullData);

    setStage('Calculating insights...');
    await sleep(1000);

    const yearlyInsights = generateYearlyInsights(fullData, year, userId);

    setStage('Generating your story...');
    await sleep(800);

    setInsights(yearlyInsights);

    setStage('Almost ready...');
    await sleep(500);

    setLoading(false);
  };

  return {
    healthData,
    insights,
    loading,
    stage,
    generateData,
  };
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
