import type { ReactNode } from 'react';

const TOKEN_REGEX =
  /(#[^\n]*|\/\/[^\n]*|'[^']*'|"[^"]*"|\b(?:import|from|export|function|const|return|true|false|auto)\b|<\/?[A-Za-z][A-Za-z0-9]*|\b(?:WorkspaceProvider|LiveKitWorkspace|useHostAuth|TeamRoomsPage)\b)/g;

const KEYWORDS = new Set(['import', 'from', 'export', 'function', 'const', 'return', 'true', 'false']);
const SYMBOLS = new Set(['WorkspaceProvider', 'LiveKitWorkspace', 'useHostAuth', 'TeamRoomsPage']);

function classifyToken(token: string): string {
  if (token.startsWith('#') || token.startsWith('//')) return 'syn-cm';
  if (token.startsWith("'") || token.startsWith('"')) return 'syn-str';
  if (token.startsWith('<')) return 'syn-tag';
  if (KEYWORDS.has(token)) return 'syn-kw';
  if (SYMBOLS.has(token)) return 'syn-fn';
  return 'syn-id';
}

export function highlightCode(source: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of source.matchAll(TOKEN_REGEX)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push(source.slice(lastIndex, index));
    }
    const token = match[0];
    nodes.push(
      <span key={key++} className={classifyToken(token)}>
        {token}
      </span>,
    );
    lastIndex = index + token.length;
  }

  if (lastIndex < source.length) {
    nodes.push(source.slice(lastIndex));
  }
  return nodes;
}
