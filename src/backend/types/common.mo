module {
  public type UserId = Principal;
  public type CourseId = Nat;
  public type LessonId = Nat;
  public type Timestamp = Int;

  public type UserRole = {
    #student;
    #instructor;
    #admin;
  };

  public type SubscriptionStatus = {
    #free;
    #active : { expiresAt : Timestamp };
    #expired;
  };

  public type PlatformConfig = {
    freeAiQueriesPerWeek : Nat;
    subscriptionPriceUsd : Nat; // in cents, e.g. 999 = $9.99
    subscriptionMonths : Nat;
  };
};
