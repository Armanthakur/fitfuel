import { useState } from "react";
import Chef from "./components/Chef";

const API = import.meta.env.VITE_API_URL;
const input = "w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500";
const label = "block text-sm font-medium text-gray-700 mb-1";

export default function App() {
  const [form, setForm] = useState({
    age: 24, sex: "male", height: 175, weight: 69,
    activity: "moderate", goal: "gain",
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setError("");
    try {
      const res = await fetch(`${API}/api/targets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          height: Number(form.height),
          weight: Number(form.weight),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setResult(await res.json());
    } catch {
      setError("Something went wrong. Is the server running?");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4">
        <h1 className="text-2xl font-bold text-green-600">FitFuel</h1>
      </header>

      <main className="max-w-5xl mx-auto p-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
            <h2 className="text-xl font-semibold">Your details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={label}>Age</label>
                <input className={input} name="age" type="number" value={form.age} onChange={handleChange} /></div>
              <div><label className={label}>Sex</label>
                <select className={input} name="sex" value={form.sex} onChange={handleChange}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select></div>
              <div><label className={label}>Height (cm)</label>
                <input className={input} name="height" type="number" value={form.height} onChange={handleChange} /></div>
              <div><label className={label}>Weight (kg)</label>
                <input className={input} name="weight" type="number" value={form.weight} onChange={handleChange} /></div>
            </div>
            <div><label className={label}>Activity</label>
              <select className={input} name="activity" value={form.activity} onChange={handleChange}>
                <option value="sedentary">Sedentary</option>
                <option value="light">Lightly active</option>
                <option value="moderate">Moderately active</option>
                <option value="very">Very active</option>
              </select></div>
            <div><label className={label}>Goal</label>
              <select className={input} name="goal" value={form.goal} onChange={handleChange}>
                <option value="lose">Lose weight</option>
                <option value="maintain">Maintain</option>
                <option value="gain">Gain weight</option>
              </select></div>
            <button onClick={handleSubmit}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg py-2.5">
              Calculate
            </button>
            {error && <p className="text-red-600 text-sm">{error}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4 content-start">
            {result ? (
              <>
                <Stat title="BMI" value={result.bmi} note={result.bmiCategory} />
                <Stat title="BMR" value={`${result.bmr} kcal`} note="at rest" />
                <Stat title="Calories" value={`${result.calories} kcal`} note="per day" />
                <Stat title="Protein" value={`${result.protein} g`} note="per day" />
              </>
            ) : (
              <p className="col-span-2 text-gray-500">Fill in your details and click Calculate.</p>
            )}
          </div>
        </div>

        <Chef targets={result} />
      </main>
    </div>
  );
}


function Stat({ title, value, note }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      <p className="text-sm text-green-600 mt-1">{note}</p>
    </div>
  );
}