import { revalidateTag } from "next/cache";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const secret = body?.secret ?? request.headers.get("x-revalidate-secret");

  if (!secret || secret !== process.env.REVALIDATE_SECRET) {
    return Response.json({ revalidated: false, error: "invalid secret" }, { status: 401 });
  }

  revalidateTag("members", { expire: 0 });
  return Response.json({ revalidated: true, now: Date.now() });
}
