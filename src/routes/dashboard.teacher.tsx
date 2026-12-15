import { createFileRoute } from "@tanstack/react-router";

import { DashboardWorkspace } from "@/components/dashboard-workspace";

export const Route = createFileRoute("/dashboard/teacher")({
  component: TeacherDashboardRoute,
});

function TeacherDashboardRoute() {
  return <DashboardWorkspace role="teacher" />;
}
