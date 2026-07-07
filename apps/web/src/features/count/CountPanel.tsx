import { useSaveCountMutation } from 'api-hooks';
import { type JSX, useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { apiBaseUrl } from '../../lib/api';

export const CountPanel = (): JSX.Element => {
  const [countInput, setCountInput] = useState('1');
  const [lastSavedId, setLastSavedId] = useState<number | null>(null);

  const saveCountMutation = useSaveCountMutation({
    baseUrl: apiBaseUrl,
    mutation: {
      onSuccess: (data) => {
      setLastSavedId(data.id);
      setCountInput(String(data.value));
      },
    },
  });

  const onSave = async (): Promise<void> => {
    const parsed = Number(countInput);

    if (!Number.isInteger(parsed)) {
      return;
    }

    await saveCountMutation.mutateAsync(parsed);
  };

  return (
    <Card className="panel panel-write">
      <CardHeader>
        <CardTitle>Write Count</CardTitle>
        <CardDescription>Persist an integer value to `POST /api/count`.</CardDescription>
      </CardHeader>
      <CardContent className="stack">
        <label className="field-label" htmlFor="count-input">
          Count value
        </label>
        <Input
          id="count-input"
          type="number"
          inputMode="numeric"
          value={countInput}
          onChange={(event) => setCountInput(event.target.value)}
        />
        <Button onClick={() => void onSave()} disabled={saveCountMutation.isPending}>
          {saveCountMutation.isPending ? 'Saving...' : 'Save count'}
        </Button>

        {saveCountMutation.isError ? <p className="error-text">{saveCountMutation.error.message}</p> : null}
        {saveCountMutation.isSuccess ? (
          <p className="success-text">
            Saved value {saveCountMutation.data.value} as row #{saveCountMutation.data.id}
          </p>
        ) : null}
        {lastSavedId ? <p className="hint-text">Most recent row id: {lastSavedId}</p> : null}
      </CardContent>
    </Card>
  );
};
