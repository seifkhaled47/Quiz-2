// Main class responsible for fetching and displaying meal categories and details from TheMealDB API
export default class CategoryFood {
    // Constructor receives the DOM container where meals will be rendered
    constructor(container) {
        this.container = container;
    }

    // Fetch all available food categories
    async fetchMealsByCategory() {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
            const data = await res.json();
            // Return categories array or empty array if not present
            return data.categories || [];
        } catch (error) {
            console.error("Error fetching meals:", error);
            return [];
        }
    }

    // Fetch meals that belong to a specific category (e.g., "Seafood", "Dessert")
    async fetchMealsBySpacificCategory(cat) {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`);
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error("Error fetching meals:", error);
            return [];
        }
    }

    // Fetch full details of a single meal by its ID
    async fetchMealsById(id) {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error("Error fetching meals:", error);
            return [];
        }
    }

    // Render the list of categories (first level view)
    renderResults(meals) {
        const mealsRow = meals.map(meal => `
            <div class="col-md-3">
                <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer" data-meal='${JSON.stringify(meal)}'>
                    <!-- Overlay shown on hover -->
                    <div class="overlay text-center text-black p-2">
                        <h3>${meal.strCategory}</h3>
                        <p>${this.truncate(meal.strCategoryDescription, 100)}</p>
                    </div>
                    <img 
                        src="${meal.strCategoryThumb}" 
                        class="w-100 object-fit-cover transition" 
                        alt="${meal.strCategory}"
                        
                    >
                </div>
            </div>
        `).join("");
        // Insert the grid into the container
        this.container.innerHTML = `<div class="row gy-3">${mealsRow}</div>`;
        // Attach click handlers to each category item
        this.attachMealClick();
    }

    // Utility to shorten long text (used for category descriptions)
    truncate(text, max = 100) {
        return text.length > max ? text.substring(0, max) + "..." : text;
    }

    // First-level click: when a category is clicked → show meals in that category
    attachMealClick() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", async () => {
                const meal = JSON.parse(item.dataset.meal); // meal here is actually a category object
                const mealsInCategory = await this.fetchMealsBySpacificCategory(meal.strCategory);
                const categoryHTML = mealsInCategory
                    .map(meal => `
                    <div class="col-md-3">
                        <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer" data-meal='${JSON.stringify(meal)}'>
                            <div class="overlay d-flex align-items-center justify-content-center">
                                <h3>${meal.strMeal}</h3>
                            </div>
                            <img 
                                src="${meal.strMealThumb}" 
                                class="w-100 object-fit-cover transition" 
                                alt="${meal.strMeal}"
                                
                            >
                        </div>
                    </div>
                `)
                    .join("");
                this.container.innerHTML = `<div class="row gy-3">${categoryHTML}</div>`;
                // After rendering meals of a category, attach next-level click handlers
                this.attachMealClick2()
            });
        });
    }

    // Helper to extract ingredients + measures from a full meal object (up to 20 possible)
    getIngredients(meal) {
        let ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ingredient && ingredient.trim() !== "") {
                ingredients.push(`${ingredient} - ${measure}`);
            }
        }
        return ingredients;
    }

    // Second-level click: when a specific meal thumbnail is clicked → show detailed view
    attachMealClick2() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", async () => {
                const meal = JSON.parse(item.dataset.meal);
                const meals = await this.fetchMealsById(meal.idMeal);
                const mealsDetails = meals[0]; // Full meal object
                // Build ingredients list for display
                const ingredientsList = this.getIngredients(mealsDetails)
                    .map(ing => `<li class="alert alert-info m-2 p-1">${ing}</li>`)
                    .join("");
                // Render detailed meal page
                this.container.innerHTML = `
                <div class="row gy-3 pt-4 pb-3 ps-5 ps-sm-0">
                    <div class="col-md-4 text-white">
                        <img src="${mealsDetails.strMealThumb}" class="w-100 rounded-3 mb-3">
                        <h2>${mealsDetails.strMeal}</h2>
                    </div>
                    <div class="col-md-8 text-white">
                        <h2>Instructions</h2>
                        <p>${mealsDetails.strInstructions}</p>
                        <h3><span class="fw-bolder">Area : </span> ${mealsDetails.strArea}</h3>
                        <h3><span class="fw-bolder">Category : </span> ${mealsDetails.strCategory}</h3>
                        <h3><span class="fw-bolder">Recipes :</span></h3>
                        <ul class="list-unstyled d-flex g-3 flex-wrap">
                            ${ingredientsList}
                        </ul>
                        <h3>Tags :</h3>
                        <a target="_blank" href="${mealsDetails.strSource}" class="btn btn-success">Source</a>
                        <a target="_blank" href="${mealsDetails.strYoutube}" class="btn btn-danger">Youtube</a>
                    </div>
                </div>
            `;
            });
        });
    }

    // Public method to start the category flow (called from outside)
    async mealsCategory() {
        const meals = await this.fetchMealsByCategory();
        this.renderResults(meals);
    }
}