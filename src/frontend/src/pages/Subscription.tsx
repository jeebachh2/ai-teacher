import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useCreateSubscriptionCheckout,
  useGetCallerUserProfile,
  useGetMyPayments,
} from "@/hooks/useBackend";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  AlertCircle,
  BadgeCheck,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  Crown,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Payment, SubscriptionStatus } from "../backend";
import { createActor } from "../backend";

// ── Helpers ────────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatCurrency(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function getStatusInfo(status: SubscriptionStatus): {
  label: string;
  color: string;
  expiry?: string;
} {
  if (status.__kind__ === "active") {
    return {
      label: "Active",
      color: "bg-primary/10 text-primary",
      expiry: formatDate(status.active.expiresAt),
    };
  }
  if (status.__kind__ === "expired") {
    return {
      label: "Expired",
      color: "bg-destructive/10 text-destructive",
    };
  }
  return {
    label: "Free",
    color: "bg-muted text-muted-foreground",
  };
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: SubscriptionStatus }) {
  const info = getStatusInfo(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${info.color}`}
    >
      {status.__kind__ === "active" ? (
        <BadgeCheck className="w-4 h-4" />
      ) : status.__kind__ === "expired" ? (
        <XCircle className="w-4 h-4" />
      ) : (
        <ShieldCheck className="w-4 h-4" />
      )}
      {info.label}
    </span>
  );
}

function CurrentStatusCard({
  status,
  queriesUsed,
  queriesLimit,
}: {
  status: SubscriptionStatus;
  queriesUsed: number;
  queriesLimit: number;
}) {
  const info = getStatusInfo(status);
  const isPro = status.__kind__ === "active";
  const pct = isPro ? 100 : Math.min(100, (queriesUsed / queriesLimit) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        className="relative overflow-hidden border-border"
        data-ocid="subscription.status_card"
      >
        {isPro && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 pointer-events-none" />
        )}
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">
                Current Plan
              </p>
              <div className="flex items-center gap-3">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  {isPro ? "Pro Plan" : "Free Plan"}
                </h2>
                <StatusBadge status={status} />
              </div>
              {isPro && info.expiry && (
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Renews / expires on {info.expiry}
                </p>
              )}
            </div>

            {!isPro && (
              <div className="text-sm text-muted-foreground bg-muted/50 rounded-xl p-4 min-w-[180px]">
                <p className="font-semibold text-foreground mb-2">
                  AI Queries This Week
                </p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-2xl font-bold text-foreground">
                    {queriesUsed}
                  </span>
                  <span className="text-muted-foreground mb-0.5">
                    / {queriesLimit}
                  </span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-smooth ${
                      pct >= 100 ? "bg-destructive" : "bg-primary"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {pct >= 100 && (
                  <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Limit reached
                  </p>
                )}
              </div>
            )}

            {isPro && (
              <div className="text-sm bg-primary/5 border border-primary/20 rounded-xl p-4 min-w-[180px] text-center">
                <InfinityIcon className="w-8 h-8 text-primary mx-auto mb-1" />
                <p className="font-semibold text-primary">Unlimited AI</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  No weekly limits
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function InfinityIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Unlimited"
      role="img"
    >
      <path d="M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4z" />
      <path d="M12 12c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z" />
    </svg>
  );
}

const FREE_FEATURES = [
  "10 AI queries per week",
  "Access to free courses",
  "Basic AI doubt resolution",
];

const PRO_FEATURES = [
  "Unlimited AI queries",
  "All courses unlocked",
  "Priority AI responses",
  "Advanced doubt resolution",
  "Pro badge on profile",
];

function PlanCards({
  status,
  onUpgrade,
  isLoading,
}: {
  status: SubscriptionStatus | null;
  onUpgrade: () => void;
  isLoading: boolean;
}) {
  const isPro = status?.__kind__ === "active";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Free Plan */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        data-ocid="subscription.free_plan_card"
      >
        <Card className="h-full border-border">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-muted rounded-lg">
                  <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                </div>
                <span className="font-display font-semibold text-lg">Free</span>
              </div>
              {!isPro && status !== null && (
                <Badge variant="secondary" className="text-xs">
                  Current Plan
                </Badge>
              )}
            </div>
            <div className="mt-2">
              <span className="text-3xl font-display font-bold text-foreground">
                $0
              </span>
              <span className="text-muted-foreground text-sm ml-1">
                / forever
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Get started with limited AI access and free courses.
            </p>
          </CardHeader>
          <Separator />
          <CardContent className="pt-5 space-y-3">
            {FREE_FEATURES.map((text) => (
              <div key={text} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span className="text-foreground">{text}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Pro Plan */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        data-ocid="subscription.pro_plan_card"
      >
        <Card className="h-full border-2 border-primary/40 relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 pointer-events-none" />
          <div className="absolute top-0 right-0 bg-primary/90 text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl">
            POPULAR
          </div>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Crown className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-semibold text-lg">Pro</span>
            </div>
            <div className="mt-2">
              <span className="text-3xl font-display font-bold text-foreground">
                $9.99
              </span>
              <span className="text-muted-foreground text-sm ml-1">
                / month
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Unlimited AI teacher access and all courses, every month.
            </p>
          </CardHeader>
          <Separator />
          <CardContent className="pt-5 space-y-3">
            {PRO_FEATURES.map((text) => (
              <div key={text} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">{text}</span>
              </div>
            ))}
            <div className="pt-4">
              {isPro ? (
                <Button
                  className="w-full"
                  variant="outline"
                  disabled
                  data-ocid="subscription.already_pro_button"
                >
                  <BadgeCheck className="w-4 h-4 mr-2" />
                  Already on Pro
                </Button>
              ) : (
                <Button
                  className="w-full"
                  onClick={onUpgrade}
                  disabled={isLoading}
                  data-ocid="subscription.upgrade_button"
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                      Redirecting to Stripe…
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Upgrade to Pro — $9.99/mo
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function PaymentHistoryTable({ payments }: { payments: Payment[] }) {
  if (payments.length === 0) {
    return (
      <div
        className="text-center py-12 text-muted-foreground"
        data-ocid="subscription.payments_empty_state"
      >
        <CreditCard className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="font-medium">No payment history yet</p>
        <p className="text-sm mt-1">
          Your transactions will appear here after your first purchase.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" data-ocid="subscription.payments_table">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-2 font-semibold text-muted-foreground uppercase tracking-wide text-xs">
              Date
            </th>
            <th className="text-left py-3 px-2 font-semibold text-muted-foreground uppercase tracking-wide text-xs">
              Type
            </th>
            <th className="text-right py-3 px-2 font-semibold text-muted-foreground uppercase tracking-wide text-xs">
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p, i) => (
            <tr
              key={p.id.toString()}
              className="border-b border-border/50 hover:bg-muted/30 transition-colors"
              data-ocid={`subscription.payment_row.${i + 1}`}
            >
              <td className="py-3.5 px-2 text-muted-foreground">
                {formatDate(p.completedAt)}
              </td>
              <td className="py-3.5 px-2">
                <div className="flex items-center gap-2">
                  {p.purchaseType.__kind__ === "subscription" ? (
                    <>
                      <Crown className="w-3.5 h-3.5 text-primary" />
                      <span className="font-medium text-foreground">
                        Pro Subscription
                      </span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-3.5 h-3.5 text-secondary-foreground" />
                      <span className="font-medium text-foreground">
                        Course Purchase
                      </span>
                    </>
                  )}
                </div>
              </td>
              <td className="py-3.5 px-2 text-right font-mono font-semibold text-foreground">
                {formatCurrency(p.amountInCents)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Success Banner (after Stripe redirect) ─────────────────────────────────────

function SuccessBanner({
  sessionId,
  onComplete,
}: {
  sessionId: string;
  onComplete: () => void;
}) {
  const { actor } = useActorDirect();
  const [status, setStatus] = useState<"pending" | "done" | "error">("pending");

  useEffect(() => {
    if (!actor || status !== "pending") return;
    actor
      .completeSubscriptionPurchase(sessionId)
      .then(() => {
        setStatus("done");
        onComplete();
        toast.success("Pro subscription activated!", {
          description: "Unlimited AI queries are now unlocked.",
        });
      })
      .catch(() => {
        setStatus("error");
        toast.error("Could not confirm subscription", {
          description: "Please refresh the page or contact support.",
        });
      });
  }, [actor, sessionId, status, onComplete]);

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-3 bg-secondary/10 border border-secondary/30 rounded-xl p-4"
        data-ocid="subscription.success_state"
      >
        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-semibold text-foreground">
            Subscription activated!
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">
            You now have unlimited AI queries and access to all courses.
          </p>
        </div>
      </motion.div>
    );
  }

  if (status === "error") {
    return (
      <div
        className="flex items-start gap-3 bg-destructive/10 border border-destructive/30 rounded-xl p-4"
        data-ocid="subscription.error_state"
      >
        <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-semibold text-destructive">
            Could not confirm subscription
          </p>
          <p className="text-sm text-destructive/80 mt-0.5">
            Please refresh or contact support if this persists.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4"
      data-ocid="subscription.loading_state"
    >
      <span className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin flex-shrink-0" />
      <p className="text-sm font-medium text-primary">
        Confirming your subscription…
      </p>
    </div>
  );
}

// Helper to get actor directly for one-off calls
function useActorDirect() {
  return useActor(createActor);
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function Subscription() {
  const { isAuthenticated, login } = useAuth();
  const {
    data: profile,
    isLoading: profileLoading,
    refetch,
  } = useGetCallerUserProfile();
  const { data: payments, isLoading: paymentsLoading } = useGetMyPayments();
  const createCheckout = useCreateSubscriptionCheckout();

  // Detect Stripe return via URL params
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
      toast.error("Could not start checkout", {
        description: "Please try again or contact support.",
      });
    }
  };

  const handleSubscriptionConfirmed = () => {
    refetch();
    // Clean URL
    window.history.replaceState({}, "", "/subscription");
  };

  const subscriptionStatus = profile?.subscriptionStatus ?? null;
  const queriesUsed = Number(profile?.aiQueriesThisWeek ?? 0n);
  const queriesLimit = 10; // matches freeAiQueriesPerWeek from platform config

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
        data-ocid="subscription.page"
      >
        <div className="flex items-center gap-2">
          <Crown className="w-6 h-6 text-primary" />
          <h1 className="font-display text-3xl font-bold text-foreground">
            Subscription & Billing
          </h1>
        </div>
        <p className="text-muted-foreground">
          Manage your plan, track AI usage, and view payment history.
        </p>
      </motion.div>

      {/* Stripe return banners */}
      {sessionId && (
        <SuccessBanner
          sessionId={sessionId}
          onComplete={handleSubscriptionConfirmed}
        />
      )}
      {cancelled && !sessionId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-start gap-3 bg-muted border border-border rounded-xl p-4"
          data-ocid="subscription.cancelled_state"
        >
          <AlertCircle className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-sm text-muted-foreground">
            Checkout was cancelled. You can upgrade any time below.
          </p>
        </motion.div>
      )}

      {/* Not logged in */}
      {!isAuthenticated && (
        <Card
          className="border-border text-center py-10"
          data-ocid="subscription.login_prompt"
        >
          <CardContent>
            <ShieldCheck className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
            <p className="font-semibold text-foreground mb-1">
              Sign in to manage your subscription
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Internet Identity keeps your account secure.
            </p>
            <Button onClick={login} data-ocid="subscription.login_button">
              Sign in
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Authenticated content */}
      {isAuthenticated && (
        <>
          {/* Current status */}
          {profileLoading ? (
            <Skeleton className="h-32 w-full rounded-xl" />
          ) : subscriptionStatus ? (
            <CurrentStatusCard
              status={subscriptionStatus}
              queriesUsed={queriesUsed}
              queriesLimit={queriesLimit}
            />
          ) : null}

          {/* Plan comparison */}
          <section data-ocid="subscription.plans_section">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              Choose Your Plan
            </h2>
            <PlanCards
              status={subscriptionStatus ?? null}
              onUpgrade={handleUpgrade}
              isLoading={createCheckout.isPending}
            />
          </section>

          {/* Stripe management note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex items-start gap-3 bg-muted/50 border border-border rounded-xl p-4 text-sm"
            data-ocid="subscription.stripe_note"
          >
            <div className="flex-shrink-0 mt-0.5">
              {/* Stripe S logo */}
              <svg
                viewBox="0 0 32 32"
                className="w-5 h-5 text-[#635BFF]"
                fill="currentColor"
                aria-label="Stripe"
                role="img"
              >
                <path d="M14.57 12.93c0-.73.6-1.01 1.59-1.01 1.42 0 3.22.43 4.64 1.2V9.07A12.33 12.33 0 0 0 16.16 8c-3.26 0-5.43 1.7-5.43 4.53 0 4.42 6.09 3.71 6.09 5.62 0 .86-.75 1.15-1.8 1.15-1.56 0-3.56-.64-5.14-1.5v4.12c1.75.76 3.52 1.08 5.14 1.08 3.92 0 6.62-1.94 6.62-4.81-.01-4.77-6.07-3.93-6.07-5.26z" />
              </svg>
            </div>
            <div className="text-muted-foreground">
              <span className="font-medium text-foreground">
                Billing is powered by Stripe.
              </span>{" "}
              To cancel or update payment details, visit the{" "}
              <a
                href="https://billing.stripe.com/p/login"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 inline-flex items-center gap-0.5 hover:opacity-80 transition-smooth"
                data-ocid="subscription.stripe_portal_link"
              >
                Stripe customer portal
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
              . Cancellations take effect at the end of your billing period.
            </div>
          </motion.div>

          {/* Payment history */}
          <section data-ocid="subscription.payments_section">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              Payment History
            </h2>
            <Card className="border-border">
              <CardContent className="p-0 sm:p-2">
                {paymentsLoading ? (
                  <div className="space-y-3 p-4">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-10 w-full" />
                    ))}
                  </div>
                ) : (
                  <PaymentHistoryTable payments={payments ?? []} />
                )}
              </CardContent>
            </Card>
          </section>
        </>
      )}
    </div>
  );
}
