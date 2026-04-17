import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Common "../types/common";
import Types "../types/ai";

module {
  // Compare function for tuple (Principal, Nat) map keys
  func compareKey(a : (Common.UserId, Common.CourseId), b : (Common.UserId, Common.CourseId)) : Order.Order {
    let principalOrder = Principal.compare(a.0, b.0);
    switch (principalOrder) {
      case (#equal) { Nat.compare(a.1, b.1) };
      case (other) { other };
    };
  };

  public func storeChatMessage(
    messages : Map.Map<(Common.UserId, Common.CourseId), List.List<Types.ChatMessage>>,
    nextId : Nat,
    studentId : Common.UserId,
    courseId : Common.CourseId,
    role : Types.ChatRole,
    content : Text,
  ) : Types.ChatMessage {
    let msg : Types.ChatMessage = {
      id = nextId;
      courseId;
      studentId;
      role;
      content;
      timestamp = Time.now();
    };
    let key = (studentId, courseId);
    let existing = switch (messages.get(compareKey, key)) {
      case (?list) { list };
      case null {
        let list = List.empty<Types.ChatMessage>();
        messages.add(compareKey, key, list);
        list;
      };
    };
    existing.add(msg);
    msg;
  };

  public func getChatHistory(
    messages : Map.Map<(Common.UserId, Common.CourseId), List.List<Types.ChatMessage>>,
    studentId : Common.UserId,
    courseId : Common.CourseId,
  ) : [Types.ChatMessage] {
    switch (messages.get(compareKey, (studentId, courseId))) {
      case (?list) { list.toArray() };
      case null { [] };
    };
  };

  public func buildAiPrompt(
    history : [Types.ChatMessage],
    courseTitle : Text,
    question : Text,
  ) : Text {
    let systemPrompt = "You are an expert AI teacher for the course: " # courseTitle # ". "
      # "Answer student questions clearly and helpfully. "
      # "If the question is about a topic in the course, provide a thorough explanation. "
      # "Keep responses concise and educational.";

    // Build conversation context from recent history (last 10 messages)
    let historySize = history.size();
    let startIdx = if (historySize > 10) { historySize - 10 : Nat } else { 0 };
    var contextLines : Text = "";
    var i = startIdx;
    while (i < historySize) {
      let msg = history[i];
      let roleText = switch (msg.role) {
        case (#user) { "Student" };
        case (#assistant) { "AI Teacher" };
      };
      contextLines := contextLines # roleText # ": " # msg.content # "\n";
      i += 1;
    };

    // Build the full prompt as a JSON body for the AI API
    "{\"model\":\"gpt-4o-mini\",\"messages\":["
      # "{\"role\":\"system\",\"content\":" # jsonString(systemPrompt) # "},"
      # "{\"role\":\"user\",\"content\":" # jsonString(
          (if (contextLines == "") { "" } else { "Previous conversation:\n" # contextLines # "\n" })
          # "Current question: " # question
        ) # "}"
      # "]}";
  };

  // Minimal JSON string escaper using Text.flatMap for char-by-char processing
  func jsonString(s : Text) : Text {
    let escaped = s.flatMap(func(c : Char) : Text {
      if (c == '\\') { "\\\\" }
      else if (c == '\"') { "\\\"" }
      else if (c == '\n') { "\\n" }
      else if (c == '\t') { "\\t" }
      else { Text.fromChar(c) }
    });
    "\"" # escaped # "\"";
  };
};
