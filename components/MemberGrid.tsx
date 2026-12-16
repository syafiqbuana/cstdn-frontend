"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon, InstagramIcon } from "@hugeicons/core-free-icons";
import { PLACEHOLDER_IMAGE, type Member } from "@/lib/members";

const GROUP_SIZE = 9;

function isGif(src: string): boolean {
  try {
    return new URL(src).pathname.toLowerCase().endsWith(".gif");
  } catch {
    return false;
  }
}

function MemberCard({ member }: { member: Member }) {
  return (
    <article className="relative flex h-full w-full min-w-0  items-start gap-3.5 p-2.5">
      {/* Background landscape (desktop-only) hanya jika ada; kosongkan bila null */}
      {member.backgroundImage && (
        <>
          <Image
            src={member.backgroundImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            unoptimized={isGif(member.backgroundImage)}
            aria-hidden="true"
            className="hidden object-cover opacity-70 lg:block rounded-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-gradient-to-r rounded-2xl from-zinc-950/85 via-zinc-950/70 to-zinc-950/85 lg:block"
          />
        </>
      )}

      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800 ring-1 ring-white/5 sm:h-20 sm:w-20">
        <Image
          src={member.image || PLACEHOLDER_IMAGE}
          alt={member.name}
          fill
          sizes="(min-width: 640px) 80px, 64px"
          className="object-cover"
        />
      </div>

      {/* Tinggi kontainer teks disamakan dengan foto (h-16 / sm:h-20) dan didistribusikan dari atas ke bawah */}
      <div className="relative flex min-h-16 min-w-0 flex-1 flex-col justify-between overflow-hidden sm:min-h-20">
        <div>
          <h3 className="truncate text-sm font-semibold leading-none text-zinc-100 sm:text-[15px]">
            {member.name}
          </h3>
          {(member.instagram || member.github) && (
            <p className="mt-1 flex items-center gap-3 text-xs leading-none text-zinc-400">
              {member.instagram && (
                <a
                  href={
                    member.instagram.startsWith("http")
                      ? member.instagram
                      : `https://instagram.com/${member.instagram.replace(/^@/, "")}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-1 underline"
                >
                  <HugeiconsIcon
                    icon={InstagramIcon}
                    size={12}
                    strokeWidth={1.8}
                    className="h-3 w-3 shrink-0 text-zinc-500"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 truncate">{member.instagram}</span>
                </a>
              )}

              {member.github && (
                <a
                  href={
                    member.github.startsWith("http")
                      ? member.github
                      : `https://github.com/${member.github.replace(/^@/, "")}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-w-0 items-center gap-1 underline"
                >
                  <HugeiconsIcon
                    icon={GithubIcon}
                    size={12}
                    strokeWidth={1.8} 
                    className="h-3 w-3 shrink-0 text-zinc-500"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 truncate">{member.github}</span>
                </a>
              )}
            </p>
          )}
        </div>

        <p className="mt-1.5 line-clamp-2 break-words text-xs leading-snug text-zinc-400/90">
          “{member.quote}”
        </p>
      </div>
    </article>
  );
}

export default function MemberGrid({ members }: { members: Member[] }) {
  const [group, setGroup] = useState(0);

  if (members.length === 0) return null;

  const groupCount = Math.ceil(members.length / GROUP_SIZE);
  const visible = members.slice(
    group * GROUP_SIZE,
    group * GROUP_SIZE + GROUP_SIZE,
  );
  const emptySlots = GROUP_SIZE - visible.length;

  const goTo = (next: number) =>
    setGroup(((next % groupCount) + groupCount) % groupCount);

  return (
    <div className="mt-6 w-full min-w-0 self-stretch">
      <div
        key={group}
        className="grid w-full animate-fade-up grid-cols-1 auto-rows-fr gap-3.5 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]"
      >
        {visible.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}

        {/* Placeholder agar tinggi grid tetap 3x3 di halaman terakhir */}
        {Array.from({ length: emptySlots }).map((_, idx) => (
          <div
            key={`empty-${idx}`}
            aria-hidden="true"
            className="invisible hidden h-full w-full min-w-0 rounded-xl border border-transparent p-3.5 lg:block"
          >
            <div className="h-20 w-20" />
          </div>
        ))}
      </div>

      {/* Pagination kecil di pojok kanan bawah */}
      <div className="mt-3 flex items-center justify-end gap-2">
        <span
          className="mr-1 text-xs tabular-nums text-zinc-500"
          aria-live="polite"
        >
          {String(group + 1).padStart(2, "0")}
          <span className="mx-1 text-zinc-700">/</span>
          {String(groupCount).padStart(2, "0")}
        </span>

        <button
          type="button"
          aria-label="Previous members"
          onClick={() => goTo(group - 1)}
          className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-1 text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200 active:scale-95"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          aria-label="Next members"
          onClick={() => goTo(group + 1)}
          className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-1 text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200 active:scale-95"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
