import React from 'react';

export type CodeTokenKind =
  | 'comment'
  | 'string'
  | 'number'
  | 'keyword'
  | 'type'
  | 'fn'
  | 'prop'
  | 'punct'
  | 'plain';

const TS_KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'default',
  'interface',
  'type',
  'const',
  'let',
  'var',
  'function',
  'async',
  'await',
  'return',
  'for',
  'of',
  'in',
  'if',
  'else',
  'new',
  'as',
  'readonly',
  'true',
  'false',
  'null',
  'undefined',
]);

const TS_TYPES = new Set([
  'string',
  'number',
  'boolean',
  'void',
  'unknown',
  'never',
  'any',
  'object',
  'Promise',
  'Record',
  'Array',
  'Math',
]);

const TS_TOKEN_RE =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|`[^`]*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d[\d_]*(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,;:<>+\-*/=!&|?]+)/g;

const JSON_TOKEN_RE =
  /("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|\b(?:true|false|null)\b|[{}[\],:])/g;

export interface CodeToken {
  kind: CodeTokenKind;
  value: string;
}

export function tokenizeCodeLine(line: string, language: string): CodeToken[] {
  if (!line) return [];
  const isJson = language.toLowerCase() === 'json';
  const regex = isJson ? JSON_TOKEN_RE : TS_TOKEN_RE;
  regex.lastIndex = 0;

  const tokens: CodeToken[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'plain', value: line.slice(lastIndex, match.index) });
    }
    const value = match[0];
    const nextChar = line[match.index + value.length];
    let kind: CodeTokenKind = 'plain';

    if (isJson) {
      if (value.startsWith('"') && value.endsWith(':')) {
        const keyPart = value.slice(0, -1);
        tokens.push({ kind: 'prop', value: keyPart });
        tokens.push({ kind: 'punct', value: ':' });
        lastIndex = regex.lastIndex;
        continue;
      }
      if (value.startsWith('"')) kind = 'string';
      else if (/^\d/.test(value)) kind = 'number';
      else if (value === 'true' || value === 'false' || value === 'null') kind = 'keyword';
      else kind = 'punct';
    } else if (value.startsWith('//') || value.startsWith('/*')) {
      kind = 'comment';
    } else if (value.startsWith("'") || value.startsWith('"') || value.startsWith('`')) {
      kind = 'string';
    } else if (/^\d/.test(value)) {
      kind = 'number';
    } else if (TS_KEYWORDS.has(value)) {
      kind = 'keyword';
    } else if (TS_TYPES.has(value) || /^[A-Z][A-Za-z0-9_]*$/.test(value)) {
      kind = 'type';
    } else if (/^[a-zA-Z_]/.test(value) && nextChar === '(') {
      kind = 'fn';
    } else if (/^[{}()[\].,;:<>+\-*/=!&|?]+$/.test(value)) {
      kind = 'punct';
    }

    tokens.push({ kind, value });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: 'plain', value: line.slice(lastIndex) });
  }
  return tokens;
}

export function renderHighlightedLine(
  line: string,
  language: string,
): React.ReactNode {
  if (!line) return ' ';
  const tokens = tokenizeCodeLine(line, language);
  return tokens.map((token, idx) =>
    token.kind === 'plain' ? (
      token.value
    ) : (
      <span key={idx} className={`ag-tok-${token.kind}`}>
        {token.value}
      </span>
    ),
  );
}
