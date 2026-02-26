const toggler = document.getElementById("menu-toggler");
const menu = document.querySelector(".side-nav");
const closeBtn = document.getElementById("close-mark");

toggler.addEventListener("click", function () {
  menu.classList.toggle("open");
  toggler.classList.add("d-none");
  closeBtn.classList.remove("d-none");
});

closeBtn.addEventListener("click", function () {
  closeMenu();
});

// ^ close menu function

function closeMenu() {
  menu.classList.toggle("open");
  toggler.classList.remove("d-none");
  closeBtn.classList.add("d-none");
}

let contentArea = document.getElementById("content-area");

// ^ display All Meals function

async function displayMeals() {
  var container = "";
  let response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );
  let data = await response.json();
  let meals = data.meals;
  for (let i = 0; i < meals.length; i++) {
    container += `<div class="col-md-3" >
      <div class="item position-relative rounded-2" onclick="displayMealDetails('${meals[i].idMeal}')">
      <img src="${meals[i].strMealThumb}" alt="" id="meal-img " class="w-100">
      <div class="overlay position-absolute top-0 bottom-0 start-0 end-0 bg-light bg-opacity-75 d-flex align-items-center">
      <h2 id="meal-name" class="px-3"> ${meals[i].strMeal}</h2>
      </div>
      </div>
      </div> `;
  }
  contentArea.innerHTML = container;
}
displayMeals();

// ^ Display details

async function displayMealDetails(mealId) {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
  );
  let data = await response.json();
  let meal = data.meals[0];

  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `
      <li class="text-light mb-2 li-padding">
        <span class="badge bg-info text-dark">${meal[`strMeasure${i}`]}   ${
        meal[`strIngredient${i}`]
      }</span> 
      
      </li>`;
    }
  }
  let mealdetails = `<div class="row py-5 gx-5">
            <div class="col-md-4">
                <div class="item1" >
                    <img src=" ${meal.strMealThumb}" alt="meal Image" class="w-100">
                    <h1 class="text-light">${meal.strMeal}</h1>
                </div>

            </div>
            <div class="col-md-8">
                <div class="item2 text-light">
                    <h2>Instructions:</h2>
                    <p>${meal.strInstructions}</p>
                    <h3>Area : <span class="fs-5">${meal.strArea}</span> </h3>
                    <h3>Category:<span class="fs-5"> ${meal.strCategory}</span> </h3>
                    <h3>Recipes:</h3>
                    <ul class="list-unstyled d-flex flex-wrap p-0"id="ingredients-list ">
                    ${ingredients}
                    </ul>
                    <h2>Tags:</h2>
                    <div>
                        <button class="btn bg-success"><a href="${meal.strSource}" class="text-decoration-none">Source</a></button>
                        <button class="btn bg-danger"><a href="${meal.strYoutube}" class="text-decoration-none">YouTube</a></button>
                    </div>

                </div>

            </div>
        </div>`;

  contentArea.innerHTML = mealdetails;
}

// ^ Display Search page
const search = document.getElementById("search-item");
search.addEventListener("click", function () {
  closeMenu();
  displaySearchPage();
});

function displaySearchPage() {
  contentArea.innerHTML = `
    <div class="col-md-6">
      <input type="text" class="form-control bg-transparent text-light" 
             oninput="searchMealByName(this.value)" 
             placeholder="Search By Name">
    </div>
    <div class="col-md-6">
      <input type="text" class="form-control bg-transparent text-light" 
             oninput="searchMealByLetter(this.value)" 
             maxlength="1"
             placeholder="Search By First Letter">
    </div>
    <div class="col-12">
      <div class="row g-4" id="search-results"></div>
    </div>`;
}

async function searchMealByName(mealName) {
  if (!mealName) {
    document.getElementById("search-results").classList.add("d-none")
    return;
  }

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
  let data = await response.json();
  let meals = data.meals;
  displaySearchResults(meals);
}

async function searchMealByLetter(letter) {
   document.getElementById("search-results").classList.remove("d-none")
  if (!letter) {
    document.getElementById("search-results").innerHTML = "";
    return;
  }
  let response = await fetch( `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
  let data = await response.json();
  let meals = data.meals;
  displaySearchResults(meals);
}

function displaySearchResults(meals) {
  const resultsDiv = document.getElementById("search-results");
  let container = "";

  if (meals) {
    for (let i = 0; i < meals.length; i++) {
      container += `
        <div class="col-md-3">
          <div class="item position-relative rounded-2" onclick="displayMealDetails('${meals[i].idMeal}')">
            <img src="${meals[i].strMealThumb}" alt="" class="w-100">
            <div class="overlay position-absolute top-0 bottom-0 start-0 end-0 bg-light bg-opacity-75 d-flex align-items-center">
              <h2 class="px-3">${meals[i].strMeal}</h2>
            </div>
          </div>
        </div>
      `;
    }
  } 
  resultsDiv.innerHTML = container;
}
// &

let areaSection = document.getElementById("area-item");
areaSection.addEventListener("click", function () {
  closeMenu();
  displayAreas();
});

async function displayAreas() {
  let response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  let data = await response.json();
  let meals = data.meals;
  let container = "";
  for (let i = 0; i < meals.length; i++) {
    container += ` <div class="col-md-3 text-light" id="area-item" onclick="displayAreaMeals('${meals[i].strArea}')">
                <i class="fa-solid fa-house-laptop icon-size mb-3"></i>
                <h3 class="fs-4">${meals[i].strArea}</h3>
            </div>`;
  }
  contentArea.innerHTML = container;
}

async function displayAreaMeals(area) {
  let respone = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  let data = await respone.json();
  let meals = data.meals;

  let container = "";
  for (let i = 0; i < meals.length; i++) {
    container += `<div class="col-md-3 p-3" >
      <div class="item position-relative rounded-2" onclick="displayMealDetails('${meals[i].idMeal}')">
      <img src="${meals[i].strMealThumb}" alt="" id="meal-img " class="w-100">
      <div class="overlay position-absolute top-0 bottom-0 start-0 end-0 bg-light bg-opacity-75 d-flex align-items-center">
      <h2 id="meal-name" class="px-3"> ${meals[i].strMeal}</h2>
      </div>
      </div>
      </div> `;
  }
  contentArea.innerHTML = container;
}

let ingredient = document.getElementById("ingred");
ingredient.addEventListener("click", function () {
  displayIngredients();
  closeMenu();
});

async function displayIngredients() {
  let response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );
  let data = await response.json();
  let meals = data.meals;

  let container = "";

  for (let i = 0; i < 20; i++) {
    let description = meals[i].strDescription;
    let shortDescription = "";

    if (description !== null) {
      let words = description.split(" ");
      shortDescription = words.slice(0, 20).join(" ");
    }
    container += ` <div class="col-md-3 text-light text-center "  onclick="displayMealsByIngredient('${meals[i].strIngredient}')">
                <i class="fa-solid fa-drumstick-bite icon-size mb-3"></i>
                <h3 class="fs-4">${meals[i].strIngredient}</h3>
                <p>${shortDescription}</p>
            </div>`;
  }
  contentArea.innerHTML = container;
}

async function displayMealsByIngredient(ingredient) {
  let respone = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
  );
  let data = await respone.json();
  let meals = data.meals;

  let container = "";
  for (let i = 0; i < meals.length; i++) {
    container += `<div class="col-md-3 p-3" >
      <div class="item position-relative rounded-2" onclick="displayMealDetails('${meals[i].idMeal}')">
      <img src="${meals[i].strMealThumb}" alt="" id="meal-img " class="w-100">
      <div class="overlay position-absolute top-0 bottom-0 start-0 end-0 bg-light bg-opacity-75 d-flex align-items-center">
      <h2 id="meal-name" class="px-3"> ${meals[i].strMeal}</h2>
      </div>
      </div>
      </div> `;
  }
  contentArea.innerHTML = container;
}

let category = document.getElementById("my-categories");
category.addEventListener("click", function () {
  closeMenu();
  displayCategories();
});

async function displayCategories() {
  let response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  let data = await response.json();
  let categories = data.categories;

  let container = "";

  for (let i = 0; i < categories.length; i++) {
    let description = categories[i].strCategoryDescription;
    let shortDescription = "";

    if (description !== null) {
      let words = description.split(" ");
      shortDescription = words.slice(0, 20).join(" ");
    }

    container += ` <div class="col-md-3 text-dark" >
     <div class="item position-relative rounded-2 cursor: pointer"  onclick="displayMealsByCategory('${categories[i].strCategory}')">
      <img src="${categories[i].strCategoryThumb}" alt="" id="meal-img " class="w-100">
      <div class="overlay position-absolute top-0 bottom-0 start-0 end-0 bg-light bg-opacity-75 row align-items-center justify-content-center text-center">
      <h2 id="meal-category" class="pt-3"> ${categories[i].strCategory}</h2>
      <p>${shortDescription}</p>
      </div>
      </div>
       </div>`;
  }
  contentArea.innerHTML = container;
}

async function displayMealsByCategory(category) {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  let data = await response.json();
  let meals = data.meals;

  let container = "";
  for (let i = 0; i < 20; i++) {
    container += `<div class="col-md-3 p-3" >
   <div class="item position-relative rounded-2" onclick="displayMealDetails('${meals[i].idMeal}')">
          <img src="${meals[i].strMealThumb}" alt="" class="w-100">
          <div class="overlay position-absolute top-0 bottom-0 start-0 end-0 bg-light bg-opacity-75 d-flex align-items-center">
            <h2 class="px-3">${meals[i].strMeal}</h2>
      </div>
      </div>
      </div> `;
  }
  contentArea.innerHTML = container;
}

let contactSection = document.getElementById("contact-item");
contactSection.addEventListener("click", function () {
  closeMenu();
  displayContact();
});

function displayContact() {
  let contactsForm = `<div class="container d-flex align-items-center justify-content-center form-container">

        <div class="w-75 row g-4 justify-content-center align-items-center ">
            <div class="col-md-6">

                <input type="text"  placeholder="Enter your Name" class="form-control  py-2 " id="name-input">
            </div>
            <div class="col-md-6">
                <input type="email"  placeholder="Enter your Email" class="form-control  py-2"id="email-input">

            </div>
              <div class="col-md-6">
                  <input type="tel"  placeholder="Enter your Phone" class="form-control  py-2"id="phone-input">
                
            </div>  <div class="col-md-6">
                <input type="number"  placeholder="Enter your Age" class="form-control  py-2" id="age-input">
                
            </div>  <div class="col-md-6">
                
                <input type="password"  placeholder="Enter your Password" class="form-control  py-2" id="password-input">
            </div>  <div class="col-md-6">
                
                <input type="password"  placeholder="Repassword" class="form-control  py-2" id="repassword-input">
            </div>
    
            <button class=" rounded-2 my-btn disabled-button " id="form-btn">Submit</button>
        </div>
    </div>`;
  contentArea.innerHTML = contactsForm;
  validateForm()
}


function validateForm() {
  const nameInput = document.getElementById("name-input");
  const emailInput = document.getElementById("email-input");
  const phoneInput = document.getElementById("phone-input");
  const ageInput = document.getElementById("age-input");
  const passwordInput = document.getElementById("password-input");
  const repasswordInput = document.getElementById("repassword-input");
  const submitBtn = document.getElementById("form-btn");

  const nameRegex = /^[a-zA-Z\s]{3,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^01[0125][0-9]{8}$/;
  const ageRegex = /^(1[8-9]|[2-9][0-9]|50)$/;
  const passwordRegex = /^[0-9]{8,}$/;

function checkInputs(){

  if (
    nameRegex.test(nameInput.value) &&
    emailRegex.test(emailInput.value) &&
    phoneRegex.test(phoneInput.value) &&
    ageRegex.test(ageInput.value) &&
    passwordRegex.test(passwordInput.value) &&
    repasswordInput.value == passwordInput.value)
   {
    submitBtn.classList.remove("disabled-button");
    submitBtn.disabled = false;
  
    } else {
      submitBtn.classList.add("disabled-button");
      submitBtn.disabled = true;
    }
}


nameInput.addEventListener("input", checkInputs);
emailInput.addEventListener("input", checkInputs);
phoneInput.addEventListener("input", checkInputs);
ageInput.addEventListener("input", checkInputs);
passwordInput.addEventListener("input", checkInputs);
repasswordInput.addEventListener("input", checkInputs);
}
