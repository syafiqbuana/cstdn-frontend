import Image from "next/image";
import { MeetMemberButton } from "../components/MeetMemberButton";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col items-start justify-center">
      {/* BACKGROUND IMAGE — full-bleed: negative margins cancel <main>'s px-10 */}
      <div className="pointer-events-none absolute inset-0 -mx-5 flex items-center justify-center sm:-mx-10">
        <div className="relative h-full w-full">
          <Image
            src="/main_rev.jpg"
            alt=""
            fill
            preload
            className="object-cover sm:object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-start text-left">
        <h1 className="text-3xl font-bold text-white sm:text-6xl lg:text-5xl">
          Lorem ipsum dolor sit amet .
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Journey of 10 girls and 26 boys in Software and Game Development,
          dedication, and the relentless pursuit of excellence.
        </p>
        <MeetMemberButton />
      </div>
    </section>
  );
}
