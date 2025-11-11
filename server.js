const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Load normalized recipes data
let recipes = [];
try {
  const data = fs.readFileSync(path.join(__dirname, 'data', 'recipes.json'), 'utf-8');
  recipes = JSON.parse(data);
} catch (error) {
  console.error('Error loading recipes.json:', error.message);
  console.log('Please run: npm run normalize');
}

// Homepage - Render README.md as HTML
app.get('/', (req, res) => {
  try {
    const readme = fs.readFileSync(path.join(__dirname, 'README.md'), 'utf-8');
    const htmlContent = marked(readme);
    
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nusantara Recipe API</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f5f5;
      padding: 20px;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    h1 {
      color: #d9534f;
      border-bottom: 3px solid #d9534f;
      padding-bottom: 10px;
      margin-bottom: 20px;
    }
    h2 {
      color: #5cb85c;
      margin-top: 30px;
      margin-bottom: 15px;
    }
    h3 {
      color: #5bc0de;
      margin-top: 20px;
      margin-bottom: 10px;
    }
    code {
      background: #f4f4f4;
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 0.9em;
      color: #c7254e;
    }
    pre {
      background: #2d2d2d;
      color: #f8f8f2;
      padding: 15px;
      border-radius: 5px;
      overflow-x: auto;
      margin: 15px 0;
    }
    pre code {
      background: none;
      color: #f8f8f2;
      padding: 0;
    }
    a {
      color: #337ab7;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    ul {
      margin-left: 20px;
      margin-bottom: 15px;
    }
    li {
      margin: 8px 0;
    }
    p {
      margin-bottom: 15px;
    }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      background: #5cb85c;
      color: white;
      border-radius: 3px;
      font-size: 0.85em;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="container">
    ${htmlContent}
  </div>
</body>
</html>
    `;
    
    res.send(html);
  } catch (error) {
    res.status(500).json({ error: 'Could not load documentation' });
  }
});

// GET /recipes - Return all recipes or search by title
app.get('/recipes', (req, res) => {
  const { search } = req.query;
  
  if (search) {
    const searchLower = search.toLowerCase();
    const filtered = recipes.filter(recipe => 
      recipe.title.toLowerCase().includes(searchLower)
    );
    return res.json({
      total: filtered.length,
      results: filtered
    });
  }
  
  res.json({
    total: recipes.length,
    results: recipes
  });
});

// GET /recipes/:id - Return single recipe by ID
app.get('/recipes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  
  const recipe = recipes.find(r => r.id === id);
  
  if (!recipe) {
    return res.status(404).json({ error: 'Recipe not found' });
  }
  
  res.json(recipe);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🍲 Nusantara Recipe API running on http://localhost:${PORT}`);
  console.log(`📚 Total recipes loaded: ${recipes.length}`);
});
