import Image from "next/image";

export default function Loading() {
  return (
    <div className="route-loading" role="status" aria-label="Loading EndoFem">
      <Image
        src="/assets/endofem-hero.webp"
        alt=""
        width={1024}
        height={1024}
        sizes="min(420px, 62vw)"
        priority
      />
      <span className="sr-only">Loading EndoFem</span>
    </div>
  );
}
