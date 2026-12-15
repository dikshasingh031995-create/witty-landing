import { createFileRoute } from "@tanstack/react-router";

import { DashboardWorkspace } from "@/components/dashboard-workspace";

export const Route = createFileRoute("/dashboard/student")({
  component: StudentDashboardRoute,
});

function StudentDashboardRoute() {
  return <DashboardWorkspace role="student" />;
}
