export default class MealsController {
    constructor(container) {
        this.container = container; 
    }
    // Fetch meals
    async fetchMeals() {
        try {
            const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s');
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error("Error fetching meals:", error);
            this.container.innerHTML = `<p class="text-danger">Failed to load meals. Please try again later.</p>`;
            return [];
        }
    }
    // Function to get ingredients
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
    // Function to display all meals
    renderMeals(meals) {
        const mealsRow = meals.map(meal => `
            <div class="col-md-3">
                <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer"
                        data-meal='${JSON.stringify(meal)}'>
                    <div class="overlay d-flex align-items-center justify-content-center">
                        <h3>${meal.strMeal}</h3>
                    </div>
                    <img 
                        src="${meal.strMealThumb}" 
                        class="w-100 object-fit-cover transition text-white" 
                        alt="${meal.strMeal}"
                        
                    >
                </div>
            </div>`
            )
            .join("");
        this.container.innerHTML = `<div class="row gy-3">${mealsRow}</div>`;
        // After rendering link the click events
        this.attachMealClick();
    }
    // Function to link click to any meal
    attachMealClick() {
        const mealItems = this.container.querySelectorAll(".meal-item");
        mealItems.forEach(item => {
            item.addEventListener("click", () => {
                const meal = JSON.parse(item.dataset.meal);
                const ingredientsList = this.getIngredients(meal)
                    .map(ing => `<li class="alert alert-info m-2 p-1">${ing}</li>`)
                    .join("");
                this.container.innerHTML = `
                    <div class="row gy-3 pt-4 pb-3 ps-5 ps-sm-0">
                        <div class="col-md-4 text-white">
                            <img src="${meal.strMealThumb}" class="w-100 rounded-3 mb-3">
                            <h2>${meal.strMeal}</h2>
                        </div>
                        <div class="col-md-8 text-white">
                            <h2>Instructions</h2>
                            <p>${meal.strInstructions}</p>
                            <h3><span class="fw-bolder">Area : </span> ${meal.strArea}</h3>
                            <h3><span class="fw-bolder">Category  : </span> ${meal.strCategory}</h3>
                            <h3><span class="fw-bolder">Recipes  : </span> </h3>
                            <ul class="list-unstyled d-flex g-3 flex-wrap">
                                ${ingredientsList}
                            </ul>
                            <h3>Tags :</h3>
                            <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
                            <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
                        </div>
                    </div>
                `;
            });
        });
    }
    // function to run the class: fetch + render
    async init() {
        const meals = await this.fetchMeals();
        this.renderMeals(meals);
    }
}