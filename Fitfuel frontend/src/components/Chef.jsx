import { useState } from "react";

const API = import.meta.env.VITE_API_URL;

export default function Chef({ targets }) {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async () => {
    const ingredients = input
      .split(",")
      .map((i) => i.trim())
      .filter(Boolean);
    if (ingredients.length === 0) {
      setError("Type at least one ingredient, separated by commas.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/api/chef`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients,
          calories: targets?.calories,
          protein: targets?.protein,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setData(await res.json());
    } catch {
      setError("The chef is busy right now. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: 40 }}>
      <h2>AI Chef</h2>
      <p>What's in your kitchen?</p>
      <input
        style={{ width: "100%" }}
        placeholder="e.g. cucumber, onion, tomato, rice"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Thinking..." : "Suggest recipes"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div>
          {data.recipes.map((r, i) => (
            <div key={i} style={{ border: "1px solid #ccc", padding: 12, marginTop: 12 }}>
              <h3>{r.title}</h3>
              <p>{r.time} · {r.approxCalories} kcal · {r.approxProtein} g protein</p>
              <b>Ingredients</b>
              <ul>{r.ingredients.map((x, j) => <li key={j}>{x}</li>)}</ul>
              <b>Steps</b>
              <ol>{r.steps.map((x, j) => <li key={j}>{x}</li>)}</ol>
            </div>
          ))}
          {data.toBuy?.length > 0 && (
            <p><b>Pick up to unlock more dishes:</b> {data.toBuy.join(", ")}</p>
          )}
        </div>
      )}
    </div>
  );
}