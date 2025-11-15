// const express = require("express");
// const cors = require("cors");
// const OpenAI = require("openai");

// const app = express();
// const PORT = 3001;

// // Enable CORS for all routes
// app.use(cors());

// // SSE Endpoint
// app.get("/recipeStream", (req, res) => {
//   const ingredients = req.query.ingredients;
//   const mealType = req.query.mealType;
//   const cuisine = req.query.cuisine;
//   const cookingTime = req.query.cookingTime;
//   const complexity = req.query.complexity;

//   console.log(req.query)

//   res.setHeader("Content-Type", "text/event-stream");
//   res.setHeader("Cache-Control", "no-cache");
//   res.setHeader("Connection", "keep-alive");

//   // Function to send messages
//   const sendEvent = (chunk) => {
//     let chunkResponse;
//     if (chunk.choices[0].finish_reason === "stop") {
//       res.write(`data: ${JSON.stringify({ action: "close" })}\n\n`);
//     } else {
//       if (
//         chunk.choices[0].delta.role &&
//         chunk.choices[0].delta.role === "assistant"
//       ) {
//         chunkResponse = {
//           action: "start",
//         };
//       } else {
//         chunkResponse = {
//           action: "chunk",
//           chunk: chunk.choices[0].delta.content,
//         };
//       }
//       res.write(`data: ${JSON.stringify(chunkResponse)}\n\n`);
//     }
//   };

//   const prompt = [];
//   prompt.push("Generate a recipe that incorporates the following details:");
//   prompt.push(`[Ingredients: ${ingredients}]`);
//   prompt.push(`[Meal Type: ${mealType}]`);
//   prompt.push(`[Cuisine Preference: ${cuisine}]`);
//   prompt.push(`[Cooking Time: ${cookingTime}]`);
//   prompt.push(`[Complexity: ${complexity}]`);
//   prompt.push(
//     "Please provide a detailed recipe, including steps for preparation and cooking. Only use the ingredients provided."
//   );
//   prompt.push(
//     "The recipe should highlight the fresh and vibrant flavors of the ingredients."
//   );
//   prompt.push(
//     "Also give the recipe a suiable name in its local languagebased on cuisine preference."
//   );

//   const messages = [
//     {
//       role: "system",
//       content: prompt.join(" "),
//     },
//   ];
//   fetchOpenAICompletionsStream(messages, sendEvent);

//   // Clear interval and close connection on client disconnect
//   req.on("close", () => {
//     res.end();
//   });
// });

// async function fetchOpenAICompletionsStream(messages, callback) {
//   const OPENAI_API_KEY = ""
//   const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

//   const aiModel = "gpt-4-1106-preview";
//   try {
//     const completion = await openai.chat.completions.create({
//       model: aiModel,
//       messages: messages,
//       temperature: 1,
//       stream: true,
//     });

//     for await (const chunk of completion) {
//       callback(chunk);
//     }
//   } catch (error) {
//     console.error("Error fetching data from OpenAI API:", error);
//     throw new Error("Error fetching data from OpenAI API.");
//   }
// }

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



import express from "express";
import cors from "cors";
import "dotenv/config";
import OpenAI from "openai";

const app = express();
const PORT = 3001;

app.use(cors());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/recipeStream", async (req, res) => {
  const { ingredients, mealType, cuisine, cookingTime, complexity } = req.query;

  console.log("Client Query:", req.query);

  // Required SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const prompt = `
You are a professional chef. Generate a recipe using ONLY the following:

Ingredients: ${ingredients}
Meal Type: ${mealType}
Cuisine: ${cuisine}
Cooking Time: ${cookingTime}
Complexity: ${complexity}

Provide:
- Recipe name
- Ingredients list (exact same as provided)
- Step-by-step preparation
- Step-by-step cooking instructions
- No extra ingredients outside the list
`;

  try {
    // FIXED: Correct OpenAI streaming request
    const stream = await client.responses.stream({
      model: "gpt-4.1-mini" || "gpt-5.1", // recommended lightweight streaming model
      input: prompt,
      
    
    });

    // Stream chunks
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") {
        res.write(
          `data: ${JSON.stringify({
            action: "chunk",
            chunk: event.delta,
          })}\n\n`
        );
      }
    }

    // Close SSE
    res.write(`data: ${JSON.stringify({ action: "close" })}\n\n`);
    res.end();
  } catch (err) {
    console.error("AI Stream Error:", err);

    res.write(
      `data: ${JSON.stringify({
        action: "error",
        message: "AI request failed.",
      })}\n\n`
    );

    res.end();
  }

  req.on("close", () => {
    console.log("Client disconnected");
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
