import React, { useState } from "react";
import { Send, Sparkles, RefreshCw } from "lucide-react";

const moods = [
  {
    keywords: ["happy", "joyful", "cheerful", "delighted", "glad", "pleased", "smiling", "good mood", "blissful", "upbeat", "ecstatic"],
    suggestions: [
      "Write down 3 things you're grateful for",
      "Call a friend or loved one",
      "Go for a short walk in the sun",
      "Dance to your favorite song",
      "Treat yourself to something small"
    ]
  },
  {
    keywords: ["excited", "thrilled", "eager", "pumped", "hyped", "energetic", "elated", "overjoyed", "anticipating", "buzzing", "on fire"],
    suggestions: [
      "Start that project you've been putting off",
      "Share your excitement with friends",
      "Channel your energy into a workout",
      "Listen to upbeat music",
      "Plan a mini celebration"
    ]
  },
  {
    keywords: ["tired", "sleepy", "exhausted", "worn out", "fatigued", "drowsy", "weary", "low energy", "burnt out", "drained", "sluggish"],
    suggestions: [
      "Take a 10–20 min power nap",
      "Drink a glass of water",
      "Step outside for fresh air",
      "Stretch your body",
      "Do a low-energy task like tidying your desk"
    ]
  },
  {
    keywords: ["sad", "unhappy", "down", "blue", "heartbroken", "depressed", "lonely", "low", "gloomy", "upset", "crying"],
    suggestions: [
      "Write down your feelings",
      "Talk to a trusted person",
      "Listen to comforting music",
      "Take a warm shower",
      "Watch a feel-good movie"
    ]
  },
  {
    keywords: ["stressed", "overwhelmed", "under pressure", "worried", "tense", "strained", "overloaded", "overworked", "frazzled", "hectic", "burnt out", "tired mind"],
    suggestions: [
      "Practice deep breathing for 2 minutes",
      "Step away from your current task",
      "Make a list of what’s worrying you",
      "Break tasks into smaller steps",
      "Listen to calming sounds"
    ]
  },
  {
    keywords: ["anxious", "nervous", "restless", "uneasy", "overthinking", "jittery", "afraid", "apprehensive", "stressed", "panicked"],
    suggestions: [
      "Ground yourself by naming 5 things you see",
      "Do slow breathing exercises",
      "Limit caffeine for the day",
      "Talk to someone supportive",
      "Engage in light physical activity"
    ]
  },
  {
    keywords: ["angry", "mad", "furious", "irritated", "annoyed", "pissed", "rage", "frustrated", "grumpy", "upset", "provoked"],
    suggestions: [
      "Take a 5-minute walk",
      "Write down what's bothering you",
      "Listen to calming music",
      "Avoid reacting immediately",
      "Do a quick physical activity like push-ups"
    ]
  },
  {
    keywords: ["bored", "uninterested", "listless", "dull", "monotonous", "meh", "idle", "nothing to do", "restless", "daydreaming", "sluggish"],
    suggestions: [
      "Try a new hobby online",
      "Read a short article",
      "Watch an educational video",
      "Organize your phone apps",
      "Draw or doodle"
    ]
  },
  {
    keywords: ["meh", "neutral", "so-so", "indifferent", "fine", "not great", "not bad", "average", "okay", "whatever", "bland"],
    suggestions: [
      "Change your scenery",
      "Do something unexpected",
      "Listen to an unfamiliar genre of music",
      "Try a new snack",
      "Call a friend randomly"
    ]
  },
  {
    keywords: ["confused", "uncertain", "unsure", "lost", "muddled", "bewildered", "puzzled", "foggy", "unclear", "stuck", "don't know"],
    suggestions: [
      "Write down what’s unclear",
      "Ask for help from someone",
      "Break the problem into smaller parts",
      "Take a 5-minute break",
      "Look up one thing you don’t understand"
    ]
  }
];

const LiveDemo: React.FC = () => {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<string[] | null>(null);

  const handleSubmit = () => {
    const normalized = input.trim().toLowerCase();
    let found = false;
    for (const mood of moods) {
      if (mood.keywords.some((k) => normalized.includes(k))) {
        setSuggestions(mood.suggestions);
        found = true;
        break;
      }
    }
    if (!found) {
      setSuggestions([
        "Try writing about how you feel",
        "Talk to a friend",
        "Go for a short walk",
        "Listen to music that matches your mood"
      ]);
    }
  };

  const handleReset = () => {
    setInput("");
    setSuggestions(null);
  };

  return (
    <section id="livedemo-section" className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-[#4A00E0] to-[#8E2DE2] text-white">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        <Sparkles className="w-6 h-6" /> Live Mood Demo
      </h1>
      <div className="flex gap-2 w-full max-w-md">
        <input
          type="text"
          placeholder="How are you feeling?"
          className="flex-1 p-3 rounded-xl text-black"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="bg-white text-purple-800 p-3 rounded-xl hover:bg-gray-200 transition"
        >
          <Send className="w-5 h-5" />
        </button>
        <button
          onClick={handleReset}
          className="bg-white text-purple-800 p-3 rounded-xl hover:bg-gray-200 transition"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>
      {suggestions && (
        <div className="mt-6 bg-white text-purple-900 p-4 rounded-xl w-full max-w-md">
          <h2 className="text-lg font-semibold mb-2">Suggestions:</h2>
          <ul className="list-disc list-inside">
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default LiveDemo;
