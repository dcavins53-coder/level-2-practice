// Week 5 Day 4 — Recipe Finder: show a few fields, and handle what goes wrong
const input = Document.getElementById("recipe-id");
const button = document.getElementById("get-btn");
const statusText = document.getElementById("status");
const recipeArea =Document.getElementById("recipe-area");
async function loadRecipename(params) {
  recipeArea.textContent = "";
}
// The recipes come from DummyJSON, a free practice API: https://dummyjson.com/docs/recipes
// Open index.html with Live Server, type a number, click the button.

// Week 5 Day 4 — Recipe Finder: show a few fields, and handle what goes wrong
// The recipes come from DummyJSON, a free practice API: https://dummyjson.com/docs/recipes
// Open index.html with Live Server, type a number, click the button.

const recipeIdInput = document.getElementById("recipe-id");
const loadBtn = document.getElementById("load-btn");
const statusText = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

async function loadRecipe() {
  try {
    recipeArea.textContent = "";

    const rawValue = recipeIdInput.value.trim();
    if (rawValue === "") {
      statusText.textContent = "Please type a recipe number first.";
      return;
    }

    const url = "https://dummyjson.com/recipes/" + rawValue;
    statusText.textContent = "Loading...";

    const response = await fetch(url);
    if (!response.ok) {
      statusText.textContent = "No recipe with that number. Try 1 to 50.";
      return;
    }

    const recipe = await response.json();
    statusText.textContent = "";

    const card = document.createElement("div");
    card.className = "card p-3";

    if (recipe.image) {
      const img = document.createElement("img");
      img.src = recipe.image;
      img.alt = recipe.name;
      img.className = "img-fluid rounded mb-2";
      card.appendChild(img);
    }

    const title = document.createElement("h2");
    title.className = "h4";
    title.textContent = recipe.name;
    card.appendChild(title);

    const cuisine = document.createElement("p");
    cuisine.textContent = "Cuisine: " + recipe.cuisine;
    card.appendChild(cuisine);

    const time = document.createElement("p");
    time.textContent = "Ready in " + recipe.prepTimeMinutes + " minutes";
    card.appendChild(time);

    if (Array.isArray(recipe.ingredients)) {
      const list = document.createElement("ul");
      recipe.ingredients.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      card.appendChild(list);
    }

    recipeArea.appendChild(card);
  } catch (error) {
    statusText.textContent = "Can't reach the recipe server. Check your internet.";
  }
}

loadBtn.addEventListener("click", loadRecipe);