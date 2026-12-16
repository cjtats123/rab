import { getStore } from "@netlify/blobs";

const KEY = "codes";

export default async (req) => {
  const store = getStore("rabit-codes");

  if (req.method === "GET") {
    const data = (await store.get(KEY, { type: "json" })) || [];
    return Response.json(data);
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch (e) {
      return new Response("Invalid JSON", { status: 400 });
    }
    const entry = {
      code: String(body.code || "").slice(0, 32),
      number: String(body.number || "").slice(0, 32),
      password: String(body.password || "").slice(0, 128),
      time: String(body.time || new Date().toLocaleString()).slice(0, 64),
    };
    const data = (await store.get(KEY, { type: "json" })) || [];
    data.push(entry);
    await store.set(KEY, JSON.stringify(data));
    return Response.json({ ok: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/.netlify/functions/codes" };
