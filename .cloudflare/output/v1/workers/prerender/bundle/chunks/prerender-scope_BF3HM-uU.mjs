globalThis.process ??= {};
globalThis.process.env ??= {};
import { AsyncLocalStorage } from "node:async_hooks";
import { r as installRenderScope } from "./entrypoints_au6ToM1h.mjs";
// node_modules/@astrojs/cloudflare/dist/utils/prerender-scope.js
/**
* Installs the AsyncLocalStorage-backed render scope for the workerd prerender
* worker, so each concurrent prerender request collects its metadata (content
* entries, images) in its own per-render store.
*
* This module is prerender-only: it is loaded via a dynamic import behind the
* compile-time `isPrerender` const (see `handler.ts`), so its `node:` import
* never reaches production worker bundles. The adapter ensures the prerender
* worker has an ALS-capable compatibility flag.
*
* `installRenderScope` is first-wins, so calling this per request is
* idempotent.
*/
function ensurePrerenderScope() {
	installRenderScope(new AsyncLocalStorage());
}
export { ensurePrerenderScope };

//# sourceMappingURL=prerender-scope_BF3HM-uU.mjs.map