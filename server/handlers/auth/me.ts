import type { VercelRequest, VercelResponse } from "@vercel/node";
import { config } from "dotenv";
import { createSupabaseServer } from "../../supabase.js";
import { AUTH_PROFILE_COLUMNS, toAuthUser } from "../../authUser.js";

if (process.env.NODE_ENV !== "production") {
  config({ path: ".env.local" });
}

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  response.setHeader("Cache-Control", "private, no-store");

  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");

    return response.status(405).json({
      message: "허용되지 않은 요청입니다.",
    });
  }

  try {
    const startedAt = performance.now();

    const supabase = createSupabaseServer(request, response);

    const clientReadyAt = performance.now();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    const authFinishedAt = performance.now();

    console.info("[LOCAL auth/me] 인증 처리 시간", {
      clientMs: Math.round(clientReadyAt - startedAt),
      authMs: Math.round(authFinishedAt - clientReadyAt),
    });

    if (authError) {
      if (
        authError.name === "AuthSessionMissingError" ||
        authError.status === 400 ||
        authError.status === 401 ||
        authError.status === 403
      ) {
        return response.status(401).json({
          user: null,
        });
      }

      return response.status(503).json({
        message: "로그인 상태를 확인하지 못했습니다.",
      });
    }

    if (!user) {
      return response.status(401).json({
        user: null,
      });
    }
    const includeTrips =
      new URL(request.url ?? "/", "http://localhost").searchParams.get("include") === "trips";
    let profileFinishedAt = authFinishedAt;
    let tripsFinishedAt = authFinishedAt;

    const profileRequest = supabase
      .from("profiles")
      .select(AUTH_PROFILE_COLUMNS)
      .eq("id", user.id)
      .maybeSingle()
      .then((result) => {
        profileFinishedAt = performance.now();
        return result;
      });

    const tripRequest = includeTrips
      ? (async () => {
          try {
            const { data, error } = await supabase.rpc("routy_my_trips");
            if (error) {
              console.error("Initial trip list error:", error.code);
              return undefined;
            }
            return Array.isArray(data) ? data : undefined;
          } catch (error) {
            console.error("Initial trip list request failed:", error);
            return undefined;
          } finally {
            tripsFinishedAt = performance.now();
          }
        })()
      : undefined;

    const [{ data: profile, error: profileError }, trips] = await Promise.all([
      profileRequest,
      tripRequest,
    ]);

    console.info("[auth/me] 프로필 처리 시간", {
      profileMs: Math.round(profileFinishedAt - authFinishedAt),
      totalMs: Math.round(profileFinishedAt - startedAt),
    });

    response.setHeader(
      "Server-Timing",
      [
        `client;dur=${(clientReadyAt - startedAt).toFixed(1)}`,
        `auth;dur=${(authFinishedAt - clientReadyAt).toFixed(1)}`,
        `profile;dur=${(profileFinishedAt - authFinishedAt).toFixed(1)}`,
        ...(includeTrips
          ? [`trips;dur=${(tripsFinishedAt - authFinishedAt).toFixed(1)}`]
          : []),
      ].join(", "),
    );
    if (profileError) {
      console.error("Profile lookup error:", profileError);

      return response.status(500).json({
        message: "회원 정보를 조회하지 못했습니다.",
      });
    }

    if (!profile) {
      return response.status(409).json({
        message:
          "회원 정보가 없습니다. 회원가입 데이터 저장 상태를 확인해주세요.",
      });
    }

    return response.status(200).json({
      user: toAuthUser(user, profile),
      ...(trips !== undefined ? { trips } : {}),
    });
  } catch (error) {
    console.error("Current user lookup error:", error);

    return response.status(500).json({
      message: "로그인 상태 확인 중 오류가 발생했습니다.",
    });
  }
}
