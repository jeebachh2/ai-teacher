import Common "common";

module {
  public type UserProfile = {
    id : Common.UserId;
    name : Text;
    bio : Text;
    role : Common.UserRole;
    subscriptionStatus : Common.SubscriptionStatus;
    aiQueriesThisWeek : Nat;
    aiQueriesWeekStart : Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  // Mutable internal version
  public type UserProfileInternal = {
    id : Common.UserId;
    var name : Text;
    var bio : Text;
    var role : Common.UserRole;
    var subscriptionStatus : Common.SubscriptionStatus;
    var aiQueriesThisWeek : Nat;
    var aiQueriesWeekStart : Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  public type InstructorApprovalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type InstructorApplication = {
    userId : Common.UserId;
    var status : InstructorApprovalStatus;
    appliedAt : Common.Timestamp;
  };

  // Shared (immutable) version for API boundary
  public type InstructorApplicationInfo = {
    userId : Common.UserId;
    status : InstructorApprovalStatus;
    appliedAt : Common.Timestamp;
  };
};
