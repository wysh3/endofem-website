import { savePilotSignup, type PilotSignupSource } from "@/lib/pilot-signups";

export const runtime = "nodejs";

type PilotRequest = {
  email?: unknown;
  company?: unknown;
  source?: unknown;
};

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ message: "Request origin was not accepted." }, { status: 403 });
  }

  let body: PilotRequest;
  try {
    body = await request.json() as PilotRequest;
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  // Quietly accept honeypot submissions so automated clients get no signal.
  if (typeof body.company === "string" && body.company.trim()) {
    return Response.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const source: PilotSignupSource = body.source === "homepage" || body.source === "join" ? body.source : "website";

  try {
    await savePilotSignup({ email, source });
  } catch (error) {
    console.error("Pilot signup storage failed", error);
    return Response.json({ message: "Could not save your email. Try again." }, { status: 503 });
  }

  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
