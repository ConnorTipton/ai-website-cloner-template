import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * "Découvrir" CTA — the original NV Gallery uses a frosted translucent pill
 * (button--frost-black): bg rgba(0,0,0,0.2), 6px radius, 9/12px padding,
 * 15px/500 white label, no underline. Shared across the hero + editorial sections.
 *
 * variant="frost" (default) = white text on a dark frosted fill (over imagery).
 * variant="light" = dark text on a light translucent fill (on the grey iconics card).
 */
export function DiscoverButton({
  href = "#",
  label = "Découvrir",
  variant = "frost",
  className,
}: {
  href?: string;
  label?: string;
  variant?: "frost" | "light";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-md border border-transparent px-3 py-[9px] text-[15px] font-medium leading-[18px] transition",
        variant === "frost"
          ? "bg-black/20 text-white hover:bg-black/30"
          : "bg-black/[0.06] text-black hover:bg-black/10",
        className,
      )}
    >
      {label}
    </Link>
  );
}
