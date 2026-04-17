import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/billing";

module {
  public func recordPayment(
    payments : List.List<Types.Payment>,
    nextId : Nat,
    userId : Common.UserId,
    purchaseType : Types.PurchaseType,
    sessionId : Text,
    amountInCents : Nat,
  ) : Types.Payment {
    let payment : Types.Payment = {
      id = nextId;
      userId;
      purchaseType;
      stripeSessionId = sessionId;
      amountInCents;
      completedAt = Time.now();
    };
    payments.add(payment);
    payment;
  };

  public func getPaymentsByUser(
    payments : List.List<Types.Payment>,
    userId : Common.UserId,
  ) : [Types.Payment] {
    payments
      .filter(func(p : Types.Payment) : Bool { Principal.equal(p.userId, userId) })
      .toArray();
  };

  public func totalRevenueCents(
    payments : List.List<Types.Payment>,
  ) : Nat {
    payments.foldLeft(0 : Nat, func(acc : Nat, p : Types.Payment) : Nat { acc + p.amountInCents });
  };
};
