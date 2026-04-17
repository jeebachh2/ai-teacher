// Re-export backend types for convenience
export type {
  Course,
  Lesson,
  Enrollment,
  ChatMessage,
  UserProfile,
  InstructorApplicationInfo,
  Payment,
  PlatformConfig,
  AskQuestionInput,
  AskQuestionResult,
  CreateCourseInput,
  UpdateCourseInput,
  CreateLessonInput,
  UpdateLessonInput,
  SubscriptionStatus,
  EnrollmentStatus,
  PurchaseType,
  CourseId,
  LessonId,
  UserId,
} from "../backend";

export type { Principal } from "@icp-sdk/core/principal";

// App-specific types
export type UserRoleString = "admin" | "instructor" | "student";

export type NavItem = {
  label: string;
  href: string;
  icon: string;
  roles?: UserRoleString[];
};
