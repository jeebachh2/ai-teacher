import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateLessonInput {
    id: LessonId;
    title: string;
    order: bigint;
    notes: string;
    videoUrl: string;
    courseId: CourseId;
}
export interface AskQuestionInput {
    question: string;
    courseId: CourseId;
}
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Enrollment {
    status: EnrollmentStatus;
    studentId: UserId;
    completedLessons: Array<LessonId>;
    enrolledAt: Timestamp;
    courseId: CourseId;
}
export interface CreateLessonInput {
    title: string;
    order: bigint;
    notes: string;
    videoUrl: string;
    courseId: CourseId;
}
export interface PlatformConfig {
    subscriptionPriceUsd: bigint;
    subscriptionMonths: bigint;
    freeAiQueriesPerWeek: bigint;
}
export interface Course {
    id: CourseId;
    title: string;
    isPublished: boolean;
    createdAt: Timestamp;
    description: string;
    instructorId: UserId;
    coverImage: string;
    updatedAt: Timestamp;
    isFeatured: boolean;
    category: string;
    priceInCents: bigint;
}
export interface Lesson {
    id: LessonId;
    title: string;
    order: bigint;
    notes: string;
    videoUrl: string;
    courseId: CourseId;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type CourseId = bigint;
export interface ChatMessage {
    id: bigint;
    content: string;
    studentId: UserId;
    role: ChatRole;
    timestamp: Timestamp;
    courseId: CourseId;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface CreateCourseInput {
    title: string;
    description: string;
    coverImage: string;
    category: string;
    priceInCents: bigint;
}
export type SubscriptionStatus = {
    __kind__: "active";
    active: {
        expiresAt: Timestamp;
    };
} | {
    __kind__: "expired";
    expired: null;
} | {
    __kind__: "free";
    free: null;
};
export type AskQuestionResult = {
    __kind__: "ok";
    ok: {
        messageId: bigint;
        answer: string;
    };
} | {
    __kind__: "error";
    error: string;
} | {
    __kind__: "limitReached";
    limitReached: {
        queriesUsed: bigint;
        limit: bigint;
    };
};
export interface InstructorApplicationInfo {
    status: InstructorApprovalStatus;
    appliedAt: Timestamp;
    userId: UserId;
}
export type EnrollmentStatus = {
    __kind__: "free";
    free: null;
} | {
    __kind__: "paid";
    paid: {
        stripeSessionId: string;
    };
};
export type LessonId = bigint;
export interface UpdateCourseInput {
    id: CourseId;
    title: string;
    isPublished: boolean;
    description: string;
    coverImage: string;
    category: string;
    priceInCents: bigint;
}
export interface Payment {
    id: bigint;
    completedAt: Timestamp;
    purchaseType: PurchaseType;
    userId: UserId;
    amountInCents: bigint;
    stripeSessionId: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type UserId = Principal;
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export type PurchaseType = {
    __kind__: "subscription";
    subscription: null;
} | {
    __kind__: "course";
    course: {
        courseId: CourseId;
    };
};
export interface UserProfile {
    id: UserId;
    bio: string;
    name: string;
    createdAt: Timestamp;
    role: UserRole;
    aiQueriesWeekStart: Timestamp;
    subscriptionStatus: SubscriptionStatus;
    aiQueriesThisWeek: bigint;
}
export enum ChatRole {
    user = "user",
    assistant = "assistant"
}
export enum InstructorApprovalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum UserRole {
    admin = "admin",
    instructor = "instructor",
    student = "student"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    activateSubscription(months: bigint): Promise<void>;
    applyForInstructor(): Promise<void>;
    approveInstructor(userId: UserId): Promise<void>;
    askQuestion(input: AskQuestionInput): Promise<AskQuestionResult>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    completeSubscriptionPurchase(sessionId: string): Promise<void>;
    confirmPaidEnrollment(courseId: CourseId, stripeSessionId: string): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createCourse(input: CreateCourseInput): Promise<CourseId>;
    createCourseCheckout(courseId: CourseId, successUrl: string, cancelUrl: string): Promise<string>;
    createLesson(input: CreateLessonInput): Promise<LessonId>;
    createSubscriptionCheckout(successUrl: string, cancelUrl: string): Promise<string>;
    deleteCourse(courseId: CourseId): Promise<void>;
    deleteLesson(lessonId: LessonId): Promise<void>;
    enrollFree(courseId: CourseId): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getChatHistory(courseId: CourseId): Promise<Array<ChatMessage>>;
    getCourse(courseId: CourseId): Promise<Course | null>;
    getEnrollment(courseId: CourseId): Promise<Enrollment | null>;
    getMyPayments(): Promise<Array<Payment>>;
    getPendingInstructorApplications(): Promise<Array<InstructorApplicationInfo>>;
    getPlatformConfig(): Promise<PlatformConfig>;
    getPlatformMetrics(): Promise<{
        totalStudents: bigint;
        totalCourses: bigint;
        totalRevenueCents: bigint;
    }>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listCourseLessons(courseId: CourseId): Promise<Array<Lesson>>;
    listFeaturedCourses(): Promise<Array<Course>>;
    listInstructorCourses(): Promise<Array<Course>>;
    listMyEnrollments(): Promise<Array<Enrollment>>;
    listPublishedCourses(): Promise<Array<Course>>;
    markLessonComplete(courseId: CourseId, lessonId: LessonId): Promise<void>;
    rejectInstructor(userId: UserId): Promise<void>;
    saveCallerUserProfile(name: string, bio: string): Promise<void>;
    setCourseFeatured(courseId: CourseId, featured: boolean): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCourse(input: UpdateCourseInput): Promise<void>;
    updateLesson(input: UpdateLessonInput): Promise<void>;
    updatePlatformConfig(config: PlatformConfig): Promise<void>;
}
