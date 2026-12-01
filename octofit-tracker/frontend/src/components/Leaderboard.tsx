import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type LeaderboardEntry = { rank: number; teamName: string; totalPoints: number };
type LeaderboardResponse = { leaderboard: LeaderboardEntry[] };

export default function Leaderboard() {
  const loadLeaderboard = useCallback(
    () => getJson<LeaderboardResponse>('/api/leaderboard'),
    [],
  );
  const { data, error, loading } = useApiResource(loadLeaderboard);

  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      emptyText="No leaderboard rankings or scores yet."
      items={data?.leaderboard ?? null}
      loading={loading}
      error={error}
      renderItem={(entry) => (
        <>#{entry.rank} {entry.teamName} — {entry.totalPoints} points</>
      )}
    />
  );
}
