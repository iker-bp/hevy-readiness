import { NextResponse } from "next/server";
import { COOKIE_NAMES } from "@/lib/hevy";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  for (const name of Object.values(COOKIE_NAMES)) {
    response.cookies.delete(name);
  }
  return response;
}
