const fs = require('fs');
const path = require('path');

// Read raw data
const rawData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'indonesian_recipe.json'), 'utf-8')
);

// Normalize field names and add ID
const normalizedRecipes = rawData.map((recipe, index) => {
  return {
    id: index + 1,
    title: recipe.Title || '',
    ingredients: recipe.Ingredients || '',
    steps: recipe.Steps || '',
    category: recipe.Category || '',
    loves: recipe.Loves || 0,
    url: recipe.URL || '',
    titleCleaned: recipe['Title Cleaned'] || '',
    totalIngredients: recipe['Total Ingredients'] || 0,
    ingredientsCleaned: recipe['Ingredients Cleaned'] || '',
    totalSteps: recipe['Total Steps'] || 0
  };
});

// Write normalized data
const outputPath = path.join(__dirname, 'data', 'recipes.json');
fs.writeFileSync(outputPath, JSON.stringify(normalizedRecipes, null, 2), 'utf-8');

console.log(`✅ Normalized ${normalizedRecipes.length} recipes`);
console.log(`✅ Output saved to: ${outputPath}`);
