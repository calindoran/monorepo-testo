import type { QueryClient } from '@tanstack/react-query';
import { Link, Outlet, createRootRouteWithContext } from '@tanstack/react-router';

const RootLayout = () => {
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
          <a
            className="nav-link"
            href={`http://localhost:4000/api/docs/`}
            target="_blank"
            rel="noreferrer"
          >
            Swagger
          </a>
        </nav>
      </header>
      <Outlet />
    </main>
  );
};

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  beforeLoad: ({ context }) => {
    if (!context.queryClient) {
      throw new Error(
        'QueryClient is not available in the context. Make sure to provide it in the router configuration.',
      );
    }
  },
  component: RootLayout,
});
