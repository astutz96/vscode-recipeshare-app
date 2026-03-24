# RecipeShare Web App - Workspace Instructions

**Use this file to orient yourself on the RecipeShare project structure, conventions, API design, and common development patterns. When building features or fixing bugs, reference the sections below.**

## Project Overview

A modern, responsive Node.js web application for discovering and sharing recipes. Built with Express.js and featuring a beautiful gradient UI with a vanilla JavaScript frontend—no external frameworks. Recipes are stored in-memory and serve as the data layer.

**Purpose**: Learning project demonstrating full-stack web development fundamentals: Express backend, SPA navigation, REST API design, and responsive CSS.

---

## Getting Started

### Quick Start
```bash
npm install
npm start
```
Visit `http://localhost:3000` in your browser. Server runs on port 3000 by default.

### Run Commands
| Command | Purpose |
|---------|---------|
| `npm start` | Start Express server (port 3000) |
| `npm dev` | Alias for npm start |

---

## Architecture & Data Flow

### Overall Architecture
**Single-Page App (SPA)** with hash-based routing:
```
User Action (nav click, form submit) 
  → JS event handler (app.js)
  → API call to /api/recipes or navigate page
  → Backend processes (server.js) or DOM update
  → Response returned to frontend
  → DOM rendered with template literals
```

### Key Components

| Component | File | Role |
|-----------|------|------|
| **Express Backend** | [server.js](../../server.js) | API routes, middleware, in-memory storage, recipe business logic |
| **Frontend Router** | [public/js/app.js](../../public/js/app.js) | Page navigation (hash-based), API calls, DOM rendering, event handling |
| **HTML Structure** | [public/index.html](../../public/index.html) | 4 pages: home, recipes, detail, add-recipe (all in one file) |
| **Styling** | [public/css/styles.css](../../public/css/styles.css) | Responsive grid, gradients, animations, mobile-first design |

### Data Flow Example: Add Recipe
1. User fills form in "Add Recipe" page → clicks submit
2. `handleAddRecipe()` event handler (app.js L183) parses form inputs, splits by line breaks
3. Validates required fields, constructs recipe object
4. POSTs to `/api/recipes` with JSON body
5. Server generates unique ID, stores in `recipes` array (server.js L109)
6. Returns 201 + recipe object
7. Frontend adds to `allRecipes` array, resets form, navigates to recipes page
8. Cards re-render via `displayRecipes()`

---

## API Reference

### Base URL
`http://localhost:3000/api`

### Endpoints

**GET /api/recipes**
- Fetch all recipes
- Response: `[{ id, title, description, ... }, ...]`

**GET /api/recipes/:id**
- Fetch single recipe by numeric ID
- Response: Recipe object or 404 error

**POST /api/recipes**
- Create new recipe
- Request body: Recipe object (id auto-generated)
- Response: 201 + created recipe with assigned ID

**DELETE /api/recipes/:id**
- Delete recipe
- Response: Deleted recipe object or 404

### Recipe Data Model
```javascript
{
  id: number,                    // Auto-generated on POST
  title: string (required),      // Recipe name
  description: string (required), // Short description
  image: string,                 // Image URL or '/images/default.jpg'
  servings: number,              // Default: 4
  prepTime: string,              // e.g., "15 min"
  cookTime: string,              // e.g., "30 min"
  difficulty: string,            // "Easy" | "Medium" | "Hard"
  ingredients: string[],         // Array of ingredient strings
  instructions: string[],        // Array of instruction steps
  tags: string[]                 // Category tags
}
```

---

## Code Conventions

### Naming Patterns
| Type | Pattern | Examples |
|------|---------|----------|
| HTML IDs | `{entity}-{purpose}` | `recipe-title`, `search-input`, `recipe-form` |
| CSS Classes | `{type}-{subtype}-{element}` | `recipe-card-image`, `page-header`, `btn-primary` |
| JS Functions | camelCase, verb-first | `handleAddRecipe()`, `loadRecipes()`, `navigateTo()` |
| JS Variables | camelCase | `allRecipes`, `currentRecipe`, `searchTerm` |

### File Organization
```
root/
├── server.js                     # Express backend only
├── public/
│   ├── index.html               # HTML structure (no inline styles/JS)
│   ├── css/styles.css           # All styling
│   └── js/app.js                # All frontend logic
└── package.json
```

### Code Style
- **Backend**: Express middleware → routes → server start
- **Frontend**: State → DOM refs → event listeners → navigation & API functions
- **Styling**: CSS variables → global styles → component styles → responsive queries
- Use template literals for HTML (no frameworks)
- Use `async/await` for all API calls
- Form parsing: split by line breaks, trim, filter empty lines
- Responsive design: mobile-first, CSS Grid for layouts

---

## Common Development Patterns

### Pattern: Add a Recipe Card Field
1. Add field to [server.js L20+](../../server.js#L20) sample recipes
2. Update Recipe Data Model (server.js POST handler) line L110
3. Add form input in [public/index.html](../../public/index.html) add-recipe form
4. Parse in `handleAddRecipe()` [app.js L200+](../../public/js/app.js#L200)
5. Include in card template `displayRecipes()` [app.js L80+](../../public/js/app.js#L80)
6. Add CSS styling in [public/css/styles.css](../../public/css/styles.css)

### Pattern: Add a New Page
1. Create section in HTML with unique id (e.g., `id="my-page-page"`)
2. Add nav link with `data-page="my-page"`
3. Handle in `navigateTo()` function for custom page setup
4. Add CSS styles for page layout

### Pattern: Call Backend API
```javascript
// GET
const response = await fetch('/api/recipes');
const recipes = await response.json();

// POST
const response = await fetch('/api/recipes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newRecipe)
});

// DELETE
const response = await fetch(`/api/recipes/${id}`, { method: 'DELETE' });
```

### Pattern: Parse Line-Delimited Form Input
```javascript
const ingredients = ingredientsText
  .split('\n')
  .map(item => item.trim())
  .filter(item => item.length > 0);
```

### Pattern: Render HTML from Data
Use template literals with fallback for missing images:
```javascript
recipe.image && recipe.image !== '/images/default.jpg'
  ? `<img src="${recipe.image}" alt="${recipe.title}" onerror="this.style.display='none'">`
  : '<span>🍳</span>'
```

---

## Customization

### Change Color Scheme
Edit CSS variables in [public/css/styles.css L1-8](../../public/css/styles.css#L1-L8):
```css
:root {
  --primary-color: #ff6b6b;      /* Main brand color */
  --secondary-color: #4ecdc4;    /* Accent color */
  --dark-color: #2c3e50;          /* Text/dark surfaces */
  --light-color: #ecf0f1;         /* Light backgrounds */
}
```

### Change Server Port
Edit [server.js L8](../../server.js#L8):
```javascript
const PORT = 3000;  // Change to 3001, 8080, etc.
```

### Add Sample Recipes
Extend the `recipes` array in [server.js L15+](../../server.js#L15)

---

## Known Limitations & Pitfalls

| Issue | Impact | Workaround |
|-------|--------|-----------|
| **No Data Persistence** | Recipes reset on server restart | Use MongoDB/PostgreSQL for production |
| **No Input Validation** | Invalid data accepted | Add schema validation in POST handler |
| **ID Generation** | Max ID logic fragile if array modified | Use UUID or database auto-increment |
| **No Authentication** | Anyone can modify/delete recipes | Add auth middleware + user ownership checks |
| **Image URLs Only** | No file upload | Use Cloudinary or add Multer middleware |
| **Form Parsing Ambiguous** | Users may not understand line breaks | Add UI hints/placeholder text |
| **No Error Recovery** | Network errors show alerts only | Add retry logic + persistent error state |
| **Memory Scaling** | All recipes loaded/rendered at once | Add pagination or infinite scroll |

---

## Key Files Reference

| File | Lines | Purpose |
|------|-------|---------|
| [server.js](../../server.js) | 1-160 | Express backend, routes, data model |
| [public/index.html](../../public/index.html) | All | HTML structure (4 pages in 1 file) |
| [public/js/app.js](../../public/js/app.js) | All | Frontend state, routing, API calls, rendering |
| [public/css/styles.css](../../public/css/styles.css) | All | All styling (mobile-first, responsive) |

---

## Recommended Reading

- **Full guide**: See [README.md](../../README.md) for user-facing features and troubleshooting
- **API details**: Refer to Endpoints section above
- **Quick reference**: Use Naming Patterns and Common Patterns sections above when adding features

---

## Development Environment Notes

- **Node version**: v14+ recommended
- **No frameworks**: Pure Express + vanilla JavaScript
- **No database**: In-memory storage (great for learning, unsuitable for production)
- **No build step**: Serve static files directly from `public/`
- **CORS**: Not configured (backend and frontend on same origin)
