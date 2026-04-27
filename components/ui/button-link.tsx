"use client";

import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonLinkVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-[0.01em] transition duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--token-color-focus-default)] active:scale-[0.985]",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--token-color-surface-light)] text-[var(--token-color-text-inverse)] shadow-[0_18px_44px_-24px_rgba(244,241,236,0.58)] hover:-translate-y-0.5 hover:bg-white",
        secondary:
          "border border-white/12 bg-white/[0.06] text-[var(--token-color-text-default)] backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.1]",
        ghost:
          "border border-transparent bg-transparent text-[var(--token-color-text-muted)] hover:-translate-y-0.5 hover:text-[var(--token-color-text-default)]",
        inverse:
          "border border-black/10 bg-[var(--token-color-text-inverse)] text-[var(--token-color-surface-light)] shadow-[0_16px_38px_-24px_rgba(17,17,19,0.45)] hover:-translate-y-0.5 hover:bg-black/90",
        soft:
          "border border-black/10 bg-black/[0.04] text-[var(--token-color-text-inverse)] backdrop-blur-xl hover:-translate-y-0.5 hover:bg-black/[0.08]",
      },
      size: {
        default: "min-h-11",
        compact: "min-h-10 px-4 py-2.5 text-xs uppercase tracking-[0.16em]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonLinkVariants>;

export default function ButtonLink({
  className,
  variant,
  size,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cn(buttonLinkVariants({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}
