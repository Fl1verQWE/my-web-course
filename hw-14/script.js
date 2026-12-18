const STORAGE_KEY = "cookly-recipes";

const recipeForm = document.querySelector("#recipe-form");
const recipeInput = document.querySelector("#recipe-input");
const ingredientsInput = document.querySelector("#recipe-ingredients");
const notesInput = document.querySelector("#recipe-notes");
const recipeTag = document.querySelector("#recipe-tag");
const recipeList = document.querySelector("#recipe-list");
const counter = document.querySelector("#counter");
const emptyState = document.querySelector("#empty-state");
const clearCompletedButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll(".filter-button");
const tagFilter = document.querySelector("#tag-filter");
const formHint = document.querySelector("#form-hint");

let recipes = loadRecipes();
let currentFilter = "all";
let currentTag = "all";

function loadRecipes() {
  try {
    const savedRecipes = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedRecipes)
      ? savedRecipes.filter((recipe) =>
          recipe &&
          typeof recipe.id === "string" &&
          typeof recipe.text === "string" &&
          typeof recipe.completed === "boolean"
        ).map((recipe) => ({
          ...recipe,
          ingredients: typeof recipe.ingredients === "string" ? recipe.ingredients : "",
          notes: typeof recipe.notes === "string" ? recipe.notes : "",
          tag: typeof recipe.tag === "string" ? recipe.tag : "Основне"
        }))
      : [];
  } catch (error) {
    console.warn("Не вдалося прочитати колекцію з localStorage:", error);
    return [];
  }
}

function saveRecipes() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  } catch (error) {
    console.warn("Не вдалося зберегти колекцію:", error);
    formHint.textContent = "Не вдалося зберегти дані в браузері.";
  }
}

function getVisibleRecipes() {
  return recipes.filter((recipe) => {
    const matchesStatus =
      currentFilter === "all" ||
      (currentFilter === "active" && !recipe.completed) ||
      (currentFilter === "completed" && recipe.completed);

    const matchesTag = currentTag === "all" || recipe.tag === currentTag;
    return matchesStatus && matchesTag;
  });
}

function getRecipeWord(number) {
  const lastTwoDigits = number % 100;
  const lastDigit = number % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return "рецептів";
  if (lastDigit === 1) return "рецепт";
  if (lastDigit >= 2 && lastDigit <= 4) return "рецепти";
  return "рецептів";
}

function updateCounter() {
  const activeCount = recipes.filter((recipe) => !recipe.completed).length;
  counter.textContent = `Залишилось: ${activeCount} ${getRecipeWord(activeCount)}`;

  const hasCompleted = recipes.some((recipe) => recipe.completed);
  clearCompletedButton.hidden = !hasCompleted;
}

function renderRecipes() {
  recipeList.replaceChildren();

  const visibleRecipes = getVisibleRecipes();

  visibleRecipes.forEach((recipe) => {
    const item = document.createElement("li");
    item.className = `recipe-item${recipe.completed ? " completed" : ""}`;
    item.dataset.id = recipe.id;

    const checkbox = document.createElement("input");
    checkbox.className = "recipe-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = recipe.completed;
    checkbox.setAttribute("aria-label", `Позначити рецепт «${recipe.text}» як приготовлений`);
    checkbox.addEventListener("change", () => toggleRecipe(recipe.id));

    const main = document.createElement("div");
    main.className = "recipe-main";

    const heading = document.createElement("div");
    heading.className = "recipe-heading";

    const name = document.createElement("span");
    name.className = "recipe-name";
    name.textContent = recipe.text;
    name.title = "Подвійний клік — редагувати назву";
    name.addEventListener("click", () => toggleRecipe(recipe.id));
    name.addEventListener("dblclick", () => startEditing(recipe.id, name));

    const tag = document.createElement("span");
    tag.className = "recipe-tag";
    tag.textContent = recipe.tag || "Основне";
    heading.append(name, tag);

    const details = document.createElement("div");
    details.className = "recipe-details";

    if (recipe.ingredients) {
      const ingredients = document.createElement("p");
      ingredients.className = "recipe-detail";
      const ingredientsLabel = document.createElement("span");
      ingredientsLabel.className = "recipe-detail-label";
      ingredientsLabel.textContent = "Інгредієнти: ";
      ingredients.append(ingredientsLabel, document.createTextNode(recipe.ingredients));
      details.append(ingredients);
    }

    if (recipe.notes) {
      const notes = document.createElement("p");
      notes.className = "recipe-detail";
      const notesLabel = document.createElement("span");
      notesLabel.className = "recipe-detail-label";
      notesLabel.textContent = "Замітки: ";
      notes.append(notesLabel, document.createTextNode(recipe.notes));
      details.append(notes);
    }

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Видалити рецепт «${recipe.text}»`);
    deleteButton.addEventListener("click", () => deleteRecipe(recipe.id));

    main.append(heading);
    if (details.childElementCount > 0) main.append(details);
    item.append(checkbox, main, deleteButton);
    recipeList.append(item);
  });

  emptyState.classList.toggle("visible", visibleRecipes.length === 0);
  updateCounter();
}

function addRecipe(event) {
  event.preventDefault();
  const text = recipeInput.value.trim();

  if (!text) {
    formHint.textContent = "Введи назву рецепта.";
    recipeInput.focus();
    return;
  }

  recipes.push({
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    text,
    ingredients: ingredientsInput.value.trim(),
    notes: notesInput.value.trim(),
    completed: false,
    tag: recipeTag.value
  });

  saveRecipes();
  renderRecipes();
  recipeForm.reset();
  formHint.textContent = "";
  recipeInput.focus();
}

function toggleRecipe(id) {
  recipes = recipes.map((recipe) =>
    recipe.id === id ? { ...recipe, completed: !recipe.completed } : recipe
  );
  saveRecipes();
  renderRecipes();
}

function deleteRecipe(id) {
  recipes = recipes.filter((recipe) => recipe.id !== id);
  saveRecipes();
  renderRecipes();
}

function startEditing(id, nameElement) {
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe || nameElement.querySelector("input")) return;

  const oldText = recipe.text;
  const input = document.createElement("input");
  input.className = "edit-input";
  input.type = "text";
  input.maxLength = 100;
  input.value = oldText;
  input.setAttribute("aria-label", "Нова назва рецепта");

  nameElement.replaceWith(input);
  input.focus();
  input.select();

  let finished = false;

  function finishEditing(save) {
    if (finished) return;
    finished = true;

    if (save) {
      const newText = input.value.trim();
      if (!newText) {
        recipes = recipes.filter((item) => item.id !== id);
      } else {
        recipes = recipes.map((item) =>
          item.id === id ? { ...item, text: newText } : item
        );
      }
      saveRecipes();
    }

    renderRecipes();
  }

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finishEditing(true);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      finishEditing(false);
    }
  });

  input.addEventListener("blur", () => finishEditing(true));
}

function clearCompleted() {
  recipes = recipes.filter((recipe) => !recipe.completed);
  saveRecipes();
  renderRecipes();
}

function setStatusFilter(event) {
  currentFilter = event.currentTarget.dataset.filter;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderRecipes();
}

recipeForm.addEventListener("submit", addRecipe);
clearCompletedButton.addEventListener("click", clearCompleted);
filterButtons.forEach((button) => button.addEventListener("click", setStatusFilter));

tagFilter.addEventListener("change", () => {
  currentTag = tagFilter.value;
  renderRecipes();
});

renderRecipes();
