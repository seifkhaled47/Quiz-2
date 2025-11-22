// Import controllers and modules
import MealsController from "./renderMeals.js";
import Sidebar from "./sideBarController.js";
import SearchFood from "./searchFood.js";
import CategoryFood from "./categoriesFood.js";
import AreaFood from "./areaFood.js";
import IngredientsFood from "./ingredientsFood.js";
import ContactUs from "./contactUs.js";
// Select DOM elements
const nav = document.querySelector(".nav")
const links = document.querySelectorAll(".links ul li")
const NavButton = document.querySelector("button")
const icon = document.querySelector("button i")
const showData = document.querySelector("#show-data")
const loadingScreen = document.querySelector(".loading-screen")

// Hide loading screen after 800ms
setTimeout(() => {
    loadingScreen.classList.replace("d-flex","d-none")
}, 800);
// Initialize Sidebar functionality
const sidebar = new Sidebar(nav,links,NavButton,icon);
// Initialize random meals display
const mealsController = new MealsController(showData);
mealsController.init();
// Initialize SearchFood functionality
const searchFood = new SearchFood(showData)
// When the first link (Search) is clicked
links[0].addEventListener("click", () => {
    showData.innerHTML = "";  
    searchFood.mealsBySearch();
});
// Initialize CategoryFood functionality
const categoryFood = new CategoryFood(showData)
// When the second link (Categories) is clicked
links[1].addEventListener("click", () => {
    showData.innerHTML = "";  
    categoryFood.mealsCategory();
});
// Initialize AreaFood functionality
const areaFood = new AreaFood(showData)
// When the third link (Area) is clicked
links[2].addEventListener("click", () => {
    showData.innerHTML = "";  
    areaFood.mealsArea();
});
// Initialize IngredientsFood functionality
const ingredientsFood = new IngredientsFood(showData)
// When the fourth link (Ingredients) is clicked
links[3].addEventListener("click", () => {
    showData.innerHTML = "";  
    ingredientsFood.mealsIngredients();
});
// Initialize ContactUs functionality
const contactUs = new ContactUs(showData)
// When the fifth link (Contact) is clicked
links[4].addEventListener("click", () => {
    showData.innerHTML = "";  
    contactUs.randerForm();
});
