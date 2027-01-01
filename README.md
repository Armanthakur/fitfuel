# FitFuel

A MERN health app that calculates your BMI, BMR, daily calories and protein, and uses an AI chef to suggest recipes from the ingredients you already have at home.

**Live demo:** https://fitfuelfrontend.vercel.app
*(The backend runs on Render's free tier, so the first request may take 30-60 seconds to wake up.)*

## Features

- **Health calculators:** BMI, BMR (Mifflin-St Jeor), daily calorie and protein targets based on goal and activity level
- **AI Chef:** enter what's in your kitchen and get 3 recipes plus a few cheap items to buy that unlock better dishes (for example, yogurt for raita)
- **Target-aware recipes:** the chef takes your calorie and protein targets into account

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| AI | Google Gemini API |
| Deployment | Vercel (frontend), Render (backend) |

## Project Structure

```
fitfuel/
├── frontend/   React app
└── backend/    Express API
    ├── routes/
    └── utils/
```

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/targets` | Returns BMI, BMR, calories and protein |
| POST | `/api/chef` | Returns recipes and a shopping list from ingredients |

## Run Locally

**Prerequisites:** Node.js 18+ and a Gemini API key from Google AI Studio.

```bash
git clone https://github.com/YOUR-USERNAME/fitfuel.git
cd fitfuel
```

**Backend**
```bash
cd backend
npm install
```
Create `backend/.env`:
```
GEMINI_API_KEY=your_key
GEMINI_MODEL=your_model_name
FRONTEND_URL=http://localhost:5173
```
```bash
npm run dev
```

**Frontend**
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```
```bash
npm run dev
```

## Roadmap

- [ ] User accounts and saved profiles (MongoDB)
- [ ] Save favourite recipes
- [ ] Daily food logging and progress tracking
- [ ] Docker and CI/CD with GitHub Actions

## Author

**Arman Thakur** · [LinkedIn](www.linkedin.com/in/arman-thakur-a1r0m1)
