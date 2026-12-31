// Contact form endpoint.
// Delivery is switched on by setting WEB3FORMS_KEY in Hostinger's environment variables.
// Until then it answers 503 and the page opens the visitor's email app instead.

const TOPICS = new Set(["Menu or price correction", "Spoiler tip", "General feedback", "Business or advertising", "Other"]);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name || "").trim().slice(0, 80);
  const email = String(body.email || "").trim().slice(0, 120);
  const topic = String(body.topic || "").trim();
  const message = String(body.message || "").trim().slice(0, 4000);

  // Spam trap filled in: pretend success, send nothing.
  if (body.website) return Response.json({ ok: true });

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !TOPICS.has(topic)) {
    return Response.json({ error: "Please fill in every field with a valid email address." }, { status: 400 });
  }

  const key = process.env.WEB3FORMS_KEY;
  if (!key) return Response.json({ error: "Form delivery is not set up yet." }, { status: 503 });

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `[Crumbl Cookie Spoiler] ${topic} from ${name}`,
      from_name: "Crumbl Cookie Spoiler contact form",
      name,
      email,
      topic,
      message,
    }),
  });

  if (!res.ok) return Response.json({ error: "We couldn't send your message right now." }, { status: 502 });
  return Response.json({ ok: true });
}
