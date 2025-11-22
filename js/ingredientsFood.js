export default class IngredientsFood {
    // Constructor: stores the container element where content will be displayed
    constructor(container) {
        this.container = container;
    }

    // Fetch the full list of ingredients from TheMealDB and limit to first 24 for display
    async fetchIngredients() {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
            const data = await res.json();
            const meals = data.meals || [];
            const newData = meals.slice(0, 22); // Only show 24 ingredients on the main page
            return newData;
        } catch (error) {
            console.error("Error fetching ingredients:", error);
            return [];
        }
    }

    // Search for meals that contain a specific ingredient (e.g., "chicken_breast")
    async fetchBySpacificIngredients(ing) {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error("Error fetching ingredients:", error);
            return [];
        }
    }

    // Fetch full details of a single meal by its ID (used for the final detail view)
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

    // Render the grid of ingredient cards (first-level view)
    renderResults(meals) {
        const mealsRow = meals.map(meal => `
            <div class="col-md-3">
                <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer" data-meal='${encodeURIComponent(JSON.stringify(meal))}'>
                    <div class="overlay text-center text-black p-2">
                        <h3>${meal.strIngredient}</h3>
                        <p>${this.truncate(meal.strDescription, 100)}</p>
                    </div>
                    <img 
                        src="${meal.strThumb}" 
                        class="w-100 object-fit-cover transition" 
                        alt="${meal.strIngredient}">
                </div>
            </div>
        `).join("");
        this.container.innerHTML = `<div class="row gy-3">${mealsRow}</div>`;
        this.attachMealClick(); // Attach click events after rendering
    }

    // Utility function to shorten long text (used for ingredient descriptions)
    truncate(text, max = 100) {
        return text?.length > max ? text.substring(0, max) + "..." : text;
    }

    // First-level click: when an ingredient card is clicked → show all meals using that ingredient
    attachMealClick() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", async () => {
                const meal = JSON.parse(decodeURIComponent(item.dataset.meal)); // Here "meal" is actually an ingredient object
                const mealsInCategory = await this.fetchBySpacificIngredients(meal.strIngredient);
                const categoryHTML = mealsInCategory
                    .map(meal => `
                    <div class="col-md-3">
                        <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer" data-meal='${encodeURIComponent(JSON.stringify(meal))}'>
                            <div class="overlay d-flex align-items-center justify-content-center">
                                <h3>${meal.strMeal}</h3>
                            </div>
                            <img 
                                src="${meal.strMealThumb}" 
                                class="w-100 object-fit-cover transition" 
                                alt="${meal.strMeal}">
                        </div>
                    </div>
                `).join("");
                this.container.innerHTML = `<div class="row gy-3">${categoryHTML}</div>`;
                // After rendering meals for this ingredient, attach next-level click handlers
                this.attachMealClick2();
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

    // Second-level click: when a specific meal thumbnail is clicked → show full meal details
    attachMealClick2() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", async () => {
                const meal = JSON.parse(decodeURIComponent(item.dataset.meal));
                const meals = await this.fetchMealsById(meal.idMeal);
                const mealsDetails = meals[0]; // Full detailed meal object

                // Build list of ingredients with measures for display
                const ingredientsList = this.getIngredients(mealsDetails)
                    .map(ing => `<li class="alert alert-info m-2 p-1">${ing}</li>`)
                    .join("");

                // Render the complete meal detail view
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

    // Public method to start the ingredients flow (called from outside the class)
    async mealsIngredients() {
        const meals = await this.fetchIngredients();
        this.renderResults(meals);
    }
}
