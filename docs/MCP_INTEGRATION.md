# MCP & LLM Integration Guide (`truncgil-uxigl`)

This guide helps MCP servers, coding agents, and LLM tools consume `truncgil-uxigl` accurately with zero guesswork.

## 1. Fast Context Loading Order
1. **`llms.txt`** — Concise contract: profiles, subpath exports, CLI templates, and OSGL rules.
2. **`mcp/uxigl-manifest.json`** — Strict JSON catalog of valid exports, install profiles, CLI templates, and guardrails.
3. **`llms-full.txt`** — Single-file bundle combining `llms.txt`, installation guide, component reference, and all `docs/components/*.md` guides.

To regenerate `llms-full.txt` and sync `public/llms*.txt` after docs changes:
```bash
npm run generate:llms
```

## 2. Scaffolding Rules (Avoiding `Missing script: "dev"`)
- Use **`create`** to initialize a standalone runnable Vite + React app:
  ```bash
  npx truncgil-uxigl create my-app --template dwellio
  ```
- Use **`init`** only inside an existing Vite/React project that already has `package.json` and `"dev"`:
  ```bash
  npx truncgil-uxigl init --template=dwellio
  ```

## 3. Verified Subpath Imports
- Prefer focused subpaths (`truncgil-uxigl/core`, `truncgil-uxigl/landing`, `truncgil-uxigl/osgl`, etc.) to prevent bundling unused WebGL/DataGrid code.
- Always import stylesheet entrypoint once at app root: `import 'truncgil-uxigl/styles';`
- For routing inside this repo, use `RouteService.buildPath(sectionId, subItemId?)` and `RouteService.buildComponentPath(componentId)`.

## 4. OSGL Desktop Workspace Rules
- Always render `<OSGLApp apps={...} />` (turnkey) or `<OSWorkspaceShell />`.
- Never use `OSGLTemplate` for host apps; it is a showcase demo.
- Pass `extraWidgets` to extend desktop widgets safely without breaking future package updates.
