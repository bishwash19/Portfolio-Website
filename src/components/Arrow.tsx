type Props = { className?: string; direction?: "up-right" | "right" | "down" };

const rotation = { "up-right": "rotate-0", right: "rotate-45", down: "rotate-[135deg]" };

export function Arrow({ className = "", direction = "up-right" }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-[1em] w-[1em] ${rotation[direction]} ${className}`}
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
