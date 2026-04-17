import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AskQuestionInput,
  AskQuestionResult,
  ChatMessage,
  Course,
  CreateCourseInput,
  CreateLessonInput,
  Enrollment,
  InstructorApplicationInfo,
  Lesson,
  Payment,
  PlatformConfig,
  UpdateCourseInput,
  UpdateLessonInput,
  UserProfile,
} from "../backend";
import type { CourseId, LessonId, UserId } from "../backend";

// ── User Profile ─────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveUserProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, bio }: { name: string; bio: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(name, bio);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useGetUserProfile(userId: UserId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<UserProfile | null>({
    queryKey: ["userProfile", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUserProfile(userId);
    },
    enabled: !!actor && !actorFetching && !!userId,
  });
}

// ── Courses ───────────────────────────────────────────────────────────────────

export function useListPublishedCourses() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Course[]>({
    queryKey: ["publishedCourses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPublishedCourses();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useListFeaturedCourses() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Course[]>({
    queryKey: ["featuredCourses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeaturedCourses();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetCourse(courseId: CourseId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Course | null>({
    queryKey: ["course", courseId?.toString()],
    queryFn: async () => {
      if (!actor || courseId === undefined) return null;
      return actor.getCourse(courseId);
    },
    enabled: !!actor && !actorFetching && courseId !== undefined,
  });
}

export function useCreateCourse() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateCourseInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createCourse(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedCourses"] });
      queryClient.invalidateQueries({ queryKey: ["instructorCourses"] });
    },
  });
}

export function useUpdateCourse() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: UpdateCourseInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCourse(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["course", variables.id.toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["instructorCourses"] });
    },
  });
}

export function useDeleteCourse() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: CourseId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCourse(courseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedCourses"] });
      queryClient.invalidateQueries({ queryKey: ["instructorCourses"] });
    },
  });
}

export function useListInstructorCourses() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Course[]>({
    queryKey: ["instructorCourses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInstructorCourses();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSetCourseFeatured() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      courseId,
      featured,
    }: { courseId: CourseId; featured: boolean }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setCourseFeatured(courseId, featured);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedCourses"] });
      queryClient.invalidateQueries({ queryKey: ["featuredCourses"] });
    },
  });
}

// ── Lessons ───────────────────────────────────────────────────────────────────

export function useListCourseLessons(courseId: CourseId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Lesson[]>({
    queryKey: ["lessons", courseId?.toString()],
    queryFn: async () => {
      if (!actor || courseId === undefined) return [];
      return actor.listCourseLessons(courseId);
    },
    enabled: !!actor && !actorFetching && courseId !== undefined,
  });
}

export function useCreateLesson() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateLessonInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createLesson(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", variables.courseId.toString()],
      });
    },
  });
}

export function useUpdateLesson() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: UpdateLessonInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateLesson(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", variables.courseId.toString()],
      });
    },
  });
}

export function useDeleteLesson() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      lessonId,
      courseId: _courseId,
    }: { lessonId: LessonId; courseId: CourseId }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteLesson(lessonId);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", variables.courseId.toString()],
      });
    },
  });
}

export function useMarkLessonComplete() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      courseId,
      lessonId,
    }: { courseId: CourseId; lessonId: LessonId }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.markLessonComplete(courseId, lessonId);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["enrollment", variables.courseId.toString()],
      });
    },
  });
}

// ── Enrollments ───────────────────────────────────────────────────────────────

export function useGetEnrollment(courseId: CourseId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Enrollment | null>({
    queryKey: ["enrollment", courseId?.toString()],
    queryFn: async () => {
      if (!actor || courseId === undefined) return null;
      return actor.getEnrollment(courseId);
    },
    enabled: !!actor && !actorFetching && courseId !== undefined,
  });
}

export function useListMyEnrollments() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Enrollment[]>({
    queryKey: ["myEnrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyEnrollments();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useEnrollFree() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: CourseId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.enrollFree(courseId);
    },
    onSuccess: (_data, courseId) => {
      queryClient.invalidateQueries({
        queryKey: ["enrollment", courseId.toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["myEnrollments"] });
    },
  });
}

// ── AI Chat ───────────────────────────────────────────────────────────────────

export function useGetChatHistory(courseId: CourseId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<ChatMessage[]>({
    queryKey: ["chatHistory", courseId?.toString()],
    queryFn: async () => {
      if (!actor || courseId === undefined) return [];
      return actor.getChatHistory(courseId);
    },
    enabled: !!actor && !actorFetching && courseId !== undefined,
  });
}

export function useAskQuestion() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: AskQuestionInput): Promise<AskQuestionResult> => {
      if (!actor) throw new Error("Actor not available");
      return actor.askQuestion(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["chatHistory", variables.courseId.toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

// ── Instructor & Admin ────────────────────────────────────────────────────────

export function useApplyForInstructor() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.applyForInstructor();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useGetPendingInstructorApplications() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<InstructorApplicationInfo[]>({
    queryKey: ["pendingInstructorApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingInstructorApplications();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useApproveInstructor() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: UserId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.approveInstructor(userId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pendingInstructorApplications"],
      });
    },
  });
}

export function useRejectInstructor() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: UserId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.rejectInstructor(userId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pendingInstructorApplications"],
      });
    },
  });
}

// ── Platform Config ───────────────────────────────────────────────────────────

export function useGetPlatformConfig() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<PlatformConfig | null>({
    queryKey: ["platformConfig"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlatformConfig();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetPlatformMetrics() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<{
    totalStudents: bigint;
    totalCourses: bigint;
    totalRevenueCents: bigint;
  } | null>({
    queryKey: ["platformMetrics"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlatformMetrics();
    },
    enabled: !!actor && !actorFetching,
  });
}

// ── Payments ──────────────────────────────────────────────────────────────────

export function useGetMyPayments() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<Payment[]>({
    queryKey: ["myPayments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPayments();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useCreateSubscriptionCheckout() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      successUrl,
      cancelUrl,
    }: { successUrl: string; cancelUrl: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createSubscriptionCheckout(successUrl, cancelUrl);
    },
  });
}

export function useCreateCourseCheckout() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      courseId,
      successUrl,
      cancelUrl,
    }: {
      courseId: CourseId;
      successUrl: string;
      cancelUrl: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createCourseCheckout(courseId, successUrl, cancelUrl);
    },
  });
}

export function useConfirmPaidEnrollment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      courseId,
      stripeSessionId,
    }: {
      courseId: CourseId;
      stripeSessionId: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.confirmPaidEnrollment(courseId, stripeSessionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myEnrollments"] });
      queryClient.invalidateQueries({ queryKey: ["myPayments"] });
    },
  });
}

export function useUpdatePlatformConfig() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: PlatformConfig) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updatePlatformConfig(config);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["platformConfig"] });
    },
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<boolean>({
    queryKey: ["isStripeConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor && !actorFetching,
  });
}
