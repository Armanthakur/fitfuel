import { Router } from "express";

const router = Router();

router.post("/", async (req, res) => {
    const { ingredients, calories, protein } = req.body;
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
        return res.status(400).json({ error: "Send a list of ingredients" });
    }

    const prompt = `You are a helpful Indian-home-cooking chef.
Ingredients at home: ${ingredients.join(", ")}.
${calories ? `User's daily targets: ${calories} kcal, ${protein} g protein.` : ""}
Suggest 3 recipes mostly using these ingredients. Also list 1-3 cheap items to buy that unlock better dishes (e.g. yogurt for raita).
Reply ONLY with JSON in this shape:
{"recipes":[{"title":"","time":"","ingredients":[""],"steps":[""],"approxCalories":0,"approxProtein":0}],"toBuy":[""]}`;

    try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`;
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: "application/json" },
            }),
        });
        if (!response.ok) {
            console.error("LLM error", response.status, await response.text());
            throw new Error("LLM request failed");
        }

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;
        res.json(JSON.parse(text));
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Could not generate recipes" });
    }
});

export default router;