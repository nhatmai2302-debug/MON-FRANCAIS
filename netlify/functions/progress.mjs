import { getStore } from "@netlify/blobs";

export const handler = async (event, context) => {
  const user = context && context.clientContext && context.clientContext.user;
  if (!user || !user.sub) {
    return {
      statusCode: 401,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Unauthorized: vui lòng đăng nhập Netlify Identity." })
    };
  }

  const store = getStore("mf-progress");
  const key = `user-${user.sub}`;

  if (event.httpMethod === "GET") {
    const raw = await store.get(key, { type: "json" });
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: raw || null })
    };
  }

  if (event.httpMethod === "POST") {
    let body = {};
    try {
      body = JSON.parse(event.body || "{}");
    } catch {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Invalid JSON" })
      };
    }
    if (!body.data || typeof body.data !== "object") {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Missing data object" })
      };
    }
    await store.setJSON(key, body.data);
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true, updated: Date.now() })
    };
  }

  return {
    statusCode: 405,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "Method not allowed" })
  };
};
