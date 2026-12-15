"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon, InstagramIcon } from "@hugeicons/core-free-icons";
import Carousel from "@/components/Carousel";
import { PLACEHOLDER_IMAGE, type Member } from "@/lib/members";

const emptySubscribe = () => () => {};

export default function MemberCarousel({ members }: { members: Member[] }) {
  const [active, setActive] = useState(0);
  const [carouselWidth, setCarouselWidth] = useState<number>(300);
  const containerRef = useRef<HTMLDivElement>(null);

  // Cara resmi React 19 mengecek client mount tanpa setState di dalam useEffect
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const nextWidth = Math.min(Math.floor(entry.contentRect.width), 320);
      if (nextWidth > 0) {
        setCarouselWidth((prev) => (prev !== nextWidth ? nextWidth : prev));
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = members[active] ?? members[0];

  const items = members.map((member) => ({
    id: member.id,
    image: member.image || PLACEHOLDER_IMAGE,
    alt: member.name,
  }));

  if (!current) return null;

  return (
    <div className="flex w-full max-w-4xl flex-col items-center mt-4 gap-6 sm:flex-row sm:items-center sm:gap-10">
      <div
        ref={containerRef}
        className="min-h-93 w-full max-w-[320px] shrink-0 sm:w-[320px] sm:max-w-none"
      >
        {isMounted && (
          <Carousel
            items={items}
            baseWidth={carouselWidth}
            aspectRatio={1}
            gap={8}
            radius={16}
            frame={false}
            indicator="counter"
            arrows
            loop
            autoplay
            autoplayDelay={4000}
            theme="dark"
            onChange={setActive}
          />
        )}
      </div>

      <div
        key={current.id}
        className="animate-fade-up flex w-full flex-col items-center text-center sm:flex-1 sm:items-start sm:border-l sm:border-zinc-800 sm:pl-10 sm:text-left"
      >
        <span
          className="mb-3 block h-1 w-10 rounded-full bg-white/80"
          aria-hidden="true"
        />
        <h3 className="text-2xl font-bold leading-snug">{current.name}</h3>
        {current.instagram && (
          <p className="mt-1.5 flex items-center gap-1 text-sm text-zinc-400">
            <HugeiconsIcon
              icon={InstagramIcon}
              size={16}
              strokeWidth={1.8}
              className="h-4 w-4"
              aria-hidden="true"
            />
            {current.instagram}
          </p>
        )}

        {current.github && (
          <p className="mt-1.5 flex items-center gap-1 text-sm text-zinc-400">
            <HugeiconsIcon
              icon={GithubIcon}
              size={16}
              strokeWidth={1.8}
              className="h-4 w-4"
              aria-hidden="true"
            />
            {current.github}
          </p>
        )}
        <p className="mt-4 max-w-md text-lg italic leading-relaxed text-zinc-300">
          &ldquo;{current.quote.trim()}&rdquo;
        </p>
      </div>
    </div>
  );
}