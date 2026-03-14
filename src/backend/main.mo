import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Principal "mo:core/Principal";

actor {
  type SavedResult = {
    id : Nat;
    user : Principal;
    toolName : Text;
    content : Text;
    timestamp : Time.Time;
  };

  module SavedResult {
    public func compare(result1 : SavedResult, result2 : SavedResult) : Order.Order {
      Nat.compare(result1.id, result2.id);
    };
  };

  let savedResultsMap = Map.empty<Nat, SavedResult>();
  var nextId = 0;

  // Helper Functions

  func getRandomIndex(arraySize : Nat) : Nat {
    let seed = (Time.now() % 1000_000_000) + 1000;
    let range = arraySize;
    let index : Nat = Int.abs(seed) % range;
    if (index >= arraySize) { arraySize - 1 } else { index };
  };

  // Caption Generator
  public query ({ caller }) func generateCaptions(postType : Text, mood : Text, niche : Text) : async [Text] {
    let captions = [
      "Embracing the " # mood # " vibes of " # niche # " with every " # postType # ".",
      "Switching up my " # postType # " game with some " # mood # " inspiration!",
      "Bringing " # niche # " content to your feed with a twist of " # mood,
    ];
    captions;
  };

  // Hashtag Generator
  public query ({ caller }) func generateHashtags(niche : Text, postType : Text, location : Text) : async {
    trending : [Text];
    lowCompetition : [Text];
    viral : [Text];
  } {
    let trending = ["#" # niche, "#" # postType, "#trending", "#" # location];
    let lowCompetition = ["#" # niche # "_tips", "#" # postType # "_ideas"];
    let viral = ["#viral", "#" # niche # "_viral", "#" # postType # "_viral"];
    { trending; lowCompetition; viral };
  };

  // Reel Hook Generator
  public query ({ caller }) func generateReelHooks(reelType : Text, tone : Text) : async [Text] {
    let hooks = [
      "Watch till the end for a surprise!",
      "What happens next will blow your mind.",
      "Don't miss this " # tone # " take on " # reelType # ".",
      "Get ready for something " # tone # ".",
      "You won't believe this " # reelType # " transformation.",
    ];
    hooks;
  };

  // Content Idea Generator
  public query ({ caller }) func generateContentIdeas(niche : Text, contentType : Text) : async [Text] {
    let ideas = [
      "Create a " # contentType # " showing your daily routine.",
      "Share tips for beginners in " # niche # ".",
      "Host a Q&A session about " # niche # ".",
      "Show behind-the-scenes of your " # contentType # ".",
      "Share your favorite tools for " # niche # ".",
      "Create a tutorial on a popular topic in " # niche # ".",
      "Collaborate with an expert in " # niche # ".",
      "Share success stories related to " # niche # ".",
    ];
    ideas;
  };

  // Instagram Bio Generator
  public query ({ caller }) func generateBios(brandName : Text, niche : Text, tone : Text) : async [Text] {
    let bios = [
      brandName # " - your go-to for " # niche # " tips!",
      "Living life in " # tone # " mode. Welcome to " # brandName # "'s world of " # niche,
      brandName # " | Inspiring " # niche # " with a touch of " # tone,
    ];
    bios;
  };

  // Viral Reel Idea Generator
  public query ({ caller }) func generateViralReelIdeas(niche : Text) : async [Text] {
    let ideas = [
      "Try a trending dance challenge with a " # niche # " twist.",
      "Create a reaction video to popular " # niche # " content.",
      "Test viral hacks related to " # niche # ".",
      "Show a quick transformation in " # niche # ".",
      "Use trending audio with " # niche # " content.",
      "Share funny misconceptions about " # niche # ".",
      "Highlight a day in the life of a " # niche # " enthusiast.",
      "Try collaborating with another creator in " # niche # ".",
      "Share before/after results in " # niche # ".",
      "Document your growth journey in " # niche # ".",
    ];
    ideas;
  };

  // Username Generator
  public query ({ caller }) func generateUsernames(brandName : Text, niche : Text) : async [Text] {
    let usernames = [
      brandName # "_official",
      brandName # "_" # niche,
      "its" # brandName,
      "the" # brandName # "_" # niche,
      brandName # "_hq",
      brandName # "_daily",
      "real" # brandName,
      brandName # "_studio",
      brandName # "_media",
      brandName # "_creator",
    ];
    usernames;
  };

  // Post Timing Suggestion
  public query ({ caller }) func getPostTimings(country : Text) : async [(Text, Text)] {
    [("Monday", "9am"), ("Wednesday", "2pm"), ("Friday", "6pm")];
  };

  // Engagement Comment Generator
  public query ({ caller }) func generateEngagementComments(niche : Text) : async [Text] {
    let comments = [
      "Love your take on " # niche # "!",
      "This is so inspiring!",
      "I'm going to try this " # niche # " idea.",
      "Always learning from your content!",
      "Great " # niche # " insights!",
      "Wow, didn't know that about " # niche # "!",
      "Thanks for sharing your expertise.",
      "Can't wait to see more " # niche # " tips.",
      "Your " # niche # " content is top notch!",
      "Just saved this for later!",
    ];
    comments;
  };

  // Story Idea Generator
  public query ({ caller }) func generateStoryIdeas(niche : Text) : async [Text] {
    let ideas = [
      "Document a day in your life using " # niche,
      "Share your favorite " # niche # " products.",
      "Do a quick tutorial in " # niche # ".",
      "Host a poll or quiz about " # niche # ".",
      "Show behind-the-scenes of your " # niche # " process.",
      "Share a quick success story related to " # niche # ".",
      "Answer FAQs about " # niche # " in stories.",
      "Share motivational quotes themed for " # niche # ".",
      "Show time-lapse videos of " # niche # " work.",
      "Collaborate with another " # niche # " creator.",
    ];
    ideas;
  };

  // DM Reply Generator
  public query ({ caller }) func generateDMReplies(dmType : Text) : async [Text] {
    let inquiryReplies = [
      "Thank you for reaching out! How can I assist you?",
      "We're happy to answer any and all questions.",
      "Please let us know what you're interested in.",
    ];
    let priceReplies = [
      "Thank you for your interest! Our pricing starts at $99.",
      "Please check out our website for detailed pricing.",
      "We offer different packages based on your needs.",
    ];
    let collabReplies = [
      "We're always open to new collaborations!",
      "Please share your idea, and let's work together.",
      "Would love to hear your collaboration proposal.",
    ];
    if (dmType == "inquiry") { inquiryReplies } else if (dmType == "price") {
      priceReplies;
    } else {
      collabReplies;
    };
  };

  // Call-To-Action Generator
  public query ({ caller }) func generateCTAs(niche : Text, contentType : Text) : async [Text] {
    let ctas = [
      "Save this " # contentType # " for later!",
      "Share with friends who love " # niche # ".",
      "Comment your thoughts below.",
      "Follow for more " # niche # " tips.",
      "Tag a friend who needs this advice.",
      "Like if you agree with this " # niche # " tip!",
      "Try this method and let us know!",
      "Double tap if you found this helpful.",
    ];
    ctas;
  };

  // Save Result
  public shared ({ caller }) func saveResult(toolName : Text, content : Text) : async Nat {
    let id = nextId;
    let savedResult = {
      id;
      user = caller;
      toolName;
      content;
      timestamp = Time.now();
    };
    savedResultsMap.add(id, savedResult);
    nextId += 1;
    id;
  };

  // Get Saved Results
  public query ({ caller }) func getSavedResults() : async [SavedResult] {
    let resultList = List.empty<SavedResult>();
    for ((_, result) in savedResultsMap.entries()) {
      if (result.user == caller) {
        resultList.add(result);
      };
    };
    resultList.toArray().sort();
  };

  // Delete Saved Result
  public shared ({ caller }) func deleteSavedResult(id : Nat) : async () {
    switch (savedResultsMap.get(id)) {
      case (null) { Runtime.trap("Saved result not found.") };
      case (?result) {
        if (result.user != caller) {
          Runtime.trap("Unauthorized: Only creator can delete this result.");
        };
        savedResultsMap.remove(id);
      };
    };
  };
};
