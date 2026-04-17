import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Common "../types/common";
import Types "../types/courses";

module {
  // Compare function for tuple (Principal, Nat) map keys
  func compareEnrollmentKey(a : (Common.UserId, Common.CourseId), b : (Common.UserId, Common.CourseId)) : Order.Order {
    let principalOrder = Principal.compare(a.0, b.0);
    switch (principalOrder) {
      case (#equal) { Nat.compare(a.1, b.1) };
      case (other) { other };
    };
  };
  public func createCourse(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    nextId : Nat,
    instructorId : Common.UserId,
    input : Types.CreateCourseInput,
  ) : Common.CourseId {
    let now = Time.now();
    let course : Types.CourseInternal = {
      id = nextId;
      instructorId;
      var title = input.title;
      var description = input.description;
      var category = input.category;
      var coverImage = input.coverImage;
      var priceInCents = input.priceInCents;
      var isPublished = false;
      var isFeatured = false;
      createdAt = now;
      var updatedAt = now;
    };
    courses.add(nextId, course);
    nextId;
  };

  public func updateCourse(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    instructorId : Common.UserId,
    input : Types.UpdateCourseInput,
  ) {
    let course = switch (courses.get(input.id)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (not Principal.equal(course.instructorId, instructorId)) {
      Runtime.trap("Unauthorized: Not your course");
    };
    course.title := input.title;
    course.description := input.description;
    course.category := input.category;
    course.coverImage := input.coverImage;
    course.priceInCents := input.priceInCents;
    course.isPublished := input.isPublished;
    course.updatedAt := Time.now();
  };

  public func deleteCourse(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    instructorId : Common.UserId,
    courseId : Common.CourseId,
  ) {
    let course = switch (courses.get(courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (not Principal.equal(course.instructorId, instructorId)) {
      Runtime.trap("Unauthorized: Not your course");
    };
    courses.remove(courseId);
  };

  public func toPublicCourse(self : Types.CourseInternal) : Types.Course {
    {
      id = self.id;
      instructorId = self.instructorId;
      title = self.title;
      description = self.description;
      category = self.category;
      coverImage = self.coverImage;
      priceInCents = self.priceInCents;
      isPublished = self.isPublished;
      isFeatured = self.isFeatured;
      createdAt = self.createdAt;
      updatedAt = self.updatedAt;
    };
  };

  public func listPublishedCourses(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
  ) : [Types.Course] {
    courses.values()
      .filter(func(c : Types.CourseInternal) : Bool { c.isPublished })
      .map<Types.CourseInternal, Types.Course>(func(c) { toPublicCourse(c) })
      .toArray();
  };

  public func listFeaturedCourses(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
  ) : [Types.Course] {
    courses.values()
      .filter(func(c : Types.CourseInternal) : Bool { c.isPublished and c.isFeatured })
      .map<Types.CourseInternal, Types.Course>(func(c) { toPublicCourse(c) })
      .toArray();
  };

  public func listInstructorCourses(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    instructorId : Common.UserId,
  ) : [Types.Course] {
    courses.values()
      .filter(func(c : Types.CourseInternal) : Bool { Principal.equal(c.instructorId, instructorId) })
      .map<Types.CourseInternal, Types.Course>(func(c) { toPublicCourse(c) })
      .toArray();
  };

  public func getCourse(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    courseId : Common.CourseId,
  ) : ?Types.Course {
    switch (courses.get(courseId)) {
      case (?c) { ?toPublicCourse(c) };
      case null { null };
    };
  };

  public func setFeatured(
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    courseId : Common.CourseId,
    featured : Bool,
  ) {
    let course = switch (courses.get(courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    course.isFeatured := featured;
    course.updatedAt := Time.now();
  };

  public func addLesson(
    lessons : Map.Map<Common.LessonId, Types.LessonInternal>,
    nextId : Nat,
    instructorId : Common.UserId,
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    input : Types.CreateLessonInput,
  ) : Common.LessonId {
    // Verify course ownership
    let course = switch (courses.get(input.courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (not Principal.equal(course.instructorId, instructorId)) {
      Runtime.trap("Unauthorized: Not your course");
    };
    let lesson : Types.LessonInternal = {
      id = nextId;
      courseId = input.courseId;
      var title = input.title;
      var videoUrl = input.videoUrl;
      var notes = input.notes;
      var order = input.order;
    };
    lessons.add(nextId, lesson);
    nextId;
  };

  public func updateLesson(
    lessons : Map.Map<Common.LessonId, Types.LessonInternal>,
    instructorId : Common.UserId,
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    input : Types.UpdateLessonInput,
  ) {
    let lesson = switch (lessons.get(input.id)) {
      case (?l) { l };
      case null { Runtime.trap("Lesson not found") };
    };
    // Verify ownership via course
    let course = switch (courses.get(lesson.courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (not Principal.equal(course.instructorId, instructorId)) {
      Runtime.trap("Unauthorized: Not your course");
    };
    lesson.title := input.title;
    lesson.videoUrl := input.videoUrl;
    lesson.notes := input.notes;
    lesson.order := input.order;
  };

  public func deleteLesson(
    lessons : Map.Map<Common.LessonId, Types.LessonInternal>,
    instructorId : Common.UserId,
    courses : Map.Map<Common.CourseId, Types.CourseInternal>,
    lessonId : Common.LessonId,
  ) {
    let lesson = switch (lessons.get(lessonId)) {
      case (?l) { l };
      case null { Runtime.trap("Lesson not found") };
    };
    let course = switch (courses.get(lesson.courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (not Principal.equal(course.instructorId, instructorId)) {
      Runtime.trap("Unauthorized: Not your course");
    };
    lessons.remove(lessonId);
  };

  public func toPublicLesson(self : Types.LessonInternal) : Types.Lesson {
    {
      id = self.id;
      courseId = self.courseId;
      title = self.title;
      videoUrl = self.videoUrl;
      notes = self.notes;
      order = self.order;
    };
  };

  public func listLessons(
    lessons : Map.Map<Common.LessonId, Types.LessonInternal>,
    courseId : Common.CourseId,
  ) : [Types.Lesson] {
    let result = lessons.values()
      .filter(func(l : Types.LessonInternal) : Bool { l.courseId == courseId })
      .map(func(l : Types.LessonInternal) : Types.Lesson { toPublicLesson(l) })
      .toArray();
    // Sort by order field
    result.sort(func(a : Types.Lesson, b : Types.Lesson) : { #less; #equal; #greater } {
      if (a.order < b.order) #less
      else if (a.order > b.order) #greater
      else #equal
    });
  };

  public func enrollStudent(
    enrollments : Map.Map<(Common.UserId, Common.CourseId), Types.EnrollmentInternal>,
    studentId : Common.UserId,
    courseId : Common.CourseId,
    status : Types.EnrollmentStatus,
  ) {
    let existing = enrollments.get(compareEnrollmentKey, (studentId, courseId));
    switch (existing) {
      case (?_) { Runtime.trap("Already enrolled") };
      case null {
        let enrollment : Types.EnrollmentInternal = {
          studentId;
          courseId;
          status;
          enrolledAt = Time.now();
          var completedLessons = [];
        };
        enrollments.add(compareEnrollmentKey, (studentId, courseId), enrollment);
      };
    };
  };

  public func toPublicEnrollment(self : Types.EnrollmentInternal) : Types.Enrollment {
    {
      studentId = self.studentId;
      courseId = self.courseId;
      status = self.status;
      enrolledAt = self.enrolledAt;
      completedLessons = self.completedLessons;
    };
  };

  public func getEnrollment(
    enrollments : Map.Map<(Common.UserId, Common.CourseId), Types.EnrollmentInternal>,
    studentId : Common.UserId,
    courseId : Common.CourseId,
  ) : ?Types.Enrollment {
    switch (enrollments.get(compareEnrollmentKey, (studentId, courseId))) {
      case (?e) { ?toPublicEnrollment(e) };
      case null { null };
    };
  };

  public func listStudentEnrollments(
    enrollments : Map.Map<(Common.UserId, Common.CourseId), Types.EnrollmentInternal>,
    studentId : Common.UserId,
  ) : [Types.Enrollment] {
    enrollments.values()
      .filter(func(e : Types.EnrollmentInternal) : Bool { Principal.equal(e.studentId, studentId) })
      .map<Types.EnrollmentInternal, Types.Enrollment>(func(e) { toPublicEnrollment(e) })
      .toArray();
  };

  public func markLessonComplete(
    enrollments : Map.Map<(Common.UserId, Common.CourseId), Types.EnrollmentInternal>,
    studentId : Common.UserId,
    courseId : Common.CourseId,
    lessonId : Common.LessonId,
  ) {
    let enrollment = switch (enrollments.get(compareEnrollmentKey, (studentId, courseId))) {
      case (?e) { e };
      case null { Runtime.trap("Not enrolled in this course") };
    };
    // Add lessonId only if not already present
    let alreadyDone = enrollment.completedLessons.find(
      func(id : Common.LessonId) : Bool { id == lessonId }
    );
    switch (alreadyDone) {
      case (?_) {}; // already marked
      case null {
        enrollment.completedLessons := enrollment.completedLessons.concat([lessonId]);
      };
    };
  };
};
