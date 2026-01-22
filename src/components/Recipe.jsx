import React, { useState } from "react";
import axios from "axios";

const Recipe = () => {
  const [food, setFood] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const findRecipe = async () => {
    if (!food.trim()) return;

    setLoading(true);
    setError("");
    setRecipe(null);

    try {
      const res = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/search.php",
        { params: { s: food } }
      );

      if (res.data.meals) {
        setRecipe(res.data.meals[0]);
      } else {
        setError("❌ Recipe not found. Try another food name.");
      }
    } catch {
      setError("⚠️ Unable to fetch recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={ui.page}>
      <div style={ui.card}>
        <h2>🍽 Recipe Finder</h2>

        <input
          placeholder="Enter food name (e.g. Biryani, Pizza, Pasta)"
          value={food}
          onChange={(e) => setFood(e.target.value)}
          style={ui.input}
        />

        <button onClick={findRecipe} style={ui.button}>
          {loading ? "Searching..." : "Search Recipe"}
        </button>

        {error && <p style={ui.error}>{error}</p>}

        {recipe && (
          <div style={ui.result}>
            <h3>{recipe.strMeal}</h3>

            {/* FOOD IMAGE */}
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              style={ui.image}
            />

            <p style={ui.instructions}>
              {recipe.strInstructions.substring(0, 300)}...
            </p>

            {recipe.strSource && (
              <a
                href={recipe.strSource}
                target="_blank"
                rel="noreferrer"
                style={ui.link}
              >
                🔗 Full Recipe Source
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ui = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
    fontFamily: "Segoe UI, sans-serif"
  },
  card: {
    width: "380px",
    background: "#ffffff",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
    color: "#000"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    color: "#000"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer"
  },
  result: {
    marginTop: "15px"
  },
  image: {
    width: "100%",
    borderRadius: "12px",
    marginTop: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
  },
  instructions: {
    marginTop: "10px",
    fontSize: "13px",
    lineHeight: "1.5"
  },
  link: {
    display: "inline-block",
    marginTop: "8px",
    textDecoration: "none",
    color: "#2563eb",
    fontWeight: "bold"
  },
  error: {
    color: "red",
    fontWeight: "bold",
    marginTop: "8px"
  }
};

export default Recipe;
