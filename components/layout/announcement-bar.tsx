import Link from "next/link";

/**
 * Optional top announcement strip. Off by default in the source design
 * (showAnnouncement=false); rendered here as a dismissible-free banner link.
 */
export function AnnouncementBar() {
  const enabled = false;
  if (!enabled) return null;

  return (
    <Link
      href="/contact"
      className="block cursor-pointer bg-brand px-5 py-[9px] text-center font-sans text-[13px] font-semibold text-white"
    >
      We&apos;re growing — Nextora is hiring engineers and designers.{" "}
      <span className="underline underline-offset-[3px]">Say hello →</span>
    </Link>
  );
}
