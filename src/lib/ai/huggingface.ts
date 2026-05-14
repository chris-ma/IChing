import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HUGGINGFACE_API_TOKEN ?? "");
const MODEL = process.env.HF_MODEL ?? "mistralai/Mistral-7B-Instruct-v0.3";
const MAX_RETRIES = 3;

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateReading(prompt: string): Promise<string> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const result = await hf.textGeneration({
        model: MODEL,
        inputs: prompt,
        parameters: {
          max_new_tokens: 600,
          temperature: 0.75,
          top_p: 0.9,
          repetition_penalty: 1.1,
          return_full_text: false,
        },
      });
      return result.generated_text.trim();
    } catch (error) {
      lastError = error as Error;
      const isModelLoading =
        error instanceof Error &&
        (error.message.includes("503") || error.message.includes("loading"));

      if (isModelLoading && attempt < MAX_RETRIES - 1) {
        // Exponential backoff: 2s, 4s, 8s
        await sleep(Math.pow(2, attempt + 1) * 1000);
        continue;
      }
      break;
    }
  }

  throw lastError ?? new Error("Failed to generate reading after retries");
}

export async function generateMultipleReadings(
  prompts: Record<string, string>
): Promise<Record<string, string>> {
  const results: Record<string, string> = {};

  for (const [domain, prompt] of Object.entries(prompts)) {
    try {
      results[domain] = await generateReading(prompt);
    } catch {
      results[domain] = `The ancient scrolls are momentarily silent on the matter of ${domain}. Please try again shortly.`;
    }
    // Small delay between requests to respect rate limits
    await sleep(500);
  }

  return results;
}
