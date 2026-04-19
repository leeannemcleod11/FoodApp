import { useLocalStorage } from "../hooks/useLocalStorage.js";
import {
  DAYS,
  pickWeek,
  normalizeStringList,
  normalizeWeekSlots,
  normalizeIngredientMatrix,
} from "../utils/random.js";
import PoolSection from "../components/PoolSection.jsx";
import IngredientCell from "../components/IngredientCell.jsx";

export default function Planner() {
  const [breakfasts, setBreakfasts] = useLocalStorage(
    "foodapp-breakfasts",
    [],
    normalizeStringList
  );
  const [meals, setMeals] = useLocalStorage(
    "foodapp-meals",
    [],
    normalizeStringList
  );
  const [desserts, setDesserts] = useLocalStorage(
    "foodapp-desserts",
    [],
    normalizeStringList
  );

  const [weekBreakfasts, setWeekBreakfasts] = useLocalStorage(
    "foodapp-week-breakfasts",
    () => DAYS.map(() => ""),
    normalizeWeekSlots
  );
  const [week, setWeek] = useLocalStorage(
    "foodapp-week",
    () => DAYS.map(() => ""),
    normalizeWeekSlots
  );
  const [weekDesserts, setWeekDesserts] = useLocalStorage(
    "foodapp-week-desserts",
    () => DAYS.map(() => ""),
    normalizeWeekSlots
  );
  const [weekIngredients, setWeekIngredients] = useLocalStorage(
    "foodapp-week-ingredients",
    () => DAYS.map(() => []),
    normalizeIngredientMatrix
  );

  const canRandomize = meals.length > 0;

  function addTo(setter) {
    return (name) => setter((list) => [...list, name]);
  }
  function removeAt(setter) {
    return (index) => setter((list) => list.filter((_, i) => i !== index));
  }

  function randomize() {
    if (!canRandomize) return;
    setWeekBreakfasts(pickWeek(breakfasts));
    setWeek(pickWeek(meals));
    setWeekDesserts(pickWeek(desserts));
  }

  function addIngredient(dayIndex, value) {
    setWeekIngredients((rows) =>
      rows.map((row, idx) => (idx === dayIndex ? [...row, value] : row))
    );
  }
  function removeIngredient(dayIndex, ingIndex) {
    setWeekIngredients((rows) =>
      rows.map((row, idx) =>
        idx === dayIndex ? row.filter((_, j) => j !== ingIndex) : row
      )
    );
  }

  return (
    <main className="main" id="main">
      <section className="hero">
        <h1 className="hero-title">Weekly meal plan</h1>
        <p className="hero-lede">
          An independent menu for the week ahead. Add breakfasts, dinners, and
          desserts you return to, then shuffle seven days—your list stays in
          this browser, centered on simplicity and repetition you can live with.
        </p>
      </section>

      <PoolSection
        headingId="breakfast-heading"
        heading="Your breakfast options"
        copy="Morning staples to rotate—add, remove, and shuffle with the rest of the week."
        placeholder="e.g. Greek yogurt & berries"
        buttonLabel="Add breakfast"
        emptyHint="Add breakfasts to fill the weekly column, or leave empty."
        items={breakfasts}
        onAdd={addTo(setBreakfasts)}
        onRemove={removeAt(setBreakfasts)}
      />

      <PoolSection
        headingId="meals-heading"
        heading="Your meal options"
        copy="Build your repertoire. Each name is a dish you can return to; remove what no longer fits."
        placeholder="e.g. Lentil curry"
        buttonLabel="Add meal"
        emptyHint="Add at least one meal to randomize your week."
        items={meals}
        onAdd={addTo(setMeals)}
        onRemove={removeAt(setMeals)}
      />

      <PoolSection
        headingId="desserts-heading"
        heading="Your dessert options"
        copy="Sweets and finishes for the week—same rules as dinner: add, remove, shuffle."
        placeholder="e.g. Olive oil cake"
        buttonLabel="Add dessert"
        emptyHint="Add desserts to fill the weekly column, or leave empty."
        items={desserts}
        onAdd={addTo(setDesserts)}
        onRemove={removeAt(setDesserts)}
      />

      <article
        className="listing listing--week"
        aria-labelledby="week-heading"
      >
        <div className="listing-body">
          <div className="listing-row">
            <h2 className="listing-heading" id="week-heading">
              This week
            </h2>
            <button
              type="button"
              className="btn btn-bag"
              onClick={randomize}
              disabled={!canRandomize}
              title={
                canRandomize
                  ? "Pick random breakfasts, dinners, and desserts for each day"
                  : "Add at least one dinner first"
              }
            >
              Randomize week
            </button>
          </div>
          <p className="listing-copy listing-copy--tight">
            Seven days with breakfast, dinner, dessert, and a shopping-style
            ingredients list per day (yours to edit). Meal shuffle does not
            clear ingredients. With seven or more options in a pool, no repeats
            that week; with fewer, items may repeat.
          </p>
          <div className="week-table" role="presentation">
            <div className="week-table-head" aria-hidden="true">
              <span className="week-table-head-spacer"></span>
              <span className="week-table-head-cell">Breakfast</span>
              <span className="week-table-head-cell">Dinner</span>
              <span className="week-table-head-cell">Dessert</span>
              <span className="week-table-head-cell">Ingredients</span>
            </div>
            <ol className="week-list">
              {DAYS.map((day, i) => {
                const b = weekBreakfasts[i] || "";
                const d = week[i] || "";
                const s = weekDesserts[i] || "";
                const lines = weekIngredients[i] || [];
                return (
                  <li key={day} className="week-day">
                    <span className="week-day-label">{day}</span>

                    <div className="week-day-slot">
                      <span className="week-slot-label">Breakfast</span>
                      <p
                        className={
                          "week-day-meal week-day-breakfast" +
                          (b ? "" : " placeholder")
                        }
                      >
                        {b || "—"}
                      </p>
                    </div>

                    <div className="week-day-slot">
                      <span className="week-slot-label">Dinner</span>
                      <p
                        className={
                          "week-day-meal" + (d ? "" : " placeholder")
                        }
                      >
                        {d || "—"}
                      </p>
                    </div>

                    <div className="week-day-slot">
                      <span className="week-slot-label">Dessert</span>
                      <p
                        className={
                          "week-day-meal week-day-dessert" +
                          (s ? "" : " placeholder")
                        }
                      >
                        {s || "—"}
                      </p>
                    </div>

                    <IngredientCell
                      day={day}
                      lines={lines}
                      onAdd={(v) => addIngredient(i, v)}
                      onRemove={(j) => removeIngredient(i, j)}
                    />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </article>
    </main>
  );
}
