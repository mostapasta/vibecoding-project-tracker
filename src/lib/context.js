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

// ---------------------------------------------------------------------------
// M10 copy-context: serialize a task into a clean Markdown briefing for any AI.
import { STAGES } from './constants.js';
import { dueInfo, prettyDate } from './due.js';

export function buildPromptContext(task) {
  const status = STAGES.find((s) => s.id === task.status)?.label ?? task.status;
  const due = task.dueDate ? `${prettyDate(task.dueDate)} (${dueInfo(task)?.label})` : 'No due date';
  // Context headings become sub-headings so the briefing keeps a clean outline.
  const ctx = hasRealContext(task) ? task.context.trim().replace(/^##\s/gm, '### ') : '_No context written yet._';
  const meta = [
    task.contextTool && `last used with ${task.contextTool}`,
    task.contextUpdatedAt && `updated ${timeAgo(task.contextUpdatedAt)}`,
  ].filter(Boolean).join(', ');

  return [
    `# Task: ${task.title}`,
    '',
    `- **Type:** ${task.type === 'bug' ? 'Bug' : 'Feature'}`,
    `- **Status:** ${status}`,
    `- **Owner:** ${task.assignee}`,
    `- **Due:** ${due}`,
    '',
    '## Description',
    task.description?.trim() || '_No description yet._',
    '',
    '## Context',
    ctx,
    '',
    '---',
    `_Briefing exported from VibeTrail${meta ? ` (${meta})` : ''}. ${
      hasRealContext(task) ? 'Please read it and continue from "Pick up".' : 'Please read it and help me get started.'
    }_`,
    '',
  ].join('\n');
}

/** Copy text to the clipboard, with a fallback for older browsers / http. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

// ---------------------------------------------------------------------------
// M12 Focus mode helpers.
const section = (md, name) => {
  const m = (md || '').match(new RegExp(`##\\s*${name}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`, 'i'));
  return m ? m[1].trim() : '';
};

const PLACEHOLDERS = [
  'The exact next step for whoever (or whichever AI) continues.',
  'Prompts or approaches you already used, and what happened.',
];

/** The "Pick up" line of a task's context: the next step to focus on. */
export function nextStep(task) {
  const s = section(task.context, 'Pick up');
  return s && !PLACEHOLDERS.includes(s) ? s : '';
}

/** Append a line under "## Tried so far" (create the section if missing). */
export function appendTried(context, line) {
  let md = context || '';
  const re = /(##\s*Tried so far\s*\n)([\s\S]*?)(?=\n##\s|$)/i;
  if (!re.test(md)) return `${md.trimEnd()}\n\n## Tried so far\n${line}\n`;
  return md.replace(re, (_, head, body) => {
    const kept = body.trim() && !PLACEHOLDERS.includes(body.trim()) ? `${body.trimEnd()}\n` : '';
    return `${head}${kept}${line}\n`;
  });
}
