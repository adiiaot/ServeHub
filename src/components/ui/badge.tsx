import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none transition-colors",
  {
    variants: {
      variant: {
        neutral: "border-line bg-white text-[#222222]",
        positive: "border-[#b9e5bd] bg-[#eaf7ea] text-[#008a05]",
        warning: "border-[#ffd98a] bg-[#fff8e6] text-[#7a4b00]",
        danger: "border-[#f5c6c0] bg-[#fdecea] text-[#c13515]",
        info: "border-[#bfe0e2] bg-[#eef7f8] text-[#00666b]",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

/** Compact status or taxonomy label with semantic tone variants. */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ className, variant }))} {...props} />;
}

export { badgeVariants };
