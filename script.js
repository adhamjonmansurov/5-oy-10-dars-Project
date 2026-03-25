const container = document.getElementById("container");
const form = document.querySelector("form");
const input = document.querySelector("input");

window.addEventListener("DOMContentLoaded", () => {
  fetchAllPosts();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  fetchAllPosts(input.value);

  input.value = "";
});

input.addEventListener("input", (e) => {
  fetchAllPosts(e.target.value);

  if (e.target.value.length > 15) {
    form.classList.add("border-red-400");
  } else {
    form.classList.remove("border-red-400");
  }
});

const fetchAllPosts = async (query = "") => {
  try {
    const response = await fetch(`https://dummyjson.com/recipes/search?q=${query}`);
    const { recipes } = await response.json();
    renderPosts(recipes);
  } catch (error) {
    alert(error + "xatolik");
  }
};

const renderPosts = (recipes = []) => {
  container.innerHTML = "";

  if (!recipes.length > 0) {
    return (container.innerHTML = `<h1 class="h1">No Posts Available</h1>`);
  }

  container.innerHTML = recipes
    .map((recipe) => {
      return `
        <div class="resipes">
           <div class="resipe">
                <img src="${recipe.image}" alt="" class="w-[200px] h-[200px] rounded-[50%] py-4 px-4">
                <h1 class="name">${recipe.name}</h1>
           </div>
           <div class = "ingredients">${recipe.ingredients}</div> 
           <p>cook Time Minutes: <span>${recipe.cookTimeMinutes}</span></p>        
           <p>mealType: <span>${recipe.mealType}</span></p> 
           <p class="instructions">Instructions: ${recipe.instructions}</p>
        </div>
        `;
    })
    .join("");
};
