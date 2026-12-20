import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { suvarnamLanguage } from './src/lib/suvarnam';
import { vscode2026DarkTheme, vscode2026LightTheme } from './src/lib/theme';

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: vscode2026LightTheme,
        dark: vscode2026DarkTheme,
      },
      lazy: false,
      langs: [suvarnamLanguage],
    },
  },
});
