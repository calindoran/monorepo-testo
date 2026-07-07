import { type JSX } from 'react';
import { CountPanel } from '../count/CountPanel';
import { HealthPanel } from '../health/HealthPanel';

export const DashboardPage = (): JSX.Element => {
  return (
    <section className="dashboard-grid">
      <HealthPanel />
      <CountPanel />
    </section>
  );
};
