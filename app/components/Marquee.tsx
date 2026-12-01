import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  trackClassName?: string;
  itemClassName?: string;
  separator?: ReactNode;
};

export function Marquee({
  items,
  duration = 30,
  reverse = false,
  className = "",
  trackClassName = "",
  itemClassName = "",
  separator = "✳",
}: MarqueeProps) {
  const group = (hidden: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((item, index) => (
        <span
          key={index}
          className={`flex shrink-0 items-center ${itemClassName}`}
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="mx-5 select-none opacity-40 sm:mx-8"
          >
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""} ${trackClassName}`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
