import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  COOKIE_NAMES,
  HEVY_TOKEN_URL,
  getCookieOptions,
  type HevyTokenResponse,
} from "@/lib/hevy";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const error = searchParams.get("error");
  const code = searchParams.get("code");
  const returnedState = searchParams.get("state");

  if (error === "access_denied") {
    return NextResponse.redirect(new URL("/?error=access_denied", request.url));
  }

  if (error) {
    return NextResponse.redirect(new URL(`/?error=${encodeURIComponent(error)}`, request.url));
  }

  const store = await cookies();
  const expectedState = store.get(COOKIE_NAMES.oauthState)?.value;

  if (!code || !returnedState || !expectedState || returnedState !== expectedState) {
    const res = NextResponse.redirect(new URL("/?error=invalid_state", request.url));
    res.cookies.delete(COOKIE_NAMES.oauthState);
    return res;
  }

  const clientId = process.env.HEVY_CLIENT_ID?.trim();
  const clientSecret = process.env.HEVY_CLIENT_SECRET?.trim();
  const redirectUri = process.env.HEVY_REDIRECT_URI?.trim();

  if (!clientId || !clientSecret || !redirectUri) {
    return NextResponse.redirect(new URL("/?error=config_missing", request.url));
  }

  try {
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
    });

    const tokenRes = await fetch(HEVY_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      cache: "no-store",
    });

    if (!tokenRes.ok) {
      const errorText = await tokenRes.text().catch(() => "");
      console.error(
        `[Hevy OAuth] token exchange failed: HTTP ${tokenRes.status} — ${errorText}`
      );
      const res = NextResponse.redirect(new URL("/?error=token_exchange_failed", request.url));
      res.cookies.delete(COOKIE_NAMES.oauthState);
      return res;
    }

    const tokens = (await tokenRes.json()) as HevyTokenResponse;
    const accessMaxAge = tokens.expires_in > 0 ? tokens.expires_in : 3600;
    const refreshMaxAge = 60 * 60 * 24 * 30; // 30 days

    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.delete(COOKIE_NAMES.oauthState);

    response.cookies.set(
      COOKIE_NAMES.accessToken,
      tokens.access_token,
      getCookieOptions(accessMaxAge)
    );

    if (tokens.refresh_token) {
      response.cookies.set(
        COOKIE_NAMES.refreshToken,
        tokens.refresh_token,
        getCookieOptions(refreshMaxAge)
      );
    }

    if (tokens.user_id) {
      response.cookies.set(COOKIE_NAMES.userId, tokens.user_id, getCookieOptions(refreshMaxAge));
    }

    response.cookies.set(
      COOKIE_NAMES.username,
      tokens.username ?? "hevy_athlete",
      getCookieOptions(refreshMaxAge)
    );

    if (tokens.profile_pic) {
      response.cookies.set(
        COOKIE_NAMES.profilePic,
        tokens.profile_pic,
        getCookieOptions(refreshMaxAge)
      );
    } else {
      response.cookies.delete(COOKIE_NAMES.profilePic);
    }

    return response;
  } catch {
    const res = NextResponse.redirect(new URL("/?error=token_exchange_failed", request.url));
    res.cookies.delete(COOKIE_NAMES.oauthState);
    return res;
  }
}
