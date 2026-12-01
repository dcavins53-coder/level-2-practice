async function loadRecipe() {
  const id = input.value.trim();

  if (id === "") {
    statusText.textContent = "Please enter a recipe number first.";
    return;
  }

  recipeArea.textContent = "";

  try {
    statusText.textContent = "Loading...";

    const response = await fetch(`https://dummyjson.com/recipes/${id}`);

    if (!response.ok) {
      statusText.textContent = "No recipe with that number. Try 1 to 50.";
      return;
    }

    const recipe = await response.json();
    statusText.textContent = "";
    console.log(recipe);

    const card = document.createElement("div");
    card.className = "card p-3 mt-2";

    const title = document.createElement("h2");
    title.textContent = recipe.name;
    card.appendChild(title);

    const cuisine = document.createElement("p");
    cuisine.textContent = `Cuisine: ${recipe.cuisine}`;
    card.appendChild(cuisine);

    const time = document.createElement("p");
    const totalMinutes = recipe.prepTimeMinutes + recipe.cookTimeMinutes;
    time.textContent = `Ready in ${totalMinutes} minutes`;
    card.appendChild(time);

    const servings = document.createElement("p");
    servings.textContent = `Servings: ${recipe.servings}`;
    card.appendChild(servings);

    const difficulty = document.createElement("p");
    difficulty.textContent = `Difficulty: ${recipe.difficulty}`;
    card.appendChild(difficulty);

    // Extra 2: Recipe picture with alt text
    const img = document.createElement("img");
    img.src = recipe.image;
    img.alt = recipe.name;
    img.className = "img-fluid rounded my-2";
    card.appendChild(img);

    // Extra 1: Ingredients list using forEach + createElement("li")
    const ingredientsHeading = document.createElement("h4");
    ingredientsHeading.textContent = "Ingredients";
    card.appendChild(ingredientsHeading);

    const list = document.createElement("ul");
    recipe.ingredients.forEach(function (ingredient) {
      const li = document.createElement("li");
      li.textContent = ingredient;
      list.appendChild(li);
    });
    card.appendChild(list);

    recipeArea.appendChild(card);
    input.value = "";
  } catch (error) {
    console.error(error);
    statusText.textContent = "Can't reach the server";
  }
}