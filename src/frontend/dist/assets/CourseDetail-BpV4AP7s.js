import { c as createLucideIcon, k as useParams, l as useAuth, i as useNavigate, m as useGetCourse, n as useListCourseLessons, o as useGetEnrollment, p as useGetUserProfile, r as reactExports, j as jsxRuntimeExports, B as Badge, d as BookOpen, b as Button, q as useEnrollFree, s as useCreateCourseCheckout, t as useConfirmPaidEnrollment, v as ue, G as GraduationCap } from "./index-DA8Us54r.js";
import { C as Card, b as CardContent } from "./card-DvVgyKBZ.js";
import { S as Separator } from "./separator-B2F-9gA_.js";
import { S as Skeleton } from "./skeleton-DxNfwHwl.js";
import { S as Star } from "./star-BUsf7Nz3.js";
import { m as motion } from "./proxy-BU8Ax86e.js";
import { C as ChevronRight } from "./chevron-right-DDNxSr2i.js";
import { C as CircleCheck } from "./circle-check-D1m6qk7w.js";
import { P as Play } from "./play-DJnGM0dR.js";
import { C as Clock } from "./clock-BcElxTW-.js";
import "./index-BfUn4EZZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function formatPrice(cents) {
  if (cents === 0n) return "Free";
  const dollars = Number(cents) / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(dollars);
}
function isPaidCourse(priceInCents) {
  return priceInCents > 0n;
}
function CourseDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72 bg-muted animate-pulse" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 w-full rounded-xl" }) })
    ] })
  ] });
}
function CourseNotFound() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center",
      "data-ocid": "course_detail.not_found",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Course Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md", children: "This course doesn't exist or may have been removed. Browse our course catalog to find something that interests you." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: () => navigate({ to: "/courses" }),
            "data-ocid": "course_detail.browse_courses_button",
            children: "Browse Courses"
          }
        )
      ]
    }
  );
}
function LessonItem({
  index,
  title,
  isLocked,
  isCompleted,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.05 },
      className: `flex items-center gap-3 p-3 rounded-lg border transition-smooth ${isLocked ? "bg-muted/40 border-border cursor-not-allowed opacity-70" : "bg-card border-border hover:border-primary/50 hover:bg-primary/5 cursor-pointer"}`,
      onClick: !isLocked ? onClick : void 0,
      "data-ocid": `course_detail.lesson.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-medium text-foreground min-w-0 truncate", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary" }) : isLocked ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 text-primary" }) })
      ]
    }
  );
}
function EnrollmentCard({
  courseId,
  priceInCents,
  isEnrolled,
  firstLessonId,
  completedLessons,
  isAuthenticated,
  onLogin
}) {
  const navigate = useNavigate();
  const isPaid = isPaidCourse(priceInCents);
  const enrollFree = useEnrollFree();
  const createCheckout = useCreateCourseCheckout();
  const confirmEnrollment = useConfirmPaidEnrollment();
  const confirmMutate = confirmEnrollment.mutate;
  reactExports.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    const success = params.get("success");
    if (success === "1" && sessionId && !isEnrolled) {
      confirmMutate(
        { courseId, stripeSessionId: sessionId },
        {
          onSuccess: () => {
            ue.success("Enrollment confirmed! Welcome to the course.", {
              duration: 5e3
            });
            const url = new URL(window.location.href);
            url.searchParams.delete("session_id");
            url.searchParams.delete("success");
            window.history.replaceState({}, "", url.toString());
          },
          onError: () => {
            ue.error(
              "Could not confirm enrollment. Please contact support."
            );
          }
        }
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
          ue.success("You're enrolled! Start learning now.", {
            duration: 4e3
          });
        },
        onError: () => ue.error("Enrollment failed. Please try again.")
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
        onError: () => ue.error("Could not start checkout. Please try again.")
      }
    );
  };
  const handleContinue = () => {
    if (!firstLessonId) return;
    navigate({
      to: "/courses/$courseId/learn/$lessonId",
      params: {
        courseId: courseId.toString(),
        lessonId: firstLessonId.toString()
      }
    });
  };
  const isLoading = enrollFree.isPending || createCheckout.isPending || confirmEnrollment.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "sticky top-6 border-border shadow-lg overflow-hidden",
      "data-ocid": "course_detail.enrollment_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-6 py-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-primary-foreground font-display text-3xl font-bold", children: formatPrice(priceInCents) }),
          isPaid && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-sm mt-1", children: "One-time purchase · Lifetime access" }),
          !isPaid && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-sm mt-1", children: "Free forever · No credit card needed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-4", children: [
          confirmEnrollment.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg p-3",
              "data-ocid": "course_detail.confirming_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" }),
                "Confirming your enrollment…"
              ]
            }
          ),
          isEnrolled ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "w-full h-12 text-base font-semibold",
              onClick: handleContinue,
              disabled: !firstLessonId,
              "data-ocid": "course_detail.continue_learning_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 mr-2" }),
                "Continue Learning"
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full h-12 text-base font-semibold",
              onClick: handleEnroll,
              disabled: isLoading,
              "data-ocid": "course_detail.enroll_button",
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }),
                isPaid ? "Redirecting to checkout…" : "Enrolling…"
              ] }) : isPaid ? `Enroll for ${formatPrice(priceInCents)}` : "Enroll for Free"
            }
          ),
          isEnrolled && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-sm text-secondary bg-secondary/10 rounded-lg p-3",
              "data-ocid": "course_detail.enrolled_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "You are enrolled ·",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    completedLessons.length,
                    " lesson",
                    completedLessons.length !== 1 ? "s" : "",
                    " completed"
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-4 h-4 text-primary flex-shrink-0" }),
              "Certificate on completion"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary flex-shrink-0" }),
              "Learn at your own pace"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 text-accent flex-shrink-0" }),
              "AI teacher for instant doubt solving"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary flex-shrink-0" }),
              "Full course materials included"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function CourseDetail() {
  const { courseId: courseIdParam } = useParams({ from: "/courses/$courseId" });
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const courseId = (() => {
    try {
      return BigInt(courseIdParam);
    } catch {
      return void 0;
    }
  })();
  const { data: course, isLoading: courseLoading } = useGetCourse(courseId);
  const { data: lessons = [], isLoading: lessonsLoading } = useListCourseLessons(courseId);
  const { data: enrollment, isLoading: enrollmentLoading } = useGetEnrollment(
    isAuthenticated ? courseId : void 0
  );
  const { data: instructorProfile } = useGetUserProfile(
    (course == null ? void 0 : course.instructorId) ?? void 0
  );
  const [showAllLessons, setShowAllLessons] = reactExports.useState(false);
  const isEnrolled = !!enrollment;
  const isPaid = course ? isPaidCourse(course.priceInCents) : false;
  const completedLessons = (enrollment == null ? void 0 : enrollment.completedLessons) ?? [];
  const sortedLessons = [...lessons].sort((a, b) => Number(a.order - b.order));
  const firstIncompleteLessonId = (() => {
    var _a;
    const incomplete = sortedLessons.find(
      (l) => !completedLessons.includes(l.id)
    );
    return (incomplete == null ? void 0 : incomplete.id) ?? ((_a = sortedLessons[0]) == null ? void 0 : _a.id) ?? null;
  })();
  const visibleLessons = showAllLessons ? sortedLessons : sortedLessons.slice(0, 5);
  const isLoading = courseLoading || lessonsLoading || enrollmentLoading;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(CourseDetailSkeleton, {});
  if (!course) return /* @__PURE__ */ jsxRuntimeExports.jsx(CourseNotFound, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "course_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border-b border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/5 to-transparent" }),
      course.coverImage && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 bg-cover bg-center opacity-10",
          style: { backgroundImage: `url(${course.coverImage})` }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-6xl mx-auto px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "text-xs",
              "data-ocid": "course_detail.category_badge",
              children: course.category
            }
          ),
          course.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              className: "text-xs bg-accent text-accent-foreground",
              "data-ocid": "course_detail.featured_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 mr-1" }),
                "Featured"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-xs font-semibold",
              "data-ocid": "course_detail.price_badge",
              children: formatPrice(course.priceInCents)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            className: "font-display text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4",
            "data-ocid": "course_detail.title",
            children: course.title
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            className: "flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "course_detail.instructor_name", children: (instructorProfile == null ? void 0 : instructorProfile.name) ?? "Instructor" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  lessons.length,
                  " lessons"
                ] })
              ] })
            ]
          }
        )
      ] }) })
    ] }),
    course.coverImage && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 -mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden w-full h-52 rounded-xl overflow-hidden border border-border shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: course.coverImage,
        alt: course.title,
        className: "w-full h-full object-cover",
        "data-ocid": "course_detail.cover_image"
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            className: "bg-card rounded-xl border border-border p-6",
            "data-ocid": "course_detail.description_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground mb-3", children: "About This Course" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed whitespace-pre-line", children: course.description })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            "data-ocid": "course_detail.curriculum_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Course Curriculum" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                  lessons.length,
                  " lessons"
                ] })
              ] }),
              sortedLessons.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-12 bg-muted/30 rounded-xl border border-border text-center",
                  "data-ocid": "course_detail.lessons_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-muted-foreground mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Lessons will be available soon." })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                visibleLessons.map((lesson, idx) => {
                  const isLocked = isPaid && !isEnrolled;
                  const isCompleted = completedLessons.includes(lesson.id);
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LessonItem,
                    {
                      index: idx,
                      title: lesson.title,
                      isLocked,
                      isCompleted,
                      onClick: () => {
                        if (!isAuthenticated) {
                          login();
                          return;
                        }
                        navigate({
                          to: "/courses/$courseId/learn/$lessonId",
                          params: {
                            courseId: course.id.toString(),
                            lessonId: lesson.id.toString()
                          }
                        });
                      }
                    },
                    lesson.id.toString()
                  );
                }),
                sortedLessons.length > 5 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    className: "w-full mt-2 text-primary",
                    onClick: () => setShowAllLessons((prev) => !prev),
                    "data-ocid": "course_detail.toggle_lessons_button",
                    children: showAllLessons ? "Show less" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      "Show ",
                      sortedLessons.length - 5,
                      " more lessons",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                    ] })
                  }
                )
              ] })
            ]
          }
        ),
        instructorProfile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.25 },
            className: "bg-muted/30 rounded-xl border border-border p-6",
            "data-ocid": "course_detail.instructor_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground mb-4", children: "About the Instructor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border-2 border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-7 h-7 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "font-semibold text-foreground text-base",
                      "data-ocid": "course_detail.instructor_bio_name",
                      children: instructorProfile.name
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary font-medium mb-2", children: "Instructor" }),
                  instructorProfile.bio ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm text-muted-foreground leading-relaxed",
                      "data-ocid": "course_detail.instructor_bio_text",
                      children: instructorProfile.bio
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic", children: "No bio provided yet." })
                ] })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        course.coverImage && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block w-full aspect-video rounded-xl overflow-hidden border border-border shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: course.coverImage,
            alt: course.title,
            className: "w-full h-full object-cover"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EnrollmentCard,
          {
            courseId: course.id,
            priceInCents: course.priceInCents,
            isEnrolled,
            firstLessonId: firstIncompleteLessonId ?? null,
            completedLessons,
            isAuthenticated,
            onLogin: login
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  CourseDetail as default
};
