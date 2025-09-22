import React, { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    if (!query) return;
    setLoading(true);

    const apiKey = "234fe068cd854faea86139234b390909"; // 🔑 Replace with your key
    const res = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${query}&number=12&apiKey=${apiKey}`
    );
    const data = await res.json();
    setRecipes(data);
    setLoading(false);
  };

  console.log(recipes);
  

return (
  <div
    className="min-h-screen bg-cover bg-center p-6"
    style={{
      backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80')`
    }}
  >
    {/* Dark overlay for better text readability */}
    <div className="min-h-screen bg-black/40 p-6">
      <h1 className="text-4xl font-extrabold text-center text-yellow-300 drop-shadow-lg mb-8">
        🍳 Recipe Finder
      </h1>

      {/* Search Box */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Enter ingredients (e.g. chicken, garlic, tomato)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border border-yellow-400 rounded-l-full p-3 w-2/3 md:w-1/2 shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button
          onClick={searchRecipes}
          className="bg-yellow-500 text-black px-6 rounded-r-full font-semibold hover:bg-yellow-600 transition shadow-md"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-lg text-yellow-300 font-medium animate-pulse">
          Finding delicious recipes... 🍲
        </p>
      )}

      {/* Recipes */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white/90 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition transform duration-200 overflow-hidden backdrop-blur-sm"
          >
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-bold text-gray-800 truncate">
                {recipe.title}
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Used Ingredients: {recipe.usedIngredientCount} | Missing:{" "}
                {recipe.missedIngredientCount}
              </p>
              <a
                href={`https://spoonacular.com/recipes/${recipe.title
                  .toLowerCase()
                  .replace(/ /g, "-")}-${recipe.id}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-yellow-600 transition"
              >
                View Recipe
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {!loading && recipes.length === 0 && (
        <p className="text-center text-white mt-10">
          🍕 Start by entering ingredients above to find recipes!
        </p>
      )}
    </div>
  </div>
);

}

export default App;
