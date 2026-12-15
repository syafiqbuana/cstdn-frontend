import MemberGrid from "@/components/MemberGrid";
import MemberCarousel from "@/components/MemberCarousel";
import type { Member } from "@/lib/members";

export default function MembersView({ members }: { members: Member[] }) {
  return (
    <>
      {/* Desktop / tablet: 2x2 grid of horizontal cards, paged in groups of 4 */}
      <div className="hidden sm:block">
        <MemberGrid members={members} />
      </div>

      {/* Mobile: single-member carousel with text below */}
      <div className="sm:hidden">
        <MemberCarousel members={members} />
      </div>
    </>
  );
}
