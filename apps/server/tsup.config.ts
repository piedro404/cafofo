import { defineConfig } from 'tsup';

// @cafofo/protocol is TypeScript source inside the monorepo: bundle it into dist/.
export default defineConfig({ noExternal: ['@cafofo/protocol'] });
