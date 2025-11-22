export default class AreaFood {
    // Constructor: stores the container element where content will be displayed
    constructor(container) {
        this.container = container;
    }

    // Fetches the full list of available areas (countries) from the API
    async fetchMealsByArea() {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error("Error fetching meals:", error);
            return [];
        }
    }

    // Fetches all meals belonging to a specific area (e.g., Italian, Indian, etc.)
    async fetchMealsBySpacificArea(area) {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error("Error fetching meals:", error);
            return [];
        }
    }

    // Fetches full details of a single meal using its ID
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

    // Renders a grid of items (areas or meals) into the container
    renderResults(meals) {
        const mealsRow = meals.map(meal => `
            <div class="col-md-3">
                <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer" data-meal='${JSON.stringify(meal)}'>
                    <div class="overlay text-center text-black p-2">
                        <h3>${meal.strArea}</h3>
                        
                    </div>
                    <img 
                        src="./images/flags/${meal.strArea}.png" 
                        class="w-100  object-fit-cover transition" 
                        alt="${meal.strArea}"
                        
                    >
                </div>
            </div>
        `).join("");
        this.container.innerHTML = `<div class="row gy-3">${mealsRow}</div>`;
        this.attachMealClick(); // Attach click events after rendering
    }

    // Handles click on area cards → shows all meals from that area
    attachMealClick() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", async () => {
                const meal = JSON.parse(item.dataset.meal);
                const mealsInCategory = await this.fetchMealsBySpacificArea(meal.strArea);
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
                this.attachMealClick2(); // Attach next level of clicks
            });
        });
    }

    // Extracts ingredients and measurements from a meal object (API uses 20 fields)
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

    // Handles click on individual meal cards → shows full meal details
    attachMealClick2() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", async () => {
                const meal = JSON.parse(item.dataset.meal);
                const meals = await this.fetchMealsById(meal.idMeal);
                const mealsDetails = meals[0];
                const ingredientsList = this.getIngredients(mealsDetails)
                    .map(ing => `<li class="alert alert-info m-2 p-1">${ing}</li>`)
                    .join("");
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

    // Main entry method: fetches areas and starts rendering
    async mealsArea() {
        const meals = await this.fetchMealsByArea();
        this.renderResults(meals);
    }
}