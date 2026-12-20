/**
 * Sends a form to the API. In the static HTML export (NEXT_PUBLIC_STATIC_EXPORT=1)
 * there is no server, so submissions are simulated after client-side validation.
 */
export async function postForm(url: string, data: unknown): Promise<{ ok: boolean; reference?: string; error?: string }> {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true, reference: `AX-DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}` };
  }
  const res =
    data instanceof FormData
      ? await fetch(url, { method: "POST", body: data })
      : await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const json = await res.json().catch(() => ({ ok: false, error: "Something went wrong." }));
  return res.ok ? json : { ok: false, error: json.error ?? "Something went wrong." };
}
