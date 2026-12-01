import { CapabilityCard } from './CapabilityCard.js';
export default function Workouts() {
  const email = 'mona@example.com';
  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      path={`/api/workouts/suggestions/${encodeURIComponent(email)}`}
      dataKey="suggestions"
      emptyText="No workout suggestions yet."
      renderItem={(workout) => (
        <>{String(workout.title)} — {String(workout.reason)}</>
      )}
    />
  );
}
