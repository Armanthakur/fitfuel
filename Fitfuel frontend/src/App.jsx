import { useState } from "react";
import Chef from "./components/Chef";

const API = import.meta.env.VITE_API_URL;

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
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h1>FitFuel</h1>

      <label>Age <input name="age" type="number" value={form.age} onChange={handleChange} /></label><br />
      <label>Sex
        <select name="sex" value={form.sex} onChange={handleChange}>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </label><br />
      <label>Height (cm) <input name="height" type="number" value={form.height} onChange={handleChange} /></label><br />
      <label>Weight (kg) <input name="weight" type="number" value={form.weight} onChange={handleChange} /></label><br />
      <label>Activity
        <select name="activity" value={form.activity} onChange={handleChange}>
          <option value="sedentary">Sedentary</option>
          <option value="light">Lightly active</option>
          <option value="moderate">Moderately active</option>
          <option value="very">Very active</option>
        </select>
      </label><br />
      <label>Goal
        <select name="goal" value={form.goal} onChange={handleChange}>
          <option value="lose">Lose weight</option>
          <option value="maintain">Maintain</option>
          <option value="gain">Gain weight</option>
        </select>
      </label><br /><br />

      <button onClick={handleSubmit}>Calculate</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && (
        <div>
          <p>BMI: {result.bmi} ({result.bmiCategory})</p>
          <p>BMR: {result.bmr} kcal</p>
          <p>Calories: {result.calories} kcal/day</p>
          <p>Protein: {result.protein} g/day</p>
        </div>
      )}
      <Chef targets={result} />
    </div>
  );
}