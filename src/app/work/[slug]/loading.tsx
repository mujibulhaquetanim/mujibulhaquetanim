import Link from "next/link";

// Needed because the page reads params. Without it, client navigation waits for the server.
export default function Loading() {
  return (
    <div aria-busy className="mx-auto min-h-[70vh] max-w-[1180px] px-5 pt-12 sm:px-8 lg:pt-20">
      <Link href="/work" className="link text-[0.9375rem] text-ink-2">
        All work
      </Link>
    </div>
  );
}
