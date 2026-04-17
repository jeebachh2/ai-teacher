import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useConfirmPaidEnrollment,
  useCreateCourseCheckout,
  useEnrollFree,
  useGetCourse,
  useGetEnrollment,
  useGetUserProfile,
  useListCourseLessons,
} from "@/hooks/useBackend";
import type { CourseId } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  Lock,
  Play,
  Star,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ── Helpers ────────────────────────────────────────────────────────────────────

function formatPrice(cents: bigint): string {
  if (cents === 0n) return "Free";
  const dollars = Number(cents) / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(dollars);
}

function isPaidCourse(priceInCents: bigint): boolean {
  return priceInCents > 0n;
}

// ── Skeleton ───────────────────────────────────────────────────────────────────

function CourseDetailSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-72 bg-muted animate-pulse" />
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
        <div>
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// ── Not Found ──────────────────────────────────────────────────────────────────

function CourseNotFound() {
  const navigate = useNavigate();
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center"
      data-ocid="course_detail.not_found"
    >
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
        <BookOpen className="w-10 h-10 text-muted-foreground" />
      </div>
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-2">
          Course Not Found
        </h1>
        <p className="text-muted-foreground max-w-md">
          This course doesn't exist or may have been removed. Browse our course
          catalog to find something that interests you.
        </p>
      </div>
      <Button
        onClick={() => navigate({ to: "/courses" })}
        data-ocid="course_detail.browse_courses_button"
      >
        Browse Courses
      </Button>
    </div>
  );
}

// ── Lesson Item ────────────────────────────────────────────────────────────────

interface LessonItemProps {
  index: number;
  title: string;
  isLocked: boolean;
  isCompleted: boolean;
  onClick?: () => void;
}

function LessonItem({
  index,
  title,
  isLocked,
  isCompleted,
  onClick,
}: LessonItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`flex items-center gap-3 p-3 rounded-lg border transition-smooth ${
        isLocked
          ? "bg-muted/40 border-border cursor-not-allowed opacity-70"
          : "bg-card border-border hover:border-primary/50 hover:bg-primary/5 cursor-pointer"
      }`}
      onClick={!isLocked ? onClick : undefined}
      data-ocid={`course_detail.lesson.${index + 1}`}
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground">
        {index + 1}
      </div>
      <span className="flex-1 text-sm font-medium text-foreground min-w-0 truncate">
        {title}
      </span>
      <div className="flex-shrink-0">
        {isCompleted ? (
          <CheckCircle2 className="w-4 h-4 text-primary" />
        ) : isLocked ? (
          <Lock className="w-4 h-4 text-muted-foreground" />
        ) : (
          <Play className="w-4 h-4 text-primary" />
        )}
      </div>
    </motion.div>
  );
}

// ── Enrollment Card ────────────────────────────────────────────────────────────

interface EnrollmentCardProps {
  courseId: CourseId;
  priceInCents: bigint;
  isEnrolled: boolean;
  firstLessonId: bigint | null;
  completedLessons: bigint[];
  isAuthenticated: boolean;
  onLogin: () => void;
}

function EnrollmentCard({
  courseId,
  priceInCents,
  isEnrolled,
  firstLessonId,
  completedLessons,
  isAuthenticated,
  onLogin,
}: EnrollmentCardProps) {
  const navigate = useNavigate();
  const isPaid = isPaidCourse(priceInCents);
  const enrollFree = useEnrollFree();
  const createCheckout = useCreateCourseCheckout();
  const confirmEnrollment = useConfirmPaidEnrollment();

  // Handle Stripe redirect back
  const confirmMutate = confirmEnrollment.mutate;
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    const success = params.get("success");

    if (success === "1" && sessionId && !isEnrolled) {
      confirmMutate(
        { courseId, stripeSessionId: sessionId },
        {
          onSuccess: () => {
            toast.success("Enrollment confirmed! Welcome to the course.", {
              duration: 5000,
            });
            // Clean up URL params
            const url = new URL(window.location.href);
            url.searchParams.delete("session_id");
            url.searchParams.delete("success");
            window.history.replaceState({}, "", url.toString());
          },
          onError: () => {
            toast.error(
              "Could not confirm enrollment. Please contact support.",
            );
          },
        },
      );
    }
  }, [courseId, isEnrolled, confirmMutate]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      onLogin();
      return;
    }

    if (!isPaid) {
      enrollFree.mutate(courseId, {
        onSuccess: () => {
          toast.success("You're enrolled! Start learning now.", {
            duration: 4000,
          });
        },
        onError: () => toast.error("Enrollment failed. Please try again."),
      });
      return;
    }

    const successUrl = `${window.location.href}?success=1&session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = window.location.href;
    createCheckout.mutate(
      { courseId, successUrl, cancelUrl },
      {
        onSuccess: (checkoutUrl) => {
          window.location.href = checkoutUrl;
        },
        onError: () =>
          toast.error("Could not start checkout. Please try again."),
      },
    );
  };

  const handleContinue = () => {
    if (!firstLessonId) return;
    navigate({
      to: "/courses/$courseId/learn/$lessonId",
      params: {
        courseId: courseId.toString(),
        lessonId: firstLessonId.toString(),
      },
    });
  };

  const isLoading =
    enrollFree.isPending ||
    createCheckout.isPending ||
    confirmEnrollment.isPending;

  return (
    <Card
      className="sticky top-6 border-border shadow-lg overflow-hidden"
      data-ocid="course_detail.enrollment_card"
    >
      {/* Price header */}
      <div className="bg-primary px-6 py-5">
        <div className="text-primary-foreground font-display text-3xl font-bold">
          {formatPrice(priceInCents)}
        </div>
        {isPaid && (
          <p className="text-primary-foreground/70 text-sm mt-1">
            One-time purchase · Lifetime access
          </p>
        )}
        {!isPaid && (
          <p className="text-primary-foreground/70 text-sm mt-1">
            Free forever · No credit card needed
          </p>
        )}
      </div>

      <CardContent className="p-6 space-y-4">
        {confirmEnrollment.isPending && (
          <div
            className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg p-3"
            data-ocid="course_detail.confirming_state"
          >
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Confirming your enrollment…
          </div>
        )}

        {isEnrolled ? (
          <Button
            className="w-full h-12 text-base font-semibold"
            onClick={handleContinue}
            disabled={!firstLessonId}
            data-ocid="course_detail.continue_learning_button"
          >
            <Play className="w-4 h-4 mr-2" />
            Continue Learning
          </Button>
        ) : (
          <Button
            className="w-full h-12 text-base font-semibold"
            onClick={handleEnroll}
            disabled={isLoading}
            data-ocid="course_detail.enroll_button"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                {isPaid ? "Redirecting to checkout…" : "Enrolling…"}
              </span>
            ) : isPaid ? (
              `Enroll for ${formatPrice(priceInCents)}`
            ) : (
              "Enroll for Free"
            )}
          </Button>
        )}

        {isEnrolled && (
          <div
            className="flex items-center gap-2 text-sm text-secondary bg-secondary/10 rounded-lg p-3"
            data-ocid="course_detail.enrolled_badge"
          >
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>
              You are enrolled ·{" "}
              <span className="font-medium">
                {completedLessons.length} lesson
                {completedLessons.length !== 1 ? "s" : ""} completed
              </span>
            </span>
          </div>
        )}

        <Separator />

        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-primary flex-shrink-0" />
            Certificate on completion
          </li>
          <li className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" />
            Learn at your own pace
          </li>
          <li className="flex items-center gap-2">
            <Star className="w-4 h-4 text-accent flex-shrink-0" />
            AI teacher for instant doubt solving
          </li>
          <li className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
            Full course materials included
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function CourseDetail() {
  const { courseId: courseIdParam } = useParams({ from: "/courses/$courseId" });
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const courseId = (() => {
    try {
      return BigInt(courseIdParam);
    } catch {
      return undefined;
    }
  })();

  const { data: course, isLoading: courseLoading } = useGetCourse(courseId);
  const { data: lessons = [], isLoading: lessonsLoading } =
    useListCourseLessons(courseId);
  const { data: enrollment, isLoading: enrollmentLoading } = useGetEnrollment(
    isAuthenticated ? courseId : undefined,
  );

  // Fetch instructor profile
  const { data: instructorProfile } = useGetUserProfile(
    course?.instructorId ?? undefined,
  );

  const [showAllLessons, setShowAllLessons] = useState(false);

  const isEnrolled = !!enrollment;
  const isPaid = course ? isPaidCourse(course.priceInCents) : false;

  const completedLessons = enrollment?.completedLessons ?? [];
  const sortedLessons = [...lessons].sort((a, b) => Number(a.order - b.order));

  // First incomplete lesson for "Continue Learning"
  const firstIncompleteLessonId = (() => {
    const incomplete = sortedLessons.find(
      (l) => !completedLessons.includes(l.id),
    );
    return incomplete?.id ?? sortedLessons[0]?.id ?? null;
  })();

  const visibleLessons = showAllLessons
    ? sortedLessons
    : sortedLessons.slice(0, 5);

  const isLoading = courseLoading || lessonsLoading || enrollmentLoading;

  if (isLoading) return <CourseDetailSkeleton />;
  if (!course) return <CourseNotFound />;

  return (
    <div className="min-h-screen bg-background" data-ocid="course_detail.page">
      {/* Hero banner */}
      <div className="relative bg-card border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/5 to-transparent" />
        {course.coverImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: `url(${course.coverImage})` }}
          />
        )}
        <div className="relative max-w-6xl mx-auto px-4 py-12">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge
                variant="secondary"
                className="text-xs"
                data-ocid="course_detail.category_badge"
              >
                {course.category}
              </Badge>
              {course.isFeatured && (
                <Badge
                  className="text-xs bg-accent text-accent-foreground"
                  data-ocid="course_detail.featured_badge"
                >
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
              <Badge
                variant="outline"
                className="text-xs font-semibold"
                data-ocid="course_detail.price_badge"
              >
                {formatPrice(course.priceInCents)}
              </Badge>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4"
              data-ocid="course_detail.title"
            >
              {course.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                <span data-ocid="course_detail.instructor_name">
                  {instructorProfile?.name ?? "Instructor"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>{lessons.length} lessons</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Cover image (if present) */}
      {course.coverImage && (
        <div className="max-w-6xl mx-auto px-4 -mt-2">
          <div className="lg:hidden w-full h-52 rounded-xl overflow-hidden border border-border shadow-md">
            <img
              src={course.coverImage}
              alt={course.title}
              className="w-full h-full object-cover"
              data-ocid="course_detail.cover_image"
            />
          </div>
        </div>
      )}

      {/* Body */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card rounded-xl border border-border p-6"
              data-ocid="course_detail.description_section"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-3">
                About This Course
              </h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </motion.section>

            {/* Curriculum */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              data-ocid="course_detail.curriculum_section"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Course Curriculum
                </h2>
                <span className="text-sm text-muted-foreground">
                  {lessons.length} lessons
                </span>
              </div>

              {sortedLessons.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-12 bg-muted/30 rounded-xl border border-border text-center"
                  data-ocid="course_detail.lessons_empty_state"
                >
                  <BookOpen className="w-10 h-10 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground text-sm">
                    Lessons will be available soon.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {visibleLessons.map((lesson, idx) => {
                    const isLocked = isPaid && !isEnrolled;
                    const isCompleted = completedLessons.includes(lesson.id);
                    return (
                      <LessonItem
                        key={lesson.id.toString()}
                        index={idx}
                        title={lesson.title}
                        isLocked={isLocked}
                        isCompleted={isCompleted}
                        onClick={() => {
                          if (!isAuthenticated) {
                            login();
                            return;
                          }
                          navigate({
                            to: "/courses/$courseId/learn/$lessonId",
                            params: {
                              courseId: course.id.toString(),
                              lessonId: lesson.id.toString(),
                            },
                          });
                        }}
                      />
                    );
                  })}

                  {sortedLessons.length > 5 && (
                    <Button
                      variant="ghost"
                      className="w-full mt-2 text-primary"
                      onClick={() => setShowAllLessons((prev) => !prev)}
                      data-ocid="course_detail.toggle_lessons_button"
                    >
                      {showAllLessons ? (
                        "Show less"
                      ) : (
                        <>
                          Show {sortedLessons.length - 5} more lessons
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              )}
            </motion.section>

            {/* Instructor Bio */}
            {instructorProfile && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-muted/30 rounded-xl border border-border p-6"
                data-ocid="course_detail.instructor_section"
              >
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                  About the Instructor
                </h2>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border-2 border-primary/20">
                    <User className="w-7 h-7 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3
                      className="font-semibold text-foreground text-base"
                      data-ocid="course_detail.instructor_bio_name"
                    >
                      {instructorProfile.name}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-2">
                      Instructor
                    </p>
                    {instructorProfile.bio ? (
                      <p
                        className="text-sm text-muted-foreground leading-relaxed"
                        data-ocid="course_detail.instructor_bio_text"
                      >
                        {instructorProfile.bio}
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">
                        No bio provided yet.
                      </p>
                    )}
                  </div>
                </div>
              </motion.section>
            )}
          </div>

          {/* Right: enrollment card + cover image */}
          <div className="space-y-4">
            {course.coverImage && (
              <div className="hidden lg:block w-full aspect-video rounded-xl overflow-hidden border border-border shadow-md">
                <img
                  src={course.coverImage}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <EnrollmentCard
              courseId={course.id}
              priceInCents={course.priceInCents}
              isEnrolled={isEnrolled}
              firstLessonId={firstIncompleteLessonId ?? null}
              completedLessons={completedLessons}
              isAuthenticated={isAuthenticated}
              onLogin={login}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
