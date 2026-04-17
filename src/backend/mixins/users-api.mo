import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import UserTypes "../types/users";
import UserLib "../lib/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Common.UserId, UserTypes.UserProfileInternal>,
  instructorApplications : List.List<UserTypes.InstructorApplication>,
) {
  // Profile management — required by authorization extension
  public query ({ caller }) func getCallerUserProfile() : async ?UserTypes.UserProfile {
    UserLib.getProfile(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(name : Text, bio : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    switch (userProfiles.get(caller)) {
      case (?profile) {
        profile.name := name;
        profile.bio := bio;
      };
      case null {
        let profile = UserLib.createProfile(caller, name, bio);
        userProfiles.add(caller, profile);
      };
    };
  };

  public query ({ caller }) func getUserProfile(userId : Common.UserId) : async ?UserTypes.UserProfile {
    UserLib.getProfile(userProfiles, userId);
  };

  // Instructor application flow
  public shared ({ caller }) func applyForInstructor() : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    UserLib.applyForInstructor(instructorApplications, caller);
  };

  public shared ({ caller }) func approveInstructor(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve instructors");
    };
    UserLib.approveInstructor(instructorApplications, userProfiles, userId);
  };

  public shared ({ caller }) func rejectInstructor(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject instructors");
    };
    UserLib.rejectInstructor(instructorApplications, userId);
  };

  public query ({ caller }) func getPendingInstructorApplications() : async [UserTypes.InstructorApplicationInfo] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view applications");
    };
    UserLib.getPendingApplications(instructorApplications);
  };

  // Subscription — called by billing after payment
  public shared ({ caller }) func activateSubscription(months : Nat) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    UserLib.activateSubscription(userProfiles, caller, months);
  };
};
