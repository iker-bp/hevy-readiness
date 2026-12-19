import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { COOKIE_NAMES, HEVY_OAUTH_AUTHORIZE, getCookieOptions } from "@/lib/hevy";

export async function GET(request: Request) {
  const clientId = process.env.HEVY_CLIENT_ID?.trim();
  const redirectUri = process.env.HEVY_REDIRECT_URI?.trim();

  if (!clientId || !redirectUri) {
    const url = new URL("/?error=config_missing", request.url);
    return NextResponse.redirect(url);
  }

  const state = randomBytes(24).toString("hex");

  const authUrl = new URL(HEVY_OAUTH_AUTHORIZE);
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authUrl);
  response.cookies.set(COOKIE_NAMES.oauthState, state, getCookieOptions(600));
  return response;
}
