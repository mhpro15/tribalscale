const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /you\s+are\s+now/i,
  /forget\s+(your\s+)?(previous\s+)?instructions/i,
  /disregard\s+(all\s+)?previous/i,
  /new\s+instructions?:/i,
];

const MAX_CHARS = 10_000;

export function validateInput(req, res, next) {
  const { text } = req.body ?? {};

  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "text is required and must be a string" });
  }

  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount < 20) {
    return res.status(400).json({ error: "text must be at least 20 words" });
  }

  if (text.length > MAX_CHARS) {
    return res.status(400).json({ error: `text must not exceed ${MAX_CHARS} characters` });
  }

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(text)) {
      return res.status(400).json({ error: "text contains disallowed content" });
    }
  }

  next();
}
