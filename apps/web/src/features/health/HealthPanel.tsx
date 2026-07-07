import { useHealthQuery } from 'api-hooks';
import { Activity, Database, RefreshCcw } from 'lucide-react';
import { type JSX, useMemo } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { apiBaseUrl } from '../../lib/api';

export const HealthPanel = (): JSX.Element => {
  const healthQuery = useHealthQuery({
    baseUrl: apiBaseUrl,
    refetchInterval: 10000,
  });

  const dbBadgeVariant = useMemo(() => {
    if (!healthQuery.data) {
      return 'warning' as const;
    }

    return healthQuery.data.db.state === 'connected' ? ('success' as const) : ('warning' as const);
  }, [healthQuery.data]);

  return (
    <Card className="panel panel-health">
      <CardHeader>
        <CardTitle>Service Health</CardTitle>
        <CardDescription>Live API and database status (refreshes every 10s).</CardDescription>
      </CardHeader>
      <CardContent className="stack">
        <div className="metric-row">
          <span className="metric-label">
            <Activity size={16} />
            API Status
          </span>
          <Badge variant={healthQuery.isError ? 'warning' : 'success'}>
            {healthQuery.isError ? 'Unavailable' : 'Online'}
          </Badge>
        </div>
        <div className="metric-row">
          <span className="metric-label">
            <Database size={16} />
            DB Driver
          </span>
          <Badge variant={dbBadgeVariant}>{healthQuery.data?.db.driver ?? '...'}</Badge>
        </div>
        <div className="metric-row">
          <span className="metric-label">DB State</span>
          <span className="metric-value">{healthQuery.data?.db.state ?? 'loading'}</span>
        </div>
        {healthQuery.isError ? (
          <p className="error-text">{healthQuery.error.message}</p>
        ) : (
          <p className="hint-text">Last ping: {healthQuery.data?.timestamp ?? '...'}</p>
        )}
        <Button variant="secondary" onClick={() => void healthQuery.refetch()}>
          <RefreshCcw size={16} />
          Refresh now
        </Button>
      </CardContent>
    </Card>
  );
};
