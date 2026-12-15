import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  Award,
  BookMarked,
  BookOpen,
  Brain,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  FileQuestion,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Medal,
  Menu,
  Moon,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Target,
  UserRoundPlus,
  Users,
  X,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

type DashboardRole = "admin" | "teacher" | "student";

type Resource = {
  label: string;
  icon: typeof Users;
  color: string;
};

const RESOURCES: Resource[] = [
  { label: "Users", icon: Users, color: "bg-pink-100 text-pink-600" },
  { label: "Roles & Permissions", icon: Shield, color: "bg-amber-100 text-amber-600" },
  { label: "Branches", icon: Building2, color: "bg-emerald-100 text-emerald-600" },
  { label: "Courses", icon: BookOpen, color: "bg-indigo-100 text-indigo-600" },
  { label: "Batches", icon: CalendarDays, color: "bg-purple-100 text-purple-600" },
  { label: "Teachers", icon: UserRoundPlus, color: "bg-sky-100 text-sky-600" },
  { label: "Students", icon: GraduationCap, color: "bg-rose-100 text-rose-600" },
  { label: "Exams", icon: BookMarked, color: "bg-cyan-100 text-cyan-600" },
  { label: "Question Papers", icon: FileText, color: "bg-slate-100 text-slate-600" },
  { label: "Questions", icon: CircleHelp, color: "bg-teal-100 text-teal-600" },
  { label: "Question Sections", icon: FileQuestion, color: "bg-teal-100 text-teal-600" },
];

const WEEKLY_PROGRESS = [
  { day: "Mon", score: 42 },
  { day: "Tue", score: 58 },
  { day: "Wed", score: 50 },
  { day: "Thu", score: 76 },
  { day: "Fri", score: 68 },
  { day: "Sat", score: 88 },
  { day: "Sun", score: 80 },
];

const CLASS_PERFORMANCE = [
  { subject: "Maths", score: 82 },
  { subject: "Abacus", score: 74 },
  { subject: "Puzzles", score: 91 },
  { subject: "Writing", score: 68 },
  { subject: "Speech", score: 79 },
];

const ROLE_INFO: Record<
  DashboardRole,
  { name: string; title: string; greeting: string; initials: string }
> = {
  admin: {
    name: "Diksha Singh",
    title: "Administration Dashboard",
    greeting: "Hello, Diksha Singh",
    initials: "DS",
  },
  teacher: {
    name: "Riya Sharma",
    title: "Teacher Dashboard",
    greeting: "Good morning, Riya",
    initials: "RS",
  },
  student: {
    name: "Aarav",
    title: "My Learning Dashboard",
    greeting: "You're doing great, Aarav!",
    initials: "A",
  },
};

const SIDE_LINKS: Record<DashboardRole, { label: string; icon: typeof Users; target: string }[]> = {
  admin: [
    { label: "Dashboard", icon: LayoutDashboard, target: "overview" },
    ...RESOURCES.map((resource) => ({
      label: resource.label,
      icon: resource.icon,
      target: resource.label.toLowerCase().replace(/[^a-z]+/g, "-"),
    })),
  ],
  teacher: [
    { label: "Dashboard", icon: LayoutDashboard, target: "overview" },
    { label: "My students", icon: Users, target: "students" },
    { label: "My courses", icon: BookOpen, target: "courses" },
    { label: "Exams", icon: BookMarked, target: "exams" },
    { label: "Assignments", icon: ClipboardCheck, target: "assignments" },
    { label: "Reports", icon: Activity, target: "reports" },
  ],
  student: [
    { label: "My dashboard", icon: LayoutDashboard, target: "overview" },
    { label: "My courses", icon: BookOpen, target: "courses" },
    { label: "Practice", icon: Brain, target: "practice" },
    { label: "Achievements", icon: Award, target: "achievements" },
    { label: "Exams", icon: CalendarDays, target: "upcoming" },
  ],
};

function DashboardShell({ role, children }: { role: DashboardRole; children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [refreshedAt, setRefreshedAt] = useState("");
  const info = ROLE_INFO[role];
  const roleLinks = [
    { role: "admin" as const, label: "Admin", to: "/dashboard" as const },
    { role: "teacher" as const, label: "Teacher", to: "/dashboard/teacher" as const },
    { role: "student" as const, label: "Student", to: "/dashboard/student" as const },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-6 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
              className="lg:hidden"
              onClick={() => setSidebarOpen((open) => !open)}
            >
              {sidebarOpen ? <X /> : <Menu />}
            </Button>
            <Link to="/" className="flex items-center gap-3" aria-label="WittyWhiz home">
              <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 font-display text-lg font-extrabold text-white">
                W
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">WittyWhiz</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium text-slate-500 sm:inline">
              Demo workspace
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setDarkMode((current) => !current)}
            >
              {darkMode ? <Sun /> : <Moon />}
            </Button>
            <span className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-100">
              {info.initials}
            </span>
          </div>
        </header>

        <div className="flex min-h-[calc(100vh-4rem)]">
          {sidebarOpen ? (
            <button
              type="button"
              aria-label="Close navigation overlay"
              className="fixed inset-16 z-20 bg-slate-950/30 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          ) : null}
          <aside
            className={`fixed inset-y-16 left-0 z-30 w-64 overflow-y-auto border-r border-slate-200 bg-white p-3 transition-all lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${
              sidebarCollapsed ? "lg:w-20" : "lg:w-64"
            } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div
              className={`flex items-center justify-between px-3 py-4 ${sidebarCollapsed ? "lg:justify-center lg:px-0" : ""}`}
            >
              <div>
                <p
                  className={`font-display text-lg font-extrabold ${sidebarCollapsed ? "lg:hidden" : ""}`}
                >
                  {info.name}
                </p>
                <p className={`text-xs text-slate-500 ${sidebarCollapsed ? "lg:hidden" : ""}`}>
                  {role === "admin" ? "Admin" : role === "teacher" ? "Teacher" : "Student"}{" "}
                  workspace
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
                className="hidden lg:inline-flex"
                onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
              >
                {sidebarCollapsed ? <ChevronRight /> : <ChevronLeft />}
              </Button>
            </div>

            <p
              className={`px-3 pb-2 pt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 ${sidebarCollapsed ? "lg:hidden" : ""}`}
            >
              Workspace
            </p>
            <nav aria-label={`${role} dashboard`} className="space-y-1">
              {SIDE_LINKS[role].map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={`#${item.target}`}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      index === 0
                        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex size-8 items-center justify-center rounded-lg ${
                        index === 0
                          ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800"
                      }`}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className={`truncate ${sidebarCollapsed ? "lg:hidden" : ""}`}>
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-slate-100 px-2 pt-4 dark:border-slate-800">
              <p
                className={`px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 ${sidebarCollapsed ? "lg:hidden" : ""}`}
              >
                Preview roles
              </p>
              <div className="space-y-1">
                {roleLinks.map((item) => {
                  const active = item.role === role;
                  return (
                    <Link
                      key={item.role}
                      to={item.to}
                      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                        active
                          ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
                          : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className="size-2 rounded-full bg-indigo-400" />
                      <span className={sidebarCollapsed ? "lg:hidden" : ""}>{item.label} view</span>
                    </Link>
                  );
                })}
              </div>
              <Link
                to="/"
                className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <X className="size-4" />
                <span className={sidebarCollapsed ? "lg:hidden" : ""}>Back to public site</span>
              </Link>
            </div>
          </aside>

          <main id="overview" className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-[1440px]">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {info.title}
                  </h1>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                    <span>{info.greeting}</span>
                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      Administrator · Teacher · Learner
                    </span>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="default"
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() =>
                    setRefreshedAt(
                      new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                    )
                  }
                >
                  <RefreshCw />
                  Refresh preview
                </Button>
              </div>
              <div
                role="status"
                className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-900"
              >
                <span>
                  <strong>Sample dashboard data.</strong> No database or live account is connected
                  in this project.
                </span>
                {refreshedAt ? (
                  <span className="text-xs">Preview refreshed at {refreshedAt}</span>
                ) : null}
              </div>
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof Users;
  tone: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">{value}</p>
        </div>
        <span className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
          <Icon className="size-5" />
        </span>
      </div>
      <p className="mt-3 text-xs font-medium text-slate-500">{note}</p>
    </article>
  );
}

function SectionCard({
  title,
  description,
  id,
  icon: Icon,
  children,
}: {
  title: string;
  description?: string;
  id: string;
  icon: typeof Users;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold sm:text-xl">
            <Icon className="size-5 text-indigo-600" />
            {title}
          </h2>
          {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
        </div>
        <MoreHorizontal className="size-5 text-slate-400" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}

function AdminDashboard() {
  return (
    <DashboardShell role="admin">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        <MetricCard
          label="My Exams"
          value="1"
          note="No upcoming exams"
          icon={BookMarked}
          tone="bg-blue-50 text-blue-600"
        />
        <MetricCard
          label="My Courses"
          value="0"
          note="Teaching · 0 active"
          icon={BookOpen}
          tone="bg-green-50 text-green-600"
        />
        <MetricCard
          label="Class Attendance"
          value="75%"
          note="Today: not scheduled"
          icon={CheckCircle2}
          tone="bg-indigo-50 text-indigo-600"
        />
        <MetricCard
          label="Pending Grades"
          value="0"
          note="You're all caught up"
          icon={ClipboardCheck}
          tone="bg-purple-50 text-purple-600"
        />
        <MetricCard
          label="Total Users"
          value="5"
          note="Sample organization data"
          icon={Users}
          tone="bg-sky-50 text-sky-600"
        />
        <MetricCard
          label="Total Students"
          value="1"
          note="Sample organization data"
          icon={GraduationCap}
          tone="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <SectionCard
          id="courses"
          title="Course Management"
          description="Organize learning programs"
          icon={BookOpen}
        >
          <ActionTile
            title="Active Courses"
            detail="Manage courses and learning paths"
            tone="bg-slate-50 text-indigo-700"
          />
          <a
            href="#batches"
            className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
          >
            Manage Courses
          </a>
        </SectionCard>
        <SectionCard
          id="exams"
          title="Teaching Tools"
          description="Support learning and assessment"
          icon={Users}
        >
          <ActionTile
            title="Create Exams"
            detail="Design and schedule new exams"
            tone="bg-green-50 text-green-700"
          />
          <ActionTile
            title="Grade Exams"
            detail="Review and grade student submissions"
            tone="bg-amber-50 text-amber-700"
          />
          <ActionTile
            title="Manage Students"
            detail="View student progress and records"
            tone="bg-purple-50 text-purple-700"
          />
          <a
            href="#students"
            className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
          >
            View Students
          </a>
        </SectionCard>
        <SectionCard
          id="users"
          title="Administration"
          description="Manage access and organization setup"
          icon={Settings}
        >
          <ActionTile
            title="User Management"
            detail="Manage system users and permissions"
            tone="bg-rose-50 text-rose-700"
          />
          <a
            href="#roles-permissions"
            className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
          >
            Admin Panel
          </a>
        </SectionCard>
      </div>

      <SectionCard
        id="management"
        title="Workspace management"
        description="Quick links to the administration areas shown in your reference."
        icon={LayoutDashboard}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {RESOURCES.map((resource) => {
            const Icon = resource.icon;
            const id = resource.label.toLowerCase().replace(/[^a-z]+/g, "-");
            return (
              <a
                id={id}
                key={resource.label}
                href="#management"
                className="flex min-h-20 items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3 transition hover:border-indigo-200 hover:bg-indigo-50"
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${resource.color}`}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">{resource.label}</span>
                  <span className="text-xs text-slate-500">
                    Open {resource.label.toLowerCase()}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </SectionCard>
    </DashboardShell>
  );
}

function ActionTile({ title, detail, tone }: { title: string; detail: string; tone: string }) {
  return (
    <div className={`mb-3 rounded-xl p-3.5 ${tone}`}>
      <p className="text-sm font-bold">{title}</p>
      <p className="mt-0.5 text-xs opacity-80">{detail}</p>
    </div>
  );
}

function StudentDashboard() {
  const courses = [
    {
      title: "Maths & Number Sense",
      progress: 72,
      image: "/activity-maths.webp",
      progressClass: "[&>div]:bg-blue-500",
    },
    {
      title: "Abacus Adventures",
      progress: 48,
      image: "/activity-abacus.webp",
      progressClass: "[&>div]:bg-amber-500",
    },
    {
      title: "Puzzle Playground",
      progress: 86,
      image: "/activity-puzzles.webp",
      progressClass: "[&>div]:bg-emerald-500",
    },
  ];
  const badges = [
    { title: "7-day streak", icon: Sparkles, color: "bg-amber-100 text-amber-600" },
    { title: "Number ninja", icon: Brain, color: "bg-blue-100 text-blue-600" },
    { title: "Curious mind", icon: Award, color: "bg-purple-100 text-purple-600" },
  ];

  return (
    <DashboardShell role="student">
      <div className="grid gap-5 xl:grid-cols-[1.45fr_0.8fr]">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-500 p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5" /> Your learning adventure
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {ROLE_INFO.student.greeting}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">
              You're building brilliant skills every day. Ready for a little practice?
            </p>
            <Button asChild className="mt-5 bg-white text-indigo-700 hover:bg-indigo-50">
              <Link to="/lessons">
                <Sparkles /> Start today's practice
              </Link>
            </Button>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-7 -top-10 flex size-52 items-center justify-center rounded-full bg-white/10 text-8xl sm:right-8 sm:top-1/2 sm:-translate-y-1/2"
          >
            🧠
          </div>
        </section>
        <section className="rounded-3xl border border-amber-100 bg-amber-50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-amber-800">Weekly learning goal</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-amber-950">
                4 of 5 days
              </p>
            </div>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <Target />
            </span>
          </div>
          <Progress
            value={80}
            className="mt-5 h-3 bg-amber-200 [&>div]:bg-amber-500"
            aria-label="Weekly goal 80 percent complete"
          />
          <p className="mt-3 text-sm text-amber-800">
            One more practice day to earn your weekly star!
          </p>
        </section>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <SectionCard
          id="courses"
          title="My learning courses"
          description="Pick up where you left off."
          icon={BookOpen}
        >
          <div className="grid gap-3 md:grid-cols-3">
            {courses.map((course) => (
              <article
                key={course.title}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white"
              >
                <img src={course.image} alt="" className="h-28 w-full object-cover" />
                <div className="p-3.5">
                  <h3 className="min-h-10 text-sm font-bold">{course.title}</h3>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                    <span>Progress</span>
                    <span className="font-bold text-slate-700">{course.progress}%</span>
                  </div>
                  <Progress
                    value={course.progress}
                    className={`mt-2 h-2 ${course.progressClass}`}
                    aria-label={`${course.title} ${course.progress}% complete`}
                  />
                  <Button asChild variant="link" className="mt-2 h-auto p-0 text-indigo-600">
                    <Link to="/lessons">
                      Continue learning <span aria-hidden="true">→</span>
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          id="achievements"
          title="My badges"
          description="Look at what you've achieved!"
          icon={Medal}
        >
          <div className="space-y-3">
            {badges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.title}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
                >
                  <span
                    className={`flex size-10 items-center justify-center rounded-full ${badge.color}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-bold">{badge.title}</span>
                  <Check className="ml-auto size-4 text-emerald-600" />
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl bg-purple-50 p-3 text-sm text-purple-800">
            <strong>Next up:</strong> Finish a course to unlock your Learning Star.
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <SectionCard
          id="practice"
          title="My practice this week"
          description="A little practice adds up to a lot."
          icon={Activity}
        >
          <div
            className="h-56 w-full"
            role="img"
            aria-label="Bar chart of practice minutes during the week"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_PROGRESS} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="score" name="Practice minutes" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
        <SectionCard
          id="upcoming"
          title="Coming up"
          description="Be ready for your next challenge."
          icon={CalendarDays}
        >
          <div className="space-y-3">
            <UpcomingItem
              date="Dec 14"
              title="Maths practice challenge"
              detail="Number Sense · 10:00 AM"
              tone="bg-blue-50 text-blue-700"
            />
            <UpcomingItem
              date="Dec 16"
              title="Puzzle of the week"
              detail="Logic & Patterns · Anytime"
              tone="bg-purple-50 text-purple-700"
            />
            <UpcomingItem
              date="Dec 18"
              title="Abacus skills check"
              detail="Abacus · 11:30 AM"
              tone="bg-amber-50 text-amber-700"
            />
          </div>
          <Button asChild variant="outline" className="mt-4 w-full">
            <Link to="/guide">See this week's practice guide</Link>
          </Button>
        </SectionCard>
      </div>
    </DashboardShell>
  );
}

function UpcomingItem({
  date,
  title,
  detail,
  tone,
}: {
  date: string;
  title: string;
  detail: string;
  tone: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
      <span
        className={`flex min-w-14 flex-col items-center rounded-lg px-2 py-2 text-xs font-bold ${tone}`}
      >
        {date}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold">{title}</span>
        <span className="text-xs text-slate-500">{detail}</span>
      </span>
      <Clock3 className="ml-auto size-4 shrink-0 text-slate-400" />
    </div>
  );
}

type Exam = { name: string; course: string; date: string };

function TeacherDashboard() {
  const [exams, setExams] = useState<Exam[]>([
    { name: "Number sense check-in", course: "Maths · Group A", date: "Dec 18, 2026" },
    { name: "Patterns & puzzles", course: "Logic · Group B", date: "Dec 22, 2026" },
  ]);
  const [examDialogOpen, setExamDialogOpen] = useState(false);
  const [examName, setExamName] = useState("");
  const [examDate, setExamDate] = useState("");
  const [gradingComplete, setGradingComplete] = useState(false);

  function createExam(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const course = String(formData.get("course") || "Maths · Group A");
    if (!examName.trim() || !examDate) return;
    setExams((current) => [...current, { name: examName.trim(), course, date: examDate }]);
    setExamName("");
    setExamDate("");
    setExamDialogOpen(false);
  }

  return (
    <DashboardShell role="teacher">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total students"
          value="24"
          note="Across 3 learning groups"
          icon={Users}
          tone="bg-blue-50 text-blue-600"
        />
        <MetricCard
          label="Active courses"
          value="3"
          note="2 sessions scheduled today"
          icon={BookOpen}
          tone="bg-green-50 text-green-600"
        />
        <MetricCard
          label="Class attendance"
          value="92%"
          note="22 of 24 students present"
          icon={CheckCircle2}
          tone="bg-purple-50 text-purple-600"
        />
        <MetricCard
          label="To grade"
          value={gradingComplete ? "0" : "6"}
          note={gradingComplete ? "You're all caught up" : "Submissions need review"}
          icon={ClipboardCheck}
          tone="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard
          id="reports"
          title="Student performance"
          description="Average progress across your learning groups"
          icon={Activity}
        >
          <div
            className="h-64 w-full"
            role="img"
            aria-label="Bar chart showing average performance by subject"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CLASS_PERFORMANCE}
                margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="score" name="Average score" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          id="students"
          title="Students to check in"
          description="A quick look at recent progress"
          icon={Users}
        >
          <div className="space-y-4">
            <StudentProgress
              name="Aarav Mehta"
              group="Maths · Group A"
              progress={82}
              initials="AM"
              tone="bg-blue-100 text-blue-700"
            />
            <StudentProgress
              name="Mira Kapoor"
              group="Abacus · Group B"
              progress={64}
              initials="MK"
              tone="bg-purple-100 text-purple-700"
            />
            <StudentProgress
              name="Kabir Shah"
              group="Puzzles · Group A"
              progress={48}
              initials="KS"
              tone="bg-amber-100 text-amber-700"
            />
          </div>
          <a
            href="#students"
            className="mt-4 inline-flex text-sm font-bold text-indigo-600 hover:underline"
          >
            View all student reports →
          </a>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <SectionCard
          id="exams"
          title="Exams & assessments"
          description="Create and schedule classroom assessments"
          icon={BookMarked}
        >
          <div className="mb-4 flex justify-end">
            <Button
              type="button"
              className="bg-indigo-600 hover:bg-indigo-700"
              onClick={() => setExamDialogOpen(true)}
            >
              <Plus /> Create exam
            </Button>
          </div>
          <div className="space-y-2">
            {exams.map((exam, index) => (
              <div
                key={`${exam.name}-${index}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
              >
                <span>
                  <span className="block text-sm font-bold">{exam.name}</span>
                  <span className="text-xs text-slate-500">{exam.course}</span>
                </span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {exam.date}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          id="assignments"
          title="Assignments & grading"
          description="Review recent student work"
          icon={ClipboardCheck}
        >
          <div className="space-y-3">
            <AssignmentRow
              title="Addition practice"
              subtitle="Maths · 3 submissions"
              action="Review"
            />
            <AssignmentRow
              title="Pattern worksheet"
              subtitle="Logic · 2 submissions"
              action="Review"
            />
            <AssignmentRow
              title="Handwriting warm-up"
              subtitle="Writing · 1 submission"
              action="Review"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            className="mt-4 w-full"
            onClick={() => setGradingComplete((complete) => !complete)}
          >
            <CheckCircle2 />{" "}
            {gradingComplete ? "Restore sample grading queue" : "Mark all reviewed"}
          </Button>
        </SectionCard>
      </div>

      <Dialog open={examDialogOpen} onOpenChange={setExamDialogOpen}>
        <DialogContent>
          <form onSubmit={createExam} className="space-y-5">
            <DialogHeader>
              <DialogTitle>Create an exam</DialogTitle>
              <DialogDescription>
                This adds a sample exam to this preview only; it is not saved to a server.
              </DialogDescription>
            </DialogHeader>
            <label className="block space-y-2 text-sm font-semibold">
              Exam name
              <Input
                required
                value={examName}
                onChange={(event) => setExamName(event.target.value)}
                placeholder="e.g. Fractions check-in"
              />
            </label>
            <label className="block space-y-2 text-sm font-semibold">
              Course / group
              <select
                name="course"
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option>Maths · Group A</option>
                <option>Abacus · Group B</option>
                <option>Puzzles · Group A</option>
              </select>
            </label>
            <label className="block space-y-2 text-sm font-semibold">
              Exam date
              <Input
                required
                type="date"
                value={examDate}
                onChange={(event) => setExamDate(event.target.value)}
              />
            </label>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setExamDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
                Add to preview
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}

function StudentProgress({
  name,
  group,
  progress,
  initials,
  tone,
}: {
  name: string;
  group: string;
  progress: number;
  initials: string;
  tone: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${tone}`}
      >
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-2 text-sm">
          <span className="truncate font-bold">{name}</span>
          <span className="font-semibold">{progress}%</span>
        </div>
        <p className="text-xs text-slate-500">{group}</p>
        <Progress
          value={progress}
          className="mt-2 h-1.5 [&>div]:bg-emerald-500"
          aria-label={`${name} progress ${progress}%`}
        />
      </div>
    </div>
  );
}

function AssignmentRow({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action: string;
}) {
  const [reviewed, setReviewed] = useState(false);
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
      <span className="flex size-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
        <FileText className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">{title}</span>
        <span className="text-xs text-slate-500">{subtitle}</span>
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setReviewed((current) => !current)}
      >
        {reviewed ? "Reviewed" : action}
      </Button>
    </div>
  );
}

export function DashboardWorkspace({ role }: { role: DashboardRole }) {
  if (role === "admin") return <AdminDashboard />;
  if (role === "teacher") return <TeacherDashboard />;
  return <StudentDashboard />;
}
