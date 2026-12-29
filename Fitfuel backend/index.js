import express from "express";
import cors from "cors";
import "dotenv/config";
import targetsRoute from "./routes/targets.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/targets", targetsRoute);

app.listen(process.env.PORT || 5000, () => console.log("Server running"));