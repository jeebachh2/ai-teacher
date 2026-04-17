import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useGetPlatformMetrics,
  useListFeaturedCourses,
} from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  Clock,
  GraduationCap,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { Course } from "../backend";

// ── Course Card ───────────────────────────────────────────────────────────────

function CourseCard({ course, index }: { course: Course; index: number }) {
  const isFree = course.priceInCents === BigInt(0);
  const price = isFree
    ? "Free"
    : `$${(Number(course.priceInCents) / 100).toFixed(2)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      data-ocid={`featured_courses.item.${index + 1}`}
    >
      <Link to="/courses/$courseId" params={{ courseId: course.id.toString() }}>
        <Card className="group overflow-hidden border-border hover:border-primary/40 transition-smooth hover:shadow-lg cursor-pointer h-full">
          {/* Cover */}
          <div className="relative h-44 overflow-hidden bg-muted">
            {course.coverImage ? (
              <img
                src={course.coverImage}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                <BookOpen className="h-12 w-12 text-primary/50" />
              </div>
            )}
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge
                variant="secondary"
                className="text-xs font-medium bg-card/90 backdrop-blur-sm"
              >
                {course.category}
              </Badge>
              {course.isFeatured && (
                <Badge className="text-xs font-medium bg-accent text-accent-foreground gap-1">
                  <Star className="h-3 w-3" /> Featured
                </Badge>
              )}
            </div>
            <div className="absolute top-3 right-3">
              <Badge
                className={`text-xs font-bold px-2 py-1 ${
                  isFree
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                {price}
              </Badge>
            </div>
          </div>

          <CardHeader className="pb-2 pt-4">
            <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
              {course.title}
            </h3>
          </CardHeader>

          <CardContent className="pt-0">
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {course.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Brain className="h-3.5 w-3.5 text-secondary" />
                AI Tutor Included
              </span>
              <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-smooth">
                View Course <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

// ── Course Skeleton ───────────────────────────────────────────────────────────

function CourseCardSkeleton() {
  return (
    <Card className="overflow-hidden border-border">
      <Skeleton className="h-44 rounded-none" />
      <CardHeader className="pb-2 pt-4">
        <Skeleton className="h-5 w-3/4 mb-2" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
    </Card>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────

function StatCard({
  icon,
  value,
  label,
  index,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex flex-col items-center text-center gap-2"
      data-ocid={`stats.item.${index + 1}`}
    >
      <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-1">
        {icon}
      </div>
      <span className="font-display text-3xl font-bold text-foreground">
        {value}
      </span>
      <span className="text-sm text-muted-foreground">{label}</span>
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Home() {
  const { data: featuredCourses, isLoading: coursesLoading } =
    useListFeaturedCourses();
  const { data: metrics, isLoading: metricsLoading } = useGetPlatformMetrics();

  const totalStudents = metrics
    ? Number(metrics.totalStudents).toLocaleString()
    : "10,000+";
  const totalCourses = metrics
    ? Number(metrics.totalCourses).toLocaleString()
    : "50+";

  const steps = [
    {
      icon: <BookOpen className="h-7 w-7 text-primary" />,
      number: "01",
      title: "Browse Courses",
      description:
        "Explore a growing library of courses across tech, design, business, and more. Free and paid options for every learner.",
    },
    {
      icon: <Brain className="h-7 w-7 text-secondary" />,
      number: "02",
      title: "Learn with AI",
      description:
        "Your personal AI teacher explains concepts, answers doubts in real-time, and adapts to your learning pace — 24/7.",
    },
    {
      icon: <Award className="h-7 w-7 text-accent" />,
      number: "03",
      title: "Get Certified",
      description:
        "Complete lessons, ace challenges, and earn certificates that showcase your expertise to employers and clients.",
    },
  ];

  const freeTierFeatures = [
    "Access to free courses",
    "10 AI questions per week",
    "Progress tracking",
    "Community forums",
  ];

  const paidTierFeatures = [
    "All free tier features",
    "Unlimited AI questions",
    "Access to all premium courses",
    "Priority support",
    "Downloadable resources",
    "Certificate of completion",
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer",
      text: "The AI tutor answered my coding doubts instantly — better than Stack Overflow! I landed my first dev job after completing 3 courses.",
      rating: 5,
    },
    {
      name: "Arjun Mehta",
      role: "UI/UX Designer",
      text: "I tried many platforms but LearnAI is different. The AI actually understands context and guides you step-by-step through tough concepts.",
      rating: 5,
    },
    {
      name: "Sara Khan",
      role: "Digital Marketer",
      text: "Started on the free plan, upgraded after the first week. Unlimited AI questions was a game changer for my learning speed.",
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-card border-b border-border"
        data-ocid="hero.section"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-learning.dim_1200x600.jpg"
            alt=""
            className="w-full h-full object-cover opacity-20"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-card via-card/80 to-transparent" />
        </div>

        {/* Decorative blobs */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-secondary/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-5 gap-1.5 px-3 py-1.5 text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Learning Platform
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-5"
            >
              Learn Anything with Your{" "}
              <span className="text-primary">Personal AI</span> Teacher
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl"
            >
              Expert-crafted courses, real-time AI doubt solving, and
              personalized guidance — everything you need to master any subject
              and grow your career.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link to="/courses">
                <Button
                  size="lg"
                  className="gap-2 px-7 font-semibold shadow-md hover:shadow-primary/20 transition-smooth"
                  data-ocid="hero.primary_button"
                >
                  Browse Courses
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/subscription">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 px-7 font-semibold border-border hover:border-primary/40 transition-smooth"
                  data-ocid="hero.secondary_button"
                >
                  <Zap className="h-4 w-4 text-accent" />
                  View Pricing
                </Button>
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-secondary" /> Free tier available
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-secondary" /> No credit card
                needed
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-secondary" /> Cancel anytime
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section
        className="bg-muted/40 border-b border-border py-14"
        data-ocid="stats.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard
              icon={<Users className="h-6 w-6 text-primary" />}
              value={metricsLoading ? "—" : totalStudents}
              label="Active Students"
              index={0}
            />
            <StatCard
              icon={<BookOpen className="h-6 w-6 text-secondary" />}
              value={metricsLoading ? "—" : totalCourses}
              label="Expert Courses"
              index={1}
            />
            <StatCard
              icon={<MessageCircle className="h-6 w-6 text-primary" />}
              value="24/7"
              label="AI Support"
              index={2}
            />
            <StatCard
              icon={<TrendingUp className="h-6 w-6 text-accent" />}
              value="4.9★"
              label="Avg. Rating"
              index={3}
            />
          </div>
        </div>
      </section>

      {/* ── Featured Courses ──────────────────────────────────────────────── */}
      <section
        className="bg-background py-16 md:py-20"
        data-ocid="featured_courses.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge
              variant="outline"
              className="mb-4 gap-1.5 text-sm border-primary/30 text-primary"
            >
              <Star className="h-3.5 w-3.5" />
              Featured Courses
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Start Learning Today
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Hand-picked courses with built-in AI tutors. Learn at your own
              pace and get your doubts cleared instantly.
            </p>
          </motion.div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <CourseCardSkeleton key={i} />
              ))}
            </div>
          ) : featuredCourses && featuredCourses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course, i) => (
                <CourseCard
                  key={course.id.toString()}
                  course={course}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="featured_courses.empty_state"
            >
              <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium">Courses coming soon!</p>
              <p className="text-sm mt-1">
                Check back shortly for our featured curriculum.
              </p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-center mt-10"
          >
            <Link to="/courses">
              <Button
                variant="outline"
                size="lg"
                className="gap-2 font-semibold hover:border-primary/40 transition-smooth"
                data-ocid="featured_courses.view_all_button"
              >
                View All Courses <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── How it Works ──────────────────────────────────────────────────── */}
      <section
        className="bg-muted/30 border-y border-border py-16 md:py-20"
        data-ocid="how_it_works.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge
              variant="outline"
              className="mb-4 gap-1.5 text-sm border-secondary/40 text-secondary"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              How It Works
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Three Simple Steps to Mastery
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From browsing to certification — a seamless journey powered by AI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line (desktop) */}
            <div
              className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-border"
              aria-hidden="true"
            />

            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center gap-4"
                data-ocid={`how_it_works.item.${i + 1}`}
              >
                <div className="relative">
                  <div className="h-16 w-16 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────────────────────── */}
      <section
        className="bg-background py-16 md:py-20"
        data-ocid="pricing.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge
              variant="outline"
              className="mb-4 gap-1.5 text-sm border-accent/40 text-accent-foreground"
            >
              <Zap className="h-3.5 w-3.5 text-accent" />
              Pricing
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Choose Your Learning Plan
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Start free, upgrade anytime. No hidden fees. Cancel anytime.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Free tier */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              data-ocid="pricing.free_card"
            >
              <Card className="h-full border-border">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-9 w-9 rounded-xl bg-muted flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="font-display font-semibold text-foreground">
                      Free Plan
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-foreground">
                      $0
                    </span>
                    <span className="text-muted-foreground text-sm">
                      / forever
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Perfect for exploring and getting started.
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {freeTierFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                        <span className="text-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/courses">
                    <Button
                      variant="outline"
                      className="w-full font-semibold border-border hover:border-primary/40 transition-smooth"
                      data-ocid="pricing.free_cta"
                    >
                      Start for Free
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Paid tier */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              data-ocid="pricing.paid_card"
            >
              <Card className="h-full border-primary/40 bg-primary/5 relative overflow-hidden">
                {/* Popular badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-accent text-accent-foreground font-bold gap-1">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </Badge>
                </div>
                {/* Decorative glow */}
                <div
                  className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-9 w-9 rounded-xl bg-primary/15 flex items-center justify-center">
                      <Brain className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-display font-semibold text-foreground">
                      Pro Plan
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-foreground">
                      $9.99
                    </span>
                    <span className="text-muted-foreground text-sm">
                      / month
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Unlimited AI + all premium courses.
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {paidTierFeatures.map((f, i) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            i >= freeTierFeatures.length
                              ? "text-accent"
                              : "text-secondary"
                          }`}
                        />
                        <span
                          className={
                            i >= freeTierFeatures.length
                              ? "text-foreground font-medium"
                              : "text-foreground"
                          }
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/subscription">
                    <Button
                      className="w-full font-semibold gap-2 shadow-md hover:shadow-primary/25 transition-smooth"
                      data-ocid="pricing.paid_cta"
                    >
                      <Zap className="h-4 w-4" />
                      Upgrade to Pro
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────── */}
      <section
        className="bg-muted/30 border-t border-border py-16 md:py-20"
        data-ocid="testimonials.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge
              variant="outline"
              className="mb-4 gap-1.5 text-sm border-primary/30 text-primary"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Student Stories
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Learners Love LearnAI
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real feedback from students who transformed their careers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <Card className="h-full border-border hover:border-primary/30 transition-smooth bg-card">
                  <CardContent className="pt-6">
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }, (_, si) => (
                        <Star
                          key={`star-${t.name}-${si}`}
                          className="h-4 w-4 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-foreground leading-relaxed mb-5 italic">
                      "{t.text}"
                    </p>
                    <div className="flex items-center gap-3 pt-3 border-t border-border">
                      <div className="progress-badge text-xs">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">
                          {t.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <section
        className="bg-primary py-16 md:py-20 relative overflow-hidden"
        data-ocid="cta.section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <Clock className="h-5 w-5 text-primary-foreground/70" />
              <span className="text-primary-foreground/80 text-sm font-medium">
                Start learning in under 60 seconds
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-5 leading-tight">
              Ready to Learn Smarter?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Join thousands of learners already mastering new skills with their
              personal AI teacher.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/courses">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 px-8 font-semibold bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-smooth shadow-lg"
                  data-ocid="cta.primary_button"
                >
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/subscription">
                <Button
                  size="lg"
                  variant="ghost"
                  className="gap-2 px-8 font-semibold text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10 transition-smooth"
                  data-ocid="cta.secondary_button"
                >
                  View Pro Features
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
