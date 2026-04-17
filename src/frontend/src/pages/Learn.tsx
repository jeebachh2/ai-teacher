import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useAskQuestion,
  useGetCallerUserProfile,
  useGetChatHistory,
  useGetCourse,
  useGetEnrollment,
  useListCourseLessons,
  useMarkLessonComplete,
} from "@/hooks/useBackend";
import type {
  AskQuestionResult,
  ChatMessage,
  CourseId,
  Lesson,
  LessonId,
} from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { ChatRole } from "../backend";

// ── Helpers ────────────────────────────────────────────────────────────────────

function getEmbedUrl(url: string): string | null {
  if (!url) return null;
  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
  );
  if (ytMatch)
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`;
  // Vimeo
  const vmMatch = url.match(/(?:vimeo\.com\/)(\d+)/);
  if (vmMatch)
    return `https://player.vimeo.com/video/${vmMatch[1]}?title=0&byline=0`;
  return null;
}

function getFreeLimitInfo(
  weeklyQueries: bigint,
  freeLimit: bigint,
): { used: number; limit: number; remaining: number; isLimited: boolean } {
  const used = Number(weeklyQueries);
  const limit = Number(freeLimit);
  return {
    used,
    limit,
    remaining: Math.max(0, limit - used),
    isLimited: used >= limit,
  };
}

// ── Sub-components ────────────────────────────────────────────────────────────

interface ProgressBarProps {
  completed: number;
  total: number;
}

function CourseProgressBar({ completed, total }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3" data-ocid="learn.progress_bar">
      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-secondary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
        {completed}/{total} lessons · {pct}%
      </span>
      {pct === 100 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="progress-badge"
          data-ocid="learn.completion_badge"
          aria-label="Course complete"
        >
          🏆
        </motion.span>
      )}
    </div>
  );
}

interface LessonListItemProps {
  lesson: Lesson;
  isActive: boolean;
  isCompleted: boolean;
  index: number;
  onClick: () => void;
}

function LessonListItem({
  lesson,
  isActive,
  isCompleted,
  index,
  onClick,
}: LessonListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`learn.lesson_list.item.${index + 1}`}
      className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-smooth group
        ${
          isActive
            ? "bg-primary/10 border border-primary/30"
            : "hover:bg-muted border border-transparent"
        }`}
    >
      <span
        className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold transition-smooth
          ${
            isCompleted
              ? "bg-secondary text-secondary-foreground"
              : isActive
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground border border-border"
          }`}
      >
        {isCompleted ? <CheckCircle2 size={12} /> : index + 1}
      </span>
      <span
        className={`text-sm leading-snug min-w-0 ${isActive ? "text-foreground font-medium" : "text-muted-foreground group-hover:text-foreground"}`}
      >
        {lesson.title}
      </span>
    </button>
  );
}

interface ChatBubbleProps {
  message: ChatMessage;
}

function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === ChatRole.user;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <span className="mt-auto mb-1 mr-2 flex-shrink-0 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
          <Sparkles size={12} className="text-secondary" />
        </span>
      )}
      <div
        className={isUser ? "chat-bubble-user" : "chat-bubble-ai"}
        style={{ maxWidth: "78%" }}
      >
        {message.content}
      </div>
    </motion.div>
  );
}

interface FreeTierBannerProps {
  used: number;
  limit: number;
  remaining: number;
  onUpgrade: () => void;
}

function FreeTierBanner({ limit, remaining, onUpgrade }: FreeTierBannerProps) {
  if (remaining > 3) return null;
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="px-3 py-2 bg-accent/10 border border-accent/30 rounded-lg text-xs flex items-center justify-between gap-2"
      data-ocid="learn.free_tier_banner"
    >
      <span className="text-foreground">
        <span className="font-semibold text-accent">{remaining}</span> of{" "}
        {limit} questions left this week
      </span>
      <Button
        size="sm"
        variant="outline"
        onClick={onUpgrade}
        className="h-6 text-xs px-2"
        data-ocid="learn.upgrade_button"
      >
        <Crown size={10} className="mr-1" /> Upgrade
      </Button>
    </motion.div>
  );
}

interface UpgradePromptProps {
  onUpgrade: () => void;
}

function UpgradePrompt({ onUpgrade }: UpgradePromptProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mx-3 mb-3 p-4 bg-card border border-accent/40 rounded-xl text-center"
      data-ocid="learn.upgrade_prompt"
    >
      <Crown size={28} className="text-accent mx-auto mb-2" />
      <p className="text-sm font-semibold text-foreground mb-1">
        Weekly limit reached
      </p>
      <p className="text-xs text-muted-foreground mb-3">
        You've used all free AI questions this week. Upgrade for unlimited
        access.
      </p>
      <Button
        onClick={onUpgrade}
        className="w-full"
        data-ocid="learn.upgrade_cta_button"
      >
        <Crown size={14} className="mr-2" /> Upgrade to Unlimited
      </Button>
    </motion.div>
  );
}

// ── AI Chat Panel ─────────────────────────────────────────────────────────────

interface AiChatPanelProps {
  courseId: CourseId;
  currentLesson: Lesson | null;
  onClose?: () => void;
  showClose?: boolean;
}

function AiChatPanel({
  courseId,
  currentLesson,
  onClose,
  showClose,
}: AiChatPanelProps) {
  const navigate = useNavigate();
  const { data: history = [], isLoading: histLoading } =
    useGetChatHistory(courseId);
  const { data: profile } = useGetCallerUserProfile();
  const askMutation = useAskQuestion();

  const [input, setInput] = useState("");
  const [optimisticMessages, setOptimisticMessages] = useState<ChatMessage[]>(
    [],
  );
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Compute free tier info
  const freeQueriesPerWeek = 10n; // default fallback
  const aiUsed = profile?.aiQueriesThisWeek ?? 0n;
  const { used, limit, remaining, isLimited } = getFreeLimitInfo(
    aiUsed,
    freeQueriesPerWeek,
  );
  const isPaidUser = profile?.subscriptionStatus.__kind__ === "active";
  const showLimit = !isPaidUser;

  const allMessages = useMemo(
    () => [...history, ...optimisticMessages],
    [history, optimisticMessages],
  );

  const messageCount = allMessages.length;

  // biome-ignore lint/correctness/useExhaustiveDependencies: messageCount triggers scroll; scrollRef is a stable ref
  useEffect(() => {
    // Scroll to bottom when new messages arrive
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messageCount]);

  const handleSend = async () => {
    const q = input.trim();
    if (!q || isThinking) return;
    if (showLimit && isLimited) return;

    setInput("");
    setIsThinking(true);

    // Optimistic user message
    const tempUserMsg: ChatMessage = {
      id: BigInt(Date.now()),
      content: q,
      role: ChatRole.user,
      courseId,
      studentId: profile?.id ?? ({} as never),
      timestamp: BigInt(Date.now()),
    };
    setOptimisticMessages((prev) => [...prev, tempUserMsg]);

    try {
      const result: AskQuestionResult = await askMutation.mutateAsync({
        question: q,
        courseId,
      });

      if (result.__kind__ === "limitReached") {
        // Will be shown via profile refetch
      } else if (result.__kind__ === "error") {
        toast.error("AI could not answer your question", {
          description: result.error,
        });
      }
    } finally {
      setIsThinking(false);
      setOptimisticMessages([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const goUpgrade = () => navigate({ to: "/subscription" });

  return (
    <div
      className="flex flex-col h-full bg-card border-l border-border"
      data-ocid="learn.chat_panel"
    >
      {/* Chat header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/80 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-secondary/20 flex items-center justify-center">
            <Sparkles size={14} className="text-secondary" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground leading-none">
              AI Teacher
            </p>
            <p className="text-xs text-muted-foreground leading-none mt-0.5">
              {currentLesson
                ? `Context: ${currentLesson.title}`
                : "Ask anything about this course"}
            </p>
          </div>
        </div>
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-muted transition-smooth"
            aria-label="Close AI chat"
            data-ocid="learn.chat_close_button"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1">
        <div ref={scrollRef} className="flex flex-col gap-3 p-3">
          {histLoading ? (
            <div
              className="flex flex-col gap-3 p-2"
              data-ocid="learn.chat_loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`flex ${i % 2 === 0 ? "justify-end" : "justify-start"}`}
                >
                  <Skeleton className="h-10 w-40 rounded-2xl" />
                </div>
              ))}
            </div>
          ) : allMessages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-2 py-10 text-center"
              data-ocid="learn.chat_empty_state"
            >
              <Sparkles size={32} className="text-secondary/60" />
              <p className="text-sm font-medium text-foreground">
                Ask your AI teacher!
              </p>
              <p className="text-xs text-muted-foreground max-w-[200px]">
                Ask questions about this lesson, request examples, or get
                concept explanations.
              </p>
            </motion.div>
          ) : (
            allMessages.map((msg) => (
              <ChatBubble key={msg.id.toString()} message={msg} />
            ))
          )}

          {/* Thinking indicator */}
          {isThinking && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start items-end gap-2"
              data-ocid="learn.chat_thinking_state"
            >
              <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Sparkles size={12} className="text-secondary" />
              </span>
              <div className="chat-bubble-ai flex gap-1 items-center py-3">
                <span className="w-1.5 h-1.5 bg-secondary-foreground/60 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 bg-secondary-foreground/60 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 bg-secondary-foreground/60 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      {/* Upgrade prompt or free tier banner + input */}
      <div className="flex flex-col gap-2 p-3 border-t border-border">
        {showLimit && isLimited ? (
          <UpgradePrompt onUpgrade={goUpgrade} />
        ) : (
          <>
            {showLimit && (
              <FreeTierBanner
                used={used}
                limit={limit}
                remaining={remaining}
                onUpgrade={goUpgrade}
              />
            )}
            <div
              className="flex gap-2 items-end"
              data-ocid="learn.chat_input_area"
            >
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question… (Enter to send)"
                rows={2}
                className="flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth min-w-0"
                data-ocid="learn.chat_input"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={!input.trim() || isThinking}
                className="h-10 w-10 flex-shrink-0"
                data-ocid="learn.chat_send_button"
                aria-label="Send message"
              >
                <Send size={15} />
              </Button>
            </div>
            {showLimit && (
              <p className="text-xs text-center text-muted-foreground">
                {used} of {limit} questions used this week
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Main Learn Page ───────────────────────────────────────────────────────────

export default function Learn() {
  const { courseId: courseIdStr, lessonId: lessonIdStr } = useParams({
    from: "/courses/$courseId/learn/$lessonId",
  });
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const courseId = BigInt(courseIdStr) as CourseId;
  const lessonId = BigInt(lessonIdStr) as LessonId;

  const { data: course, isLoading: courseLoading } = useGetCourse(courseId);
  const { data: lessons = [], isLoading: lessonsLoading } =
    useListCourseLessons(courseId);
  const { data: enrollment } = useGetEnrollment(courseId);
  const markComplete = useMarkLessonComplete();

  const [showMobileChat, setShowMobileChat] = useState(false);

  // Sort lessons by order
  const sortedLessons = [...lessons].sort((a, b) => Number(a.order - b.order));

  const currentIndex = sortedLessons.findIndex((l) => l.id === lessonId);
  const currentLesson = sortedLessons[currentIndex] ?? null;
  const prevLesson = sortedLessons[currentIndex - 1] ?? null;
  const nextLesson = sortedLessons[currentIndex + 1] ?? null;

  const completedLessons = enrollment?.completedLessons ?? [];
  const completedSet = new Set(completedLessons.map((id) => id.toString()));
  const isCurrentCompleted = currentLesson
    ? completedSet.has(currentLesson.id.toString())
    : false;

  const embedUrl = currentLesson ? getEmbedUrl(currentLesson.videoUrl) : null;

  const goToLesson = (lesson: Lesson) => {
    navigate({ to: `/courses/${courseId}/learn/${lesson.id}` });
  };

  const handleMarkComplete = () => {
    if (!currentLesson) return;
    markComplete.mutate({ courseId, lessonId: currentLesson.id });
  };

  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
        data-ocid="learn.auth_required"
      >
        <AlertCircle size={40} className="text-muted-foreground" />
        <p className="text-foreground font-semibold text-lg">
          Sign in to access this lesson
        </p>
        <Button onClick={() => navigate({ to: "/courses" })} variant="outline">
          Browse Courses
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]" data-ocid="learn.page">
      {/* Course top bar */}
      <div
        className="flex-shrink-0 bg-card border-b border-border px-4 py-2"
        data-ocid="learn.topbar"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => navigate({ to: `/courses/${courseId}` })}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="learn.back_button"
          >
            <ChevronLeft size={14} /> Back to course
          </button>
          <div className="flex-1 min-w-0">
            {courseLoading ? (
              <Skeleton className="h-4 w-48" />
            ) : (
              <p className="text-sm font-semibold text-foreground truncate">
                {course?.title}
              </p>
            )}
          </div>
          <div className="hidden sm:block w-64">
            <CourseProgressBar
              completed={completedLessons.length}
              total={sortedLessons.length}
            />
          </div>
          {/* Mobile: toggle AI chat */}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowMobileChat((v) => !v)}
            className="md:hidden flex items-center gap-1.5"
            data-ocid="learn.toggle_chat_button"
          >
            <MessageCircle size={14} />
            {showMobileChat ? "Hide" : "Ask AI"}
          </Button>
        </div>
      </div>

      {/* Main 3-column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* ── Left: Lesson sidebar ── */}
        <aside
          className="hidden lg:flex flex-col w-64 flex-shrink-0 border-r border-border bg-card/50 overflow-y-auto"
          data-ocid="learn.lesson_sidebar"
        >
          <div className="p-3 border-b border-border">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={14} className="text-muted-foreground" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Lessons
              </span>
            </div>
            <CourseProgressBar
              completed={completedLessons.length}
              total={sortedLessons.length}
            />
          </div>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-1 p-2">
              {lessonsLoading
                ? (["s1", "s2", "s3", "s4", "s5"] as const).map((k) => (
                    <Skeleton key={k} className="h-11 w-full rounded-lg" />
                  ))
                : sortedLessons.map((lesson, idx) => (
                    <LessonListItem
                      key={lesson.id.toString()}
                      lesson={lesson}
                      index={idx}
                      isActive={lesson.id === lessonId}
                      isCompleted={completedSet.has(lesson.id.toString())}
                      onClick={() => goToLesson(lesson)}
                    />
                  ))}
            </div>
          </ScrollArea>
        </aside>

        {/* ── Center: Video + notes ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-background">
          {/* Mobile chat overlay */}
          <AnimatePresence>
            {showMobileChat && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 380, opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden flex-shrink-0 border-b border-border"
                data-ocid="learn.mobile_chat_panel"
              >
                <AiChatPanel
                  courseId={courseId}
                  currentLesson={currentLesson}
                  onClose={() => setShowMobileChat(false)}
                  showClose
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Video player area */}
          <div
            className="flex-shrink-0 bg-black"
            data-ocid="learn.video_container"
          >
            {lessonsLoading || courseLoading ? (
              <div className="aspect-video w-full flex items-center justify-center bg-muted">
                <Skeleton className="w-full h-full" />
              </div>
            ) : embedUrl ? (
              <div className="aspect-video w-full">
                <iframe
                  src={embedUrl}
                  title={currentLesson?.title ?? "Lesson video"}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  data-ocid="learn.video_iframe"
                />
              </div>
            ) : (
              <div className="aspect-video w-full flex flex-col items-center justify-center bg-muted gap-3">
                <BookOpen size={40} className="text-muted-foreground" />
                <p className="text-muted-foreground text-sm">
                  No video for this lesson
                </p>
              </div>
            )}
          </div>

          {/* Lesson info + actions */}
          <div className="p-4 md:p-6 flex flex-col gap-4">
            {/* Title row */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="min-w-0">
                {lessonsLoading ? (
                  <Skeleton className="h-7 w-72" />
                ) : (
                  <h1
                    className="font-display text-xl md:text-2xl font-bold text-foreground leading-snug"
                    data-ocid="learn.lesson_title"
                  >
                    {currentLesson?.title ?? "Lesson"}
                  </h1>
                )}
                {course && (
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {course.title}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {isCurrentCompleted ? (
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1.5 bg-secondary/20 text-secondary border-secondary/30"
                    data-ocid="learn.completed_badge"
                  >
                    <CheckCircle2 size={13} />
                    Completed
                  </Badge>
                ) : (
                  <Button
                    size="sm"
                    onClick={handleMarkComplete}
                    disabled={markComplete.isPending || !currentLesson}
                    className="flex items-center gap-1.5"
                    data-ocid="learn.mark_complete_button"
                  >
                    <CheckCircle2 size={14} />
                    {markComplete.isPending ? "Saving…" : "Mark Complete"}
                  </Button>
                )}
              </div>
            </div>

            {/* Prev / Next navigation */}
            <div className="flex items-center justify-between gap-3 pt-1 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                disabled={!prevLesson}
                onClick={() => prevLesson && goToLesson(prevLesson)}
                className="flex items-center gap-1.5"
                data-ocid="learn.prev_lesson_button"
              >
                <ChevronLeft size={15} />
                <span className="hidden sm:inline">Previous</span>
              </Button>
              <span className="text-xs text-muted-foreground">
                {currentIndex + 1} / {sortedLessons.length}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={!nextLesson}
                onClick={() => nextLesson && goToLesson(nextLesson)}
                className="flex items-center gap-1.5"
                data-ocid="learn.next_lesson_button"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={15} />
              </Button>
            </div>

            {/* Lesson notes */}
            {currentLesson?.notes && (
              <div
                className="rounded-xl border border-border bg-muted/30 p-4 md:p-6"
                data-ocid="learn.lesson_notes"
              >
                <h2 className="font-display text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                  <BookOpen size={16} className="text-primary" />
                  Lesson Notes
                </h2>
                <div className="prose prose-sm max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed text-sm">
                  {currentLesson.notes}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: AI chat panel ── */}
        <aside
          className="hidden md:flex flex-col w-80 xl:w-96 flex-shrink-0 border-l border-border overflow-hidden"
          data-ocid="learn.ai_chat_sidebar"
        >
          <AiChatPanel courseId={courseId} currentLesson={currentLesson} />
        </aside>
      </div>
    </div>
  );
}
