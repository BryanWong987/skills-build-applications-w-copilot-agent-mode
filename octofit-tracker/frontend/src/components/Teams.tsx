import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

type Team = { name: string; mascot?: string };
type TeamsResponse = { teams: Team[] };

export default function Teams() {
  const loadTeams = useCallback(
    () => getJson<TeamsResponse>('/api/teams'),
    [],
  );
  const { data, error, loading } = useApiResource(loadTeams);

  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      emptyText="No teams yet."
      items={data?.teams ?? null}
      loading={loading}
      error={error}
      renderItem={(team) => (
        <>{team.name}{team.mascot ? ` — ${team.mascot}` : ''}</>
      )}
    />
  );
}
