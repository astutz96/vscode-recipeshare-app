// State management
let currentRecipe = null;
let allRecipes = [];

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const pages = document.querySelectorAll('.page');
const recipeForm = document.getElementById('recipe-form');
const searchInput = document.getElementById('search-input');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadRecipes();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateTo(page);
        });
    });

    // Hamburger menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterRecipes(searchTerm);
    });

    // Form submission
    recipeForm.addEventListener('submit', handleAddRecipe);
}

// Navigation
function navigateTo(pageId) {
    // Update active page
    pages.forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Load page-specific content
    if (pageId === 'recipes') {
        displayRecipes(allRecipes);
        searchInput.value = '';
    } else if (pageId === 'add-recipe') {
        recipeForm.reset();
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Load recipes from API
async function loadRecipes() {
    try {
        const response = await fetch('/api/recipes');
        allRecipes = await response.json();
        displayRecipes(allRecipes);
    } catch (error) {
        console.error('Error loading recipes:', error);
    }
}

// Display recipes in grid
function displayRecipes(recipes) {
    const grid = document.getElementById('recipes-grid');
    
    if (!grid) return;

    if (recipes.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><p>No recipes found. Try adding one!</p></div>';
        return;
    }

    grid.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="viewRecipeDetail(${recipe.id})">
            <div class="recipe-card-image">
                ${recipe.image && recipe.image !== '/images/default.jpg' ? 
                    `<img src="${recipe.image}" alt="${recipe.title}" onerror="this.style.display='none'">` : 
                    '<span>🍳</span>'
                }
            </div>
            <div class="recipe-card-content">
                <h3 class="recipe-card-title">${recipe.title}</h3>
                <p class="recipe-card-description">${recipe.description}</p>
                <div class="recipe-card-meta">
                    <div class="recipe-meta-item">⏱️ ${recipe.prepTime}</div>
                    <div class="recipe-meta-item">🔥 ${recipe.cookTime}</div>
                    <div class="recipe-meta-item">👥 ${recipe.servings}</div>
                </div>
                <div class="recipe-card-tags">
                    ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <button class="btn btn-primary btn-secondary recipe-card-button">View Recipe</button>
            </div>
        </div>
    `).join('');
}

// View recipe detail
function viewRecipeDetail(recipeId) {
    const recipe = allRecipes.find(r => r.id === recipeId);
    if (!recipe) return;

    currentRecipe = recipe;
    const detailContent = document.getElementById('recipe-detail-content');

    detailContent.innerHTML = `
        <div class="recipe-detail-header">
            <div class="recipe-detail-image">
                ${recipe.image && recipe.image !== '/images/default.jpg' ?
                    `<img src="${recipe.image}" alt="${recipe.title}" onerror="this.style.display='none'">` :
                    '<span>🍳</span>'
                }
            </div>
            <div class="recipe-detail-info">
                <h1>${recipe.title}</h1>
                <p>${recipe.description}</p>
                <div class="recipe-detail-stats">
                    <div class="stat">
                        <div class="stat-label">Servings</div>
                        <div class="stat-value">${recipe.servings}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">Prep Time</div>
                        <div class="stat-value">${recipe.prepTime}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">Cook Time</div>
                        <div class="stat-value">${recipe.cookTime}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">Difficulty</div>
                        <div class="stat-value">${recipe.difficulty}</div>
                    </div>
                </div>
                <div class="recipe-detail-tags">
                    ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>

        <div class="recipe-section">
            <h2>Ingredients</h2>
            <ul class="ingredients-list">
                ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>
        </div>

        <div class="recipe-section">
            <h2>Instructions</h2>
            <ol class="instructions-list">
                ${recipe.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
            </ol>
        </div>

        <div class="recipe-detail-actions">
            <button class="btn btn-danger" onclick="deleteRecipe(${recipe.id})">Delete Recipe</button>
        </div>
    `;

    navigateTo('recipe-detail');
}

// Filter recipes based on search
function filterRecipes(searchTerm) {
    const filtered = allRecipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    displayRecipes(filtered);
}

// Add new recipe
async function handleAddRecipe(e) {
    e.preventDefault();

    const title = document.getElementById('recipe-title').value;
    const description = document.getElementById('recipe-description').value;
    const servings = parseInt(document.getElementById('recipe-servings').value);
    const prepTime = document.getElementById('recipe-preptime').value;
    const cookTime = document.getElementById('recipe-cooktime').value;
    const difficulty = document.getElementById('recipe-difficulty').value;
    const image = document.getElementById('recipe-image').value;
    const ingredientsText = document.getElementById('recipe-ingredients').value;
    const instructionsText = document.getElementById('recipe-instructions').value;
    const tagsText = document.getElementById('recipe-tags').value;

    // Parse ingredients
    const ingredients = ingredientsText
        .split('\n')
        .map(item => item.trim())
        .filter(item => item.length > 0);

    // Parse instructions
    const instructions = instructionsText
        .split('\n')
        .map(item => item.trim())
        .filter(item => item.length > 0);

    // Parse tags
    const tags = tagsText
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

    const newRecipe = {
        title,
        description,
        servings,
        prepTime: prepTime || '15 min',
        cookTime: cookTime || '30 min',
        difficulty,
        image: image || '/images/default.jpg',
        ingredients,
        instructions,
        tags
    };

    try {
        const response = await fetch('/api/recipes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newRecipe)
        });

        if (response.ok) {
            const addedRecipe = await response.json();
            allRecipes.push(addedRecipe);
            
            // Show success message
            alert('Recipe added successfully! 🎉');
            
            // Reset form and navigate
            recipeForm.reset();
            navigateTo('recipes');
            loadRecipes();
        } else {
            alert('Failed to add recipe');
        }
    } catch (error) {
        console.error('Error adding recipe:', error);
        alert('Error adding recipe: ' + error.message);
    }
}

// Delete recipe
async function deleteRecipe(recipeId) {
    if (!confirm('Are you sure you want to delete this recipe?')) {
        return;
    }

    try {
        const response = await fetch(`/api/recipes/${recipeId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            allRecipes = allRecipes.filter(r => r.id !== recipeId);
            alert('Recipe deleted successfully!');
            navigateTo('recipes');
            loadRecipes();
        } else {
            alert('Failed to delete recipe');
        }
    } catch (error) {
        console.error('Error deleting recipe:', error);
        alert('Error deleting recipe: ' + error.message);
    }
}

// Utility function
function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    if (pageId === 'recipes') {
        displayRecipes(allRecipes);
        searchInput.value = '';
    } else if (pageId === 'add-recipe') {
        recipeForm.reset();
        
    }

    window.scrollTo(0, 0);
}
