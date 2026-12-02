"use client";

import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";
import { scrollToHash } from "@/lib/scroll";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  external?: boolean;
  cursor?: string;
};

const sizes = {
  sm: "px-5 py-3 fs-xs",
  md: "px-7 py-4 fs-base",
  lg: "px-9 py-5 fs-base",
};

/** Rounded link with a fill that rises on hover. Magnetic on fine pointers. */
export function PillLink({ href, children, className = "", size = "md", external, cursor }: Props) {
  const isHash = href.startsWith("#");
  return (
    <Magnetic strength={0.25}>
      <a
        href={href}
        onClick={
          isHash
            ? (e) => {
                e.preventDefault();
                scrollToHash(href);
              }
            : undefined
        }
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        data-cursor={cursor ?? "link"}
        className={`pill t-ui inline-flex items-center gap-3 ${sizes[size]} ${className}`}
      >
        {children}
      </a>
    </Magnetic>
  );
}
