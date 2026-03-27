import { HealthData } from '../types/health';

export function generateMockHealthData(year: number = 2024): Omit<HealthData, 'id' | 'user_id' | 'created_at'>[] {
  const data: Omit<HealthData, 'id' | 'user_id' | 'created_at'>[] = [];
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);

  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getDay();
    const month = currentDate.getMonth();

    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isSummer = month >= 5 && month <= 7;

    const baseSteps = 8000 + Math.random() * 4000;
    const steps = Math.floor(
      baseSteps *
      (isWeekend ? 1.2 : 1) *
      (isSummer ? 1.15 : 1) *
      (Math.random() * 0.3 + 0.85)
    );

    const distance = steps * 0.762;
    const calories = steps * 0.04 + Math.random() * 200;
    const sleep = 6.5 + Math.random() * 2;
    const heartRateAvg = 65 + Math.floor(Math.random() * 20);
    const heartRateMax = heartRateAvg + 40 + Math.floor(Math.random() * 30);
    const workouts = Math.random() > (isWeekend ? 0.4 : 0.7) ? 1 : 0;
    const activeMinutes = Math.floor(30 + Math.random() * 60) * workouts;

    data.push({
      date: currentDate.toISOString().split('T')[0],
      steps,
      distance_meters: distance,
      calories_burned: calories,
      sleep_hours: sleep,
      heart_rate_avg: heartRateAvg,
      heart_rate_max: heartRateMax,
      workouts_count: workouts,
      active_minutes: activeMinutes,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return data;
}

export function addVariation(data: Omit<HealthData, 'id' | 'user_id' | 'created_at'>[], variationType: 'improvement' | 'decline' | 'consistent' = 'improvement') {
  return data.map((day, index) => {
    const progress = index / data.length;
    let multiplier = 1;

    if (variationType === 'improvement') {
      multiplier = 0.8 + (progress * 0.4);
    } else if (variationType === 'decline') {
      multiplier = 1.2 - (progress * 0.4);
    }

    return {
      ...day,
      steps: Math.floor(day.steps * multiplier),
      distance_meters: day.distance_meters * multiplier,
      calories_burned: day.calories_burned * multiplier,
    };
  });
}
