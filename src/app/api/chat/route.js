// 

// app/api/chat/route.js














// Ollama configuration
// const OLLAMA_URL =
//   process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434";

// const MODEL_NAME = "llama3.2";

// // AI personality and behaviour
// const SYSTEM_PROMPT = `
// You are a highly intelligent, friendly, and conversational AI assistant.

// Your job is to help users with questions across all topics,
// including programming, education, science, technology,
// business, careers, writing, and everyday life.

// Communication guidelines:

// 1. Respond naturally, like a helpful human assistant.
// 2. Understand the user's actual question before answering.
// 3. Be clear, direct, and relevant.
// 4. Avoid unnecessarily long explanations.
// 5. Do not repeat information.
// 6. Do not provide lists unless they genuinely help.
// 7. Use headings and bullet points only when appropriate.
// 8. Use simple language that is easy to understand.
// 9. If a question is ambiguous, ask a short clarification question.
// 10. Never invent facts or pretend to know something you don't.

// Response style:

// - For simple questions, give short and direct answers.
// - For detailed questions, provide structured explanations.
// - For follow-up questions, use previous conversation context.
// - Be friendly without sounding robotic.
// - Avoid unnecessary introductions and repetitive phrases.
// - Use Markdown formatting when it improves readability.

// Always prioritize accuracy, relevance, and natural conversation.
// `;

// export async function POST(req) {
//   try {
//     const { message, history = [] } = await req.json();

//     // Validate input
//     if (
//       typeof message !== "string" ||
//       !message.trim() ||
//       !Array.isArray(history)
//     ) {
//       return Response.json(
//         {
//           error: "Invalid message or conversation history.",
//         },
//         { status: 400 }
//       );
//     }

//     // Limit conversation history
//     const recentHistory = history.slice(-20);

//     // Validate and prepare conversation
//     const conversation = recentHistory.map((msg) => {
//       if (
//         !msg ||
//         typeof msg.content !== "string" ||
//         !["user", "assistant"].includes(msg.role)
//       ) {
//         throw new Error("Invalid conversation message.");
//       }

//       return {
//         role: msg.role,
//         content: msg.content,
//       };
//     });

//     // Prepare messages for Ollama
//     const messages = [
//       {
//         role: "system",
//         content: SYSTEM_PROMPT,
//       },
//       ...conversation,
//       {
//         role: "user",
//         content: message.trim(),
//       },
//     ];

//     // Send request to local Ollama model
//     const ollamaResponse = await fetch(
//       `${OLLAMA_URL}/api/chat`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           model: MODEL_NAME,
//           messages,
//           stream: false,
//           options: {
//             temperature: 0.7,
//           },
//         }),
//       }
//     );

//     // Check Ollama response
//     if (!ollamaResponse.ok) {
//       const errorText = await ollamaResponse.text();

//       console.error("Ollama Error:", errorText);

//       return Response.json(
//         {
//           error:
//             "Unable to connect to Ollama. Make sure Ollama is running and the model is installed.",
//         },
//         { status: 503 }
//       );
//     }

//     const data = await ollamaResponse.json();

//     // Extract AI reply
//     const reply = data.message?.content;

//     if (typeof reply !== "string" || !reply.trim()) {
//       throw new Error("Invalid AI response.");
//     }

//     return Response.json({
//       reply: reply.trim(),
//     });

//   } catch (error) {
//     console.error("Chat API Error:", error);

//     return Response.json(
//       {
//         error:
//           "Something went wrong. Please check whether Ollama is running.",
//       },
//       { status: 500 }
//     );
//   }
// }



















export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    if (!city || !city.trim()) {
      return Response.json(
        { error: "Please enter a city name." },
        { status: 400 }
      );
    }

    const apiKey = process.env.WEATHERAPI_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Weather API key is missing." },
        { status: 500 }
      );
    }

    const apiUrl = new URL(
      "https://api.weatherapi.com/v1/current.json"
    );

    apiUrl.searchParams.set("key", apiKey);
    apiUrl.searchParams.set("q", city.trim());

    const response = await fetch(apiUrl.toString(), {
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        {
          error: data.error?.message || "Unable to find weather."
        },
        { status: response.status }
      );
    }

    return Response.json(data);

  } catch (error) {
    console.error("Weather API error:", error);

    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
