import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  COOKIE_NAMES,
  fetchHevyWorkouts,
  getCookieOptions,
  refreshAccessToken,
} from "@/lib/hevy";
import { calculateReadiness } from "@/lib/readiness";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const daysParam = searchParams.get("days");
  const days: 7 | 14 = daysParam === "14" ? 14 : 7;

  const store = await cookies();
  let accessToken = store.get(COOKIE_NAMES.accessToken)?.value;
  const refreshToken = store.get(COOKIE_NAMES.refreshToken)?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  let refreshedTokens = null;

  if (!accessToken && refreshToken) {
    refreshedTokens = await refreshAccessToken(refreshToken);
    if (!refreshedTokens) {
      return NextResponse.json({ error: "Sesión expirada" }, { status: 401 });
    }
    accessToken = refreshedTokens.access_token;
  }

  let result = await fetchHevyWorkouts(accessToken!, days);

  if (!result.ok && result.status === 401 && refreshToken) {
    refreshedTokens = await refreshAccessToken(refreshToken);
    if (!refreshedTokens) {
      const res = NextResponse.json({ error: "Sesión expirada" }, { status: 401 });
      for (const name of Object.values(COOKIE_NAMES)) {
        res.cookies.delete(name);
      }
      return res;
    }
    accessToken = refreshedTokens.access_token;
    result = await fetchHevyWorkouts(accessToken, days);
  }

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status });
  }

  const summary = calculateReadiness(result.workouts, days, new Date(), false);
  const response = NextResponse.json(summary);

  if (refreshedTokens) {
    const accessMaxAge = refreshedTokens.expires_in > 0 ? refreshedTokens.expires_in : 3600;
    const refreshMaxAge = 60 * 60 * 24 * 30;
    response.cookies.set(
      COOKIE_NAMES.accessToken,
      refreshedTokens.access_token,
      getCookieOptions(accessMaxAge)
    );
    if (refreshedTokens.refresh_token) {
      response.cookies.set(
        COOKIE_NAMES.refreshToken,
        refreshedTokens.refresh_token,
        getCookieOptions(refreshMaxAge)
      );
    }
    if (refreshedTokens.username) {
      response.cookies.set(
        COOKIE_NAMES.username,
        refreshedTokens.username,
        getCookieOptions(refreshMaxAge)
      );
    }
    if (refreshedTokens.profile_pic) {
      response.cookies.set(
        COOKIE_NAMES.profilePic,
        refreshedTokens.profile_pic,
        getCookieOptions(refreshMaxAge)
      );
    }
  }

  return response;
}
