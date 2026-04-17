import { c as createLucideIcon, l as useAuth, y as useGetCallerUserProfile, j as jsxRuntimeExports, Z as PageLoader, _ as UserRole, i as useNavigate, r as reactExports, a as useGetPlatformMetrics, d as BookOpen, $ as useGetPendingInstructorApplications, a0 as useApproveInstructor, a1 as useRejectInstructor, B as Badge, b as Button, h as useListPublishedCourses, a2 as useSetCourseFeatured, H as useGetPlatformConfig, a3 as useUpdatePlatformConfig, v as ue } from "./index-DA8Us54r.js";
import { C as Card, b as CardContent, a as CardHeader, c as CardTitle } from "./card-DvVgyKBZ.js";
import { I as Input } from "./index-C0TCyx6B.js";
import { L as Label } from "./label-DsO2AfnJ.js";
import { S as Skeleton } from "./skeleton-DxNfwHwl.js";
import { D as DollarSign, T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, S as Switch } from "./table-C5BZyIvp.js";
import { U as Users } from "./users-Bn1qqCFl.js";
import { C as CircleX } from "./circle-x-wrAH47Z0.js";
import { S as Star } from "./star-BUsf7Nz3.js";
import "./index-BrYz0jzd.js";
import "./index-BfUn4EZZ.js";
import "./index-CVbZ8_mw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode);
function UnauthorizedScreen() {
  const { login, isLoggingIn, isInitializing } = useAuth();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-sm", "data-ocid": "auth.unauthorized_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-6 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🔐" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Sign in to continue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Access your courses, track your progress, and chat with your AI teacher." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: login,
        disabled: isInitializing || isLoggingIn,
        className: "w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold transition-smooth hover:opacity-90 disabled:opacity-50",
        "data-ocid": "auth.login_button",
        children: isInitializing ? "Loading…" : isLoggingIn ? "Opening login…" : "Sign in with Internet Identity"
      }
    )
  ] }) });
}
function AccessDeniedScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "text-center max-w-sm",
      "data-ocid": "auth.access_denied_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-6 h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🚫" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Access Denied" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "You don't have permission to view this page. Contact an admin if you believe this is an error." })
      ]
    }
  ) });
}
const ROLE_HIERARCHY = {
  student: 1,
  instructor: 2,
  admin: 3
};
function ProtectedRoute({
  children,
  requiredRole,
  fallback
}) {
  const { isAuthenticated, isInitializing } = useAuth();
  const {
    data: profile,
    isLoading: profileLoading,
    isFetched
  } = useGetCallerUserProfile();
  if (isInitializing || isAuthenticated && profileLoading && !isFetched) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  }
  if (!isAuthenticated) {
    return fallback ?? /* @__PURE__ */ jsxRuntimeExports.jsx(UnauthorizedScreen, {});
  }
  if (requiredRole && profile) {
    const userRoleStr = profile.role === UserRole.admin ? "admin" : profile.role === UserRole.instructor ? "instructor" : "student";
    const userLevel = ROLE_HIERARCHY[userRoleStr] ?? 1;
    const requiredLevel = ROLE_HIERARCHY[requiredRole] ?? 1;
    if (userLevel < requiredLevel) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(AccessDeniedScreen, {});
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function MetricCard({
  label,
  value,
  icon,
  accentColor = "primary",
  ocid
}) {
  const bg = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/15 text-accent-foreground",
    secondary: "bg-secondary/10 text-secondary"
  }[accentColor];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`,
        children: icon
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground truncate", children: value })
    ] })
  ] }) });
}
function MetricsSection() {
  const { data: metrics, isLoading } = useGetPlatformMetrics();
  const fmt = (val) => val !== void 0 ? Number(val).toLocaleString() : "—";
  const revenue = (metrics == null ? void 0 : metrics.totalRevenueCents) !== void 0 ? `$${(Number(metrics.totalRevenueCents) / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })}` : "—";
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-12 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16" })
      ] })
    ] }) }, i)) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
      "data-ocid": "admin.metrics.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: "Total Students",
            value: fmt(metrics == null ? void 0 : metrics.totalStudents),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5" }),
            accentColor: "primary",
            ocid: "admin.metrics.students_card"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: "Total Courses",
            value: fmt(metrics == null ? void 0 : metrics.totalCourses),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5" }),
            accentColor: "secondary",
            ocid: "admin.metrics.courses_card"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: "Total Revenue",
            value: revenue,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-5 w-5" }),
            accentColor: "accent",
            ocid: "admin.metrics.revenue_card"
          }
        )
      ]
    }
  );
}
function ApplicationsSection() {
  const { data: applications, isLoading } = useGetPendingInstructorApplications();
  const approveInstructor = useApproveInstructor();
  const rejectInstructor = useRejectInstructor();
  const handleApprove = async (app) => {
    try {
      await approveInstructor.mutateAsync(app.userId);
      ue.success("Instructor approved", {
        description: `User ${app.userId.toString().slice(0, 12)}… is now an instructor.`
      });
    } catch {
      ue.error("Failed to approve instructor");
    }
  };
  const handleReject = async (app) => {
    try {
      await rejectInstructor.mutateAsync(app.userId);
      ue.success("Application rejected");
    } catch {
      ue.error("Failed to reject application");
    }
  };
  const formatDate = (ts) => {
    const ms = Number(ts) / 1e6;
    return new Date(ms).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "admin.applications.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-lg flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-primary" }),
      "Pending Instructor Applications",
      applications && applications.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto", children: applications.length })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : !applications || applications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-10 text-center text-muted-foreground",
        "data-ocid": "admin.applications.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-10 w-10 mx-auto mb-3 text-primary/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm", children: "No pending applications" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "User ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Apply Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: applications.map((app, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableRow,
        {
          "data-ocid": `admin.applications.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs text-muted-foreground max-w-[200px] truncate", children: app.userId.toString() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground whitespace-nowrap", children: formatDate(app.appliedAt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-smooth",
                  onClick: () => handleReject(app),
                  disabled: rejectInstructor.isPending || approveInstructor.isPending,
                  "data-ocid": `admin.applications.reject_button.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5 mr-1" }),
                    "Reject"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  onClick: () => handleApprove(app),
                  disabled: approveInstructor.isPending || rejectInstructor.isPending,
                  "data-ocid": `admin.applications.confirm_button.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5 mr-1" }),
                    "Approve"
                  ]
                }
              )
            ] }) })
          ]
        },
        app.userId.toString()
      )) })
    ] }) })
  ] });
}
function CoursesSection() {
  const { data: courses, isLoading } = useListPublishedCourses();
  const setFeatured = useSetCourseFeatured();
  const handleFeaturedToggle = async (courseId, featured) => {
    try {
      await setFeatured.mutateAsync({ courseId, featured });
      ue.success(featured ? "Course featured" : "Course unfeatured");
    } catch {
      ue.error("Failed to update course");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "admin.courses.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-lg flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }),
      "All Courses",
      courses && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "ml-auto", children: [
        courses.length,
        " total"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : !courses || courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-10 text-center text-muted-foreground",
        "data-ocid": "admin.courses.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-10 w-10 mx-auto mb-3 text-primary/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm", children: "No courses published yet" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Instructor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Featured" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: courses.map((course, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableRow,
        {
          "data-ocid": `admin.courses.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground max-w-[200px] truncate", children: course.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "font-mono text-xs text-muted-foreground max-w-[150px] truncate", children: [
              course.instructorId.toString().slice(0, 16),
              "…"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: course.isPublished ? "default" : "secondary",
                className: course.isPublished ? "bg-primary/15 text-primary border-primary/30" : "",
                children: course.isPublished ? "Published" : "Unpublished"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
              course.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5 text-accent-foreground fill-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: course.isFeatured,
                  onCheckedChange: (checked) => handleFeaturedToggle(course.id, checked),
                  disabled: setFeatured.isPending,
                  "aria-label": `Toggle featured for ${course.title}`,
                  "data-ocid": `admin.courses.toggle.${idx + 1}`
                }
              )
            ] }) })
          ]
        },
        course.id.toString()
      )) })
    ] }) }) })
  ] });
}
function ConfigSection() {
  const { data: config, isLoading } = useGetPlatformConfig();
  const updateConfig = useUpdatePlatformConfig();
  const [freeQueries, setFreeQueries] = reactExports.useState("");
  const [subPrice, setSubPrice] = reactExports.useState("");
  reactExports.useEffect(() => {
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
      ue.error("Please enter valid positive numbers");
      return;
    }
    const updated = {
      ...config,
      freeAiQueriesPerWeek: BigInt(fq),
      subscriptionPriceUsd: BigInt(sp)
    };
    try {
      await updateConfig.mutateAsync(updated);
      ue.success("Platform config saved", {
        description: "Changes will take effect immediately."
      });
    } catch {
      ue.error("Failed to save config");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "admin.config.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-lg flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-5 w-5 text-primary" }),
      "Platform Configuration"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-32 rounded-lg" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "freeQueries", className: "text-sm font-medium", children: "Free AI Queries per Week" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "freeQueries",
            type: "number",
            min: 0,
            value: freeQueries,
            onChange: (e) => setFreeQueries(e.target.value),
            placeholder: "e.g. 10",
            "data-ocid": "admin.config.free_queries_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Number of free AI questions per week for non-subscribers" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subPrice", className: "text-sm font-medium", children: "Subscription Price (USD)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "subPrice",
            type: "number",
            min: 0,
            value: subPrice,
            onChange: (e) => setSubPrice(e.target.value),
            placeholder: "e.g. 29",
            "data-ocid": "admin.config.subscription_price_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Monthly subscription price charged in USD" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2 pt-2 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSave,
          disabled: updateConfig.isPending,
          className: "min-w-[120px]",
          "data-ocid": "admin.config.save_button",
          children: updateConfig.isPending ? "Saving…" : "Save Changes"
        }
      ) })
    ] }) })
  ] });
}
function AdminContent() {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading: profileLoading } = useGetCallerUserProfile();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!profileLoading && isAuthenticated && profile) {
      if (profile.role !== UserRole.admin) {
        navigate({ to: "/" });
      }
    }
  }, [profile, profileLoading, isAuthenticated, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "admin.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Panel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Platform management and configuration" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": "Platform Metrics", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4", children: "Platform Metrics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MetricsSection, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": "Instructor Applications", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4", children: "Instructor Applications" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ApplicationsSection, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": "All Courses", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4", children: "Course Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CoursesSection, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": "Platform Config", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-muted-foreground uppercase tracking-wider mb-4", children: "Configuration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ConfigSection, {})
      ] })
    ] })
  ] });
}
function Admin() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: "admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminContent, {}) });
}
export {
  Admin as default
};
