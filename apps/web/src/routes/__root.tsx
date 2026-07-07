import { Link, Outlet, createRootRoute } from '@tanstack/react-router';
import { type JSX } from 'react';
import { apiBaseUrl } from '../lib/api';

const RootLayout = (): JSX.Element => {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">monorepo-testo</p>
          <h1>API Console</h1>
        </div>
        <nav className="nav">
          <Link to="." className="nav-link" activeProps={{ className: 'nav-link active' }}>
            Dashboard
          </Link>
          <a className="nav-link" href={`${apiBaseUrl}/api/docs/`} target="_blank" rel="noreferrer">
            Swagger
          </a>
        </nav>
      </header>
      <Outlet />
    </main>
  );
};

export const Route = createRootRoute({
  component: RootLayout,
});
