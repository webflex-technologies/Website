import { appendFile, mkdir } from "node:fs/promises";

const reply = (message: string, status = 200) => Response.json({ message }, { status });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return reply("Invalid request.", 400);
  const get = (k: string) => String((body as Record<string, unknown>)[k] ?? "").trim().slice(0, 4000);
  const [name, email, description] = [get("name"), get("email"), get("description")];
  if (get("website")) return reply("Enquiry sent.");
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || description.length < 10)
    return reply("Add your name, a valid email and at least 10 characters about the project.", 400);
  const text = `From: ${name} <${email}>\nType: ${get("type")}\nBudget: ${get("budget")}\n\n${description}`;
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  try {
    if (key && to) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: from || "onboarding@resend.dev", to, reply_to: email, subject: "WebFlex enquiry", text }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return reply("Enquiry sent. We’ll reply by email.");
    }
    if (process.env.NODE_ENV === "development") {
      await mkdir(".data", { recursive: true });
      await appendFile(".data/enquiries.jsonl", JSON.stringify({ at: new Date(), text }) + "\n");
      return reply("Development mode: enquiry saved locally, not emailed.");
    }
    return reply("The form isn’t set up yet. Please contact us another way.", 503);
  } catch (e) {
    console.error(e);
    return reply("Couldn’t send your enquiry. Please try again shortly.", 502);
  }
}
