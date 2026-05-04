import { NextResponse } from "next/server";

export const runtime = "nodejs";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: { email?: unknown; region?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const region =
    typeof body.region === "string" ? body.region.trim().slice(0, 80) : "";

  if (!email || !isValidEmail(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  console.log(
    JSON.stringify({
      event: "waitlist_signup",
      email,
      region: region || null,
      ts: new Date().toISOString(),
    })
  );

  return NextResponse.json({ ok: true });
}
