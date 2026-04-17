import { c as createLucideIcon, l as useAuth, y as useGetCallerUserProfile, K as useGetMyPayments, a5 as useCreateSubscriptionCheckout, j as jsxRuntimeExports, C as CircleAlert, b as Button, v as ue, r as reactExports, B as Badge, S as Sparkles, a6 as CreditCard, d as BookOpen, a7 as useActor, a8 as createActor } from "./index-DA8Us54r.js";
import { C as Card, b as CardContent, a as CardHeader } from "./card-DvVgyKBZ.js";
import { S as Separator } from "./separator-B2F-9gA_.js";
import { S as Skeleton } from "./skeleton-DxNfwHwl.js";
import { m as motion } from "./proxy-BU8Ax86e.js";
import { C as Crown } from "./crown-rW8uqZEH.js";
import { C as CircleCheck } from "./circle-check-D1m6qk7w.js";
import { C as CircleX } from "./circle-x-wrAH47Z0.js";
import "./index-BfUn4EZZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function formatCurrency(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function getStatusInfo(status) {
  if (status.__kind__ === "active") {
    return {
      label: "Active",
      color: "bg-primary/10 text-primary",
      expiry: formatDate(status.active.expiresAt)
    };
  }
  if (status.__kind__ === "expired") {
    return {
      label: "Expired",
      color: "bg-destructive/10 text-destructive"
    };
  }
  return {
    label: "Free",
    color: "bg-muted text-muted-foreground"
  };
}
function StatusBadge({ status }) {
  const info = getStatusInfo(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${info.color}`,
      children: [
        status.__kind__ === "active" ? /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-4 h-4" }) : status.__kind__ === "expired" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
        info.label
      ]
    }
  );
}
function CurrentStatusCard({
  status,
  queriesUsed,
  queriesLimit
}) {
  const info = getStatusInfo(status);
  const isPro = status.__kind__ === "active";
  const pct = isPro ? 100 : Math.min(100, queriesUsed / queriesLimit * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: -12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "relative overflow-hidden border-border",
          "data-ocid": "subscription.status_card",
          children: [
            isPro && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-medium uppercase tracking-wide", children: "Current Plan" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: isPro ? "Pro Plan" : "Free Plan" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status })
                ] }),
                isPro && info.expiry && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground flex items-center gap-1.5 mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
                  "Renews / expires on ",
                  info.expiry
                ] })
              ] }),
              !isPro && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground bg-muted/50 rounded-xl p-4 min-w-[180px]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-2", children: "AI Queries This Week" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-foreground", children: queriesUsed }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground mb-0.5", children: [
                    "/ ",
                    queriesLimit
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2 bg-border rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `h-full rounded-full transition-smooth ${pct >= 100 ? "bg-destructive" : "bg-primary"}`,
                    style: { width: `${pct}%` }
                  }
                ) }),
                pct >= 100 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive mt-1.5 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                  " Limit reached"
                ] })
              ] }),
              isPro && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm bg-primary/5 border border-primary/20 rounded-xl p-4 min-w-[180px] text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(InfinityIcon, { className: "w-8 h-8 text-primary mx-auto mb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-primary", children: "Unlimited AI" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "No weekly limits" })
              ] })
            ] }) })
          ]
        }
      )
    }
  );
}
function InfinityIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      "aria-label": "Unlimited",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 12c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z" })
      ]
    }
  );
}
const FREE_FEATURES = [
  "10 AI queries per week",
  "Access to free courses",
  "Basic AI doubt resolution"
];
const PRO_FEATURES = [
  "Unlimited AI queries",
  "All courses unlocked",
  "Priority AI responses",
  "Advanced doubt resolution",
  "Pro badge on profile"
];
function PlanCards({
  status,
  onUpgrade,
  isLoading
}) {
  const isPro = (status == null ? void 0 : status.__kind__) === "active";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.4, delay: 0.1 },
        "data-ocid": "subscription.free_plan_card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "h-full border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-muted rounded-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-lg", children: "Free" })
              ] }),
              !isPro && status !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Current Plan" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-display font-bold text-foreground", children: "$0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm ml-1", children: "/ forever" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Get started with limited AI access and free courses." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 space-y-3", children: FREE_FEATURES.map((text) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: text })
          ] }, text)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.4, delay: 0.2 },
        "data-ocid": "subscription.pro_plan_card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "h-full border-2 border-primary/40 relative overflow-hidden shadow-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 bg-primary/90 text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl", children: "POPULAR" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-lg", children: "Pro" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-display font-bold text-foreground", children: "$9.99" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm ml-1", children: "/ month" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Unlimited AI teacher access and all courses, every month." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 space-y-3", children: [
            PRO_FEATURES.map((text) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: text })
            ] }, text)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: isPro ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full",
                variant: "outline",
                disabled: true,
                "data-ocid": "subscription.already_pro_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-4 h-4 mr-2" }),
                  "Already on Pro"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full",
                onClick: onUpgrade,
                disabled: isLoading,
                "data-ocid": "subscription.upgrade_button",
                children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" }),
                  "Redirecting to Stripe…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 mr-2" }),
                  "Upgrade to Pro — $9.99/mo"
                ] })
              }
            ) })
          ] })
        ] })
      }
    )
  ] });
}
function PaymentHistoryTable({ payments }) {
  if (payments.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "subscription.payments_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No payment history yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Your transactions will appear here after your first purchase." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", "data-ocid": "subscription.payments_table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-2 font-semibold text-muted-foreground uppercase tracking-wide text-xs", children: "Date" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-2 font-semibold text-muted-foreground uppercase tracking-wide text-xs", children: "Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-3 px-2 font-semibold text-muted-foreground uppercase tracking-wide text-xs", children: "Amount" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: payments.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "border-b border-border/50 hover:bg-muted/30 transition-colors",
        "data-ocid": `subscription.payment_row.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3.5 px-2 text-muted-foreground", children: formatDate(p.completedAt) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3.5 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: p.purchaseType.__kind__ === "subscription" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3.5 h-3.5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Pro Subscription" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-secondary-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Course Purchase" })
          ] }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3.5 px-2 text-right font-mono font-semibold text-foreground", children: formatCurrency(p.amountInCents) })
        ]
      },
      p.id.toString()
    )) })
  ] }) });
}
function SuccessBanner({
  sessionId,
  onComplete
}) {
  const { actor } = useActorDirect();
  const [status, setStatus] = reactExports.useState("pending");
  reactExports.useEffect(() => {
    if (!actor || status !== "pending") return;
    actor.completeSubscriptionPurchase(sessionId).then(() => {
      setStatus("done");
      onComplete();
      ue.success("Pro subscription activated!", {
        description: "Unlimited AI queries are now unlocked."
      });
    }).catch(() => {
      setStatus("error");
      ue.error("Could not confirm subscription", {
        description: "Please refresh the page or contact support."
      });
    });
  }, [actor, sessionId, status, onComplete]);
  if (status === "done") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "flex items-start gap-3 bg-secondary/10 border border-secondary/30 rounded-xl p-4",
        "data-ocid": "subscription.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-secondary mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Subscription activated!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "You now have unlimited AI queries and access to all courses." })
          ] })
        ]
      }
    );
  }
  if (status === "error") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 bg-destructive/10 border border-destructive/30 rounded-xl p-4",
        "data-ocid": "subscription.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-destructive mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-destructive", children: "Could not confirm subscription" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive/80 mt-0.5", children: "Please refresh or contact support if this persists." })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4",
      "data-ocid": "subscription.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-primary", children: "Confirming your subscription…" })
      ]
    }
  );
}
function useActorDirect() {
  return useActor(createActor);
}
function Subscription() {
  const { isAuthenticated, login } = useAuth();
  const {
    data: profile,
    isLoading: profileLoading,
    refetch
  } = useGetCallerUserProfile();
  const { data: payments, isLoading: paymentsLoading } = useGetMyPayments();
  const createCheckout = useCreateSubscriptionCheckout();
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get("session_id");
  const cancelled = params.get("cancelled") === "1";
  const handleUpgrade = async () => {
    if (!isAuthenticated) {
      login();
      return;
    }
    const successUrl = `${window.location.origin}/subscription?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${window.location.origin}/subscription?cancelled=1`;
    try {
      const url = await createCheckout.mutateAsync({ successUrl, cancelUrl });
      window.location.href = url;
    } catch {
      ue.error("Could not start checkout", {
        description: "Please try again or contact support."
      });
    }
  };
  const handleSubscriptionConfirmed = () => {
    refetch();
    window.history.replaceState({}, "", "/subscription");
  };
  const subscriptionStatus = (profile == null ? void 0 : profile.subscriptionStatus) ?? null;
  const queriesUsed = Number((profile == null ? void 0 : profile.aiQueriesThisWeek) ?? 0n);
  const queriesLimit = 10;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "space-y-1",
        "data-ocid": "subscription.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-6 h-6 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Subscription & Billing" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Manage your plan, track AI usage, and view payment history." })
        ]
      }
    ),
    sessionId && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SuccessBanner,
      {
        sessionId,
        onComplete: handleSubscriptionConfirmed
      }
    ),
    cancelled && !sessionId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "flex items-start gap-3 bg-muted border border-border rounded-xl p-4",
        "data-ocid": "subscription.cancelled_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Checkout was cancelled. You can upgrade any time below." })
        ]
      }
    ),
    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "border-border text-center py-10",
        "data-ocid": "subscription.login_prompt",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-10 h-10 mx-auto mb-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Sign in to manage your subscription" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Internet Identity keeps your account secure." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: login, "data-ocid": "subscription.login_button", children: "Sign in" })
        ] })
      }
    ),
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" }) : subscriptionStatus ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        CurrentStatusCard,
        {
          status: subscriptionStatus,
          queriesUsed,
          queriesLimit
        }
      ) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "subscription.plans_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-4", children: "Choose Your Plan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PlanCards,
          {
            status: subscriptionStatus ?? null,
            onUpgrade: handleUpgrade,
            isLoading: createCheckout.isPending
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.35 },
          className: "flex items-start gap-3 bg-muted/50 border border-border rounded-xl p-4 text-sm",
          "data-ocid": "subscription.stripe_note",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "svg",
              {
                viewBox: "0 0 32 32",
                className: "w-5 h-5 text-[#635BFF]",
                fill: "currentColor",
                "aria-label": "Stripe",
                role: "img",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14.57 12.93c0-.73.6-1.01 1.59-1.01 1.42 0 3.22.43 4.64 1.2V9.07A12.33 12.33 0 0 0 16.16 8c-3.26 0-5.43 1.7-5.43 4.53 0 4.42 6.09 3.71 6.09 5.62 0 .86-.75 1.15-1.8 1.15-1.56 0-3.56-.64-5.14-1.5v4.12c1.75.76 3.52 1.08 5.14 1.08 3.92 0 6.62-1.94 6.62-4.81-.01-4.77-6.07-3.93-6.07-5.26z" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Billing is powered by Stripe." }),
              " ",
              "To cancel or update payment details, visit the",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "https://billing.stripe.com/p/login",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-primary underline underline-offset-2 inline-flex items-center gap-0.5 hover:opacity-80 transition-smooth",
                  "data-ocid": "subscription.stripe_portal_link",
                  children: [
                    "Stripe customer portal",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 ml-0.5" })
                  ]
                }
              ),
              ". Cancellations take effect at the end of your billing period."
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "subscription.payments_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-4", children: "Payment History" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 sm:p-2", children: paymentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 p-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentHistoryTable, { payments: payments ?? [] }) }) })
      ] })
    ] })
  ] });
}
export {
  Subscription as default
};
