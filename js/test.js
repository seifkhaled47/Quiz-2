// NavButton.addEventListener("click", () => {
//     if (toogle == true) {
//         nav.style.cssText = `
//         left: 0px;
//         `
//         for (let i = 0; i < links.length; i++) {
//             links[i].style.cssText = `
//             bottom: 0px;
//             `
//         }
//         toogle = false
//         icon.classList.replace("fa-align-justify", "fa-x")
//     } else {
//         nav.style.cssText = `
//         left: -242px
//         `
//         for (let i = 0; i < links.length; i++) {
//             links[i].style.cssText = `
//             bottom: -190px;
//             transition: 0.5s;
//             `
//         }
//         toogle = true
//         icon.classList.replace("fa-x", "fa-align-justify")
//     }
// })
// ---------------------------
// Fetch meals
// const randomMealClient = new RandomFoodData();
// const randomMeal = await randomMealClient.fetchRandomFood()
// Render all random meals
// function renderMeals(meals) {
//     const mealsRow = meals
//         .map(
//             meal => `
//         <div class="col-md-3">
//             <div class="meal-item position-relative overflow-hidden rounded-3 cursor-pointer"
//                     data-meal='${JSON.stringify(meal)}'>
//                 <div class="overlay d-flex align-items-center justify-content-center">
//                     <h3>${meal.strMeal}</h3>
//                 </div>
//                 <img 
//                     src="${meal.strMealThumb}" 
//                     class="w-100 object-fit-cover transition" 
//                     alt="${meal.strMeal}"
//                     loading="lazy"
//                 >
//             </div>
//         </div>`
//         )
//         .join("");
//     showData.innerHTML = `<div class="row gy-3">${mealsRow}</div>`;
// }
// renderMeals(randomMeal);
//Render meal details
// document.querySelectorAll(".meal-item").forEach(item => {
//      // 
//     function getIngredients(meal) {
//         let ingredients = [];
//         for (let i = 1; i <= 20; i++) {
//             const ingredient = meal[`strIngredient${i}`];
//             const measure = meal[`strMeasure${i}`];
//             if (ingredient && ingredient.trim() !== "") {
//                 ingredients.push(`${ingredient} - ${measure}`);
//             }
//         }
//         return ingredients;
//     }
//     item.addEventListener("click", () => {
//         const meal = JSON.parse(item.dataset.meal);
//         // 
//         const ingredientsList = getIngredients(meal)
//             .map(item => `<li class="alert alert-info m-2 p-1">${item}</li>`)
//             .join("");
//         showData.innerHTML = `
//             <div class="row gy-3 pt-4 pb-3 ps-5 ps-sm-0">
//                 <div class="col-md-4 text-white">
//                     <img src="${meal.strMealThumb}" class="w-100 rounded-3 mb-3">
//                     <h2>${meal.strMeal}</h2>
//                 </div>
//                 <div class="col-md-8 text-white">
//                     <h2>Instructions</h2>
//                     <p>${meal.strInstructions}</p>
//                     <h3><span class="fw-bolder">Area : </span> ${meal.strArea}</h3>
//                     <h3><span class="fw-bolder">Category  : </span> ${meal.strCategory}</h3>
//                     <h3><span class="fw-bolder">Recipes  : </span> </h3>
//                     <ul class="list-unstyled d-flex g-3 flex-wrap">
//                     ${ingredientsList}
//                     </ul>
//                     <h3>Tags :</h3>
//                     <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
//                     <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
//                 </div>
//             </div>
//         `;
//     });
// });