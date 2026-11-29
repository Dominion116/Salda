import Image from "next/image";
import { cx } from "@/lib/cx";

/**
 * The Salda brand lockup: the S mark next to "Salda" set in the site's UI font.
 * Source: public/brand/salda-mark.png (512 x 512, transparent), drawn 24 to 28px tall.
 */
export function SaldaLogo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cx("inline-flex h-6 items-center gap-2 text-ink-strong", className)}>
      <Image
        src="/brand/salda-mark.png"
        alt=""
        width={512}
        height={512}
        priority={priority}
        unoptimized
        className="h-full w-auto shrink-0"
      />
      <span className="text-[1.125rem] font-semibold leading-none tracking-[-0.03em]">Salda</span>
    </span>
  );
}
