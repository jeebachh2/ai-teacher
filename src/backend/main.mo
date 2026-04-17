import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Common "types/common";
import UserTypes "types/users";
import CourseTypes "types/courses";
import AiTypes "types/ai";
import BillingTypes "types/billing";
import UsersMixin "mixins/users-api";
import CoursesMixin "mixins/courses-api";
import AiMixin "mixins/ai-api";
import BillingMixin "mixins/billing-api";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User state
  let userProfiles = Map.empty<Common.UserId, UserTypes.UserProfileInternal>();
  let instructorApplications = List.empty<UserTypes.InstructorApplication>();

  // Course state
  let courses = Map.empty<Common.CourseId, CourseTypes.CourseInternal>();
  let lessons = Map.empty<Common.LessonId, CourseTypes.LessonInternal>();
  let enrollments = Map.empty<(Common.UserId, Common.CourseId), CourseTypes.EnrollmentInternal>();
  let nextCourseIdBox = { var value : Nat = 1 };
  let nextLessonIdBox = { var value : Nat = 1 };

  // AI chat state
  let chatMessages = Map.empty<(Common.UserId, Common.CourseId), List.List<AiTypes.ChatMessage>>();
  let nextMessageIdBox = { var value : Nat = 1 };

  // Billing state
  let payments = List.empty<BillingTypes.Payment>();
  let stripeConfigBox = { var value : ?Stripe.StripeConfiguration = null };
  let platformConfigBox = {
    var value : Common.PlatformConfig = {
      freeAiQueriesPerWeek = 10;
      subscriptionPriceUsd = 999; // $9.99 in cents
      subscriptionMonths = 1;
    }
  };
  let nextPaymentIdBox = { var value : Nat = 1 };

  // Required Stripe transform function (must be in actor scope)
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Required Stripe functions (must be in actor scope for HTTP outcalls)
  public query func isStripeConfigured() : async Bool {
    stripeConfigBox.value != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfigBox.value := ?config;
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    let cfg = switch (stripeConfigBox.value) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    await Stripe.createCheckoutSession(cfg, caller, items, successUrl, cancelUrl, transform);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    let cfg = switch (stripeConfigBox.value) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    await Stripe.getSessionStatus(cfg, sessionId, transform);
  };

  // Mixins
  include UsersMixin(accessControlState, userProfiles, instructorApplications);
  include CoursesMixin(accessControlState, courses, lessons, enrollments, userProfiles, nextCourseIdBox, nextLessonIdBox);
  include AiMixin(chatMessages, userProfiles, courses, platformConfigBox, nextMessageIdBox, transform);
  include BillingMixin(accessControlState, payments, userProfiles, courses, stripeConfigBox, platformConfigBox, nextPaymentIdBox, transform);
};
