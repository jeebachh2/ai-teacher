import type { backendInterface } from "../backend";
import { Principal } from "@icp-sdk/core/principal";
import { ChatRole, InstructorApprovalStatus, UserRole, UserRole__1 } from "../backend";

const mockPrincipal = Principal.fromText("aaaaa-aa");
const now = BigInt(Date.now()) * BigInt(1_000_000);

const mockCourses = [
  {
    id: BigInt(1),
    title: "Complete Python Bootcamp",
    isPublished: true,
    createdAt: now,
    description: "Learn Python from scratch to advanced concepts with hands-on projects.",
    instructorId: mockPrincipal,
    coverImage: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    updatedAt: now,
    isFeatured: true,
    category: "Programming",
    priceInCents: BigInt(4999),
  },
  {
    id: BigInt(2),
    title: "React & TypeScript Mastery",
    isPublished: true,
    createdAt: now,
    description: "Build modern web applications with React and TypeScript.",
    instructorId: mockPrincipal,
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    updatedAt: now,
    isFeatured: true,
    category: "Web Development",
    priceInCents: BigInt(3999),
  },
  {
    id: BigInt(3),
    title: "Machine Learning Fundamentals",
    isPublished: true,
    createdAt: now,
    description: "Understand core ML algorithms and build intelligent systems.",
    instructorId: mockPrincipal,
    coverImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    updatedAt: now,
    isFeatured: true,
    category: "AI & ML",
    priceInCents: BigInt(5999),
  },
  {
    id: BigInt(4),
    title: "UI/UX Design Principles",
    isPublished: true,
    createdAt: now,
    description: "Design beautiful and user-friendly interfaces from concept to prototype.",
    instructorId: mockPrincipal,
    coverImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    updatedAt: now,
    isFeatured: false,
    category: "Design",
    priceInCents: BigInt(2999),
  },
  {
    id: BigInt(5),
    title: "Data Structures & Algorithms",
    isPublished: true,
    createdAt: now,
    description: "Master essential CS fundamentals to ace technical interviews.",
    instructorId: mockPrincipal,
    coverImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    updatedAt: now,
    isFeatured: false,
    category: "Computer Science",
    priceInCents: BigInt(0),
  },
  {
    id: BigInt(6),
    title: "Node.js Backend Development",
    isPublished: true,
    createdAt: now,
    description: "Build scalable REST APIs and microservices with Node.js and Express.",
    instructorId: mockPrincipal,
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    updatedAt: now,
    isFeatured: false,
    category: "Backend",
    priceInCents: BigInt(3499),
  },
];

const mockLessons = [
  { id: BigInt(1), title: "Introduction to Python", order: BigInt(1), notes: "Welcome to the course! We'll cover the basics of Python.", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", courseId: BigInt(1) },
  { id: BigInt(2), title: "Variables and Data Types", order: BigInt(2), notes: "Learn about Python variables, strings, integers, floats and booleans.", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", courseId: BigInt(1) },
  { id: BigInt(3), title: "Control Flow", order: BigInt(3), notes: "Understand if/else statements and loops in Python.", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", courseId: BigInt(1) },
];

const mockEnrollment = {
  status: { __kind__: "free" as const, free: null },
  studentId: mockPrincipal,
  completedLessons: [BigInt(1), BigInt(2)],
  enrolledAt: now,
  courseId: BigInt(1),
};

const mockProfile: import("../backend").UserProfile = {
  id: mockPrincipal,
  bio: "Passionate learner and developer exploring the world of AI and web development.",
  name: "Alex Johnson",
  createdAt: now,
  role: UserRole.student,
  aiQueriesWeekStart: now,
  subscriptionStatus: { __kind__: "free", free: null },
  aiQueriesThisWeek: BigInt(3),
};

const mockEnrollments = [
  { ...mockEnrollment, courseId: BigInt(1) },
  { ...mockEnrollment, courseId: BigInt(2), completedLessons: [BigInt(1)] },
];

const mockChatMessages: import("../backend").ChatMessage[] = [
  {
    id: BigInt(1),
    content: "Can you explain what a decorator is in Python?",
    studentId: mockPrincipal,
    role: ChatRole.user,
    timestamp: now - BigInt(60_000_000_000),
    courseId: BigInt(1),
  },
  {
    id: BigInt(2),
    content: "A decorator in Python is a function that modifies the behavior of another function. Think of it like a wrapper that adds extra functionality without changing the original function's code. For example, `@property` is a built-in decorator that turns a method into a property accessor. You can create your own decorators using the `@` syntax followed by the decorator function name.",
    studentId: mockPrincipal,
    role: ChatRole.assistant,
    timestamp: now - BigInt(30_000_000_000),
    courseId: BigInt(1),
  },
];

export const mockBackend: backendInterface = {
  activateSubscription: async (_months) => undefined,
  applyForInstructor: async () => undefined,
  approveInstructor: async (_userId) => undefined,
  askQuestion: async (_input) => ({
    __kind__: "ok",
    ok: {
      messageId: BigInt(3),
      answer: "Great question! Based on the course material, here's a detailed explanation to help you understand the concept better. Remember that practice is key — try implementing this in a small project to reinforce your learning.",
    },
  }),
  assignCallerUserRole: async (_user, _role) => undefined,
  completeSubscriptionPurchase: async (_sessionId) => undefined,
  confirmPaidEnrollment: async (_courseId, _stripeSessionId) => undefined,
  createCheckoutSession: async (_items, _successUrl, _cancelUrl) => "cs_mock_session_id",
  createCourse: async (_input) => BigInt(7),
  createCourseCheckout: async (_courseId, _successUrl, _cancelUrl) => "cs_mock_course_session",
  createLesson: async (_input) => BigInt(4),
  createSubscriptionCheckout: async (_successUrl, _cancelUrl) => "cs_mock_sub_session",
  deleteCourse: async (_courseId) => undefined,
  deleteLesson: async (_lessonId) => undefined,
  enrollFree: async (_courseId) => undefined,
  getCallerUserProfile: async () => mockProfile,
  getCallerUserRole: async () => UserRole__1.user,
  getChatHistory: async (_courseId) => mockChatMessages,
  getCourse: async (_courseId) => mockCourses[0],
  getEnrollment: async (_courseId) => mockEnrollment,
  getMyPayments: async () => [
    {
      id: BigInt(1),
      completedAt: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
      purchaseType: { __kind__: "course", course: { courseId: BigInt(2) } },
      userId: mockPrincipal,
      amountInCents: BigInt(3999),
      stripeSessionId: "cs_completed_123",
    },
  ],
  getPendingInstructorApplications: async () => [
    {
      status: InstructorApprovalStatus.pending,
      appliedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
      userId: mockPrincipal,
    },
  ],
  getPlatformConfig: async () => ({
    subscriptionPriceUsd: BigInt(999),
    subscriptionMonths: BigInt(1),
    freeAiQueriesPerWeek: BigInt(10),
  }),
  getPlatformMetrics: async () => ({
    totalStudents: BigInt(1247),
    totalCourses: BigInt(42),
    totalRevenueCents: BigInt(58320099),
  }),
  getStripeSessionStatus: async (_sessionId) => ({
    __kind__: "completed",
    completed: { userPrincipal: "aaaaa-aa", response: "Payment successful" },
  }),
  getUserProfile: async (_userId) => mockProfile,
  isCallerAdmin: async () => false,
  isStripeConfigured: async () => true,
  listCourseLessons: async (_courseId) => mockLessons,
  listFeaturedCourses: async () => mockCourses.filter((c) => c.isFeatured),
  listInstructorCourses: async () => mockCourses,
  listMyEnrollments: async () => mockEnrollments,
  listPublishedCourses: async () => mockCourses,
  markLessonComplete: async (_courseId, _lessonId) => undefined,
  rejectInstructor: async (_userId) => undefined,
  saveCallerUserProfile: async (_name, _bio) => undefined,
  setCourseFeatured: async (_courseId, _featured) => undefined,
  setStripeConfiguration: async (_config) => undefined,
  transform: async (input) => ({ status: BigInt(200), body: input.response.body, headers: [] }),
  updateCourse: async (_input) => undefined,
  updateLesson: async (_input) => undefined,
  updatePlatformConfig: async (_config) => undefined,
  _initializeAccessControl: async () => undefined,
};
