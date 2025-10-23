import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export const refineRecipeWithGemini = async (recipe) => {
  const prompt = `
You are an AI assistant helping refine cooking instructions.
Make the recipe user-friendly and nicely formatted.
Optionally, add nutritional details (calories, protein, fat, carbs).

Recipe JSON:
${JSON.stringify(recipe)}
`;

  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
    {
      contents: [{ parts: [{ text: prompt }] }],
    }
  );

  const result =
    response.data.candidates?.[0]?.content?.parts?.[0]?.text || "Error";
  return JSON.parse(result);
};
