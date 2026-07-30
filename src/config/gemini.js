// =========================
// Environment Variables
// =========================

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_BASE_URL = import.meta.env.VITE_OPENROUTER_BASE_URL;
const OPENROUTER_MODEL = import.meta.env.VITE_OPENROUTER_MODEL;

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_MODEL = import.meta.env.VITE_GROQ_MODEL;


// =========================
// Main Function
// provider = "groq" or "openrouter"
// =========================

async function run(prompt, provider = "groq") {

  let url = "";
  let apiKey = "";
  let model = {};
  let headers = {
    "Content-Type": "application/json",
  };

  // -------------------------
  // GROQ
  // -------------------------

  if (provider === "groq") {

    url = "https://api.groq.com/openai/v1/chat/completions";

    apiKey = GROQ_API_KEY;

    model = GROQ_MODEL;

    headers.Authorization = `Bearer ${apiKey}`;

  }

  // -------------------------
  // OPENROUTER
  // -------------------------

  else if (provider === "openrouter") {

    url = `${OPENROUTER_BASE_URL}/chat/completions`;

    apiKey = OPENROUTER_API_KEY;

    model = OPENROUTER_MODEL;

    headers.Authorization = `Bearer ${apiKey}`;

    headers["HTTP-Referer"] = window.location.origin;

    headers["X-Title"] = "Gemini Clone";

  }

  else {

    throw new Error("Invalid Provider");

  }

  // -------------------------
  // Send Request
  // -------------------------

  const response = await fetch(url, {

    method: "POST",

    headers,

    body: JSON.stringify({

      model,

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 1,

      max_tokens: 1024,

    }),

  });

  const data = await response.json();

  if (!response.ok) {

    console.error(data);

    throw new Error(data.error?.message || "API Error");

  }

  return data.choices[0].message.content;
return response.text();
}

export default run;