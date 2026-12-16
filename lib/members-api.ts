import { cacheLife, cacheTag } from "next/cache";
import { PLACEHOLDER_IMAGE, type Member } from "@/lib/members";

type ApiMember = {
  id: number;
  fullname: string;
  instagram_username: string | null;
  github_username: string | null;
  order: number;
  image_url: string | null;
  background_image_url: string | null;
  motto: string | null;
};

type MembersPage = {
  data: ApiMember[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

const API_BASE_URL = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

function toMember(api: ApiMember): Member {
  return {
    id: api.id,
    name: api.fullname,
    instagram: api.instagram_username ?? "",
    github: api.github_username ?? "",
    quote: api.motto ?? "",
    image: api.image_url ?? PLACEHOLDER_IMAGE,
    backgroundImage: api.background_image_url ?? "",
  };
}

async function fetchMembersPage(page: number): Promise<MembersPage> {
  const res = await fetch(`${API_BASE_URL}/api/members?page=${page}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch members page ${page}: ${res.status}`);
  }
  return res.json();
}

async function fetchMembersCached(): Promise<Member[]> {
  "use cache";
  cacheLife({
    stale: 60 * 5,
    revalidate: 60 * 5,
    expire: 60 * 30,
  });
  cacheTag("members");

  const first = await fetchMembersPage(1);
  const rest = await Promise.all(
    Array.from(
      { length: first.meta.last_page - 1 },
      (_, i) => fetchMembersPage(i + 2)
    )
  );

  return [first, ...rest]
    .flatMap((page) => page.data)
    .sort((a, b) => a.order - b.order)
    .map(toMember);
}

export async function getMembers(): Promise<Member[]> {
  try {
    return await fetchMembersCached();
  } catch (error) {
    console.error("getMembers failed:", error);
    return [];
  }
}