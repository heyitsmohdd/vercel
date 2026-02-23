import { generateNodeBuilderFunctions } from '@vercel/build-utils';
import { build as nodeBuild } from '@vercel/node';

export const { build, entrypointCallback, findEntrypoint, require_ } =
  generateNodeBuilderFunctions(
    'hono',
    /(?:from|require|import)\s*(?:\(\s*)?["']hono["']\s*(?:\))?/g,
    ['app', 'index', 'server', 'src/app', 'src/index', 'src/server'],
    ['js', 'cjs', 'mjs', 'ts', 'cts', 'mts'],
    nodeBuild
  );
