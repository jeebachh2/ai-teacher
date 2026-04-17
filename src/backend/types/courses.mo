import Common "common";

module {
  public type Lesson = {
    id : Common.LessonId;
    courseId : Common.CourseId;
    title : Text;
    videoUrl : Text;
    notes : Text;
    order : Nat;
  };

  public type LessonInternal = {
    id : Common.LessonId;
    courseId : Common.CourseId;
    var title : Text;
    var videoUrl : Text;
    var notes : Text;
    var order : Nat;
  };

  public type Course = {
    id : Common.CourseId;
    instructorId : Common.UserId;
    title : Text;
    description : Text;
    category : Text;
    coverImage : Text;
    priceInCents : Nat; // 0 = free
    isPublished : Bool;
    isFeatured : Bool;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CourseInternal = {
    id : Common.CourseId;
    instructorId : Common.UserId;
    var title : Text;
    var description : Text;
    var category : Text;
    var coverImage : Text;
    var priceInCents : Nat;
    var isPublished : Bool;
    var isFeatured : Bool;
    createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  public type EnrollmentStatus = {
    #free;
    #paid : { stripeSessionId : Text };
  };

  public type Enrollment = {
    studentId : Common.UserId;
    courseId : Common.CourseId;
    status : EnrollmentStatus;
    enrolledAt : Common.Timestamp;
    completedLessons : [Common.LessonId];
  };

  public type EnrollmentInternal = {
    studentId : Common.UserId;
    courseId : Common.CourseId;
    status : EnrollmentStatus;
    enrolledAt : Common.Timestamp;
    var completedLessons : [Common.LessonId];
  };

  public type CreateCourseInput = {
    title : Text;
    description : Text;
    category : Text;
    coverImage : Text;
    priceInCents : Nat;
  };

  public type UpdateCourseInput = {
    id : Common.CourseId;
    title : Text;
    description : Text;
    category : Text;
    coverImage : Text;
    priceInCents : Nat;
    isPublished : Bool;
  };

  public type CreateLessonInput = {
    courseId : Common.CourseId;
    title : Text;
    videoUrl : Text;
    notes : Text;
    order : Nat;
  };

  public type UpdateLessonInput = {
    id : Common.LessonId;
    courseId : Common.CourseId;
    title : Text;
    videoUrl : Text;
    notes : Text;
    order : Nat;
  };
};
