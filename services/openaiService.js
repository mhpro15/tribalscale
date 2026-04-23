import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import OpenAI from "openai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatePath = path.join(__dirname, "..", "prompt_template.txt");
const promptTemplate = fs.readFileSync(templatePath, "utf-8");

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function summarize(inputText) {
  const systemPrompt = promptTemplate.replace("{{INPUT_TEXT}}", inputText);

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: inputText },
    ],
    response_format: { type: "json_object" },
  });

  return JSON.parse(completion.choices[0].message.content);
}
