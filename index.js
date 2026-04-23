import "dotenv/config";
import express from "express";
import summarizeRouter from "./routes/summarize.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/summarize", summarizeRouter);

// Global error handler
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
