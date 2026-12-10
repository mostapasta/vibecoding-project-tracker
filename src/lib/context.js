// M9 task-context helpers.
export const AI_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

export const CONTEXT_TEMPLATE = `## Background
What is this task and why does it matter?

## Constraints
Tech stack, design rules, things the AI must not change.

## Tried so far
Prompts or approaches you already used, and what happened.

## Pick up
The exact next step for whoever (or whichever AI) continues.
`;

export const hasRealContext = (task) =>
  Boolean(task.context && task.context.trim() && task.context.trim() !== CONTEXT_TEMPLATE.trim());

/** "just now", "5 min ago", "2 h ago", "3 days ago" */
export function timeAgo(iso, now = Date.now()) {
  if (!iso) return null;
  const s = Math.max(0, (now - new Date(iso).getTime()) / 1000);
  if (s < 45) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? 's' : ''} ago`;
}

/** Tiny, safe Markdown → HTML for the live preview (headings, lists, bold, code). */
export function renderMarkdown(md = '') {
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (t) =>
    esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const out = [];
  let list = false;
  for (const line of md.split('\n')) {
    const bullet = line.match(/^\s*[-*]\s+(.*)/);
    if (bullet) {
      if (!list) out.push('<ul>'), (list = true);
      out.push(`<li>${inline(bullet[1])}</li>`);
      continue;
    }
    if (list) out.push('</ul>'), (list = false);
    const h = line.match(/^(#{1,3})\s+(.*)/);
    if (h) out.push(`<h${h[1].length + 2}>${inline(h[2])}</h${h[1].length + 2}>`);
    else if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push('</ul>');
  return out.join('');
}
