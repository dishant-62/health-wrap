export interface HealthData {
  id: string;
  user_id: string;
  date: string;
  steps: number;
  distance_meters: number;
  calories_burned: number;
  sleep_hours: number;
  heart_rate_avg: number;
  heart_rate_max: number;
  workouts_count: number;
  active_minutes: number;
  created_at: string;
}

export interface YearlyInsights {
  id: string;
  user_id: string;
  year: number;
  total_steps: number;
  total_distance_meters: number;
  total_calories: number;
  avg_sleep_hours: number;
  most_active_month: number;
  longest_streak_days: number;
  peak_performance_date: string;
  personality_type: string;
  insights_data: InsightsData;
  created_at: string;
  updated_at: string;
}

export interface InsightsData {
  distance_equivalent?: string;
  calories_equivalent?: string;
  percentile?: number;
  monthly_stats?: MonthlyStats[];
  fun_facts?: string[];
  achievements?: Achievement[];
  consistency_score?: number;
  improvement_areas?: string[];
}

export interface MonthlyStats {
  month: number;
  month_name: string;
  steps: number;
  distance_meters: number;
  calories: number;
  avg_sleep: number;
  workouts: number;
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
  date?: string;
}

export interface Profile {
  id: string;
  email: string;
  display_name: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}
