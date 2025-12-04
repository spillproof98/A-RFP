import { openai } from "../../lib/openai";

export async function compareProposals(proposals: any[]) {
  const prompt = `
You are an AI scoring engine. Compare vendor responses and score them 1–100.

Data:
${JSON.stringify(proposals, null, 2)}

Return JSON with:
{
  "rankings": [
    { "vendor": "...", "score": 90, "reason": "..." }
  ]
}
`;

  const result = await openai.responses.create({
    model: "gpt-4.1",
    input: prompt
  });

  return result.output_text;
}
