// Cloudflare Pages Function: /api/progress
// Binding required: KV namespace named MF_PROGRESS
async function hashKey(raw) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("mf-cf-v1:" + raw));
  return "u_" + [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
}

function getToken(request) {
  const auth = request.headers.get("Authorization") || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  return m ? m[1].trim() : "";
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function onRequestGet({ request, env }) {
  if (!env.MF_PROGRESS) return json({ error: "Chưa gắn KV binding MF_PROGRESS trong Cloudflare Pages." }, 500);
  const tok = getToken(request);
  if (tok.length < 6) return json({ error: "Thiếu mã đồng bộ hợp lệ." }, 401);
  const key = await hashKey(tok);
  const raw = await env.MF_PROGRESS.get(key);
  if (!raw) return json({ state: null, updatedAt: null });
  return new Response(raw, { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}

export async function onRequestPost({ request, env }) {
  if (!env.MF_PROGRESS) return json({ error: "Chưa gắn KV binding MF_PROGRESS trong Cloudflare Pages." }, 500);
  const tok = getToken(request);
  if (tok.length < 6) return json({ error: "Thiếu mã đồng bộ hợp lệ." }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: "JSON không hợp lệ." }, 400); }
  if (!body || typeof body !== "object" || !body.state || typeof body.state !== "object") {
    return json({ error: "Thiếu dữ liệu state." }, 400);
  }
  const key = await hashKey(tok);
  const payload = JSON.stringify({ state: body.state, updatedAt: new Date().toISOString() });
  await env.MF_PROGRESS.put(key, payload);
  return json({ ok: true, updatedAt: new Date().toISOString() });
}
