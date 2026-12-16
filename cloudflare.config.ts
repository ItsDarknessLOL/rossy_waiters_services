import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: "rossy-waiters-services",
		compatibilityDate: "2026-12-08",
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
			SESSION: bindings.kv({ id: 'c1bbe66e13a44386ac91019ec7efb194' }),
			RESEND_API_KEY: bindings.secret(),
		},
		observability: {
			enabled: true,
		},
	},
});
