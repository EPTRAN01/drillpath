import { requireIdentity } from "../../../../cursor/identity";
import { sql } from "@/lib/db";
import type { AppState } from "@/lib/types";

type StateRow = {
  state: AppState;
  updated_at: string;
};

function noStore(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "cache-control": "private, no-store" },
  });
}

export async function GET(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (identity.kind === "key") {
    return noStore({ error: "person_only" }, 403);
  }

  const stage = identity.stage === "preview" ? "preview" : "production";
  const rows = await sql<StateRow>(
    `select state, updated_at::text as updated_at
     from user_state
     where owner_sub = $1 and stage = $2`,
    [identity.sub, stage],
  );

  if (rows.length === 0) {
    return noStore({ state: null, updatedAt: null });
  }

  return noStore({
    state: rows[0].state,
    updatedAt: rows[0].updated_at,
  });
}

export async function PUT(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (identity.kind === "key") {
    return noStore({ error: "person_only" }, 403);
  }

  let body: { state?: AppState };
  try {
    body = (await request.json()) as { state?: AppState };
  } catch {
    return noStore({ error: "invalid_json" }, 400);
  }

  if (!body.state || typeof body.state !== "object") {
    return noStore({ error: "missing_state" }, 400);
  }

  const stage = identity.stage === "preview" ? "preview" : "production";
  const rows = await sql<StateRow>(
    `insert into user_state (owner_sub, stage, state, updated_at)
     values ($1, $2, $3::jsonb, now())
     on conflict (owner_sub, stage) do update
       set state = excluded.state,
           updated_at = now()
     returning state, updated_at::text as updated_at`,
    [identity.sub, stage, JSON.stringify(body.state)],
  );

  return noStore({
    ok: true,
    updatedAt: rows[0]?.updated_at ?? new Date().toISOString(),
  });
}
