import { CountPanel } from '../count/CountPanel';
import { HealthPanel } from '../health/HealthPanel';

export const DashboardPage = () => {
  return (
    <section className="dashboard-grid">
      <HealthPanel />
      <CountPanel />
    </section>
  );
};
