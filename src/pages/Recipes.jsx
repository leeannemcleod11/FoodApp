import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { newId } from "../utils/random.js";

function normalizeRecipes(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (r) =>
      r &&
      typeof r === "object" &&
      typeof r.title === "string" &&
      r.title.trim()
  );
}

export default function Recipes() {
  const [recipes, setRecipes] = useLocalStorage(
    "foodapp-recipes",
    [],
    normalizeRecipes
  );
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  function submit(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    const entry = {
      id: newId(),
      title: t,
      ingredients: ingredients.trim(),
      instructions: instructions.trim(),
      createdAt: new Date().toISOString(),
    };
    setRecipes((list) => [entry, ...list]);
    setTitle("");
    setIngredients("");
    setInstructions("");
  }

  function remove(id) {
    setRecipes((list) => list.filter((r) => r.id !== id));
  }

  return (
    <main className="main main--recipes" id="main">
      <section className="hero hero--left">
        <h1 className="hero-title">Recipe cards</h1>
        <p className="hero-lede hero-lede--wide">
          Save recipes in this browser: a title, ingredients, and steps. They
          stay on your device until you delete them.
        </p>
      </section>

      <section className="recipe-editor" aria-labelledby="editor-heading">
        <h2 className="listing-heading" id="editor-heading">
          New recipe card
        </h2>
        <form className="recipe-form" autoComplete="off" onSubmit={submit}>
          <div className="recipe-field">
            <label className="recipe-label" htmlFor="recipe-title">
              Title
            </label>
            <input
              id="recipe-title"
              type="text"
              required
              maxLength={200}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Weeknight shakshuka"
            />
          </div>
          <div className="recipe-field">
            <label className="recipe-label" htmlFor="recipe-ingredients">
              Ingredients
            </label>
            <textarea
              id="recipe-ingredients"
              rows={6}
              maxLength={8000}
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="One line per ingredient, or paragraphs—your choice."
            />
          </div>
          <div className="recipe-field">
            <label className="recipe-label" htmlFor="recipe-instructions">
              Instructions
            </label>
            <textarea
              id="recipe-instructions"
              rows={8}
              maxLength={16000}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Steps, timing, notes."
            />
          </div>
          <button type="submit" className="btn btn-bag">
            Save recipe card
          </button>
        </form>
      </section>

      <section className="recipe-collection" aria-labelledby="saved-heading">
        <h2 className="listing-heading" id="saved-heading">
          Saved cards
        </h2>
        {recipes.length === 0 ? (
          <p className="listing-note recipe-saved-intro">
            No recipe cards yet—use the form above to add one.
          </p>
        ) : (
          <div className="recipe-cards">
            {recipes.map((r) => (
              <article key={r.id} className="recipe-card">
                <div className="recipe-card-head">
                  <h3 className="recipe-card-title">{r.title}</h3>
                  <button
                    type="button"
                    className="btn btn-ghost recipe-card-delete"
                    aria-label={`Delete ${r.title}`}
                    onClick={() => remove(r.id)}
                  >
                    Delete
                  </button>
                </div>
                <div className="recipe-card-section">
                  <h4 className="recipe-card-label">Ingredients</h4>
                  <div className="recipe-card-body">
                    {r.ingredients ? (
                      <MultilineText text={r.ingredients} />
                    ) : (
                      <span className="placeholder-inline">—</span>
                    )}
                  </div>
                </div>
                <div className="recipe-card-section">
                  <h4 className="recipe-card-label">Instructions</h4>
                  <div className="recipe-card-body">
                    {r.instructions ? (
                      <MultilineText text={r.instructions} />
                    ) : (
                      <span className="placeholder-inline">—</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function MultilineText({ text }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}
