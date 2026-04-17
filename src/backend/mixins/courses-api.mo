import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import CourseTypes "../types/courses";
import UserTypes "../types/users";
import CourseLib "../lib/courses";

mixin (
  accessControlState : AccessControl.AccessControlState,
  courses : Map.Map<Common.CourseId, CourseTypes.CourseInternal>,
  lessons : Map.Map<Common.LessonId, CourseTypes.LessonInternal>,
  enrollments : Map.Map<(Common.UserId, Common.CourseId), CourseTypes.EnrollmentInternal>,
  userProfiles : Map.Map<Common.UserId, UserTypes.UserProfileInternal>,
  nextCourseIdBox : { var value : Nat },
  nextLessonIdBox : { var value : Nat },
) {
  func compareEnrollmentKey(a : (Common.UserId, Common.CourseId), b : (Common.UserId, Common.CourseId)) : Order.Order {
    let principalOrder = Principal.compare(a.0, b.0);
    switch (principalOrder) {
      case (#equal) { Nat.compare(a.1, b.1) };
      case (other) { other };
    };
  };

  // --- Course CRUD (Instructor) ---
  public shared ({ caller }) func createCourse(input : CourseTypes.CreateCourseInput) : async Common.CourseId {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let profile = userProfiles.get(caller);
    let isInstructor = switch (profile) {
      case (?p) { p.role == #instructor or p.role == #admin };
      case null { false };
    };
    if (not isInstructor and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only instructors can create courses");
    };
    let id = CourseLib.createCourse(courses, nextCourseIdBox.value, caller, input);
    nextCourseIdBox.value += 1;
    id;
  };

  public shared ({ caller }) func updateCourse(input : CourseTypes.UpdateCourseInput) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CourseLib.updateCourse(courses, caller, input);
  };

  public shared ({ caller }) func deleteCourse(courseId : Common.CourseId) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CourseLib.deleteCourse(courses, caller, courseId);
  };

  // --- Lesson CRUD (Instructor) ---
  public shared ({ caller }) func createLesson(input : CourseTypes.CreateLessonInput) : async Common.LessonId {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let id = CourseLib.addLesson(lessons, nextLessonIdBox.value, caller, courses, input);
    nextLessonIdBox.value += 1;
    id;
  };

  public shared ({ caller }) func updateLesson(input : CourseTypes.UpdateLessonInput) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CourseLib.updateLesson(lessons, caller, courses, input);
  };

  public shared ({ caller }) func deleteLesson(lessonId : Common.LessonId) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CourseLib.deleteLesson(lessons, caller, courses, lessonId);
  };

  // --- Course Browsing (Students / Public) ---
  public query func listPublishedCourses() : async [CourseTypes.Course] {
    CourseLib.listPublishedCourses(courses);
  };

  public query func listFeaturedCourses() : async [CourseTypes.Course] {
    CourseLib.listFeaturedCourses(courses);
  };

  public query func getCourse(courseId : Common.CourseId) : async ?CourseTypes.Course {
    CourseLib.getCourse(courses, courseId);
  };

  public query ({ caller }) func listInstructorCourses() : async [CourseTypes.Course] {
    CourseLib.listInstructorCourses(courses, caller);
  };

  public query ({ caller }) func listCourseLessons(courseId : Common.CourseId) : async [CourseTypes.Lesson] {
    let course = switch (courses.get(courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    let isInstructor = Principal.equal(course.instructorId, caller);
    let isEnrolled = switch (enrollments.get(compareEnrollmentKey, (caller, courseId))) {
      case (?_) { true };
      case null { false };
    };
    if (not isInstructor and not isEnrolled and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Must be enrolled to view lessons");
    };
    CourseLib.listLessons(lessons, courseId);
  };

  // --- Enrollment ---
  public shared ({ caller }) func enrollFree(courseId : Common.CourseId) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let course = switch (courses.get(courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (course.priceInCents > 0) {
      Runtime.trap("This course requires payment");
    };
    CourseLib.enrollStudent(enrollments, caller, courseId, #free);
  };

  public shared ({ caller }) func confirmPaidEnrollment(courseId : Common.CourseId, stripeSessionId : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CourseLib.enrollStudent(enrollments, caller, courseId, #paid { stripeSessionId });
  };

  public query ({ caller }) func getEnrollment(courseId : Common.CourseId) : async ?CourseTypes.Enrollment {
    CourseLib.getEnrollment(enrollments, caller, courseId);
  };

  public query ({ caller }) func listMyEnrollments() : async [CourseTypes.Enrollment] {
    CourseLib.listStudentEnrollments(enrollments, caller);
  };

  public shared ({ caller }) func markLessonComplete(courseId : Common.CourseId, lessonId : Common.LessonId) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    CourseLib.markLessonComplete(enrollments, caller, courseId, lessonId);
  };

  // --- Admin controls ---
  public shared ({ caller }) func setCourseFeatured(courseId : Common.CourseId, featured : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can feature courses");
    };
    CourseLib.setFeatured(courses, courseId, featured);
  };
};
