import { HealthData, YearlyInsights, InsightsData, MonthlyStats, Achievement } from '../types/health';
import { PERSONALITY_TYPES, MONTH_NAMES, DISTANCE_EQUIVALENTS, CALORIE_EQUIVALENTS } from './constants';

export function generateYearlyInsights(healthData: HealthData[], year: number, userId: string): YearlyInsights {
  const totalSteps = healthData.reduce((sum, day) => sum + day.steps, 0);
  const totalDistance = healthData.reduce((sum, day) => sum + day.distance_meters, 0);
  const totalCalories = healthData.reduce((sum, day) => sum + day.calories_burned, 0);
  const avgSleep = healthData.reduce((sum, day) => sum + day.sleep_hours, 0) / healthData.length;

  const monthlyStats = calculateMonthlyStats(healthData);
  const mostActiveMonth = monthlyStats.reduce((max, month) =>
    month.steps > max.steps ? month : max
  ).month;

  const longestStreak = calculateLongestStreak(healthData);
  const peakDay = healthData.reduce((max, day) =>
    day.steps > max.steps ? day : max
  );

  const personalityType = determinePersonalityType(
    avgSleep,
    longestStreak,
    totalDistance,
    totalCalories
  );

  const insightsData = generateInsightsData(
    totalDistance,
    totalCalories,
    monthlyStats,
    healthData,
    avgSleep
  );

  return {
    id: crypto.randomUUID(),
    user_id: userId,
    year,
    total_steps: totalSteps,
    total_distance_meters: totalDistance,
    total_calories: totalCalories,
    avg_sleep_hours: avgSleep,
    most_active_month: mostActiveMonth,
    longest_streak_days: longestStreak,
    peak_performance_date: peakDay.date,
    personality_type: personalityType,
    insights_data: insightsData,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}

function calculateMonthlyStats(healthData: HealthData[]): MonthlyStats[] {
  const monthlyData: { [key: number]: HealthData[] } = {};

  healthData.forEach(day => {
    const month = new Date(day.date).getMonth();
    if (!monthlyData[month]) {
      monthlyData[month] = [];
    }
    monthlyData[month].push(day);
  });

  return Object.entries(monthlyData).map(([month, days]) => ({
    month: parseInt(month),
    month_name: MONTH_NAMES[parseInt(month)],
    steps: days.reduce((sum, day) => sum + day.steps, 0),
    distance_meters: days.reduce((sum, day) => sum + day.distance_meters, 0),
    calories: days.reduce((sum, day) => sum + day.calories_burned, 0),
    avg_sleep: days.reduce((sum, day) => sum + day.sleep_hours, 0) / days.length,
    workouts: days.reduce((sum, day) => sum + day.workouts_count, 0),
  }));
}

function calculateLongestStreak(healthData: HealthData[]): number {
  let currentStreak = 0;
  let maxStreak = 0;
  const STEP_THRESHOLD = 5000;

  healthData.forEach(day => {
    if (day.steps >= STEP_THRESHOLD) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  });

  return maxStreak;
}

function determinePersonalityType(
  avgSleep: number,
  longestStreak: number,
  totalDistance: number,
  totalCalories: number
): string {
  for (const [type, config] of Object.entries(PERSONALITY_TYPES)) {
    if (config.criteria(avgSleep) || config.criteria(longestStreak) ||
        config.criteria(totalDistance) || config.criteria(totalCalories)) {
      return type;
    }
  }
  return 'Balanced Builder';
}

function generateInsightsData(
  totalDistance: number,
  totalCalories: number,
  monthlyStats: MonthlyStats[],
  healthData: HealthData[],
  avgSleep: number
): InsightsData {
  const distanceEquivalent = findBestEquivalent(totalDistance, DISTANCE_EQUIVALENTS);
  const calorieEquivalent = findBestEquivalent(totalCalories, CALORIE_EQUIVALENTS);

  const percentile = Math.min(95, 50 + (totalDistance / 1000000) * 20);

  const achievements = generateAchievements(healthData, monthlyStats);
  const funFacts = generateFunFacts(healthData, totalDistance, totalCalories);

  const consistencyScore = calculateConsistencyScore(healthData);

  return {
    distance_equivalent: distanceEquivalent,
    calories_equivalent: calorieEquivalent,
    percentile: Math.round(percentile),
    monthly_stats: monthlyStats,
    fun_facts: funFacts,
    achievements,
    consistency_score: consistencyScore,
    improvement_areas: generateImprovementAreas(avgSleep, consistencyScore),
  };
}

function findBestEquivalent(value: number, equivalents: { name: string; meters?: number; calories?: number; emoji: string }[]): string {
  const key = 'meters' in equivalents[0] ? 'meters' : 'calories';

  for (const eq of equivalents) {
    const eqValue = eq[key as keyof typeof eq] as number;
    const times = value / eqValue;
    if (times >= 0.5 && times < 100) {
      return `${eq.emoji} ${times.toFixed(1)}x ${eq.name}`;
    }
  }

  const lastEq = equivalents[equivalents.length - 1];
  const times = value / (lastEq[key as keyof typeof lastEq] as number);
  return `${lastEq.emoji} ${times.toFixed(0)}x ${lastEq.name}`;
}

function generateAchievements(healthData: HealthData[], monthlyStats: MonthlyStats[]): Achievement[] {
  const achievements: Achievement[] = [];

  const maxSteps = Math.max(...healthData.map(d => d.steps));
  if (maxSteps > 20000) {
    achievements.push({
      title: '20K Club',
      description: `Hit ${maxSteps.toLocaleString()} steps in one day`,
      icon: '🏆',
    });
  }

  const totalWorkouts = healthData.reduce((sum, d) => sum + d.workouts_count, 0);
  if (totalWorkouts > 100) {
    achievements.push({
      title: 'Century Club',
      description: `Completed ${totalWorkouts} workouts this year`,
      icon: '💪',
    });
  }

  const bestMonth = monthlyStats.reduce((max, m) => m.steps > max.steps ? m : max);
  achievements.push({
    title: 'Peak Performance',
    description: `Dominated ${bestMonth.month_name} with ${(bestMonth.steps / 1000).toFixed(0)}K steps`,
    icon: '🔥',
  });

  return achievements;
}

function generateFunFacts(healthData: HealthData[], totalDistance: number, totalCalories: number): string[] {
  const facts: string[] = [];

  const avgSteps = healthData.reduce((sum, d) => sum + d.steps, 0) / healthData.length;
  facts.push(`You averaged ${Math.round(avgSteps).toLocaleString()} steps per day`);

  const totalKm = (totalDistance / 1000).toFixed(0);
  facts.push(`You covered ${totalKm} kilometers this year`);

  const pizzas = Math.floor(totalCalories / 285);
  facts.push(`You burned enough calories to offset ${pizzas} pizzas`);

  const weekend = healthData.filter(d => {
    const day = new Date(d.date).getDay();
    return day === 0 || day === 6;
  });
  const weekendSteps = weekend.reduce((sum, d) => sum + d.steps, 0);
  const weekendAvg = weekendSteps / weekend.length;

  if (weekendAvg > avgSteps) {
    facts.push('You were MORE active on weekends!');
  }

  return facts;
}

function calculateConsistencyScore(healthData: HealthData[]): number {
  const target = 8000;
  const daysAboveTarget = healthData.filter(d => d.steps >= target).length;
  return Math.round((daysAboveTarget / healthData.length) * 100);
}

function generateImprovementAreas(avgSleep: number, consistencyScore: number): string[] {
  const areas: string[] = [];

  if (avgSleep < 7) {
    areas.push('Aim for 7+ hours of sleep for optimal recovery');
  }

  if (consistencyScore < 70) {
    areas.push('Focus on building daily consistency');
  }

  return areas;
}
