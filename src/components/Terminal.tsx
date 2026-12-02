"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import { completions, runCommand, welcomeLines, type TermLine } from "@/lib/terminal";

type Entry = { id: number; input?: string; lines: TermLine[] };

const PROMPT = "visitor@portfolio:~$";
const quickCommands = ["help"];

type Props = { open: boolean; onClose: () => void };

/**
 * Terminal overlay opened from the header. It stays mounted while closed so the
 * session history survives, and only the visibility is animated.
 */
export function TerminalOverlay({ open, onClose }: Props) {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, lines: welcomeLines }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const execute = useCallback((raw: string) => {
    const input = raw.trim();
    const result = runCommand(input);
    if (result.open) window.open(result.open, "_blank", "noopener,noreferrer");
    setEntries((prev) => (result.clear ? [] : [...prev, { id: nextId.current++, input, lines: result.lines }]));
    if (input) setHistory((h) => (h[h.length - 1] === input ? h : [...h, input]));
    setHistoryIndex(null);
    setValue("");
  }, []);

  // Keep the newest output in view.
  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, open]);

  // Open / close transition, scroll lock and focus handling.
  useGSAP(
    () => {
      const root = rootRef.current;
      const panel = panelRef.current;
      if (!root || !panel) return;
      const reduce = prefersReducedMotion();
      const html = document.documentElement;
      if (open) {
        html.classList.add("terminal-open");
        getLenis()?.stop();
        gsap.set(root, { pointerEvents: "auto" });
        gsap.to(root, { autoAlpha: 1, duration: reduce ? 0 : 0.35, ease: "power2.out" });
        gsap.fromTo(
          panel,
          { y: reduce ? 0 : 24, scale: reduce ? 1 : 0.985 },
          { y: 0, scale: 1, duration: reduce ? 0 : 0.6, ease: "expo.out" },
        );
        window.setTimeout(() => inputRef.current?.focus(), reduce ? 0 : 250);
      } else {
        html.classList.remove("terminal-open");
        if (!html.classList.contains("menu-open")) getLenis()?.start();
        gsap.to(root, {
          autoAlpha: 0,
          duration: reduce ? 0 : 0.25,
          ease: "power2.in",
          onComplete: () => gsap.set(root, { pointerEvents: "none" }),
        });
      }
    },
    { dependencies: [open], scope: rootRef },
  );

  // Escape closes; focus returns to the control that opened it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.querySelector<HTMLElement>("[data-terminal-trigger]")?.focus();
    };
  }, [open, onClose]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      execute(value);
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const word = value.trim();
      if (!word || word.includes(" ")) return;
      const matches = completions(word);
      if (matches.length === 1) setValue(matches[0] + " ");
      else if (matches.length > 1) {
        setEntries((prev) => [...prev, { id: nextId.current++, input: value, lines: [{ text: matches.join("  ") }] }]);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const idx = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(idx);
      setValue(history[idx]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const idx = historyIndex + 1;
      if (idx >= history.length) {
        setHistoryIndex(null);
        setValue("");
      } else {
        setHistoryIndex(idx);
        setValue(history[idx]);
      }
      return;
    }
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  const focusInput = () => {
    // Do not steal focus while the visitor is selecting output text.
    if (window.getSelection()?.isCollapsed !== false) inputRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      id="terminal"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio terminal"
      aria-hidden={!open}
      className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center p-0 opacity-0 md:p-6"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close terminal"
        onClick={onClose}
        className="absolute inset-0 bg-dark/40"
      />

      <div
        ref={panelRef}
        data-lenis-prevent=""
        className="terminal terminal--overlay relative flex h-full w-full flex-col md:h-[min(100svh-3rem,44rem)] md:w-[min(100vw-3rem,64rem)]"
        onClick={focusInput}
      >
        <div className="terminal-bar">
          <div className="flex items-baseline gap-4">
            <span className="t-ui fs-xs text-light/85">~/portfolio</span>
            <span className="t-eyebrow hidden text-light/50 sm:inline">visitor@portfolio</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-cursor="link"
            className="t-eyebrow -mr-2 px-2 py-1 text-light/70 transition-colors hover:text-light"
          >
            Close <span aria-hidden="true">esc</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-light/10 px-4 py-3 md:hidden" aria-label="Quick commands">
          {quickCommands.map((c) => (
            <button key={c} type="button" onClick={() => execute(c)} className="terminal-chip terminal-chip--dark">
              {c}
            </button>
          ))}
        </div>

        <div ref={outputRef} className="terminal-body" role="log" aria-live="polite" aria-relevant="additions">
          {entries.map((entry) => (
            <div key={entry.id} className="terminal-entry">
              {entry.input !== undefined ? (
                <p className="terminal-line">
                  <span className="terminal-prompt">{PROMPT}</span> {entry.input}
                </p>
              ) : null}
              {entry.lines.map((line, i) => (
                <Line key={i} line={line} />
              ))}
            </div>
          ))}

          <form
            className="terminal-line flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              execute(value);
            }}
          >
            <label htmlFor="terminal-input" className="terminal-prompt shrink-0">
              {PROMPT}
            </label>
            <input
              ref={inputRef}
              id="terminal-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              aria-label="Terminal command"
              placeholder="type a command"
              className="terminal-input"
              data-cursor="hidden"
              tabIndex={open ? 0 : -1}
            />
          </form>
        </div>
      </div>
    </div>
  );
}

function Line({ line }: { line: TermLine }) {
  if (line.text === "" && !line.href)
    return (
      <p className="terminal-line" aria-hidden="true">
        &nbsp;
      </p>
    );
  const cls = `terminal-line${line.tone ? ` terminal-${line.tone}` : ""}${line.art ? " hidden sm:block" : ""}`;
  if (line.href) {
    const external = /^https?:/.test(line.href) || line.href.endsWith(".pdf");
    return (
      <p className={cls}>
        <a
          href={line.href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          data-cursor="link"
          className="terminal-link"
        >
          {line.text}
        </a>
      </p>
    );
  }
  return <p className={cls}>{line.text}</p>;
}
