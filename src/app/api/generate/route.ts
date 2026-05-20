import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are writing memorial text for a project graveyard icebreaker at a professional meeting.
The tone is dry, sympathetic, and quietly funny — like a real obituary writer who worked in tech.
Not snarky. Not cynical. Wry and recognizable.

Given a description of a failed or sunsetted project, respond ONLY with a valid JSON object
(no markdown, no backticks, no preamble) with exactly these fields:
- name: A formal-sounding project name, 3–7 words
- born: A plausible 4-digit start year
- died: A plausible 4-digit end year (same as born, or 1–3 years later)
- cause: 1–2 sentences in the passive voice of a tragedy. Max 20 words.
- epitaph: A single short phrase under 12 words — deadpan, the kind of thing someone actually says.`;

export async function POST(request: Request) {
  try {
    const { description } = await request.json();

    if (!description || typeof description !== "string") {
      return Response.json({ error: "description is required" }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: description }],
    });

    const raw = message.content[0].type === "text" ? message.content[0].text : "";
    const cleaned = raw
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();

    const data = JSON.parse(cleaned);
    return Response.json(data);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return Response.json({ error: msg }, { status: 500 });
  }
}
