const POST = async ({ request }) => {
  const form = await request.formData();
  const raw = form.get("nickname")?.toString() ?? "";
  console.log("[nickname] raw received:", JSON.stringify(raw));
  const trimmed = raw.trim();
  const cleaned = trimmed.replace(/[^a-zA-Z0-9_\-]/g, "");
  console.log("[nickname] cleaned:", JSON.stringify(cleaned), "length:", cleaned.length);
  if (cleaned.length < 2 || cleaned.length > 24) {
    console.log("[nickname] REJECTED - length", cleaned.length);
    return new Response("Invalid nickname", { status: 400 });
  }
  return new Response(null, {
    status: 200,
    headers: {
      "Set-Cookie": `nickname=${encodeURIComponent(cleaned)}; Path=/; HttpOnly; Max-Age=86400`
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
