/*
  # Health Wrapped Database Schema

  ## Overview
  Complete database schema for Health Wrapped application - a Spotify Wrapped-style
  experience for personal health and fitness data.

  ## New Tables

  ### `profiles`
  - `id` (uuid, primary key) - References auth.users
  - `email` (text) - User email
  - `display_name` (text) - Display name for sharing
  - `avatar_url` (text) - Profile picture URL
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `health_data`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References profiles
  - `date` (date) - Date of the health data
  - `steps` (integer) - Daily steps count
  - `distance_meters` (numeric) - Distance in meters
  - `calories_burned` (numeric) - Calories burned
  - `sleep_hours` (numeric) - Hours of sleep
  - `heart_rate_avg` (integer) - Average heart rate
  - `heart_rate_max` (integer) - Maximum heart rate
  - `workouts_count` (integer) - Number of workouts
  - `active_minutes` (integer) - Active minutes
  - `created_at` (timestamptz) - Record creation timestamp

  ### `yearly_insights`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References profiles
  - `year` (integer) - Year of the insights
  - `total_steps` (bigint) - Total steps for the year
  - `total_distance_meters` (numeric) - Total distance for the year
  - `total_calories` (numeric) - Total calories burned
  - `avg_sleep_hours` (numeric) - Average sleep hours
  - `most_active_month` (integer) - Most active month (1-12)
  - `longest_streak_days` (integer) - Longest consecutive days streak
  - `peak_performance_date` (date) - Best performance day
  - `personality_type` (text) - Fun classification
  - `insights_data` (jsonb) - Additional insights and stats
  - `created_at` (timestamptz) - Generation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `shares`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References profiles
  - `year` (integer) - Year shared
  - `platform` (text) - Share platform (instagram, twitter, whatsapp)
  - `shared_at` (timestamptz) - Share timestamp

  ## Security
  - Enable RLS on all tables
  - Users can only access their own data
  - Authenticated users only

  ## Indexes
  - Performance indexes on user_id and date fields
  - Composite indexes for common queries
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  display_name text DEFAULT '',
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create health_data table
CREATE TABLE IF NOT EXISTS health_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  steps integer DEFAULT 0,
  distance_meters numeric DEFAULT 0,
  calories_burned numeric DEFAULT 0,
  sleep_hours numeric DEFAULT 0,
  heart_rate_avg integer DEFAULT 0,
  heart_rate_max integer DEFAULT 0,
  workouts_count integer DEFAULT 0,
  active_minutes integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);

-- Create yearly_insights table
CREATE TABLE IF NOT EXISTS yearly_insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  year integer NOT NULL,
  total_steps bigint DEFAULT 0,
  total_distance_meters numeric DEFAULT 0,
  total_calories numeric DEFAULT 0,
  avg_sleep_hours numeric DEFAULT 0,
  most_active_month integer,
  longest_streak_days integer DEFAULT 0,
  peak_performance_date date,
  personality_type text,
  insights_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, year)
);

-- Create shares table
CREATE TABLE IF NOT EXISTS shares (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  year integer NOT NULL,
  platform text NOT NULL,
  shared_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_health_data_user_date ON health_data(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_health_data_date ON health_data(date);
CREATE INDEX IF NOT EXISTS idx_yearly_insights_user_year ON yearly_insights(user_id, year);
CREATE INDEX IF NOT EXISTS idx_shares_user_year ON shares(user_id, year);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE yearly_insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE shares ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- RLS Policies for health_data
CREATE POLICY "Users can view own health data"
  ON health_data FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own health data"
  ON health_data FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own health data"
  ON health_data FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own health data"
  ON health_data FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for yearly_insights
CREATE POLICY "Users can view own insights"
  ON yearly_insights FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own insights"
  ON yearly_insights FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own insights"
  ON yearly_insights FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for shares
CREATE POLICY "Users can view own shares"
  ON shares FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own shares"
  ON shares FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);