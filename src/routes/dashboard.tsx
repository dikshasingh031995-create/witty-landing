import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";

import { DashboardWorkspace } from "@/components/dashboard-workspace";

export const Route = createFileRoute("/dashboard")({
  component: AdminDashboardRoute,
});

function AdminDashboardRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return pathname === "/dashboard" ? <DashboardWorkspace role="admin" /> : <Outlet />;
}
