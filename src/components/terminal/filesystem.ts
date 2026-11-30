import { experience, facts, profile, projects, skillGroups } from "@/data/portfolio";

/**
 * A tiny read-only virtual filesystem generated from the portfolio data, so the
 * terminal always reflects the same content as the page.
 */

export type FileNode = { type: "file"; content: string; mode: string; mtime: string };
export type DirNode = { type: "dir"; children: Record<string, FsNode>; mtime: string };
export type FsNode = FileNode | DirNode;

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/sdn\.? bhd\.?/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const file = (content: string, mtime: string, mode = "-rw-r--r--"): FileNode => ({
  type: "file",
  content: content.trimEnd() + "\n",
  mode,
  mtime,
});
const dir = (children: Record<string, FsNode>, mtime: string): DirNode => ({ type: "dir", children, mtime });

const readme = `# aiman@portfolio

Welcome! This terminal is a working mini-shell for my portfolio.

Try:
  ls -la            list everything here (including hidden files)
  cd projects       move into the projects folder
  cat about.md      read a file
  open contact      jump to a section of the website
  help              show every command`;

const about = `# ${profile.name}
${profile.role} — ${profile.location}

${profile.tagline}

${facts.map((f) => `- ${f.label}: ${f.value}`).join("\n")}`;

const contact = `email     ${profile.email}
phone     ${profile.phone}
linkedin  ${profile.linkedin}
github    ${profile.github}
location  ${profile.location}
status    ${profile.openTo}`;

const skills = JSON.stringify(Object.fromEntries(skillGroups.map((g) => [g.label.toLowerCase(), g.items.map((i) => i.name)])), null, 2);

const projectFiles = Object.fromEntries(
  projects.map((p) => [
    `${slug(p.title)}.md`,
    file(
      `# ${p.title}${p.status ? ` (${p.status.toLowerCase()})` : ""}

${p.description}

stack: ${p.stack.join(", ")}`,
      "Nov 20 2026"
    ),
  ])
);

const experienceFiles = Object.fromEntries(
  experience.map((job, i) => [
    `${String(experience.length - i).padStart(2, "0")}-${slug(job.company)}.md`,
    file(
      `# ${job.title} @ ${job.company}
${job.period} · ${job.location}

${job.bullets.map((b) => `- ${b}`).join("\n")}

stack: ${job.stack.join(", ")}`,
      job.current ? "Nov 24 2026" : "Dec 31 2025"
    ),
  ])
);

const secret = `You found the hidden file.

If you read this far, we'd probably work well together.
Say hi: ${profile.email}`;

const zshrc = `export EDITOR="code"
alias gs="git status"
alias ship="git push && echo 'shipped 🚀'"
# coffee-driven development
`;

export const filesystem: DirNode = dir(
  {
    "README.md": file(readme, "Nov 28 2026"),
    "about.md": file(about, "Nov 28 2026"),
    "contact.txt": file(contact, "Nov 28 2026"),
    "skills.json": file(skills, "Nov 26 2026"),
    projects: dir(projectFiles, "Nov 20 2026"),
    experience: dir(experienceFiles, "Nov 24 2026"),
    ".secret": file(secret, "Jan  1 2025", "-rw-------"),
    ".zshrc": file(zshrc, "Mar  3 2025"),
  },
  "Nov 28 2026"
);

/** Resolve a user-typed path against the current directory. Home (`~`) is the root. */
export function resolvePath(cwd: string[], input: string): string[] | null {
  const parts = input.startsWith("~") || input.startsWith("/") ? [] : [...cwd];
  for (const segment of input.replace(/^~\/?|^\/+/, "").split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") parts.pop();
    else parts.push(segment);
  }
  return getNode(parts) ? parts : null;
}

export function getNode(path: string[]): FsNode | null {
  let node: FsNode = filesystem;
  for (const segment of path) {
    if (node.type !== "dir" || !(segment in node.children)) return null;
    node = node.children[segment];
  }
  return node;
}

export const displayPath = (path: string[]) => (path.length ? `~/${path.join("/")}` : "~");

export const nodeSize = (node: FsNode) =>
  node.type === "file" ? new TextEncoder().encode(node.content).length : 64 + Object.keys(node.children).length * 32;
