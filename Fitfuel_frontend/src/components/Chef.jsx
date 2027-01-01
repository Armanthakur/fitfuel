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
    <section className="mt-10">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-xl font-semibold">AI Chef</h2>
        <p className="text-gray-500 mb-4">What's in your kitchen?</p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="e.g. cucumber, onion, tomato, rice"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-medium rounded-lg px-5 py-2"
          >
            {loading ? "Thinking..." : "Suggest recipes"}
          </button>
        </div>

        {error && <p className="text-red-600 text-sm mt-3">{error}</p>}
      </div>

      {data && (
        <>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {data.recipes.map((r, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border p-5">
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <div className="flex flex-wrap gap-2 mt-2 text-xs">
                  <span className="bg-gray-100 rounded-full px-2 py-1">{r.time}</span>
                  <span className="bg-green-100 text-green-700 rounded-full px-2 py-1">
                    {r.approxCalories} kcal
                  </span>
                  <span className="bg-blue-100 text-blue-700 rounded-full px-2 py-1">
                    {r.approxProtein} g protein
                  </span>
                </div>

                <h4 className="font-medium mt-4 mb-1">Ingredients</h4>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-0.5">
                  {r.ingredients.map((x, j) => <li key={j}>{x}</li>)}
                </ul>

                <h4 className="font-medium mt-4 mb-1">Steps</h4>
                <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                  {r.steps.map((x, j) => <li key={j}>{x}</li>)}
                </ol>
              </div>
            ))}
          </div>

          {data.toBuy?.length > 0 && (
            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
              <p className="font-medium text-green-800">Pick up to unlock more dishes</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.toBuy.map((item, i) => (
                  <span key={i} className="bg-white border border-green-300 text-green-700 rounded-full px-3 py-1 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}