import { Router } from "express";
import { APIError } from "openai";
import { validateInput } from "../middleware/validateInput.js";
import { summarize } from "../services/openaiService.js";

const router = Router();

router.post("/", validateInput, async (req, res, next) => {
  try {
    const result = await summarize(req.body.text);
    res.json(result);
  } catch (err) {
    if (err instanceof APIError) {
      return res.status(502).json({ error: "Upstream AI service error", detail: err.message });
    }
    next(err);
  }
});

export default router;
