"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { useIntro } from "@/components/providers/IntroProvider";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Delay before the reveal starts, in seconds. */
  delay?: number;
  /** Wait for the preloader to finish before revealing (hero content). */
  waitForIntro?: boolean;
  /** Reveal immediately when ready instead of on scroll. */
  immediate?: boolean;
  stagger?: number;
  id?: string;
};

/**
 * Splits text into lines and slides each line up out of a mask.
 * Re-splits on resize so line breaks stay correct at every width.
 */
export function TextReveal({
  children,
  as: Tag = "p",
  className,
  delay = 0,
  waitForIntro = false,
  immediate = false,
  stagger = 0.08,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const { done } = useIntro();
  const ready = !waitForIntro || done;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !ready) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      let split: SplitText | undefined;
      let cancelled = false;

      document.fonts.ready.then(() => {
        if (cancelled) return;
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          tag: "span",
          linesClass: "split-inner",
          autoSplit: true,
          onSplit: (self) => {
            gsap.set(el, { autoAlpha: 1 });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.3,
              delay,
              stagger,
              ease: "expo.out",
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
      });

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
