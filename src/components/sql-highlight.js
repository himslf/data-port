/**
 * Lightweight, exact-character-aligned SQL syntax highlighter.
 * Keeps whitespace/newlines identical to the underlying textarea so caret alignment stays pixel-perfect.
 */
import { LUXOPTICS_SCHEMA } from '../data/luxoptics-schema.js';

const KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE', 'IS', 'NULL',
  'AS', 'DISTINCT', 'ORDER', 'BY', 'ASC', 'DESC', 'LIMIT', 'OFFSET', 'GROUP', 'HAVING',
  'JOIN', 'INNER', 'LEFT', 'RIGHT', 'OUTER', 'CROSS', 'ON', 'UNION', 'ALL', 'CASE',
  'WHEN', 'THEN', 'ELSE', 'END', 'WITH', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND',
  'COALESCE', 'CAST', 'OVER', 'PARTITION', 'ROW_NUMBER', 'RANK', 'DENSE_RANK'
]);

const TABLES = new Set(Object.keys(LUXOPTICS_SCHEMA));

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const TOKEN_REGEX = /(--[^\n]*)|('(?:''|[^'])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)|(<=|>=|!=|<>|=|<|>|\*)/g;

export function highlightSql(code) {
  let result = '';
  let lastIndex = 0;

  for (const match of code.matchAll(TOKEN_REGEX)) {
    const idx = match.index;
    if (idx > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, idx));
    }

    const [full, comment, str, num, word, op] = match;
    if (comment) {
      result += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
    } else if (str) {
      result += `<span class="tok-string">${escapeHtml(str)}</span>`;
    } else if (num) {
      result += `<span class="tok-number">${escapeHtml(num)}</span>`;
    } else if (word) {
      const upper = word.toUpperCase();
      const lower = word.toLowerCase();
      if (KEYWORDS.has(upper)) {
        result += `<span class="tok-keyword">${escapeHtml(word)}</span>`;
      } else if (TABLES.has(lower)) {
        result += `<span class="tok-table">${escapeHtml(word)}</span>`;
      } else {
        result += escapeHtml(word);
      }
    } else if (op) {
      result += `<span class="tok-op">${escapeHtml(op)}</span>`;
    } else {
      result += escapeHtml(full);
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }

  // Trailing newline prevents height collapse on trailing blank line in synced overlay
  if (code.endsWith('\n')) {
    result += ' ';
  }

  return result;
}
