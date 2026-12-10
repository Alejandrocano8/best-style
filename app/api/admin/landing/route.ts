import { NextResponse } from "next/server";
import { normalizeLandingContent } from "@/domain/entities/landing-content";
import { manageLanding } from "@/infrastructure/container";
import { getAdminUser } from "@/infrastructure/auth/session";
import { handleAdminError, unauthorized } from "@/app/api/admin/_utils";

export async function PUT(request: Request) {
  const admin = await getAdminUser();
  if (!admin) return unauthorized();

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  try {
    await manageLanding.save(normalizeLandingContent(body));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminError(error);
  }
}
