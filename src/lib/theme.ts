import type { ThemeRegistration } from '@shikijs/types';

type TokenColorRule = {
  scopes: string[];
  foreground: string;
};
false;
const darkPalette = {
  background: '#121314',
  foreground: '#BBBEBF',
  tokenColors: [
    {
      scopes: ['comment', 'punctuation.definition.comment', 'string.comment'],
      foreground: '#8b949e',
    },
    {
      scopes: ['constant.other.placeholder', 'constant.character'],
      foreground: '#A5D6FF',
    },
    {
      scopes: [
        'constant',
        'entity.name.constant',
        'variable.other.constant',
        'variable.other.enummember',
        'variable.language',
        'entity',
      ],
      foreground: '#79c0ff',
    },
    {
      scopes: [ 'constant.language.boolean', 'keyword.modifier'],
      foreground: '#569CD6',
    },
    {
      scopes: ['entity.name', 'meta.export.default', 'meta.definition.variable', 'constant.character.escape'],
      foreground: '#ffa657',
    },
    {
      scopes: [
        'variable.parameter.function',
        'meta.jsx.children',
        'meta.block',
        'meta.tag.attributes',
        'entity.name.constant',
        'meta.object.member',
        'meta.embedded.expression',
      ],
      foreground: '#c9d1d9',
    },
    { scopes: ['entity.name.function'], foreground: '#d2a8ff' },
    {
      scopes: ['entity.name.tag', 'support.class.component'],
      foreground: '#7ee787',
    },
    {
      scopes: ['storage.modifier.package', 'storage.modifier.import', 'storage.type.java'],
      foreground: '#c9d1d9',
    },
    {
      scopes: ['string', 'string punctuation.section.embedded source'],
      foreground: '#A5D6FF',
    },
    { scopes: ['support'], foreground: '#79c0ff' },
    { scopes: ['meta.property-name'], foreground: '#79c0ff' },
    { scopes: ['variable'], foreground: '#ffa657' },
    { scopes: ['variable.other'], foreground: '#c9d1d9' },
    { scopes: ['source.regexp', 'string.regexp'], foreground: '#a5d6ff' },
    { scopes: ['support.constant'], foreground: '#79c0ff' },
    { scopes: ['support.variable'], foreground: '#c9d1d9' },
    { scopes: ['keyword.control', 'keyword'], foreground: '#C586C0' },
    { scopes: ['entity.name.type'], foreground: '#4EC9B0' },
    {
      scopes: ['storage.type.class', 'keyword.operator.memory'],
      foreground: '#C586C0',
    },
    {
      scopes: ['storage.type', 'storage.type.function', 'storage.type.class.suvarnam', 'storage.modifier.mutability.suvarnam'], 
      foreground: '#e16c64'
    }
  ] satisfies TokenColorRule[],
};

const lightPalette = {
  background: '#FFFFFF',
  foreground: '#202020',
  tokenColors: [
    {
      scopes: ['comment', 'punctuation.definition.comment', 'string.comment'],
      foreground: '#6e7781',
    },
    {
      scopes: ['constant.other.placeholder', 'constant.character'],
      foreground: '#cf222e',
    },
    {
      scopes: [
        'constant',
        'entity.name.constant',
        'variable.other.constant',
        'variable.other.enummember',
        'variable.language',
        'entity',
      ],
      foreground: '#0550ae',
    },
    {
      scopes: ['storage.modifier.mutability.suvarnam'],
      foreground: '#0550ae',
    },
    {
      scopes: ['entity.name', 'meta.export.default', 'meta.definition.variable'],
      foreground: '#953800',
    },
    {
      scopes: [
        'variable.parameter.function',
        'meta.jsx.children',
        'meta.block',
        'meta.tag.attributes',
        'entity.name.constant',
        'meta.object.member',
        'meta.embedded.expression',
      ],
      foreground: '#1f2328',
    },
    { scopes: ['entity.name.function'], foreground: '#8250df' },
    {
      scopes: ['entity.name.tag', 'support.class.component'],
      foreground: '#116329',
    },
    { scopes: ['keyword'], foreground: '#cf222e' },
    { scopes: ['storage', 'storage.type'], foreground: '#cf222e' },
    {
      scopes: ['storage.modifier.package', 'storage.modifier.import', 'storage.type.java'],
      foreground: '#1f2328',
    },
    {
      scopes: ['string', 'string punctuation.section.embedded source'],
      foreground: '#0a3069',
    },
    { scopes: ['support'], foreground: '#0550ae' },
    { scopes: ['meta.property-name'], foreground: '#0550ae' },
    { scopes: ['variable'], foreground: '#953800' },
    { scopes: ['variable.other'], foreground: '#1f2328' },
    { scopes: ['source.regexp', 'string.regexp'], foreground: '#0a3069' },
    { scopes: ['support.constant'], foreground: '#0550ae' },
    { scopes: ['support.variable'], foreground: '#0550ae' },
    { scopes: ['keyword.control', 'keyword'], foreground: '#8957A8' },
    { scopes: ['entity.name.type', 'keyword.modifier'], foreground: '#e16c64' },
    {
      scopes: ['storage.type.class', 'storage.type.function', 'keyword.operator.memory'],
      foreground: '#8957A8',
    },
    { scopes: ['constant.character.escape'], foreground: '#D7BA7D'},
    { scopes: ['storage.type'], foreground: '#0550AE' },
  ] satisfies TokenColorRule[],
};
function createTheme(
  name: string,
  displayName: string,
  type: 'dark' | 'light',
  palette: typeof darkPalette | typeof lightPalette,
): ThemeRegistration {
  return {
    name,
    displayName,
    type,
    colors: {
      'editor.background': palette.background,
      'editor.foreground': palette.foreground,
    },
    tokenColors: palette.tokenColors.map(({ scopes, foreground }) => ({
      scope: scopes,
      settings: { foreground },
    })),
  };
}

export const vscode2026DarkTheme = createTheme(
  'dark-2026',
  'Dark 2026',
  'dark',
  darkPalette,
);

export const vscode2026LightTheme = createTheme(
  'light-2026',
  'Light 2026',
  'light',
  lightPalette,
);
