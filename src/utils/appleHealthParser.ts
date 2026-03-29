import { HealthData } from '../types/health';

const YEAR = 2025;
const YEAR_START = `${YEAR}-01-01`;
const YEAR_END = `${YEAR}-12-31`;

// Sleep sessions can span midnight; cap daily total to exclude multi-day parsing artifacts
const MAX_DAILY_SLEEP_HOURS = 12;
// Rough offset used when no heart-rate max sample is available (average resting HR + ~40 bpm effort)
const DEFAULT_HR_MAX_OFFSET = 40;

interface DayAccumulator {
  steps: number;
  distanceMeters: number;
  calories: number;
  sleepHours: number;
  heartRateValues: number[];
  workouts: number;
  activeMinutes: number;
}

function getOrCreate(map: Map<string, DayAccumulator>, date: string): DayAccumulator {
  if (!map.has(date)) {
    map.set(date, {
      steps: 0,
      distanceMeters: 0,
      calories: 0,
      sleepHours: 0,
      heartRateValues: [],
      workouts: 0,
      activeMinutes: 0,
    });
  }
  return map.get(date)!;
}

const ASLEEP_VALUES = new Set([
  'HKCategoryValueSleepAnalysisAsleep',
  'HKCategoryValueSleepAnalysisAsleepCore',
  'HKCategoryValueSleepAnalysisAsleepDeep',
  'HKCategoryValueSleepAnalysisAsleepREM',
]);

export async function parseAppleHealthExport(file: File): Promise<HealthData[]> {
  const text = await file.text();

  const domParser = new DOMParser();
  const xmlDoc = domParser.parseFromString(text, 'text/xml');

  if (xmlDoc.querySelector('parsererror')) {
    throw new Error(
      'Invalid XML file. Please upload a valid Apple Health export.xml file.'
    );
  }

  const dayMap = new Map<string, DayAccumulator>();

  // --- Records ---
  const records = xmlDoc.getElementsByTagName('Record');
  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    const type = rec.getAttribute('type') ?? '';
    const startDate = rec.getAttribute('startDate') ?? '';
    const endDate = rec.getAttribute('endDate') ?? '';
    const valueStr = rec.getAttribute('value') ?? '0';
    const unit = rec.getAttribute('unit') ?? '';

    const date = startDate.substring(0, 10);
    if (date < YEAR_START || date > YEAR_END) continue;

    switch (type) {
      case 'HKQuantityTypeIdentifierStepCount': {
        getOrCreate(dayMap, date).steps += parseFloat(valueStr);
        break;
      }
      case 'HKQuantityTypeIdentifierDistanceWalkingRunning': {
        const meters = unit === 'km' ? parseFloat(valueStr) * 1000 : parseFloat(valueStr);
        getOrCreate(dayMap, date).distanceMeters += meters;
        break;
      }
      case 'HKQuantityTypeIdentifierActiveEnergyBurned': {
        getOrCreate(dayMap, date).calories += parseFloat(valueStr);
        break;
      }
      case 'HKCategoryTypeIdentifierSleepAnalysis': {
        if (ASLEEP_VALUES.has(valueStr)) {
          const start = new Date(startDate);
          const end = new Date(endDate);
          const hours = (end.getTime() - start.getTime()) / 3_600_000;
          // Attribute sleep to the date the sleep session ends (represents the night)
          const sleepDate = endDate.substring(0, 10);
          if (sleepDate >= YEAR_START && sleepDate <= YEAR_END) {
            getOrCreate(dayMap, sleepDate).sleepHours += hours;
          }
        }
        break;
      }
      case 'HKQuantityTypeIdentifierHeartRate': {
        getOrCreate(dayMap, date).heartRateValues.push(parseFloat(valueStr));
        break;
      }
    }
  }

  // --- Workouts ---
  const workouts = xmlDoc.getElementsByTagName('Workout');
  for (let i = 0; i < workouts.length; i++) {
    const workout = workouts[i];
    const startDate = workout.getAttribute('startDate') ?? '';
    const endDate = workout.getAttribute('endDate') ?? '';
    const date = startDate.substring(0, 10);
    if (date < YEAR_START || date > YEAR_END) continue;

    const day = getOrCreate(dayMap, date);
    day.workouts += 1;
    const durationMin = (new Date(endDate).getTime() - new Date(startDate).getTime()) / 60_000;
    day.activeMinutes += durationMin;
  }

  if (dayMap.size === 0) {
    throw new Error(
      'No health data found for 2025. Make sure your export contains data from 1 January 2025 to 31 December 2025.'
    );
  }

  const result: HealthData[] = [];
  dayMap.forEach((data, date) => {
    const hrAvg =
      data.heartRateValues.length > 0
        ? data.heartRateValues.reduce((a, b) => a + b, 0) / data.heartRateValues.length
        : 65;
    const hrMax =
      data.heartRateValues.length > 0
        ? Math.max(...data.heartRateValues)
        : hrAvg + DEFAULT_HR_MAX_OFFSET;

    result.push({
      id: crypto.randomUUID(),
      user_id: 'apple-health-user',
      date,
      steps: Math.round(data.steps),
      distance_meters: data.distanceMeters,
      calories_burned: data.calories,
      sleep_hours: Math.min(data.sleepHours, MAX_DAILY_SLEEP_HOURS),
      heart_rate_avg: Math.round(hrAvg),
      heart_rate_max: Math.round(hrMax),
      workouts_count: data.workouts,
      active_minutes: Math.round(data.activeMinutes),
      created_at: new Date().toISOString(),
    });
  });

  result.sort((a, b) => a.date.localeCompare(b.date));
  return result;
}
