import { useState } from "react";

export default function IngredientCell({ day, lines, onAdd, onRemove }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    onAdd(v);
    setValue("");
  }

  return (
    <div className="week-day-slot week-day-slot--ingredients">
      <span className="week-slot-label">Ingredients</span>
      {lines.length === 0 ? (
        <p className="ingredient-empty">—</p>
      ) : (
        <ul className="ingredient-lines">
          {lines.map((text, j) => (
            <li key={`${text}-${j}`} className="ingredient-line">
              <span>{text}</span>
              <button
                type="button"
                className="btn btn-ghost"
                aria-label={`Remove ${text}`}
                onClick={() => onRemove(j)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <form
        className="ingredient-add-form"
        onSubmit={submit}
        aria-label={`Add ingredient for ${day}`}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Add ingredient"
          maxLength={160}
          autoComplete="off"
        />
        <button type="submit" className="btn btn-compact">
          Add
        </button>
      </form>
    </div>
  );
}
