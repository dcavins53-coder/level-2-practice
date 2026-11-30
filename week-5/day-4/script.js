async function loadRecipe() {
  const id = input.value.trim();

  if (id === "") {
    statusText.textContent = "Please enter a recipe number first.";
    return;
  }

  recipeArea.textContent = "";
  statusText.textContent = "Loading...";

  try {
    const response = await fetch(`https://dummyjson.com/recipes/${id}`);

    if (!response.ok) {
      statusText.textContent = "No recipe with that number. Try 1 to 50.";
      return;
    }

    const recipe = await response.json();
    statusText.textContent = "";
    console.log(recipe);

    const card = document.createElement("div");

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

    recipeArea.appendChild(card);
  } catch (error) {
    console.error(error);
    statusText.textContent = "Can't reach the server";
  }
}