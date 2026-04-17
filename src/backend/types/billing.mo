import Common "common";

module {
  public type PurchaseType = {
    #subscription;
    #course : { courseId : Common.CourseId };
  };

  public type Payment = {
    id : Nat;
    userId : Common.UserId;
    purchaseType : PurchaseType;
    stripeSessionId : Text;
    amountInCents : Nat;
    completedAt : Common.Timestamp;
  };

  public type StripeConfig = {
    secretKey : Text;
    allowedCountries : [Text];
  };
};
