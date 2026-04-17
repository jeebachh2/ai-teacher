import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/users";

module {
  // One week in nanoseconds (7 * 24 * 60 * 60 * 1_000_000_000)
  let ONE_WEEK_NS : Int = 604_800_000_000_000;

  public func createProfile(
    id : Common.UserId,
    name : Text,
    bio : Text,
  ) : Types.UserProfileInternal {
    {
      id;
      var name;
      var bio;
      var role = #student;
      var subscriptionStatus = #free;
      var aiQueriesThisWeek = 0;
      var aiQueriesWeekStart = Time.now();
      createdAt = Time.now();
    };
  };

  public func toPublic(self : Types.UserProfileInternal) : Types.UserProfile {
    {
      id = self.id;
      name = self.name;
      bio = self.bio;
      role = self.role;
      subscriptionStatus = self.subscriptionStatus;
      aiQueriesThisWeek = self.aiQueriesThisWeek;
      aiQueriesWeekStart = self.aiQueriesWeekStart;
      createdAt = self.createdAt;
    };
  };

  public func getProfile(
    profiles : Map.Map<Common.UserId, Types.UserProfileInternal>,
    userId : Common.UserId,
  ) : ?Types.UserProfile {
    switch (profiles.get(userId)) {
      case (?p) { ?toPublic(p) };
      case null { null };
    };
  };

  public func saveProfile(
    profiles : Map.Map<Common.UserId, Types.UserProfileInternal>,
    profile : Types.UserProfileInternal,
  ) {
    profiles.add(profile.id, profile);
  };

  public func getOrCreate(
    profiles : Map.Map<Common.UserId, Types.UserProfileInternal>,
    userId : Common.UserId,
  ) : Types.UserProfileInternal {
    switch (profiles.get(userId)) {
      case (?p) { p };
      case null {
        let p = createProfile(userId, "", "");
        profiles.add(userId, p);
        p;
      };
    };
  };

  public func applyForInstructor(
    applications : List.List<Types.InstructorApplication>,
    userId : Common.UserId,
  ) {
    // Prevent duplicate applications
    let existing = applications.find(func(a : Types.InstructorApplication) : Bool {
      Principal.equal(a.userId, userId)
    });
    switch (existing) {
      case (?_) { Runtime.trap("Application already exists") };
      case null {
        applications.add({
          userId;
          var status : Types.InstructorApprovalStatus = #pending;
          appliedAt = Time.now();
        });
      };
    };
  };

  public func approveInstructor(
    applications : List.List<Types.InstructorApplication>,
    profiles : Map.Map<Common.UserId, Types.UserProfileInternal>,
    userId : Common.UserId,
  ) {
    let app = switch (applications.find(func(a : Types.InstructorApplication) : Bool {
      Principal.equal(a.userId, userId)
    })) {
      case (?a) { a };
      case null { Runtime.trap("Application not found") };
    };
    app.status := #approved;
    let profile = getOrCreate(profiles, userId);
    profile.role := #instructor;
  };

  public func rejectInstructor(
    applications : List.List<Types.InstructorApplication>,
    userId : Common.UserId,
  ) {
    let app = switch (applications.find(func(a : Types.InstructorApplication) : Bool {
      Principal.equal(a.userId, userId)
    })) {
      case (?a) { a };
      case null { Runtime.trap("Application not found") };
    };
    app.status := #rejected;
  };

  public func getPendingApplications(
    applications : List.List<Types.InstructorApplication>,
  ) : [Types.InstructorApplicationInfo] {
    applications
      .filter(func(a : Types.InstructorApplication) : Bool { a.status == #pending })
      .map<Types.InstructorApplication, Types.InstructorApplicationInfo>(func(a) : Types.InstructorApplicationInfo {
        { userId = a.userId; status = a.status; appliedAt = a.appliedAt }
      })
      .toArray();
  };

  public func incrementAiQueryCount(
    profiles : Map.Map<Common.UserId, Types.UserProfileInternal>,
    userId : Common.UserId,
    weeklyLimit : Nat,
  ) : Bool {
    let profile = getOrCreate(profiles, userId);

    // Check subscription — paid subscribers have unlimited access
    switch (profile.subscriptionStatus) {
      case (#active { expiresAt }) {
        if (expiresAt > Time.now()) {
          return true; // unlimited
        } else {
          profile.subscriptionStatus := #expired;
        };
      };
      case _ {};
    };

    // Reset weekly counter if a new week has started
    let now = Time.now();
    if (now - profile.aiQueriesWeekStart > ONE_WEEK_NS) {
      profile.aiQueriesThisWeek := 0;
      profile.aiQueriesWeekStart := now;
    };

    if (profile.aiQueriesThisWeek >= weeklyLimit) {
      return false; // limit reached
    };
    profile.aiQueriesThisWeek += 1;
    true;
  };

  public func activateSubscription(
    profiles : Map.Map<Common.UserId, Types.UserProfileInternal>,
    userId : Common.UserId,
    months : Nat,
  ) {
    let profile = getOrCreate(profiles, userId);
    let now = Time.now();
    let expiresAt = now + (months.toInt() * 30 * 24 * 60 * 60 * 1_000_000_000);
    profile.subscriptionStatus := #active { expiresAt };
  };
};
