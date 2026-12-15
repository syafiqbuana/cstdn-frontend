import Hero from "@/sections/Hero";
import Member from "@/sections/Member";

export default function Home() {
  return (
    <main className="min-h-svh flex flex-col gap-3 bg-black px-5 text-white sm:px-10">
      <Hero />
      <Member/>
    </main>
  );
}
