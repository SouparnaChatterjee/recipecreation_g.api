import { getRecipeFromOllama } from "../services/ollamaService.js";
import { refineRecipeWithGemini } from "../services/geminiService.js";
import { generatePDF } from "../utils/pdfGenerator.js";

export const generateRecipe = async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ error: "Ingredients are required." });
    }

    // Step 1: Generate from Ollama
    const baseRecipe = await getRecipeFromOllama(ingredients);

    // Step 2: Refine using Gemini
    const refinedRecipe = await refineRecipeWithGemini(baseRecipe);

    // Step 3: Generate PDF
    const pdfPath = await generatePDF(refinedRecipe);

    res.json({
      message: "Recipe generated successfully!",
      recipe: refinedRecipe,
      pdf: pdfPath,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate recipe." });
  }
};
