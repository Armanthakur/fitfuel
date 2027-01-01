import express from "express";
import cors from "cors";
import "dotenv/config";
import targetsRoute from "./routes/targets.js";
import chefRoute from "./routes/chef.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/chef", chefRoute);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/targets", targetsRoute);

app.listen(process.env.PORT || 5000, () => console.log("Server running"));
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));

