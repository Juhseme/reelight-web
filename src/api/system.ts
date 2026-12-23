import { useQuery } from '@tanstack/react-query'

export interface SystemStatus {
  status: 'up' | 'degraded'
  version: string
  database: 'up' | 'unavailable'
  checkedAt: string
}

async function fetchSystemStatus(signal: AbortSignal): Promise<SystemStatus> {
  const response = await fetch('/api/v1/system/status', {
    headers: { Accept: 'application/json' },
    signal,
  })
  if (!response.ok) {
    throw new Error(`System status request failed with ${response.status}`)
  }
  return response.json() as Promise<SystemStatus>
}

export function useSystemStatus() {
  return useQuery({
    queryKey: ['system-status'],
    queryFn: ({ signal }) => fetchSystemStatus(signal),
    refetchInterval: 30_000,
  })
}
