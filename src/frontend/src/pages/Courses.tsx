import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useListPublishedCourses } from "@/hooks/useBackend";
import type { Course } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  GraduationCap,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatPrice(priceInCents: bigint): string {
  if (priceInCents === 0n) return "Free";
  const dollars = Number(priceInCents) / 100;
  return `$${dollars.toFixed(2)}`;
}

function isFree(course: Course): boolean {
  return course.priceInCents === 0n;
}

const CATEGORIES = [
  "All Categories",
  "Technology",
  "Business",
  "Design",
  "Marketing",
  "Science",
  "Language",
  "Arts",
  "Health",
  "Finance",
];

// ── Course Card ───────────────────────────────────────────────────────────────

interface CourseCardProps {
  course: Course;
  index: number;
}

function CourseCard({ course, index }: CourseCardProps) {
  const navigate = useNavigate();
  const free = isFree(course);

  function handleNavigate() {
    navigate({
      to: "/courses/$courseId",
      params: { courseId: course.id.toString() },
    });
  }

  return (
    <button
      type="button"
      data-ocid={`courses.item.${index}`}
      className="group bg-card border border-border rounded-xl overflow-hidden flex flex-col text-left cursor-pointer transition-smooth hover:-translate-y-1 hover:shadow-lg hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={handleNavigate}
      aria-label={`View ${course.title}`}
    >
      {/* Cover image */}
      <div className="relative h-44 w-full overflow-hidden bg-muted shrink-0">
        {course.coverImage ? (
          <img
            src={course.coverImage}
            alt={course.title}
            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10">
            <BookOpen className="h-12 w-12 text-primary/40" />
          </div>
        )}
        {/* Price badge */}
        <div className="absolute top-3 right-3">
          {free ? (
            <Badge className="bg-secondary text-secondary-foreground font-semibold text-xs px-2.5 py-1 shadow-sm">
              Free
            </Badge>
          ) : (
            <Badge className="bg-accent text-accent-foreground font-semibold text-xs px-2.5 py-1 shadow-sm">
              {formatPrice(course.priceInCents)}
            </Badge>
          )}
        </div>
        {/* Featured badge */}
        {course.isFeatured && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-primary text-primary-foreground text-xs px-2 py-0.5 gap-1">
              <Sparkles className="h-3 w-3" />
              Featured
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-secondary truncate">
          {course.category}
        </span>

        <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200 min-w-0">
          {course.title}
        </h3>

        <p className="text-muted-foreground text-sm line-clamp-2 flex-1 min-w-0">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-border mt-auto">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs min-w-0">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-primary/60" />
            <span className="truncate">Instructor</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground text-xs shrink-0">
            <Users className="h-3.5 w-3.5 text-secondary/70" />
            <span>Enrolled</span>
          </div>
        </div>
      </div>
    </button>
  );
}

// ── Skeleton Card ─────────────────────────────────────────────────────────────

function CourseCardSkeleton({ id }: { id: number }) {
  return (
    <div
      key={id}
      className="bg-card border border-border rounded-xl overflow-hidden flex flex-col"
    >
      <Skeleton className="h-44 w-full" />
      <div className="p-4 flex flex-col gap-3">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex justify-between pt-2 border-t border-border">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────

interface EmptyStateProps {
  hasFilters: boolean;
  onClear: () => void;
}

function EmptyState({ hasFilters, onClear }: EmptyStateProps) {
  return (
    <div
      data-ocid="courses.empty_state"
      className="col-span-full flex flex-col items-center justify-center py-24 gap-5 text-center"
    >
      <div className="relative">
        <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
          <BookOpen className="h-10 w-10 text-muted-foreground/50" />
        </div>
        <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center">
          <Search className="h-3 w-3 text-secondary" />
        </div>
      </div>
      <div className="space-y-1.5">
        <h3 className="font-display font-semibold text-foreground text-lg">
          {hasFilters ? "No courses match your filters" : "No courses yet"}
        </h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          {hasFilters
            ? "Try adjusting your search or filters to find what you're looking for."
            : "Check back soon — instructors are preparing amazing content for you."}
        </p>
      </div>
      {hasFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
          data-ocid="courses.clear_filters_button"
          className="gap-2"
        >
          <X className="h-4 w-4" />
          Clear all filters
        </Button>
      )}
    </div>
  );
}

// ── Price Filter Toggle ───────────────────────────────────────────────────────

const PRICE_OPTIONS: { value: "all" | "free" | "paid"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "free", label: "Free" },
  { value: "paid", label: "Paid" },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Courses() {
  const { data: courses = [], isLoading } = useListPublishedCourses();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [priceFilter, setPriceFilter] = useState<"all" | "free" | "paid">(
    "all",
  );

  const hasFilters =
    search.trim() !== "" ||
    category !== "All Categories" ||
    priceFilter !== "all";

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      const matchesCategory =
        category === "All Categories" || c.category === category;
      const matchesPrice =
        priceFilter === "all" ||
        (priceFilter === "free" && isFree(c)) ||
        (priceFilter === "paid" && !isFree(c));
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [courses, search, category, priceFilter]);

  function clearFilters() {
    setSearch("");
    setCategory("All Categories");
    setPriceFilter("all");
  }

  return (
    <div className="min-h-full flex flex-col">
      {/* Page header */}
      <div className="bg-card border-b border-border px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col gap-1.5 mb-6">
            <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">
              Explore Courses
            </h1>
            <p className="text-muted-foreground">
              Discover expert-led courses and unlock your potential with
              AI-powered learning.
            </p>
          </div>

          {/* Filters bar */}
          <div
            className="flex flex-col sm:flex-row gap-3"
            data-ocid="courses.filters_panel"
          >
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                data-ocid="courses.search_input"
                type="search"
                placeholder="Search courses…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-background"
                aria-label="Search courses"
              />
            </div>

            {/* Category dropdown */}
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger
                data-ocid="courses.category_select"
                className="w-full sm:w-48 bg-background"
                aria-label="Filter by category"
              >
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Free / Paid toggle */}
            <fieldset
              data-ocid="courses.price_filter.tab"
              className="flex rounded-lg border border-border bg-background p-1 shrink-0"
              aria-label="Filter by price"
            >
              {PRICE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPriceFilter(opt.value)}
                  data-ocid={`courses.price_filter_${opt.value}`}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-smooth capitalize ${
                    priceFilter === opt.value
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-pressed={priceFilter === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </fieldset>

            {/* Clear button */}
            {hasFilters && (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearFilters}
                data-ocid="courses.clear_button"
                aria-label="Clear filters"
                className="shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Results area */}
      <div className="flex-1 bg-background px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Results count */}
          {!isLoading && courses.length > 0 && (
            <div className="flex items-center gap-2 mb-6">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                {filtered.length === courses.length ? (
                  <>
                    <span className="font-semibold text-foreground">
                      {courses.length}
                    </span>{" "}
                    {courses.length === 1 ? "course" : "courses"} available
                  </>
                ) : (
                  <>
                    Showing{" "}
                    <span className="font-semibold text-foreground">
                      {filtered.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-foreground">
                      {courses.length}
                    </span>{" "}
                    courses
                  </>
                )}
              </p>
            </div>
          )}

          {/* Grid */}
          <div
            data-ocid="courses.list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {isLoading ? (
              [1, 2, 3, 4, 5, 6, 7, 8].map((id) => (
                <CourseCardSkeleton key={id} id={id} />
              ))
            ) : filtered.length === 0 ? (
              <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
            ) : (
              filtered.map((course, index) => (
                <CourseCard
                  key={course.id.toString()}
                  course={course}
                  index={index + 1}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
