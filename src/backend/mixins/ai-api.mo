import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Common "../types/common";
import AiTypes "../types/ai";
import UserTypes "../types/users";
import CourseTypes "../types/courses";
import AiLib "../lib/ai";
import UserLib "../lib/users";

mixin (
  chatMessages : Map.Map<(Common.UserId, Common.CourseId), List.List<AiTypes.ChatMessage>>,
  userProfiles : Map.Map<Common.UserId, UserTypes.UserProfileInternal>,
  courses : Map.Map<Common.CourseId, CourseTypes.CourseInternal>,
  platformConfigBox : { var value : Common.PlatformConfig },
  nextMessageIdBox : { var value : Nat },
  transformFn : shared query OutCall.TransformationInput -> async OutCall.TransformationOutput,
) {
  // Ask AI a question about a course
  public shared ({ caller }) func askQuestion(input : AiTypes.AskQuestionInput) : async AiTypes.AskQuestionResult {
    if (caller.isAnonymous()) {
      return #error("Must be logged in to ask questions");
    };

    let config = platformConfigBox.value;

    // Rate limit check
    let allowed = UserLib.incrementAiQueryCount(userProfiles, caller, config.freeAiQueriesPerWeek);
    if (not allowed) {
      let profile = UserLib.getOrCreate(userProfiles, caller);
      return #limitReached {
        queriesUsed = profile.aiQueriesThisWeek;
        limit = config.freeAiQueriesPerWeek;
      };
    };

    // Get course context
    let courseTitle = switch (courses.get(input.courseId)) {
      case (?c) { c.title };
      case null { return #error("Course not found") };
    };

    // Get chat history for context
    let history = AiLib.getChatHistory(chatMessages, caller, input.courseId);

    // Store user question
    let msgId = nextMessageIdBox.value;
    let _userMsg = AiLib.storeChatMessage(chatMessages, msgId, caller, input.courseId, #user, input.question);
    nextMessageIdBox.value += 1;

    // Build prompt and call AI API
    let promptBody = AiLib.buildAiPrompt(history, courseTitle, input.question);

    try {
      let aiEndpoint = "https://api.openai.com/v1/chat/completions";
      let responseJson = await OutCall.httpPostRequest(
        aiEndpoint,
        [
          { name = "Content-Type"; value = "application/json" },
        ],
        promptBody,
        transformFn,
      );

      // Extract answer from JSON response
      let answer = extractAnswerFromJson(responseJson);

      // Store AI response
      let aiMsgId = nextMessageIdBox.value;
      let aiMsg = AiLib.storeChatMessage(chatMessages, aiMsgId, caller, input.courseId, #assistant, answer);
      nextMessageIdBox.value += 1;

      #ok { answer; messageId = aiMsg.id };
    } catch (_e) {
      #error("AI service temporarily unavailable. Please try again.");
    };
  };

  // Retrieve chat history for a course
  public query ({ caller }) func getChatHistory(courseId : Common.CourseId) : async [AiTypes.ChatMessage] {
    if (caller.isAnonymous()) {
      return [];
    };
    AiLib.getChatHistory(chatMessages, caller, courseId);
  };

  // Extract the AI answer text from OpenAI JSON response
  func extractAnswerFromJson(json : Text) : Text {
    let contentKey = "\"content\":\"";
    switch (findSubstring(json, contentKey)) {
      case (?startPos) {
        let valueStart = startPos + contentKey.size();
        extractJsonString(json, valueStart);
      };
      case null { json };
    };
  };

  func findSubstring(haystack : Text, needle : Text) : ?Nat {
    let hArr = haystack.toArray();
    let nArr = needle.toArray();
    let hLen = hArr.size();
    let nLen = nArr.size();
    if (nLen == 0) return ?0;
    if (nLen > hLen) return null;
    var i = 0;
    label search while (i + nLen <= hLen) {
      var j = 0;
      var matched = true;
      label inner while (j < nLen) {
        if (hArr[i + j] != nArr[j]) {
          matched := false;
          j := nLen; // exit inner
        };
        j += 1;
      };
      if (matched) return ?i;
      i += 1;
    };
    null;
  };

  func extractJsonString(json : Text, startPos : Nat) : Text {
    let chars = json.toArray();
    let len = chars.size();
    var i = startPos;
    var buf = "";
    var escaped = false;
    label extract while (i < len) {
      let c = chars[i];
      if (escaped) {
        let ch = switch (c) {
          case ('n') { "\n" };
          case ('t') { "\t" };
          case ('\\') { "\\" };
          case ('\"') { Text.fromChar('\"') };
          case (_) { "\\" # Text.fromChar(c) };
        };
        buf := buf # ch;
        escaped := false;
      } else if (c == '\\') {
        escaped := true;
      } else if (c == '\"') {
        return buf;
      } else {
        buf := buf # Text.fromChar(c);
      };
      i += 1;
    };
    buf;
  };
};
