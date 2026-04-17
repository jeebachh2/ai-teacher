import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useGetCallerUserProfile,
  useGetPlatformConfig,
  useListMyEnrollments,
  useListPublishedCourses,
} from "@/hooks/useBackend";
import type { Course, Enrollment, SubscriptionStatus } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Brain,
  ChevronRight,
  Crown,
  Edit2,
  MessageSquare,
  Play,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { EditProfileDialog } from "./Dashboard/EditProfileDialog";

// ── Helpers ───────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatExpiry(ts: bigint): string {
  const date = new Date(Number(ts) / 1_000_000);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function isSubscriptionActive(status: SubscriptionStatus): boolean {
  return status.__kind__ === "active";
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SubscriptionBanner({
  profile,
}: {
  profile: NonNullable<ReturnType<typeof useGetCallerUserProfile>["data"]>;
}) {
  const status = profile.subscriptionStatus;
  const isPaid = isSubscriptionActive(status);

  if (isPaid) {
    const expiresAt =
      status.__kind__ === "active" ? status.active.expiresAt : 0n;
    return (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between rounded-xl bg-primary/10 border border-primary/20 px-5 py-3.5"
        data-ocid="dashboard.subscription_banner"
      >
        <div className="flex items-center gap-3">
          <Crown className="h-5 w-5 text-primary" />
          <div>
            <p className="text-sm font-semibold text-primary">Premium Member</p>
            <p className="text-xs text-muted-foreground">
              Renews {formatExpiry(expiresAt)}
            </p>
          </div>
        </div>
        <Badge className="bg-primary/15 text-primary border-primary/30 gap-1">
          <Sparkles className="h-3 w-3" /> Active
        </Badge>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between rounded-xl bg-accent/10 border border-accent/25 px-5 py-3.5"
      data-ocid="dashboard.subscription_banner"
    >
      <div className="flex items-center gap-3">
        <Zap className="h-5 w-5 text-accent-foreground" />
        <div>
          <p className="text-sm font-semibold text-foreground">Free Plan</p>
          <p className="text-xs text-muted-foreground">
            Unlock unlimited AI & all courses
          </p>
        </div>
      </div>
      <Link to="/subscription">
        <Button
          size="sm"
          className="gap-1.5 font-semibold"
          data-ocid="dashboard.upgrade_cta"
        >
          <Crown className="h-3.5 w-3.5" /> Upgrade
        </Button>
      </Link>
    </motion.div>
  );
}

function AIQueriesCard({
  profile,
  freeLimit,
}: {
  profile: NonNullable<ReturnType<typeof useGetCallerUserProfile>["data"]>;
  freeLimit: number;
}) {
  const isPaid = isSubscriptionActive(profile.subscriptionStatus);
  const used = Number(profile.aiQueriesThisWeek);
  const remaining = Math.max(0, freeLimit - used);
  const pct = isPaid ? 100 : Math.round((remaining / freeLimit) * 100);

  return (
    <Card className="card-elevated" data-ocid="dashboard.ai_queries_card">
      <CardHeader className="pb-2 pt-4 px-5 flex flex-row items-center gap-2">
        <Brain className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-foreground">
          AI Queries This Week
        </span>
      </CardHeader>
      <CardContent className="px-5 pb-4">
        {isPaid ? (
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-display font-bold text-primary">
              ∞
            </span>
            <span className="text-sm text-muted-foreground ml-1">
              Unlimited
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-display font-bold text-primary">
                {remaining}
              </span>
              <span className="text-sm text-muted-foreground">
                of {freeLimit} remaining
              </span>
            </div>
            <Progress value={pct} className="h-2" />
          </>
        )}
      </CardContent>
    </Card>
  );
}

function CourseCard({
  course,
  enrollment,
  totalLessons,
  index,
}: {
  course: Course;
  enrollment: Enrollment;
  totalLessons: number;
  index: number;
}) {
  const completedCount = enrollment.completedLessons.length;
  const progressPct =
    completedCount > 0
      ? Math.round((completedCount / Math.max(totalLessons, 1)) * 100)
      : 0;
  const isStarted = completedCount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <Card
        className="card-elevated group overflow-hidden transition-smooth hover:shadow-lg hover:-translate-y-0.5"
        data-ocid={`dashboard.course_card.${index + 1}`}
      >
        {/* Cover image */}
        <div className="relative h-40 overflow-hidden bg-muted">
          {course.coverImage ? (
            <img
              src={course.coverImage}
              alt={course.title}
              className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10">
              <BookOpen className="h-10 w-10 text-primary/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <Badge className="absolute top-2 right-2 bg-card/90 text-foreground border-border text-xs">
            {course.category}
          </Badge>
        </div>

        <CardContent className="p-4 space-y-3">
          <h3 className="font-display font-semibold text-foreground line-clamp-2 text-sm leading-snug">
            {course.title}
          </h3>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span>
                {isStarted ? `${completedCount} lessons done` : "Not started"}
              </span>
              <span className="font-medium text-foreground">
                {progressPct}%
              </span>
            </div>
            <Progress value={progressPct} className="h-1.5" />
          </div>

          <Link
            to="/courses/$courseId"
            params={{ courseId: course.id.toString() }}
          >
            <Button
              size="sm"
              variant={isStarted ? "outline" : "default"}
              className="w-full gap-2 mt-1 font-medium"
              data-ocid={`dashboard.course_resume_button.${index + 1}`}
            >
              <Play className="h-3.5 w-3.5" />
              {isStarted ? "Resume" : "Start Learning"}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function EmptyEnrollments() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="col-span-full flex flex-col items-center justify-center py-16 text-center"
      data-ocid="dashboard.enrollments_empty_state"
    >
      <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
        <BookOpen className="h-9 w-9 text-primary" />
      </div>
      <h3 className="font-display text-xl font-bold text-foreground mb-2">
        No courses yet
      </h3>
      <p className="text-muted-foreground text-sm mb-6 max-w-xs">
        Explore our library and enroll in your first course to start learning
        with AI.
      </p>
      <Link to="/courses">
        <Button
          className="gap-2 font-semibold"
          data-ocid="dashboard.browse_courses_cta"
        >
          <Star className="h-4 w-4" /> Browse Courses
        </Button>
      </Link>
    </motion.div>
  );
}

function RecentChatItem({ course, index }: { course: Course; index: number }) {
  return (
    <Link
      to="/courses/$courseId"
      params={{ courseId: course.id.toString() }}
      data-ocid={`dashboard.recent_chat.${index + 1}`}
    >
      <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/60 transition-smooth cursor-pointer group">
        <div className="h-9 w-9 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
          <MessageSquare className="h-4 w-4 text-secondary-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {course.title}
          </p>
          <p className="text-xs text-muted-foreground">
            AI session • tap to continue
          </p>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-smooth" />
      </div>
    </Link>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────

export default function Dashboard() {
  const { isAuthenticated, login } = useAuth();
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const { data: enrollments = [], isLoading: enrollmentsLoading } =
    useListMyEnrollments();
  const { data: courses = [], isLoading: coursesLoading } =
    useListPublishedCourses();
  const { data: platformConfig } = useGetPlatformConfig();
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const freeLimit = platformConfig
    ? Number(platformConfig.freeAiQueriesPerWeek)
    : 10;

  // Map enrollments to courses
  const enrolledCourses = useMemo(() => {
    return enrollments
      .map((enrollment) => {
        const course = courses.find((c) => c.id === enrollment.courseId);
        return course ? { course, enrollment } : null;
      })
      .filter(Boolean) as { course: Course; enrollment: Enrollment }[];
  }, [enrollments, courses]);

  // Total lessons per course (from lesson list if available; fallback to completed count)
  const lessonCountByCourseId = useMemo(() => {
    const map: Record<string, number> = {};
    for (const { course, enrollment } of enrolledCourses) {
      // Use completed count as minimum floor; actual total not available here
      map[course.id.toString()] = Math.max(
        enrollment.completedLessons.length,
        1,
      );
    }
    return map;
  }, [enrolledCourses]);

  // Recent chat: last 3 enrolled courses
  const recentChatCourses = enrolledCourses.slice(0, 3).map((e) => e.course);

  const isLoading = profileLoading || enrollmentsLoading || coursesLoading;

  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4"
        data-ocid="dashboard.auth_gate"
      >
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Brain className="h-9 w-9 text-primary" />
        </div>
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Sign in to access your dashboard
          </h2>
          <p className="text-muted-foreground text-sm">
            Track progress, chat with AI teachers, and manage your learning
            journey.
          </p>
        </div>
        <Button
          size="lg"
          className="gap-2 font-semibold"
          onClick={login}
          data-ocid="dashboard.login_button"
        >
          Sign in with Internet Identity
        </Button>
      </div>
    );
  }

  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
      data-ocid="dashboard.page"
    >
      {/* Welcome greeting */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          {isLoading ? (
            <Skeleton className="h-9 w-56 mb-1" />
          ) : (
            <h1 className="font-display text-3xl font-bold text-foreground">
              Welcome back,{" "}
              <span className="text-primary">{profile?.name ?? "Learner"}</span>{" "}
              👋
            </h1>
          )}
          <p className="text-muted-foreground text-sm mt-1">
            Here's your learning overview
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1.5 px-3 py-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium">
              {enrolledCourses.length} enrolled
            </span>
          </Badge>
        </div>
      </motion.div>

      {/* Subscription banner + AI queries */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Skeleton className="h-16 rounded-xl lg:col-span-2" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
      ) : profile ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <SubscriptionBanner profile={profile} />
          </div>
          <AIQueriesCard profile={profile} freeLimit={freeLimit} />
        </div>
      ) : null}

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Enrolled courses – 3 columns */}
        <section
          className="xl:col-span-3 space-y-4"
          data-ocid="dashboard.courses_section"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" /> My Courses
            </h2>
            <Link to="/courses">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary gap-1"
                data-ocid="dashboard.browse_more_link"
              >
                Browse more <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-40 w-full rounded-none" />
                  <CardContent className="p-4 space-y-3">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-2 w-full" />
                    <Skeleton className="h-8 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrolledCourses.length === 0 ? (
                <EmptyEnrollments />
              ) : (
                enrolledCourses.map(({ course, enrollment }, i) => (
                  <CourseCard
                    key={course.id.toString()}
                    course={course}
                    enrollment={enrollment}
                    totalLessons={
                      lessonCountByCourseId[course.id.toString()] ?? 1
                    }
                    index={i}
                  />
                ))
              )}
            </div>
          )}
        </section>

        {/* Sidebar: Profile + Recent Chat */}
        <aside className="xl:col-span-1 space-y-6">
          {/* Profile card */}
          <section data-ocid="dashboard.profile_section">
            <Card className="card-elevated">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-base font-bold text-foreground">
                    My Profile
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-primary"
                    onClick={() => setEditProfileOpen(true)}
                    data-ocid="dashboard.edit_profile_button"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    <span className="sr-only">Edit profile</span>
                  </Button>
                </div>

                {isLoading ? (
                  <div className="flex flex-col items-center gap-3">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center gap-2">
                    <Avatar className="h-16 w-16 ring-2 ring-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-lg">
                        {profile?.name ? getInitials(profile.name) : "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">
                        {profile?.name ?? "Anonymous"}
                      </p>
                      {profile?.bio ? (
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-3">
                          {profile.bio}
                        </p>
                      ) : (
                        <p className="text-xs text-muted-foreground mt-0.5 italic">
                          No bio yet
                        </p>
                      )}
                    </div>
                    <Badge
                      variant="outline"
                      className="text-xs capitalize mt-1"
                    >
                      {profile?.role ?? "student"}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </section>

          {/* Recent AI chat activity */}
          <section data-ocid="dashboard.recent_chat_section">
            <Card className="card-elevated">
              <CardHeader className="px-5 pt-4 pb-2 flex flex-row items-center gap-2">
                <MessageSquare className="h-4 w-4 text-secondary-foreground" />
                <span className="text-sm font-semibold text-foreground">
                  Recent AI Sessions
                </span>
              </CardHeader>
              <CardContent className="px-3 pb-3">
                {isLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-3 p-2">
                        <Skeleton className="h-9 w-9 rounded-full flex-shrink-0" />
                        <div className="flex-1 space-y-1.5">
                          <Skeleton className="h-3 w-full" />
                          <Skeleton className="h-2.5 w-2/3" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : recentChatCourses.length === 0 ? (
                  <div
                    className="flex flex-col items-center justify-center py-6 text-center"
                    data-ocid="dashboard.recent_chat_empty_state"
                  >
                    <MessageSquare className="h-7 w-7 text-muted-foreground/50 mb-2" />
                    <p className="text-xs text-muted-foreground">
                      No AI sessions yet. Start a course to chat with your AI
                      teacher.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-0.5">
                    {recentChatCourses.map((course, i) => (
                      <RecentChatItem
                        key={course.id.toString()}
                        course={course}
                        index={i}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </section>
        </aside>
      </div>

      {/* Edit Profile Dialog */}
      {profile && (
        <EditProfileDialog
          open={editProfileOpen}
          onClose={() => setEditProfileOpen(false)}
          currentName={profile.name}
          currentBio={profile.bio}
        />
      )}
    </div>
  );
}
