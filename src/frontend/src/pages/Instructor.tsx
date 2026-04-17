import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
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
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import {
  useApplyForInstructor,
  useCreateCourse,
  useCreateLesson,
  useDeleteCourse,
  useDeleteLesson,
  useGetCallerUserProfile,
  useGetMyPayments,
  useListCourseLessons,
  useListInstructorCourses,
  useUpdateCourse,
  useUpdateLesson,
} from "@/hooks/useBackend";
import {
  BookOpen,
  ChevronLeft,
  Clock,
  DollarSign,
  Edit2,
  GraduationCap,
  Layers,
  Plus,
  ShieldAlert,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type {
  Course,
  CourseId,
  CreateCourseInput,
  CreateLessonInput,
  Lesson,
  LessonId,
  UpdateCourseInput,
  UpdateLessonInput,
} from "../backend";
import { UserRole } from "../backend";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCents(cents: bigint) {
  if (cents === BigInt(0)) return "Free";
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

const CATEGORIES = [
  "Technology",
  "Business",
  "Design",
  "Science",
  "Language",
  "Music",
  "Health",
  "Arts",
  "Mathematics",
  "Other",
];

// ─── Course Form Dialog ───────────────────────────────────────────────────────

interface CourseFormState {
  title: string;
  description: string;
  category: string;
  coverImage: string;
  priceInCents: string;
  isPublished: boolean;
}

const defaultCourseForm: CourseFormState = {
  title: "",
  description: "",
  category: "Technology",
  coverImage: "",
  priceInCents: "0",
  isPublished: false,
};

interface CourseFormDialogProps {
  open: boolean;
  onClose: () => void;
  editCourse: Course | null;
}

function CourseFormDialog({
  open,
  onClose,
  editCourse,
}: CourseFormDialogProps) {
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();
  const isEdit = !!editCourse;

  const [form, setForm] = useState<CourseFormState>(() =>
    editCourse
      ? {
          title: editCourse.title,
          description: editCourse.description,
          category: editCourse.category,
          coverImage: editCourse.coverImage,
          priceInCents: String(editCourse.priceInCents),
          isPublished: editCourse.isPublished,
        }
      : defaultCourseForm,
  );

  // Reset form when dialog opens
  const handleOpenChange = (o: boolean) => {
    if (o) {
      setForm(
        editCourse
          ? {
              title: editCourse.title,
              description: editCourse.description,
              category: editCourse.category,
              coverImage: editCourse.coverImage,
              priceInCents: String(editCourse.priceInCents),
              isPublished: editCourse.isPublished,
            }
          : defaultCourseForm,
      );
    } else {
      onClose();
    }
  };

  const set = (field: keyof CourseFormState, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    const priceInt = BigInt(
      Math.max(0, Math.round(Number.parseFloat(form.priceInCents) * 100) / 100),
    );
    try {
      if (isEdit && editCourse) {
        const input: UpdateCourseInput = {
          id: editCourse.id,
          title: form.title.trim(),
          description: form.description.trim(),
          category: form.category,
          coverImage: form.coverImage.trim(),
          priceInCents: priceInt,
          isPublished: form.isPublished,
        };
        await updateCourse.mutateAsync(input);
        toast.success("Course updated");
      } else {
        const input: CreateCourseInput = {
          title: form.title.trim(),
          description: form.description.trim(),
          category: form.category,
          coverImage: form.coverImage.trim(),
          priceInCents: priceInt,
        };
        await createCourse.mutateAsync(input);
        toast.success("Course created");
      }
      onClose();
    } catch {
      toast.error(
        isEdit ? "Failed to update course" : "Failed to create course",
      );
    }
  };

  const isPending = createCourse.isPending || updateCourse.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg" data-ocid="course_form.dialog">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Course" : "Create New Course"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="cf-title">Title *</Label>
            <Input
              id="cf-title"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="e.g. Introduction to Machine Learning"
              data-ocid="course_form.title.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cf-desc">Description</Label>
            <Textarea
              id="cf-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="What will students learn?"
              rows={3}
              data-ocid="course_form.description.textarea"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="cf-cat">Category</Label>
              <select
                id="cf-cat"
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="course_form.category.select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cf-price">Price (USD)</Label>
              <Input
                id="cf-price"
                type="number"
                min="0"
                step="0.01"
                value={
                  form.priceInCents === "0"
                    ? ""
                    : (Number(form.priceInCents) / 100).toFixed(2)
                }
                onChange={(e) => {
                  const val = e.target.value;
                  set(
                    "priceInCents",
                    val === ""
                      ? "0"
                      : String(Math.round(Number.parseFloat(val) * 100)),
                  );
                }}
                placeholder="0 = free"
                data-ocid="course_form.price.input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cf-img">Cover Image URL</Label>
            <Input
              id="cf-img"
              value={form.coverImage}
              onChange={(e) => set("coverImage", e.target.value)}
              placeholder="https://example.com/cover.jpg"
              data-ocid="course_form.cover_image.input"
            />
          </div>
          {isEdit && (
            <div className="flex items-center gap-3 rounded-md border border-border p-3">
              <Switch
                id="cf-publish"
                checked={form.isPublished}
                onCheckedChange={(v) => set("isPublished", v)}
                data-ocid="course_form.publish.toggle"
              />
              <Label htmlFor="cf-publish" className="cursor-pointer">
                {form.isPublished
                  ? "Published — visible to students"
                  : "Draft — hidden from students"}
              </Label>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="course_form.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isPending}
            data-ocid="course_form.submit_button"
          >
            {isPending ? "Saving…" : isEdit ? "Save Changes" : "Create Course"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Lesson Form Dialog ───────────────────────────────────────────────────────

interface LessonFormState {
  title: string;
  videoUrl: string;
  notes: string;
  order: string;
}

const defaultLessonForm: LessonFormState = {
  title: "",
  videoUrl: "",
  notes: "",
  order: "1",
};

interface LessonFormDialogProps {
  open: boolean;
  onClose: () => void;
  courseId: CourseId;
  editLesson: Lesson | null;
}

function LessonFormDialog({
  open,
  onClose,
  courseId,
  editLesson,
}: LessonFormDialogProps) {
  const createLesson = useCreateLesson();
  const updateLesson = useUpdateLesson();
  const isEdit = !!editLesson;

  const [form, setForm] = useState<LessonFormState>(() =>
    editLesson
      ? {
          title: editLesson.title,
          videoUrl: editLesson.videoUrl,
          notes: editLesson.notes,
          order: String(editLesson.order),
        }
      : defaultLessonForm,
  );

  const handleOpenChange = (o: boolean) => {
    if (o) {
      setForm(
        editLesson
          ? {
              title: editLesson.title,
              videoUrl: editLesson.videoUrl,
              notes: editLesson.notes,
              order: String(editLesson.order),
            }
          : defaultLessonForm,
      );
    } else {
      onClose();
    }
  };

  const set = (field: keyof LessonFormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      toast.error("Lesson title is required");
      return;
    }
    const orderNum = BigInt(Math.max(1, Number.parseInt(form.order) || 1));
    try {
      if (isEdit && editLesson) {
        const input: UpdateLessonInput = {
          id: editLesson.id,
          courseId,
          title: form.title.trim(),
          videoUrl: form.videoUrl.trim(),
          notes: form.notes.trim(),
          order: orderNum,
        };
        await updateLesson.mutateAsync(input);
        toast.success("Lesson updated");
      } else {
        const input: CreateLessonInput = {
          courseId,
          title: form.title.trim(),
          videoUrl: form.videoUrl.trim(),
          notes: form.notes.trim(),
          order: orderNum,
        };
        await createLesson.mutateAsync(input);
        toast.success("Lesson added");
      }
      onClose();
    } catch {
      toast.error(isEdit ? "Failed to update lesson" : "Failed to add lesson");
    }
  };

  const isPending = createLesson.isPending || updateLesson.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg" data-ocid="lesson_form.dialog">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Lesson" : "Add Lesson"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="lf-title">Title *</Label>
            <Input
              id="lf-title"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="e.g. Introduction to Neural Networks"
              data-ocid="lesson_form.title.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lf-video">Video URL (YouTube / Vimeo)</Label>
            <Input
              id="lf-video"
              value={form.videoUrl}
              onChange={(e) => set("videoUrl", e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              data-ocid="lesson_form.video_url.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lf-order">Order</Label>
            <Input
              id="lf-order"
              type="number"
              min="1"
              value={form.order}
              onChange={(e) => set("order", e.target.value)}
              data-ocid="lesson_form.order.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lf-notes">Notes / Description</Label>
            <Textarea
              id="lf-notes"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="Key concepts covered in this lesson…"
              rows={3}
              data-ocid="lesson_form.notes.textarea"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="lesson_form.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isPending}
            data-ocid="lesson_form.submit_button"
          >
            {isPending ? "Saving…" : isEdit ? "Save Changes" : "Add Lesson"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Lessons Panel ────────────────────────────────────────────────────────────

interface LessonsPanelProps {
  course: Course;
  onBack: () => void;
}

function LessonsPanel({ course, onBack }: LessonsPanelProps) {
  const { data: lessons = [], isLoading } = useListCourseLessons(course.id);
  const deleteLesson = useDeleteLesson();
  const [addOpen, setAddOpen] = useState(false);
  const [editLesson, setEditLesson] = useState<Lesson | null>(null);
  const [deleteLessonId, setDeleteLessonId] = useState<LessonId | null>(null);

  const sorted = [...lessons].sort((a, b) => Number(a.order) - Number(b.order));

  const handleDelete = async () => {
    if (deleteLessonId === null) return;
    try {
      await deleteLesson.mutateAsync({
        lessonId: deleteLessonId,
        courseId: course.id,
      });
      toast.success("Lesson deleted");
    } catch {
      toast.error("Failed to delete lesson");
    }
    setDeleteLessonId(null);
  };

  return (
    <div className="space-y-6" data-ocid="lessons.panel">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="gap-1"
          data-ocid="lessons.back_button"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-semibold text-foreground truncate">
            {course.title}
          </h2>
          <p className="text-sm text-muted-foreground">Manage lessons</p>
        </div>
        <Button
          size="sm"
          onClick={() => setAddOpen(true)}
          className="gap-1.5"
          data-ocid="lessons.add_button"
        >
          <Plus className="h-4 w-4" /> Add Lesson
        </Button>
      </div>

      {/* Lessons table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-3 p-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div
              className="flex flex-col items-center gap-3 py-14 text-center"
              data-ocid="lessons.empty_state"
            >
              <Layers className="h-10 w-10 text-muted-foreground/40" />
              <div>
                <p className="font-medium text-foreground">No lessons yet</p>
                <p className="text-sm text-muted-foreground">
                  Add your first lesson to get started.
                </p>
              </div>
              <Button
                size="sm"
                onClick={() => setAddOpen(true)}
                data-ocid="lessons.empty_add_button"
              >
                <Plus className="mr-1.5 h-4 w-4" /> Add Lesson
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-14">#</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead className="hidden sm:table-cell">Video</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((lesson, idx) => (
                  <TableRow
                    key={String(lesson.id)}
                    data-ocid={`lessons.item.${idx + 1}`}
                  >
                    <TableCell className="text-muted-foreground font-mono text-sm">
                      {String(lesson.order)}
                    </TableCell>
                    <TableCell>
                      <span className="font-medium text-foreground">
                        {lesson.title}
                      </span>
                      {lesson.notes && (
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                          {lesson.notes}
                        </p>
                      )}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {lesson.videoUrl ? (
                        <a
                          href={lesson.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary underline underline-offset-2 truncate max-w-[180px] block"
                        >
                          {lesson.videoUrl}
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          No video
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setEditLesson(lesson)}
                          data-ocid={`lessons.edit_button.${idx + 1}`}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => setDeleteLessonId(lesson.id)}
                          data-ocid={`lessons.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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

      {/* Dialogs */}
      <LessonFormDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        courseId={course.id}
        editLesson={null}
      />
      {editLesson && (
        <LessonFormDialog
          open={!!editLesson}
          onClose={() => setEditLesson(null)}
          courseId={course.id}
          editLesson={editLesson}
        />
      )}
      <AlertDialog
        open={deleteLessonId !== null}
        onOpenChange={(o) => {
          if (!o) setDeleteLessonId(null);
        }}
      >
        <AlertDialogContent data-ocid="lesson_delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Lesson?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="lesson_delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="lesson_delete.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ─── Courses Section ──────────────────────────────────────────────────────────

function CoursesSection() {
  const { data: courses = [], isLoading } = useListInstructorCourses();
  const { data: payments = [] } = useGetMyPayments();
  const deleteCourse = useDeleteCourse();

  const [createOpen, setCreateOpen] = useState(false);
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [deleteCourseId, setDeleteCourseId] = useState<CourseId | null>(null);
  const [manageCourse, setManageCourse] = useState<Course | null>(null);

  const totalRevenue = payments
    .filter((p) => p.purchaseType.__kind__ === "course")
    .reduce((sum, p) => sum + Number(p.amountInCents), 0);

  const handleDeleteCourse = async () => {
    if (deleteCourseId === null) return;
    try {
      await deleteCourse.mutateAsync(deleteCourseId);
      toast.success("Course deleted");
    } catch {
      toast.error("Failed to delete course");
    }
    setDeleteCourseId(null);
  };

  if (manageCourse) {
    return (
      <LessonsPanel
        course={manageCourse}
        onBack={() => setManageCourse(null)}
      />
    );
  }

  return (
    <div className="space-y-6" data-ocid="instructor.courses_section">
      {/* Earnings summary */}
      <Card className="border-accent/30 bg-accent/5">
        <CardContent className="flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
            <TrendingUp className="h-6 w-6 text-accent-foreground" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Earnings</p>
            <p
              className="text-2xl font-display font-bold text-foreground"
              data-ocid="instructor.earnings_total"
            >
              ${(totalRevenue / 100).toFixed(2)}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>
              {
                payments.filter((p) => p.purchaseType.__kind__ === "course")
                  .length
              }{" "}
              paid enrollments
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Courses header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            My Courses
          </h2>
          <p className="text-sm text-muted-foreground">
            {courses.length} course{courses.length !== 1 ? "s" : ""} created
          </p>
        </div>
        <Button
          onClick={() => setCreateOpen(true)}
          className="gap-1.5"
          data-ocid="instructor.create_course_button"
        >
          <Plus className="h-4 w-4" /> New Course
        </Button>
      </div>

      {/* Course list */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <Card>
          <CardContent
            className="flex flex-col items-center gap-4 py-16 text-center"
            data-ocid="instructor.courses_empty_state"
          >
            <BookOpen className="h-12 w-12 text-muted-foreground/40" />
            <div>
              <p className="font-semibold text-foreground text-lg">
                No courses yet
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Create your first course and start teaching.
              </p>
            </div>
            <Button
              onClick={() => setCreateOpen(true)}
              data-ocid="instructor.empty_create_course_button"
            >
              <Plus className="mr-1.5 h-4 w-4" /> Create Course
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Category
                  </TableHead>
                  <TableHead className="text-right hidden sm:table-cell">
                    Price
                  </TableHead>
                  <TableHead className="text-center hidden sm:table-cell">
                    Status
                  </TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course, idx) => (
                  <TableRow
                    key={String(course.id)}
                    data-ocid={`instructor.course_item.${idx + 1}`}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {course.coverImage ? (
                          <img
                            src={course.coverImage}
                            alt={course.title}
                            className="h-10 w-16 rounded object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-16 items-center justify-center rounded bg-muted">
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate max-w-[180px]">
                            {course.title}
                          </p>
                          <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                            {course.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="secondary" className="text-xs">
                        {course.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right hidden sm:table-cell font-mono text-sm">
                      {formatCents(course.priceInCents)}
                    </TableCell>
                    <TableCell className="text-center hidden sm:table-cell">
                      <Badge
                        variant={course.isPublished ? "default" : "outline"}
                        className="text-xs"
                      >
                        {course.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1 text-xs"
                          onClick={() => setManageCourse(course)}
                          data-ocid={`instructor.manage_lessons_button.${idx + 1}`}
                        >
                          <Layers className="h-3 w-3" />
                          <span className="hidden sm:inline">Lessons</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setEditCourse(course)}
                          data-ocid={`instructor.edit_course_button.${idx + 1}`}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => setDeleteCourseId(course.id)}
                          data-ocid={`instructor.delete_course_button.${idx + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Dialogs */}
      <CourseFormDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        editCourse={null}
      />
      {editCourse && (
        <CourseFormDialog
          open={!!editCourse}
          onClose={() => setEditCourse(null)}
          editCourse={editCourse}
        />
      )}
      <AlertDialog
        open={deleteCourseId !== null}
        onOpenChange={(o) => {
          if (!o) setDeleteCourseId(null);
        }}
      >
        <AlertDialogContent data-ocid="course_delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Course?</AlertDialogTitle>
            <AlertDialogDescription>
              All lessons in this course will also be deleted. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="course_delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteCourse}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="course_delete.confirm_button"
            >
              Delete Course
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ─── Pending Application Banner ───────────────────────────────────────────────

function PendingBanner() {
  return (
    <div
      className="rounded-lg border border-accent/40 bg-accent/10 p-5 flex items-start gap-4"
      data-ocid="instructor.pending_banner"
    >
      <Clock className="h-6 w-6 text-accent-foreground mt-0.5 shrink-0" />
      <div>
        <p className="font-semibold text-foreground">
          Application Under Review
        </p>
        <p className="text-sm text-muted-foreground mt-0.5">
          Your instructor application has been submitted and is pending admin
          approval. You'll gain access to the instructor dashboard once
          approved.
        </p>
      </div>
    </div>
  );
}

// ─── Permission Denied ────────────────────────────────────────────────────────

function PermissionDenied() {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="instructor.permission_denied"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
        <ShieldAlert className="h-8 w-8 text-destructive" />
      </div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Access Restricted
      </h2>
      <p className="text-muted-foreground max-w-sm">
        This page is only accessible to instructors and administrators.
      </p>
    </div>
  );
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

function InstructorSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-24 w-full rounded-lg" />
      <Skeleton className="h-48 w-full rounded-lg" />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Instructor() {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading, isFetched } = useGetCallerUserProfile();

  // Determine application status from profile
  // We use role as proxy: if role is instructor or admin → approved
  // If profile exists but role is student → may have applied (we can't directly
  // query application status per-user, so we show Apply button if student)
  const role = profile?.role;

  const isInstructor = role === UserRole.instructor || role === UserRole.admin;
  const isStudent = role === UserRole.student;

  if (!isAuthenticated) {
    return (
      <div className="px-4 py-8 max-w-5xl mx-auto">
        <PermissionDenied />
      </div>
    );
  }

  if (!isFetched || isLoading) {
    return (
      <div className="px-4 py-8 max-w-5xl mx-auto">
        <InstructorSkeleton />
      </div>
    );
  }

  // If no profile or student role with no special case → show access denied or apply
  if (!profile) {
    return (
      <div className="px-4 py-8 max-w-5xl mx-auto">
        <PermissionDenied />
      </div>
    );
  }

  return (
    <div
      className="px-4 py-8 max-w-5xl mx-auto space-y-6"
      data-ocid="instructor.page"
    >
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <GraduationCap className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Instructor Portal
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your courses and track earnings
          </p>
        </div>
      </div>

      <Separator />

      {/* Content by role */}
      {isInstructor ? (
        <CoursesSection />
      ) : isStudent ? (
        // Students can apply; we don't have a direct "pending" flag in profile
        // so we show apply section. After applying, the mutation updates the profile.
        // The backend will mark them pending; role stays student until approved.
        <div className="space-y-6">
          <PendingApplicationOrApply />
        </div>
      ) : (
        <PermissionDenied />
      )}
    </div>
  );
}

// ─── Pending or Apply composite (for students) ────────────────────────────────

function PendingApplicationOrApply() {
  const applyForInstructor = useApplyForInstructor();

  // We rely on mutation state to detect if user just applied
  // Since backend doesn't return pending status in profile, we track locally
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    try {
      await applyForInstructor.mutateAsync();
      setApplied(true);
      toast.success("Application submitted! An admin will review it shortly.");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      // If already applied, the backend might throw
      if (
        msg.toLowerCase().includes("already") ||
        msg.toLowerCase().includes("pending")
      ) {
        setApplied(true);
        toast.info("Your application is already under review.");
      } else {
        toast.error("Failed to submit application. Please try again.");
      }
    }
  };

  if (applied) {
    return <PendingBanner />;
  }

  return (
    <div className="space-y-6">
      {/* Try to detect pending by checking if applying throws — show a subtle banner */}
      <div
        className="flex flex-col items-center justify-center py-20 text-center"
        data-ocid="instructor.apply_section"
      >
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <GraduationCap className="h-10 w-10 text-primary" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Become an Instructor
        </h2>
        <p className="text-muted-foreground max-w-md mb-8">
          Share your knowledge with thousands of students. Apply to become an
          instructor and start creating courses on any subject.
        </p>
        <Button
          size="lg"
          onClick={handleApply}
          disabled={applyForInstructor.isPending}
          className="gap-2"
          data-ocid="instructor.apply_button"
        >
          <GraduationCap className="h-5 w-5" />
          {applyForInstructor.isPending ? "Submitting…" : "Apply to Teach"}
        </Button>
      </div>
    </div>
  );
}
