import MembersView from "@/components/MembersView";
import { getMembers } from "@/lib/members-api";

export default async function Member() {
  const members = await getMembers();

  return (
    <section id="members" className="flex min-h-svh w-full flex-col gap-2 overflow-x-hidden bg-black px-4 py-10 text-white">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-2xl font-bold">List Of Members</h2>
        <p className="mt-1 text-zinc-400">Discover the talented individuals who make our student union special.</p>
        <MembersView members={members} />
      </div>
    </section>
  );
}
