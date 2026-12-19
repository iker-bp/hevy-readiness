import { cookies } from "next/headers";
import type { HevyWorkout, UserSession } from "./types";

export const HEVY_API_BASE = "https://api.hevyapp.com";
export const HEVY_OAUTH_AUTHORIZE = "https://hevy.com/oauth/authorize";
export const HEVY_TOKEN_URL = "https://hevy.com/api/token";

export const COOKIE_NAMES = {
  accessToken: "hevy_access_token",
  refreshToken: "hevy_refresh_token",
  userId: "hevy_user_id",
  username: "hevy_username",
  profilePic: "hevy_profile_pic",
  oauthState: "hevy_oauth_state",
} as const;

export function getCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export interface HevyTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  user_id?: string;
  username?: string;
  profile_pic?: string;
}

export async function getSession(): Promise<UserSession | null> {
  const store = await cookies();
  const accessToken = store.get(COOKIE_NAMES.accessToken)?.value;
  const userId = store.get(COOKIE_NAMES.userId)?.value;
  const username = store.get(COOKIE_NAMES.username)?.value;
  if (!accessToken || !username) {
    return null;
  }
  return {
    userId: userId ?? "",
    username,
    profilePic: store.get(COOKIE_NAMES.profilePic)?.value ?? null,
  };
}

export async function refreshAccessToken(refreshToken: string): Promise<HevyTokenResponse | null> {
  const clientId = process.env.HEVY_CLIENT_ID?.trim();
  const clientSecret = process.env.HEVY_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) return null;

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret,
  });

  const res = await fetch(HEVY_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => "");
    console.error(`[Hevy OAuth] refresh_token failed: HTTP ${res.status} — ${errorText}`);
    return null;
  }
  return (await res.json()) as HevyTokenResponse;
}

export async function fetchHevyWorkouts(
  accessToken: string,
  days: 7 | 14
): Promise<{ ok: true; workouts: HevyWorkout[] } | { ok: false; status: number; message: string }> {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const workouts: HevyWorkout[] = [];
  let page = 1;
  const maxPages = 5;

  while (page <= maxPages) {
    const res = await fetch(`${HEVY_API_BASE}/v1/workouts?page=${page}&pageSize=10`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        message: res.status === 401 ? "Sesión expirada" : "Error al obtener entrenamientos de Hevy",
      };
    }

    const data = (await res.json()) as {
      page?: number;
      page_count?: number;
      workouts?: HevyWorkout[];
    };

    const batch = data.workouts ?? [];
    if (batch.length === 0) break;

    workouts.push(...batch);

    const oldestInBatch = batch[batch.length - 1];
    const oldestTime = Date.parse(oldestInBatch.start_time);
    if (!Number.isNaN(oldestTime) && oldestTime < cutoff) {
      break;
    }

    if (data.page_count && page >= data.page_count) {
      break;
    }
    page += 1;
  }

  return { ok: true, workouts };
}
