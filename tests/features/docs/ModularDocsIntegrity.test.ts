import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const REPO_ROOT = path.resolve(__dirname, '../../..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');
const COMPONENT_DOCS_DIR = path.join(DOCS_DIR, 'components');
const DOCS_SRC_DIR = path.join(REPO_ROOT, 'src', 'features', 'docs');

const RELATIVE_MD_LINK_RE = /\]\((\.[^)]+\.md)\)/g;

function readLines(filePath: string): string[] {
  return fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
}

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      results.push(fullPath);
    }
  }
  return results;
}

function extractRelativeMdLinks(markdown: string): string[] {
  const matches: string[] = [];
  for (const match of markdown.matchAll(RELATIVE_MD_LINK_RE)) {
    if (match[1]) matches.push(match[1]);
  }
  return matches;
}

describe('Modular Component Docs, Packaging & AGENTS.md Integrity', () => {
  it('ships at least 20 concise, structured TR/EN guides under docs/components/', () => {
    const mdFiles = fs
      .readdirSync(COMPONENT_DOCS_DIR)
      .filter((name) => name.endsWith('.md'))
      .sort();

    expect(mdFiles.length).toBeGreaterThanOrEqual(20);

    for (const fileName of mdFiles) {
      const fullPath = path.join(COMPONENT_DOCS_DIR, fileName);
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = readLines(fullPath);

      expect(content.trim().length, `${fileName} must be non-empty`).toBeGreaterThan(0);
      expect(lines.length, `${fileName} exceeds 200-line modular docs limit`).toBeLessThanOrEqual(200);
      expect(content, `${fileName} missing Usage heading`).toContain('## Kullanım / Usage');
      expect(content, `${fileName} missing Props heading`).toContain('## Props');
    }
  });

  it('links every docs/components/*.md file from docs/COMPONENTS_REFERENCE.md (zero orphans)', () => {
    const refContent = fs.readFileSync(
      path.join(DOCS_DIR, 'COMPONENTS_REFERENCE.md'),
      'utf8'
    );
    const mdFiles = fs
      .readdirSync(COMPONENT_DOCS_DIR)
      .filter((name) => name.endsWith('.md'));

    for (const fileName of mdFiles) {
      expect(
        refContent,
        `Orphan guide not linked in COMPONENTS_REFERENCE.md: ${fileName}`
      ).toContain(`./components/${fileName}`);
    }
  });

  it('has zero broken relative .md links in docs/INDEX.md and docs/COMPONENTS_REFERENCE.md', () => {
    const masterDocs = ['INDEX.md', 'COMPONENTS_REFERENCE.md'];

    for (const docName of masterDocs) {
      const docPath = path.join(DOCS_DIR, docName);
      const links = extractRelativeMdLinks(fs.readFileSync(docPath, 'utf8'));
      expect(links.length, `${docName} should contain relative links`).toBeGreaterThan(0);

      for (const relLink of links) {
        const resolved = path.resolve(DOCS_DIR, relLink);
        expect(
          fs.existsSync(resolved),
          `Broken link in ${docName}: ${relLink}`
        ).toBe(true);
      }
    }
  });

  it('includes docs/**/*.md in package.json files and keeps llms.txt synced with public/llms.txt', () => {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8')
    ) as { files?: string[] };
    expect(pkg.files).toContain('docs/**/*.md');

    const rootLlmsPath = path.join(REPO_ROOT, 'llms.txt');
    const publicLlmsPath = path.join(REPO_ROOT, 'public', 'llms.txt');
    expect(fs.existsSync(rootLlmsPath)).toBe(true);
    expect(fs.existsSync(publicLlmsPath)).toBe(true);

    const rootBuf = fs.readFileSync(rootLlmsPath);
    const publicBuf = fs.readFileSync(publicLlmsPath);
    expect(rootBuf.equals(publicBuf)).toBe(true);
  });

  it('enforces AGENTS.md <= 300-line limit across all src/features/docs/ source files', () => {
    const sourceFiles = collectSourceFiles(DOCS_SRC_DIR);
    expect(sourceFiles.length).toBeGreaterThan(0);

    for (const filePath of sourceFiles) {
      const lineCount = readLines(filePath).length;
      const relPath = path.relative(REPO_ROOT, filePath);
      expect(
        lineCount,
        `${relPath} exceeds AGENTS.md 300-line limit (${lineCount} lines)`
      ).toBeLessThanOrEqual(300);
    }
  });
});
