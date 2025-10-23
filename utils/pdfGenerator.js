import puppeteer from "puppeteer";
import fs from "fs";

export const generatePDF = async (recipe) => {
  const htmlContent = `
  <html>
    <head>
      <style>
        body { font-family: Arial; padding: 20px; }
        h1 { color: #28a745; }
        h2 { color: #555; }
        ul { list-style-type: square; }
        .nutrition { margin-top: 15px; font-style: italic; color: #888; }
      </style>
    </head>
    <body>
      <h1>${recipe.title}</h1>
      <h2>Ingredients:</h2>
      <ul>
        ${recipe.ingredients
          .map((ing) => `<li>${ing.name} — ${ing.quantity}</li>`)
          .join("")}
      </ul>
      <h2>Steps:</h2>
      <ol>
        ${recipe.steps.map((s) => `<li>${s}</li>`).join("")}
      </ol>
      ${
        recipe.nutrition
          ? `<div class="nutrition">Nutrition: ${recipe.nutrition}</div>`
          : ""
      }
    </body>
  </html>`;

  const filePath = `recipe_${Date.now()}.pdf`;
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(htmlContent);
  await page.pdf({ path: filePath, format: "A4" });
  await browser.close();

  return filePath;
};
