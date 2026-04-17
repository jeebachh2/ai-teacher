import Common "common";

module {
  public type ChatRole = {
    #user;
    #assistant;
  };

  public type ChatMessage = {
    id : Nat;
    courseId : Common.CourseId;
    studentId : Common.UserId;
    role : ChatRole;
    content : Text;
    timestamp : Common.Timestamp;
  };

  public type AskQuestionInput = {
    courseId : Common.CourseId;
    question : Text;
  };

  public type AskQuestionResult = {
    #ok : { answer : Text; messageId : Nat };
    #limitReached : { queriesUsed : Nat; limit : Nat };
    #error : Text;
  };
};
