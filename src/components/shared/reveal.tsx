import type { CSSProperties, ReactNode } from "react";

type RevealProps = Readonly<{
  children: ReactNode;
  className?: string;
  delay?: number;
}>;

/**
 * Marks a block for the client-side scroll reveal. Content stays visible in the
 * server output; the animation is added only after hydration, so a slow bundle
 * never leaves the page blank.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const style = delay > 0
    ? ({ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties)
    : undefined;

  return (
    <div className={className} data-reveal="true" style={style}>
      {children}
    </div>
  );
}
