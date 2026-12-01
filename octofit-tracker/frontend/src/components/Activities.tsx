import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type Activity = { type: string; minutes: number; points: number };
type ActivitiesResponse = { activities: Activity[] };

export default function Activities() {
  const loadActivities = useCallback(
    () => getJson<ActivitiesResponse>('/api/activities'),
    [],
  );
  const { data, error, loading } = useApiResource(loadActivities);

  return (
    <CapabilityCard
      title="Activities"
      description="Track student activity minutes and points."
      emptyText="No activities yet."
      items={data?.activities ?? null}
      loading={loading}
      error={error}
      renderItem={(activity) => (
        <>{activity.type} — {activity.minutes} minutes, {activity.points} points</>
      )}
    />
  );
}
