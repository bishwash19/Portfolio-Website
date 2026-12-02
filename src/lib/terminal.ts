import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories, allSkills } from "@/data/skills";
import { leadership } from "@/data/leadership";
import { education } from "@/data/education";
import { achievements } from "@/data/achievements";

/** One line of terminal output. `art` lines are decorative and hidden on narrow screens. */
export type TermLine = {
  text: string;
  href?: string;
  tone?: "muted" | "accent" | "heading";
  art?: boolean;
};

export type CommandResult = {
  lines: TermLine[];
  clear?: boolean;
  /** URL to open in a new tab as a side effect (user initiated). */
  open?: string;
};

type Command = {
  name: string;
  description: string;
  hidden?: boolean;
  run: (args: string[]) => CommandResult;
};

const blank: TermLine = { text: "" };
const heading = (text: string): TermLine => ({ text, tone: "heading" });
const muted = (text: string): TermLine => ({ text, tone: "muted" });
const link = (text: string, href: string): TermLine => ({ text, href, tone: "accent" });

const current = leadership.find((r) => r.current);
const primaryStack = ["JavaScript", "React", "Node.js", "Express.js", "MySQL", "Python", "TensorFlow", "PyTorch", "Git"];

const commandList: Command[] = [
  {
    name: "help",
    description: "list every command",
    run: () => [],
  } as unknown as Command,
  {
    name: "whoami",
    description: "who I am",
    run: () => ({
      lines: [
        heading(profile.name),
        { text: profile.role },
        { text: "Nepal Engineering College · 2023 batch" },
        blank,
        { text: `${current?.role ?? "Member"}, ${current?.organization ?? "IEEE nec Student Branch"}` },
        blank,
        muted(profile.hero.support),
      ],
    }),
  },
  {
    name: "about",
    description: "a little more about me",
    run: () => ({
      lines: [
        { text: profile.about.statement },
        blank,
        ...profile.about.paragraphs.map((p) => ({ text: p })),
      ],
    }),
  },
  {
    name: "education",
    description: "academic background",
    run: () => ({
      lines: [
        heading("EDUCATION"),
        ...education.flatMap((e) => [
          blank,
          { text: e.degree },
          { text: e.institution },
          muted(`${e.period} · ${e.status}${e.detail ? ` · ${e.detail}` : ""}`),
        ]),
      ],
    }),
  },
  {
    name: "experience",
    description: "what I have worked on",
    run: () => ({
      lines: [
        heading("EXPERIENCE"),
        blank,
        muted("No formal job or internship yet. What is on my plate right now:"),
        ...projects
          .filter((p) => p.status.toLowerCase().includes("ongoing"))
          .flatMap((p) => [blank, { text: p.title }, muted(`${p.role} · ${p.status}`), { text: p.summary }]),
        ...(current
          ? [blank, { text: `${current.role}, ${current.organization}` }, muted(`${current.institution} · ${current.period}`)]
          : []),
      ],
    }),
  },
  {
    name: "leadership",
    description: "leadership roles",
    run: () => ({
      lines: [
        heading("LEADERSHIP"),
        ...leadership.flatMap((r) => [
          blank,
          { text: `${r.role} — ${r.organization}` },
          muted(`${r.institution} · ${r.period}`),
          ...r.points.map((p) => ({ text: `- ${p}` })),
        ]),
      ],
    }),
  },
  {
    name: "ieee",
    description: "my IEEE nec Student Branch role",
    run: () => ({
      lines: [
        heading("IEEE nec STUDENT BRANCH"),
        blank,
        muted("ROLE"),
        { text: current?.role ?? "" },
        blank,
        muted("STATUS"),
        { text: current?.period ?? "" },
        blank,
        ...(current?.points.map((p) => ({ text: `- ${p}` })) ?? []),
        blank,
        muted("Previously: WebMaster of the same branch."),
      ],
    }),
  },
  {
    name: "projects",
    description: "things I have built",
    run: () => ({
      lines: [
        heading("PROJECTS"),
        ...projects.flatMap((p) => [
          blank,
          p.href ? link(`${p.index}  ${p.title}`, p.href) : { text: `${p.index}  ${p.title}` },
          { text: `    ${p.summary}` },
          muted(`    Stack: ${p.technologies.join(", ")}`),
          muted(`    ${p.status}`),
        ]),
      ],
    }),
  },
  {
    name: "skills",
    description: "technologies, grouped",
    run: () => ({
      lines: skillCategories.flatMap((c, i) => [
        ...(i ? [blank] : []),
        heading(c.label.toUpperCase()),
        ...c.items.map((s) => ({ text: s.name })),
      ]),
    }),
  },
  {
    name: "stack",
    description: "the short version of skills",
    run: () => ({
      lines: primaryStack.filter((n) => allSkills.some((s) => s.name === n)).map((n) => ({ text: `> ${n}` })),
    }),
  },
  {
    name: "contact",
    description: "how to reach me",
    run: () => ({
      lines: [
        muted("EMAIL"),
        link(profile.email, `mailto:${profile.email}`),
        blank,
        muted("LOCATION"),
        { text: `${profile.location} (${profile.timezone})` },
      ],
    }),
  },
  {
    name: "socials",
    description: "find me online",
    run: () => ({
      lines: profile.socials.flatMap((s, i) => [
        ...(i ? [blank] : []),
        muted(s.label.toUpperCase()),
        link(s.href.replace(/^https?:\/\//, ""), s.href),
      ]),
    }),
  },
  {
    name: "resume",
    description: "open my CV",
    run: () => ({
      lines: [heading("RESUME"), blank, { text: "Opening the CV in a new tab." }, link("[ view CV ]", profile.cvPath)],
      open: profile.cvPath,
    }),
  },
  {
    name: "awards",
    description: "awards and certificates",
    run: () => ({
      lines: achievements.flatMap((a, i) => [
        ...(i ? [blank] : []),
        muted(a.kind.toUpperCase()),
        { text: a.title + (a.by ? ` — ${a.by}` : "") },
        ...(a.description ? [{ text: a.description }] : []),
      ]),
    }),
  },
  {
    name: "neofetch",
    description: "portfolio system information",
    run: () => {
      const art = [
        "        /\\        ",
        "       /  \\   /\\  ",
        "      /    \\ /  \\ ",
        "     /      V    \\",
        "    /   /\\        \\",
        "   /___/  \\________\\",
      ];
      const info: [string, string][] = [
        ["NAME", profile.name],
        ["ROLE", profile.role],
        ["EDUCATION", "Nepal Engineering College"],
        ["BATCH", "2023"],
        ["ORG", `${current?.organization ?? ""} · ${current?.role ?? ""}`],
        ["LOCATION", profile.location],
        ["LANGUAGES", profile.languages.map((l) => l.name).join(", ")],
        ["STACK", primaryStack.filter((n) => allSkills.some((s) => s.name === n)).join(", ")],
        ["SHELL", "portfolio-sh"],
      ];
      return {
        lines: [
          ...art.map((a) => ({ text: a, art: true, tone: "accent" as const })),
          blank,
          ...info.map(([k, v]) => ({ text: `${k.padEnd(11)}${v}` })),
        ],
      };
    },
  },
  {
    name: "date",
    description: "current date",
    run: () => ({ lines: [{ text: new Date().toString() }] }),
  },
  {
    name: "clear",
    description: "clear the terminal",
    run: () => ({ lines: [], clear: true }),
  },
  {
    name: "ls",
    hidden: true,
    description: "",
    run: () => ({
      lines: [{ text: "about  education  experience  leadership  projects  skills  awards  contact" }],
    }),
  },
  {
    name: "pwd",
    hidden: true,
    description: "",
    run: () => ({ lines: [{ text: "/home/visitor/portfolio" }] }),
  },
  {
    name: "echo",
    hidden: true,
    description: "",
    run: (args) => ({ lines: [{ text: args.join(" ") }] }),
  },
  {
    name: "sudo",
    hidden: true,
    description: "",
    run: () => ({ lines: [muted("visitor is not in the sudoers file. This incident will be reported.")] }),
  },
  {
    name: "coffee",
    hidden: true,
    description: "",
    run: () => ({ lines: [muted("> brewing..."), { text: "Chiya, actually. Milk tea is the default here." }] }),
  },
  {
    name: "namaste",
    hidden: true,
    description: "",
    run: () => ({ lines: [{ text: "नमस्ते 🙏" }] }),
  },
  {
    name: "hello",
    hidden: true,
    description: "",
    run: () => ({ lines: [{ text: "Hello. Type help if you are not sure where to start." }] }),
  },
];

// `help` needs the final list, so it is wired up after the array exists.
commandList[0] = {
  name: "help",
  description: "list every command",
  run: () => ({
    lines: [
      muted("Available commands:"),
      blank,
      ...commandList
        .filter((c) => !c.hidden)
        .map((c) => ({ text: `${c.name.padEnd(13)}${c.description}` })),
      blank,
      muted("Tab completes a command. Up and Down walk through history. Ctrl+L clears."),
    ],
  }),
};

export const commands = commandList;
export const visibleCommandNames = commands.filter((c) => !c.hidden).map((c) => c.name);
const allNames = commands.map((c) => c.name);

// Kept deliberately short: the visitor discovers the rest by typing `help`.
export const welcomeLines: TermLine[] = [
  { text: `Welcome to ${profile.firstName}'s portfolio terminal.` },
  blank,
  { text: "Type help to see what you can ask." },
];

function levenshtein(a: string, b: string) {
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array<number>(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[m][n];
}

export function runCommand(input: string): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return { lines: [] };
  const [name, ...args] = trimmed.split(/\s+/);
  const lower = name.toLowerCase();
  if (lower === "42") return { lines: [muted("Yes, but what was the question?")] };
  const cmd = commands.find((c) => c.name === lower);
  if (cmd) return cmd.run(args);

  const closest = allNames
    .map((n) => ({ n, d: levenshtein(lower, n) }))
    .sort((a, b) => a.d - b.d)[0];
  const lines: TermLine[] = [{ text: `Command not found: ${name}` }];
  if (closest && closest.d <= 2) lines.push(muted(`Did you mean: ${closest.n}?`));
  lines.push(muted("Type help to see available commands."));
  return { lines };
}

/** Command names starting with the given prefix, for Tab completion. */
export function completions(prefix: string) {
  const p = prefix.toLowerCase();
  return allNames.filter((n) => n.startsWith(p));
}
