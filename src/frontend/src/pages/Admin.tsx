import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/hooks/useAuth";
import {
  useApproveInstructor,
  useGetCallerUserProfile,
  useGetPendingInstructorApplications,
  useGetPlatformConfig,
  useGetPlatformMetrics,
  useListPublishedCourses,
  useRejectInstructor,
  useSetCourseFeatured,
  useUpdatePlatformConfig,
} from "@/hooks/useBackend";
import type { InstructorApplicationInfo, PlatformConfig } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle,
  DollarSign,
  Settings,
  Star,
  Users,
  XCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserRole } from "../backend.d";

// ── Metric Card ───────────────────────────────────────────────────────────────

interface MetricCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  accentColor?: "primary" | "accent" | "secondary";
  ocid: string;
}

function MetricCard({
  label,
  value,
  icon,
  accentColor = "primary",
  ocid,
}: MetricCardProps) {
  const bg = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/15 text-accent-foreground",
    secondary: "bg-secondary/10 text-secondary",
  }[accentColor];

  return (
    <Card className="card-elevated" data-ocid={ocid}>
      <CardContent className="p-6 flex items-center gap-4">
        <div
          className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground font-body">{label}</p>
          <p className="font-display text-2xl font-bold text-foreground truncate">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Metrics Section ───────────────────────────────────────────────────────────

function MetricsSection() {
  const { data: metrics, isLoading } = useGetPlatformMetrics();

  const fmt = (val: bigint | undefined) =>
    val !== undefined ? Number(val).toLocaleString() : "—";

  const revenue =
    metrics?.totalRevenueCents !== undefined
      ? `$${(Number(metrics.totalRevenueCents) / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
      : "—";

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="card-elevated">
            <CardContent className="p-6 flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-xl" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-7 w-16" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      data-ocid="admin.metrics.section"
    >
      <MetricCard
        label="Total Students"
        value={fmt(metrics?.totalStudents)}
        icon={<Users className="h-5 w-5" />}
        accentColor="primary"
        ocid="admin.metrics.students_card"
      />
      <MetricCard
        label="Total Courses"
        value={fmt(metrics?.totalCourses)}
        icon={<BookOpen className="h-5 w-5" />}
        accentColor="secondary"
        ocid="admin.metrics.courses_card"
      />
      <MetricCard
        label="Total Revenue"
        value={revenue}
        icon={<DollarSign className="h-5 w-5" />}
        accentColor="accent"
        ocid="admin.metrics.revenue_card"
      />
    </div>
  );
}

// ── Applications Section ──────────────────────────────────────────────────────

function ApplicationsSection() {
  const { data: applications, isLoading } =
    useGetPendingInstructorApplications();
  const approveInstructor = useApproveInstructor();
  const rejectInstructor = useRejectInstructor();

  const handleApprove = async (app: InstructorApplicationInfo) => {
    try {
      await approveInstructor.mutateAsync(app.userId);
      toast.success("Instructor approved", {
        description: `User ${app.userId.toString().slice(0, 12)}… is now an instructor.`,
      });
    } catch {
      toast.error("Failed to approve instructor");
    }
  };

  const handleReject = async (app: InstructorApplicationInfo) => {
    try {
      await rejectInstructor.mutateAsync(app.userId);
      toast.success("Application rejected");
    } catch {
      toast.error("Failed to reject application");
    }
  };

  const formatDate = (ts: bigint) => {
    const ms = Number(ts) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card className="card-elevated" data-ocid="admin.applications.section">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-lg flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Pending Instructor Applications
          {applications && applications.length > 0 && (
            <Badge variant="secondary" className="ml-auto">
              {applications.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        ) : !applications || applications.length === 0 ? (
          <div
            className="p-10 text-center text-muted-foreground"
            data-ocid="admin.applications.empty_state"
          >
            <CheckCircle className="h-10 w-10 mx-auto mb-3 text-primary/40" />
            <p className="font-body text-sm">No pending applications</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User ID</TableHead>
                <TableHead>Apply Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((app, idx) => (
                <TableRow
                  key={app.userId.toString()}
                  data-ocid={`admin.applications.item.${idx + 1}`}
                >
                  <TableCell className="font-mono text-xs text-muted-foreground max-w-[200px] truncate">
                    {app.userId.toString()}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                    {formatDate(app.appliedAt)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-smooth"
                        onClick={() => handleReject(app)}
                        disabled={
                          rejectInstructor.isPending ||
                          approveInstructor.isPending
                        }
                        data-ocid={`admin.applications.reject_button.${idx + 1}`}
                      >
                        <XCircle className="h-3.5 w-3.5 mr-1" />
                        Reject
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleApprove(app)}
                        disabled={
                          approveInstructor.isPending ||
                          rejectInstructor.isPending
                        }
                        data-ocid={`admin.applications.confirm_button.${idx + 1}`}
                      >
                        <CheckCircle className="h-3.5 w-3.5 mr-1" />
                        Approve
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

// ── Courses Table Section ─────────────────────────────────────────────────────

function CoursesSection() {
  const { data: courses, isLoading } = useListPublishedCourses();
  const setFeatured = useSetCourseFeatured();

  const handleFeaturedToggle = async (courseId: bigint, featured: boolean) => {
    try {
      await setFeatured.mutateAsync({ courseId, featured });
      toast.success(featured ? "Course featured" : "Course unfeatured");
    } catch {
      toast.error("Failed to update course");
    }
  };

  return (
    <Card className="card-elevated" data-ocid="admin.courses.section">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-lg flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          All Courses
          {courses && (
            <Badge variant="outline" className="ml-auto">
              {courses.length} total
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        ) : !courses || courses.length === 0 ? (
          <div
            className="p-10 text-center text-muted-foreground"
            data-ocid="admin.courses.empty_state"
          >
            <BookOpen className="h-10 w-10 mx-auto mb-3 text-primary/40" />
            <p className="font-body text-sm">No courses published yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Featured</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course, idx) => (
                  <TableRow
                    key={course.id.toString()}
                    data-ocid={`admin.courses.item.${idx + 1}`}
                  >
                    <TableCell className="font-medium text-foreground max-w-[200px] truncate">
                      {course.title}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground max-w-[150px] truncate">
                      {course.instructorId.toString().slice(0, 16)}…
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={course.isPublished ? "default" : "secondary"}
                        className={
                          course.isPublished
                            ? "bg-primary/15 text-primary border-primary/30"
                            : ""
                        }
                      >
                        {course.isPublished ? "Published" : "Unpublished"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {course.isFeatured && (
                          <Star className="h-3.5 w-3.5 text-accent-foreground fill-accent" />
                        )}
                        <Switch
                          checked={course.isFeatured}
                          onCheckedChange={(checked) =>
                            handleFeaturedToggle(course.id, checked)
                          }
                          disabled={setFeatured.isPending}
                          aria-label={`Toggle featured for ${course.title}`}
                          data-ocid={`admin.courses.toggle.${idx + 1}`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Config Section ────────────────────────────────────────────────────────────

function ConfigSection() {
  const { data: config, isLoading } = useGetPlatformConfig();
  const updateConfig = useUpdatePlatformConfig();

  const [freeQueries, setFreeQueries] = useState<string>("");
  const [subPrice, setSubPrice] = useState<string>("");

  useEffect(() => {
    if (config) {
      setFreeQueries(config.freeAiQueriesPerWeek.toString());
      setSubPrice(config.subscriptionPriceUsd.toString());
    }
  }, [config]);

  const handleSave = async () => {
    if (!config) return;
    const fq = Number.parseInt(freeQueries, 10);
    const sp = Number.parseInt(subPrice, 10);
    if (Number.isNaN(fq) || fq < 0 || Number.isNaN(sp) || sp < 0) {
      toast.error("Please enter valid positive numbers");
      return;
    }
    const updated: PlatformConfig = {
      ...config,
      freeAiQueriesPerWeek: BigInt(fq),
      subscriptionPriceUsd: BigInt(sp),
    };
    try {
      await updateConfig.mutateAsync(updated);
      toast.success("Platform config saved", {
        description: "Changes will take effect immediately.",
      });
    } catch {
      toast.error("Failed to save config");
    }
  };

  return (
    <Card className="card-elevated" data-ocid="admin.config.section">
      <CardHeader className="pb-3">
        <CardTitle className="font-display text-lg flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          Platform Configuration
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-32 rounded-lg" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="freeQueries" className="text-sm font-medium">
                Free AI Queries per Week
              </Label>
              <Input
                id="freeQueries"
                type="number"
                min={0}
                value={freeQueries}
                onChange={(e) => setFreeQueries(e.target.value)}
                placeholder="e.g. 10"
                data-ocid="admin.config.free_queries_input"
              />
              <p className="text-xs text-muted-foreground">
                Number of free AI questions per week for non-subscribers
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subPrice" className="text-sm font-medium">
                Subscription Price (USD)
              </Label>
              <Input
                id="subPrice"
                type="number"
                min={0}
                value={subPrice}
                onChange={(e) => setSubPrice(e.target.value)}
                placeholder="e.g. 29"
                data-ocid="admin.config.subscription_price_input"
              />
              <p className="text-xs text-muted-foreground">
                Monthly subscription price charged in USD
              </p>
            </div>
            <div className="sm:col-span-2 pt-2 flex justify-end">
              <Button
                onClick={handleSave}
                disabled={updateConfig.isPending}
                className="min-w-[120px]"
                data-ocid="admin.config.save_button"
              >
                {updateConfig.isPending ? "Saving…" : "Save Changes"}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Admin Page ────────────────────────────────────────────────────────────────

function AdminContent() {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!profileLoading && isAuthenticated && profile) {
      if (profile.role !== UserRole.admin) {
        navigate({ to: "/" });
      }
    }
  }, [profile, profileLoading, isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-background" data-ocid="admin.page">
      {/* Page header band */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Settings className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Admin Panel
              </h1>
              <p className="text-sm text-muted-foreground">
                Platform management and configuration
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Metrics */}
        <section aria-label="Platform Metrics">
          <h2 className="font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Platform Metrics
          </h2>
          <MetricsSection />
        </section>

        {/* Applications */}
        <section aria-label="Instructor Applications">
          <h2 className="font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Instructor Applications
          </h2>
          <ApplicationsSection />
        </section>

        {/* All Courses */}
        <section aria-label="All Courses">
          <h2 className="font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Course Management
          </h2>
          <CoursesSection />
        </section>

        {/* Platform Config */}
        <section aria-label="Platform Config">
          <h2 className="font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Configuration
          </h2>
          <ConfigSection />
        </section>
      </div>
    </div>
  );
}

export default function Admin() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminContent />
    </ProtectedRoute>
  );
}
