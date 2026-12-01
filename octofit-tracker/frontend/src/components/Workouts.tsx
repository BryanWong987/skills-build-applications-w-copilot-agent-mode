import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type WorkoutSuggestion = { title: string; reason: string };
type WorkoutSuggestionsResponse = { suggestions: WorkoutSuggestion[] };

export default function Workouts() {
  const email = 'mona@example.com';
  const loadSuggestions = useCallback(
    () => getJson<WorkoutSuggestionsResponse>(`/api/workouts/suggestions/${encodeURIComponent(email)}`),
    [email],
  );
  const { data, error, loading } = useApiResource(loadSuggestions);

  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      emptyText="No workout suggestions yet."
      items={data?.suggestions ?? null}
      loading={loading}
      error={error}
      renderItem={(workout) => (
        <>{workout.title} — {workout.reason}</>
      )}
    />
  );
}
