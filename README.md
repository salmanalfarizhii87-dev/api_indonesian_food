# 🍲 Nusantara Recipe API

A public REST API serving Indonesian recipe data with full-text search capabilities.

**Base URL:** `https://api-indonesian-food.vercel.app/`

---

## 📚 Endpoints

### 1. Get All Recipes
Retrieve all available Indonesian recipes.

```
GET /recipes
```

**Example Request:**
```javascript
// Using fetch()
fetch('https://YOUR_PROJECT_NAME.vercel.app/recipes')
  .then(response => response.json())
  .then(data => console.log(data));

// Using axios
const axios = require('axios');
axios.get('https://YOUR_PROJECT_NAME.vercel.app/recipes')
  .then(response => console.log(response.data));
```

**Example Response:**
```json
{
  "total": 100,
  "results": [
    {
      "id": 1,
      "title": "Ayam Woku Manado",
      "ingredients": "1 Ekor Ayam Kampung (potong 12)--2 Buah Jeruk Nipis...",
      "steps": "1) Cuci bersih ayam dan tiriskan...",
      "category": "ayam",
      "loves": 1,
      "url": "https://cookpad.com/id/resep/4473027-ayam-woku-manado",
      "titleCleaned": "ayam woku manado",
      "totalIngredients": 14,
      "ingredientsCleaned": "ayam kampung potong, jeruk nipis...",
      "totalSteps": 7
    }
  ]
}
```

---

### 2. Get Recipe by ID
Retrieve a single recipe by its unique ID.

```
GET /recipes/:id
```

**Parameters:**
- `id` (integer) - The unique recipe identifier

**Example Request:**
```javascript
// Using fetch()
fetch('https://YOUR_PROJECT_NAME.vercel.app/recipes/1')
  .then(response => response.json())
  .then(data => console.log(data));

// Using axios
axios.get('https://YOUR_PROJECT_NAME.vercel.app/recipes/1')
  .then(response => console.log(response.data));
```

**Example Response:**
```json
{
  "id": 1,
  "title": "Ayam Woku Manado",
  "ingredients": "1 Ekor Ayam Kampung (potong 12)--2 Buah Jeruk Nipis...",
  "steps": "1) Cuci bersih ayam dan tiriskan...",
  "category": "ayam",
  "loves": 1,
  "url": "https://cookpad.com/id/resep/4473027-ayam-woku-manado",
  "titleCleaned": "ayam woku manado",
  "totalIngredients": 14,
  "ingredientsCleaned": "ayam kampung potong, jeruk nipis...",
  "totalSteps": 7
}
```

**Error Response (404):**
```json
{
  "error": "Recipe not found"
}
```

---

### 3. Search Recipes
Search recipes by title (case-insensitive).

```
GET /recipes?search=keyword
```

**Query Parameters:**
- `search` (string) - Keyword to search in recipe titles

**Example Request:**
```javascript
// Using fetch()
fetch('https://YOUR_PROJECT_NAME.vercel.app/recipes?search=ayam')
  .then(response => response.json())
  .then(data => console.log(data));

// Using axios
axios.get('https://YOUR_PROJECT_NAME.vercel.app/recipes', {
  params: { search: 'ayam' }
})
  .then(response => console.log(response.data));
```

**Example Response:**
```json
{
  "total": 15,
  "results": [
    {
      "id": 1,
      "title": "Ayam Woku Manado",
      "category": "ayam",
      ...
    },
    {
      "id": 2,
      "title": "Ayam goreng tulang lunak",
      "category": "ayam",
      ...
    }
  ]
}
```

---



## 📊 Data Fields

Each recipe object contains:

- `id` (number) - Unique identifier
- `title` (string) - Recipe title
- `ingredients` (string) - Raw ingredients list
- `steps` (string) - Cooking instructions
- `category` (string) - Recipe category
- `loves` (number) - Number of likes/favorites
- `url` (string) - Original recipe URL
- `titleCleaned` (string) - Cleaned/normalized title
- `totalIngredients` (number) - Count of ingredients
- `ingredientsCleaned` (string) - Cleaned ingredients list
- `totalSteps` (number) - Number of cooking steps

---

## 📝 License

MIT

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

**Made with ❤️ for Indonesian Food Lovers**
