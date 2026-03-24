const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory recipe storage
let recipes = [
  {
    id: 1,
    title: 'Classic Pasta Carbonara',
    description: 'Creamy Italian pasta with bacon and parmesan',
    image: '/images/carbonara.jpg',
    servings: 4,
    prepTime: '10 min',
    cookTime: '15 min',
    difficulty: 'Easy',
    ingredients: [
      '1 lb spaghetti',
      '6 oz bacon or pancetta',
      '4 large eggs',
      '1 cup grated parmesan',
      'Black pepper to taste',
      'Salt for pasta water'
    ],
    instructions: [
      'Bring a large pot of salted water to boil and cook spaghetti according to package directions.',
      'While pasta cooks, fry bacon until crispy, then chop into pieces.',
      'In a bowl, whisk together eggs and grated parmesan.',
      'Drain pasta, reserving 1 cup pasta water.',
      'Quickly toss hot pasta with bacon and egg mixture. Add pasta water as needed for creaminess.',
      'Season with black pepper and serve immediately.'
    ],
    tags: ['Italian', 'Quick', 'Pasta', 'Vegetarian']
  },
  {
    id: 2,
    title: 'Chocolate Chip Cookies',
    description: 'Warm and chewy chocolate chip cookies',
    image: '/images/cookies.jpg',
    servings: 24,
    prepTime: '15 min',
    cookTime: '12 min',
    difficulty: 'Easy',
    ingredients: [
      '2 1/4 cups flour',
      '1 tsp baking soda',
      '1 tsp salt',
      '1 cup soft butter',
      '3/4 cup granulated sugar',
      '3/4 cup packed brown sugar',
      '2 large eggs',
      '2 tsp vanilla extract',
      '2 cups chocolate chips'
    ],
    instructions: [
      'Preheat oven to 375°F.',
      'Mix flour, baking soda, and salt in a bowl.',
      'In another bowl, beat butter and both sugars until creamy.',
      'Add eggs and vanilla to butter mixture and beat well.',
      'Gradually stir dough mixture into the butter mixture.',
      'Stir in chocolate chips.',
      'Drop rounded tablespoons of dough onto ungreased baking sheets.',
      'Bake for 9-12 minutes or until golden brown.',
      'Cool on baking sheets for 2 minutes, then transfer to wire racks.'
    ],
    tags: ['Dessert', 'Baking', 'Classic', 'Sweet']
  },
  {
    id: 3,
    title: 'Grilled Salmon with Lemon',
    description: 'Fresh and healthy grilled salmon with fresh herbs',
    image: '/images/salmon.jpg',
    servings: 2,
    prepTime: '10 min',
    cookTime: '12 min',
    difficulty: 'Medium',
    ingredients: [
      '2 salmon fillets',
      '2 tbsp olive oil',
      '2 lemons',
      '2 cloves garlic, minced',
      'Fresh dill',
      'Salt and pepper to taste'
    ],
    instructions: [
      'Preheat grill to medium-high heat.',
      'Pat salmon dry and brush with olive oil.',
      'Season with salt, pepper, and minced garlic.',
      'Place salmon skin-side down on grill.',
      'Grill for 10-12 minutes until cooked through.',
      'Squeeze fresh lemon juice over salmon.',
      'Garnish with fresh dill and serve immediately.'
    ],
    tags: ['Healthy', 'Seafood', 'Grilling', 'Quick']
  }
];

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API to get all recipes
app.get('/api/recipes', (req, res) => {
  res.json(recipes);
});

// API to get a single recipe by ID
app.get('/api/recipes/:id', (req, res) => {
  const recipe = recipes.find(r => r.id === parseInt(req.params.id));
  if (recipe) {
    res.json(recipe);
  } else {
    res.status(404).json({ error: 'Recipe not found' });
  }
});

// API to add a new recipe
app.post('/api/recipes', (req, res) => {
  const newRecipe = {
    id: recipes.length > 0 ? Math.max(...recipes.map(r => r.id)) + 1 : 1,
    title: req.body.title,
    description: req.body.description,
    image: req.body.image || '/images/default.jpg',
    servings: req.body.servings || 4,
    prepTime: req.body.prepTime || '15 min',
    cookTime: req.body.cookTime || '30 min',
    difficulty: req.body.difficulty || 'Medium',
    ingredients: req.body.ingredients || [],
    instructions: req.body.instructions || [],
    tags: req.body.tags || []
  };
  recipes.push(newRecipe);
  res.status(201).json(newRecipe);
});

// API to delete a recipe
app.delete('/api/recipes/:id', (req, res) => {
  const index = recipes.findIndex(r => r.id === parseInt(req.params.id));
  if (index !== -1) {
    const deleted = recipes.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ error: 'Recipe not found' });
  }
});

app.listen(PORT, () => {
  console.log(`🍳 Recipe Sharing App is running on http://localhost:${PORT}`);
  console.log(`View your recipes and share your favorites!`);
});
