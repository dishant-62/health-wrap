# Apple HealthKit Integration Guide

This guide explains how to integrate real Apple HealthKit data into Health Wrapped.

## Current Status

The app currently uses **mock data** that simulates realistic health patterns. This allows for:
- Demo purposes without requiring iOS devices
- Testing and development
- Instant gratification for users

## Real HealthKit Integration Options

### Option 1: Native iOS App (Recommended for Production)

For a true HealthKit integration, you need a native iOS app:

#### Requirements
- iOS app built with Swift/SwiftUI or React Native
- HealthKit framework integration
- User permission handling
- Data sync to backend

#### Implementation Steps

1. **Request HealthKit Permissions**
```swift
import HealthKit

let healthStore = HKHealthStore()

let readTypes: Set<HKObjectType> = [
    HKObjectType.quantityType(forIdentifier: .stepCount)!,
    HKObjectType.quantityType(forIdentifier: .distanceWalkingRunning)!,
    HKObjectType.quantityType(forIdentifier: .activeEnergyBurned)!,
    HKObjectType.categoryType(forIdentifier: .sleepAnalysis)!,
    HKObjectType.quantityType(forIdentifier: .heartRate)!
]

healthStore.requestAuthorization(toShare: nil, read: readTypes) { success, error in
    // Handle authorization
}
```

2. **Query Health Data**
```swift
func fetchStepCount(startDate: Date, endDate: Date) {
    let stepType = HKQuantityType.quantityType(forIdentifier: .stepCount)!

    let predicate = HKQuery.predicateForSamples(
        withStart: startDate,
        end: endDate,
        options: .strictStartDate
    )

    let query = HKStatisticsCollectionQuery(
        quantityType: stepType,
        quantitySamplePredicate: predicate,
        options: .cumulativeSum,
        anchorDate: startDate,
        intervalComponents: DateComponents(day: 1)
    )

    query.initialResultsHandler = { query, results, error in
        // Process results
    }

    healthStore.execute(query)
}
```

3. **Sync to Backend**
```swift
func syncHealthData(data: HealthData) async {
    let url = URL(string: "https://your-api.com/api/health-data")!
    var request = URLRequest(url: url)
    request.httpMethod = "POST"
    request.setValue("application/json", forHTTPHeaderField: "Content-Type")

    let encoder = JSONEncoder()
    request.httpBody = try? encoder.encode(data)

    let (data, response) = try await URLSession.shared.data(for: request)
    // Handle response
}
```

### Option 2: Progressive Web App (Limited)

Limited HealthKit access via Safari on iOS:

#### Web Health API (Experimental)
```javascript
// Check if Web Health API is available
if ('health' in navigator) {
  try {
    const permissions = await navigator.health.requestPermission([
      'steps',
      'distance',
      'calories'
    ]);

    if (permissions.state === 'granted') {
      const data = await navigator.health.query({
        type: 'steps',
        startDate: new Date(2024, 0, 1),
        endDate: new Date(2024, 11, 31)
      });

      console.log('Health data:', data);
    }
  } catch (error) {
    console.error('Health API error:', error);
  }
}
```

**Note**: This API is not widely supported and has limited capabilities.

### Option 3: Third-Party Sync Services

Use existing health data platforms:

#### Services
- **Apple Health Export**: Users export data manually
- **Strava API**: For workout data
- **Fitbit API**: If users have Fitbit
- **Google Fit API**: For Android users

#### Example: File Import
```typescript
// Allow users to export Apple Health data as XML
function handleHealthDataImport(file: File) {
  const reader = new FileReader();

  reader.onload = async (e) => {
    const xmlText = e.target?.result as string;
    const parser = new DOMParser();
    const xml = parser.parseFromString(xmlText, 'text/xml');

    // Parse Apple Health XML format
    const records = xml.getElementsByTagName('Record');
    const healthData = parseHealthRecords(records);

    // Send to backend
    await saveHealthData(healthData);
  };

  reader.readAsText(file);
}
```

## Backend API Endpoints

### Create Health Data
```typescript
// POST /api/health-data
interface CreateHealthDataRequest {
  date: string;
  steps: number;
  distance_meters: number;
  calories_burned: number;
  sleep_hours: number;
  heart_rate_avg: number;
  workouts_count: number;
}
```

### Generate Insights
```typescript
// POST /api/insights/generate
interface GenerateInsightsRequest {
  user_id: string;
  year: number;
}
```

## Data Privacy & Security

### Best Practices
1. **Encryption**: All health data must be encrypted at rest and in transit
2. **HIPAA Compliance**: Follow HIPAA guidelines if applicable
3. **User Consent**: Clear opt-in for data collection
4. **Data Minimization**: Only collect necessary data
5. **Deletion**: Allow users to delete all their data
6. **Anonymization**: Remove PII when generating insights

### Supabase RLS Policies
Already implemented - users can only access their own data:
```sql
CREATE POLICY "Users can view own health data"
  ON health_data FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);
```

## Testing

### Mock Data Generation
Current implementation in `src/utils/mockData.ts`:
- Realistic patterns (weekends more active)
- Seasonal variations (summer more active)
- Random variations to simulate real life
- Improvement trends over time

### Testing Real Integration
1. Test with limited date ranges first
2. Verify data accuracy against Health app
3. Test permission flows
4. Handle missing data gracefully
5. Test offline scenarios

## Migration Path

To migrate from mock data to real data:

1. **Keep Mock Data Fallback**
   ```typescript
   const healthData = await fetchRealHealthData() || generateMockHealthData();
   ```

2. **Add Data Source Indicator**
   ```typescript
   interface HealthData {
     // ... existing fields
     source: 'healthkit' | 'mock' | 'manual';
   }
   ```

3. **Gradual Rollout**
   - Start with beta testers
   - Monitor data quality
   - Gather feedback
   - Iterate on UX

## Resources

- [Apple HealthKit Documentation](https://developer.apple.com/documentation/healthkit)
- [HealthKit Authorization](https://developer.apple.com/documentation/healthkit/authorizing_access_to_health_data)
- [React Native HealthKit](https://github.com/agencyenterprise/react-native-health)
- [Supabase Auth](https://supabase.com/docs/guides/auth)

## Next Steps

1. ✅ Current: Demo with mock data
2. 🔄 Phase 2: Add manual CSV import
3. 🔄 Phase 3: Integrate with Strava/Fitbit APIs
4. 🔄 Phase 4: Build native iOS app
5. 🔄 Phase 5: Real HealthKit integration

---

**Questions?** Open an issue or check the main README.
