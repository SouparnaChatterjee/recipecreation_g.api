import axios from "axios";

export const getRecipeFromOllama = async (ingredients) => {
  const prompt = `
You are a master chef. Create a creative and delicious recipe using these ingredients:
${ingredients.join(", ")}.

Your response should include:
1. A creative recipe title
2. Ingredients with realistic quantities
3. At least 5 detailed cooking steps
Return your answer in a clear JSON format like:
{
  "title": "...",
  "ingredients": [{ "name": "...", "quantity": "..." }],
  "steps": ["...", "..."]
}`;

  const response = await axios.post("http://localhost:11434/api/generate", {
    model: "tinyllama",
    prompt,
  });

  const text = response.data.response;
  return JSON.parse(text);
};
