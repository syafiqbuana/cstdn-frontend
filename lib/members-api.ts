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

export async function getMembers(): Promise<Member[]> {
  "use cache";
  // Refresh di latar belakang setelah 5 menit, simpan hingga 1 jam jika belum ada request baru.
  cacheLife({
    revalidate: 60 * 5, // 5 menit (300 detik)
    expire: 60 * 60, // 1 jam (3600 detik)
  });
  cacheTag("members");

  try {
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
  } catch (error) {
    console.error("getMembers failed:", error);
    return [];
  }
}