import { useState } from "react";

export default function PoolSection({
  headingId,
  heading,
  copy,
  placeholder,
  buttonLabel,
  emptyHint,
  items,
  onAdd,
  onRemove,
}) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    onAdd(v);
    setValue("");
  }

  return (
    <article className="listing" aria-labelledby={headingId}>
      <div className="listing-body">
        <h2 className="listing-heading" id={headingId}>
          {heading}
        </h2>
        <p className="listing-copy">{copy}</p>
        <form className="add-form" autoComplete="off" onSubmit={submit}>
          <label className="sr-only" htmlFor={`${headingId}-input`}>
            {heading}
          </label>
          <input
            id={`${headingId}-input`}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            maxLength={120}
          />
          <button type="submit" className="btn btn-bag">
            {buttonLabel}
          </button>
        </form>

        {items.length > 0 ? (
          <ul className="meal-list" aria-live="polite">
            {items.map((name, i) => (
              <li key={`${name}-${i}`} className="meal-item">
                <span>{name}</span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  aria-label={`Remove ${name}`}
                  onClick={() => onRemove(i)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="listing-note">{emptyHint}</p>
        )}
      </div>
    </article>
  );
}
