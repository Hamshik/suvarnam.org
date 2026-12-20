import type { ThemeRegistration } from '@shikijs/types';

const vscode2026SyntaxTokenColors = {
  dark: [
    ['comment', 'punctuation.definition.comment', 'string.comment', '#8b949e'],
    ['constant.other.placeholder', 'constant.character', '#ff7b72'],
    ['constant', 'entity.name.constant', 'variable.other.constant', 'variable.other.enummember', 'variable.language', 'entity', '#79c0ff'],
    ['entity.name', 'meta.export.default', 'meta.definition.variable', '#ffa657'],
    ['variable.parameter.function', 'meta.jsx.children', 'meta.block', 'meta.tag.attributes', 'entity.name.constant', 'meta.object.member', 'meta.embedded.expression', '#c9d1d9'],
    ['entity.name.function', '#d2a8ff'],
    ['entity.name.tag', 'support.class.component', '#7ee787'],
    ['storage.modifier.package', 'storage.modifier.import', 'storage.type.java', '#c9d1d9'],
    ['string', 'string punctuation.section.embedded source', '#A5D6FF'],
    ['support', '#79c0ff'],
    ['meta.property-name', '#79c0ff'],
    ['variable', '#ffa657'],
    ['variable.other', '#c9d1d9'],
    ['source.regexp', 'string.regexp', '#a5d6ff'],
    ['support.constant', '#79c0ff'],
    ['support.variable', '#c9d1d9'],
    ['keyword.control', 'keyword', '#C586C0'],
    ['entity.name.type', '#4EC9B0'],
    ['storage.type.class', 'storage.type.function', 'storage.modifier.mutability', 'keyword.operator.memory', '#C586C0'],
    ['storage.type', 'keyword.modifier', '#e16c64'],
  ],
  light: [
    ['comment', 'punctuation.definition.comment', 'string.comment', '#6e7781'],
    ['constant.other.placeholder', 'constant.character', '#cf222e'],
    ['constant', 'entity.name.constant', 'variable.other.constant', 'variable.other.enummember', 'variable.language', 'entity', '#0550ae'],
    ['entity.name', 'meta.export.default', 'meta.definition.variable', '#953800'],
    ['variable.parameter.function', 'meta.jsx.children', 'meta.block', 'meta.tag.attributes', 'entity.name.constant', 'meta.object.member', 'meta.embedded.expression', '#1f2328'],
    ['entity.name.function', '#8250df'],
    ['entity.name.tag', 'support.class.component', '#116329'],
    ['keyword', '#cf222e'],
    ['storage', 'storage.type', '#cf222e'],
    ['storage.modifier.package', 'storage.modifier.import', 'storage.type.java', '#1f2328'],
    ['string', 'string punctuation.section.embedded source', '#0a3069'],
    ['support', '#0550ae'],
    ['meta.property-name', '#0550ae'],
    ['variable', '#953800'],
    ['variable.other', '#1f2328'],
    ['source.regexp', 'string.regexp', '#0a3069'],
    ['support.constant', '#0550ae'],
    ['support.variable', '#0550ae'],
    ['keyword.control', 'keyword', '#8957A8'],
    ['entity.name.type','keyword.modifier', '#e16c64'],
    ['storage.type.class', 'storage.type.function', 'storage.modifier.mutability', 'keyword.operator.memory', '#8957A8'],
    ['storage.type', '#0550AE'],
  ],
} as const;

function createTokenColors(mode: 'dark' | 'light') {
  return vscode2026SyntaxTokenColors[mode].map((entry) => ({
    scope: entry.slice(0, -1),
    settings: { foreground: entry.at(-1)! },
  }));
}

export const vscode2026DarkTheme: ThemeRegistration = {
  name: 'dark-2026',
  displayName: 'Dark 2026',
  type: 'dark',
  colors: {
    'editor.background': '#121314',
    'editor.foreground': '#BBBEBF',
  },
  tokenColors: createTokenColors('dark'),
};

export const vscode2026LightTheme: ThemeRegistration = {
  name: 'light-2026',
  displayName: 'Light 2026',
  type: 'light',
  colors: {
    'editor.background': '#FFFFFF',
    'editor.foreground': '#202020',
  },
  tokenColors: createTokenColors('light'),
};
