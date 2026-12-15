import MemberGrid from "@/components/MemberGrid";
import MemberCarousel from "@/components/MemberCarousel";
import type { Member } from "@/lib/members";

export default function MembersView({ members }: { members: Member[] }) {
  return (
    <>
      <div className="hidden sm:block">
        <MemberGrid members={members} />
      </div>

      <div className="sm:hidden">
        <MemberCarousel members={members} />
      </div>
    </>
  );
}
