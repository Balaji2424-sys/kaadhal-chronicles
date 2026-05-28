// js/groq.js
// ─────────────────────────────────────────────────
// Groq LLM integration — all AI features go here
//
// IMPORTANT: Replace GROQ_API_KEY below with your key.
// For public deployment, move this to a Firebase
// Cloud Function so the key stays server-side.
// Groq free tier: https://console.groq.com
// ─────────────────────────────────────────────────

const GROQ_API_KEY = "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";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// Fast model for search/recommendations
const MODEL_FAST = "llama-3.1-8b-instant";
// Rich model for soul card generation
const MODEL_RICH = "llama-3.3-70b-versatile";

import { MOVIES } from './movies.js';

// ─── Core Groq call ───
async function callGroq(messages, model = MODEL_FAST) {
  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({ model, messages, max_tokens: 1024, temperature: 0.8 })
  });
  if (!res.ok) throw new Error(`Groq error: ${res.status}`);
  const data = await res.json();
  return data.choices[0].message.content;
}

// ─── 1. Smart Search ───
// Query: "Tamil 90s divine love" → returns matched movies + explanation
export async function smartSearch(query) {
  const movieList = MOVIES.map(m =>
    `${m.id} | ${m.title} | ${m.year} | ${m.language} | ${m.studio} | ${m.themes.join(',')} | ${m.synopsis.slice(0,80)}`
  ).join('\n');

  const messages = [
    {
      role: "system",
      content: `You are the curator of Kaadhal Chronicles — a sanctuary for true, faithful, and divine love stories.
You have access to this curated film collection:
${movieList}

When a user searches with any query (mood, year, language, theme, feeling), respond with:
1. A list of 3–5 matching movie IDs from the collection (comma-separated, in a line starting with "MATCHES:")
2. A short poetic paragraph (3–4 lines) explaining why these films answer what the person is searching for.
Keep your language warm, literary, and evocative — like a friend who loves cinema deeply.`
    },
    { role: "user", content: query }
  ];

  const reply = await callGroq(messages, MODEL_FAST);

  // Parse matched IDs
  const matchLine = reply.split('\n').find(l => l.startsWith('MATCHES:'));
  const matchedIds = matchLine
    ? matchLine.replace('MATCHES:', '').split(',').map(s => s.trim()).filter(Boolean)
    : [];
  const matchedMovies = MOVIES.filter(m => matchedIds.includes(m.id));

  const prose = reply.split('\n').filter(l => !l.startsWith('MATCHES:')).join('\n').trim();

  return { movies: matchedMovies, prose };
}

// ─── 2. Soul Card Generator ───
// Takes list of watched movies → returns identity title + poetic description
export async function generateSoulCard(watchedMovies) {
  if (watchedMovies.length < 3) {
    return {
      title: "Still Discovering",
      description: "Watch a few more films and let the chronicles reveal who you are."
    };
  }

  const watchedSummary = watchedMovies.map(m =>
    `${m.title} (${m.themes.join(', ')})`
  ).join(', ');

  const messages = [
    {
      role: "system",
      content: `You are a soul reader and poet for Kaadhal Chronicles.
Based on the love stories someone has watched, you reveal the nature of their heart.
Respond with exactly two lines:
TITLE: [A beautiful 2-4 word title that names their soul — e.g. "The Eternal Romantic", "Keeper of Quiet Flames", "Devotee of Impossible Loves"]
DESCRIPTION: [2–3 sentences, poetic and personal, describing what their choices reveal about their heart]`
    },
    {
      role: "user",
      content: `I have watched and cherished these love stories: ${watchedSummary}`
    }
  ];

  const reply = await callGroq(messages, MODEL_RICH);
  const titleLine = reply.split('\n').find(l => l.startsWith('TITLE:')) || '';
  const descLine  = reply.split('\n').find(l => l.startsWith('DESCRIPTION:')) || '';

  return {
    title:       titleLine.replace('TITLE:', '').trim() || 'The Gentle Soul',
    description: descLine.replace('DESCRIPTION:', '').trim() || reply.trim()
  };
}

// ─── 3. Next Movie Recommendation ───
export async function getNextRecommendation(watchedMovies, watchlistMovies) {
  const watched   = watchedMovies.map(m => m.title).join(', ') || 'none yet';
  const watchlist = watchlistMovies.map(m => m.title).join(', ') || 'none saved';
  const allTitles = MOVIES.map(m => m.title).join(', ');

  const messages = [
    {
      role: "system",
      content: `You are the curator of Kaadhal Chronicles, a collection of the world's most divine love stories.
Available films: ${allTitles}
Respond with:
PICK: [exact movie title from the collection]
REASON: [2 sentences — why this film is exactly right for them right now, warm and personal]`
    },
    {
      role: "user",
      content: `I have watched: ${watched}. My watchlist has: ${watchlist}. What should I watch next?`
    }
  ];

  const reply = await callGroq(messages, MODEL_FAST);
  const pickLine   = reply.split('\n').find(l => l.startsWith('PICK:')) || '';
  const reasonLine = reply.split('\n').find(l => l.startsWith('REASON:')) || '';
  const pickedTitle = pickLine.replace('PICK:', '').trim();
  const movie = MOVIES.find(m => m.title.toLowerCase() === pickedTitle.toLowerCase())
             || MOVIES.find(m => m.title.toLowerCase().includes(pickedTitle.toLowerCase()));

  return {
    movie,
    reason: reasonLine.replace('REASON:', '').trim() || reply.trim()
  };
}
