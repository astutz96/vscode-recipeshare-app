# RecipeShare - A Modern Recipe Sharing Web App
### A VS Code Overview Learning Project

This project is a comprehensive demonstration of full-stack web development concepts featured in the [VS Code Documentation](https://code.visualstudio.com/docs), including workspace configuration, debugging, extensions, and integrated development workflows.

A beautiful, responsive Node.js web application for discovering and sharing your favorite recipes. Built with Express.js, featuring a modern UI with smooth navigation and an intuitive recipe management system.

## 🎓 Educational Context

This project was created as a learning resource covering key VS Code concepts:
- **Workspace Setup** — Project structure and configuration
- **Integrated Terminal** — Running npm scripts and servers
- **Debugging** — Node.js backend debugging
- **Extensions** — Copilot integration and AI-assisted development
- **SPA Navigation** — Client-side routing patterns
- **REST API Design** — Backend architecture best practices
- **Responsive Design** — Mobile-first CSS with grid layouts
- **Code Customization** — Workspace instructions (`.github/copilot-instructions.md`)

Perfect for learning full-stack JavaScript development workflows in VS Code!

## Features

✨ **Modern & Responsive Design**
- Beautiful gradient UI with smooth animations
- Fully responsive layout that works on mobile, tablet, and desktop
- Smooth page transitions and hover effects

🍳 **Recipe Management**
- View all recipes in a stunning card layout
- Add new recipes with detailed ingredients and instructions
- View complete recipe details with cooking instructions
- Delete recipes you no longer want
- Search recipes by title, description, or tags

📱 **User-Friendly Interface**
- Intuitive navigation with active page indicators
- Mobile-friendly hamburger menu
- Search functionality with real-time filtering
- Form validation for adding recipes
- Beautiful recipe cards with tags and cooking time

🎨 **Modern Styling**
- Gradient backgrounds and smooth transitions
- Custom color scheme with primary and secondary colors
- Professional typography and spacing
- Dark mode friendly design

## Project Structure

```
recipe-sharing-app/
├── server.js                 # Main Express server & API endpoints
├── package.json              # Project dependencies
├── public/
│   ├── index.html           # Main HTML file
│   ├── css/
│   │   └── styles.css       # All styling
│   └── js/
│       └── app.js           # Frontend application logic
└── README.md                # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

That's it! The app should now be running. 🎉

## Usage

### Viewing Recipes
1. Navigate to the "Recipes" section using the navigation menu
2. Browse the recipe cards displaying all available recipes
3. Click on any recipe card to view full details
4. Use the search box to filter recipes by name, description, or tags

### Adding a Recipe
1. Click "Add Recipe" in the navigation menu
2. Fill in all the recipe details:
   - Recipe title
   - Description
   - Servings, prep time, cook time, and difficulty level
   - Image URL (optional)
   - Ingredients (one per line)
   - Instructions (one per line)
   - Tags (comma-separated)
3. Click "Add Recipe" to save

### Viewing Recipe Details
- Click on any recipe card to see:
  - Full recipe image
  - Complete ingredient list with checkmarks
  - Step-by-step instructions with numbered steps
  - Cooking statistics (servings, prep time, cook time, difficulty)
  - Tags for easy categorization
  - Delete button to remove the recipe

### Searching Recipes
- Use the search box on the Recipes page
- Search by recipe name, description, or category tags
- Results filter in real-time as you type

## API Endpoints

The app provides a RESTful API for recipe management:

### GET /api/recipes
Get all recipes
```bash
curl http://localhost:3000/api/recipes
```

### GET /api/recipes/:id
Get a specific recipe by ID
```bash
curl http://localhost:3000/api/recipes/1
```

### POST /api/recipes
Add a new recipe
```bash
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Recipe",
    "description": "A great recipe",
    "ingredients": ["ingredient 1", "ingredient 2"],
    "instructions": ["step 1", "step 2"],
    "servings": 4,
    "prepTime": "15 min",
    "cookTime": "30 min",
    "difficulty": "Easy",
    "tags": ["tag1", "tag2"]
  }'
```

### DELETE /api/recipes/:id
Delete a recipe
```bash
curl -X DELETE http://localhost:3000/api/recipes/1
```

## Customization

### Change Colors
Edit the CSS variables in `public/css/styles.css`:
```css
:root {
    --primary-color: #ff6b6b;      /* Main color */
    --secondary-color: #4ecdc4;    /* Accent color */
    --dark-color: #2c3e50;          /* Text color */
    --light-color: #ecf0f1;         /* Background color */
}
```

### Change App Port
Modify the PORT variable in `server.js`:
```javascript
const PORT = 3000;  // Change this number
```

### Add Sample Data
The app comes with 3 sample recipes. You can add more in `server.js` by extending the `recipes` array.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: In-memory (can be extended to use a database)

## Future Enhancements

- 🗄️ Database integration (MongoDB, PostgreSQL)
- 👤 User authentication and profiles
- ⭐ Rating and review system
- 🔖 Favorites and bookmarks
- 📧 Share recipes via email
- 📸 Image upload functionality
- 🌙 Dark mode toggle
- 🌐 Multi-language support
- ⚡ Recipe filtering by dietary restrictions
- 💾 Export recipes as PDF

## Troubleshooting

### Port 3000 already in use
Change the PORT in `server.js` to another available port (e.g., 3001, 8080)

### Images not loading
Make sure the image URL is publicly accessible. URLs starting with `/images/` are placeholder URLs that won't display images. Use full URLs like `https://example.com/image.jpg`

### Recipes not persisting after restart
Recipes are stored in memory and will reset when the server restarts. To persist recipes, integrate a database like MongoDB.

## License

This project is open source and available for personal and educational use.

## Contributing

Feel free to fork this project, make improvements, and share them back!

## Support

For issues or questions, please check the console for error messages or consider opening an issue on GitHub.

---

Made with ❤️ for food lovers. Happy cooking! 🍳
