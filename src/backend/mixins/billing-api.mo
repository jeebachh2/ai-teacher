import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Common "../types/common";
import BillingTypes "../types/billing";
import CourseTypes "../types/courses";
import UserTypes "../types/users";
import BillingLib "../lib/billing";

mixin (
  accessControlState : AccessControl.AccessControlState,
  payments : List.List<BillingTypes.Payment>,
  userProfiles : Map.Map<Common.UserId, UserTypes.UserProfileInternal>,
  courses : Map.Map<Common.CourseId, CourseTypes.CourseInternal>,
  stripeConfigBox : { var value : ?Stripe.StripeConfiguration },
  platformConfigBox : { var value : Common.PlatformConfig },
  nextPaymentIdBox : { var value : Nat },
  transformFn : shared query OutCall.TransformationInput -> async OutCall.TransformationOutput,
) {
  // Checkout session creation for subscription
  public shared ({ caller }) func createSubscriptionCheckout(successUrl : Text, cancelUrl : Text) : async Text {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in");
    };
    let cfg = switch (stripeConfigBox.value) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    let item : Stripe.ShoppingItem = {
      currency = "usd";
      productName = "AI Teacher Monthly Subscription";
      productDescription = "Unlimited AI queries and all premium features for one month";
      priceInCents = platformConfigBox.value.subscriptionPriceUsd;
      quantity = 1;
    };
    await Stripe.createCheckoutSession(cfg, caller, [item], successUrl, cancelUrl, transformFn);
  };

  public shared ({ caller }) func createCourseCheckout(courseId : Common.CourseId, successUrl : Text, cancelUrl : Text) : async Text {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in");
    };
    let cfg = switch (stripeConfigBox.value) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    let course = switch (courses.get(courseId)) {
      case (?c) { c };
      case null { Runtime.trap("Course not found") };
    };
    if (course.priceInCents == 0) {
      Runtime.trap("This course is free — enroll directly");
    };
    let item : Stripe.ShoppingItem = {
      currency = "usd";
      productName = course.title;
      productDescription = course.description;
      priceInCents = course.priceInCents;
      quantity = 1;
    };
    await Stripe.createCheckoutSession(cfg, caller, [item], successUrl, cancelUrl, transformFn);
  };

  // Complete a subscription purchase after Stripe callback
  public shared ({ caller }) func completeSubscriptionPurchase(sessionId : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in");
    };
    let cfg = switch (stripeConfigBox.value) {
      case null { Runtime.trap("Stripe is not configured") };
      case (?c) { c };
    };
    let status = await Stripe.getSessionStatus(cfg, sessionId, transformFn);
    switch (status) {
      case (#completed _) {
        let config = platformConfigBox.value;
        let _payment = BillingLib.recordPayment(
          payments,
          nextPaymentIdBox.value,
          caller,
          #subscription,
          sessionId,
          config.subscriptionPriceUsd,
        );
        nextPaymentIdBox.value += 1;
        // Activate subscription on user profile
        switch (userProfiles.get(caller)) {
          case (?profile) {
            let monthsNs : Int = config.subscriptionMonths.toInt() * 30 * 24 * 60 * 60 * 1_000_000_000;
            let expiresAt = Time.now() + monthsNs;
            profile.subscriptionStatus := #active { expiresAt };
          };
          case null {
            Runtime.trap("User profile not found — save profile first");
          };
        };
      };
      case (#failed { error }) {
        Runtime.trap("Payment failed: " # error);
      };
    };
  };

  // Billing history for user
  public query ({ caller }) func getMyPayments() : async [BillingTypes.Payment] {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be logged in");
    };
    BillingLib.getPaymentsByUser(payments, caller);
  };

  // Admin: platform metrics
  public query ({ caller }) func getPlatformMetrics() : async {
    totalStudents : Nat;
    totalCourses : Nat;
    totalRevenueCents : Nat;
  } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view metrics");
    };
    let totalStudents = userProfiles.values()
      .filter(func(p : UserTypes.UserProfileInternal) : Bool { p.role == #student })
      .size();
    let totalCourses = courses.size();
    let totalRevenueCents = BillingLib.totalRevenueCents(payments);
    { totalStudents; totalCourses; totalRevenueCents };
  };

  // Admin: configure AI limits and pricing
  public shared ({ caller }) func updatePlatformConfig(config : Common.PlatformConfig) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update platform config");
    };
    platformConfigBox.value := config;
  };

  public query func getPlatformConfig() : async Common.PlatformConfig {
    platformConfigBox.value;
  };
};
