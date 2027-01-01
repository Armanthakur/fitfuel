const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, very: 1.725 };
const GOAL_CALORIES = { lose: -500, maintain: 0, gain: 500 };
const PROTEIN_PER_KG = { lose: 1.8, maintain: 1.6, gain: 2.0 };

export function calculateTargets({ age, sex, height, weight, activity, goal }) {
  const bmi = weight / (height / 100) ** 2;

  // Mifflin-St Jeor formula
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161);

  const calories = bmr * ACTIVITY[activity] + GOAL_CALORIES[goal];
  const protein = weight * PROTEIN_PER_KG[goal];

  let bmiCategory = "Healthy";
  if (bmi < 18.5) bmiCategory = "Underweight";
  else if (bmi >= 30) bmiCategory = "Obese";
  else if (bmi >= 25) bmiCategory = "Overweight";

  return {
    bmi: Number(bmi.toFixed(1)),
    bmiCategory,
    bmr: Math.round(bmr),
    calories: Math.round(calories),
    protein: Math.round(protein),
  };
}