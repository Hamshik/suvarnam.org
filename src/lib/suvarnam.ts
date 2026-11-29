import type { LanguageRegistration } from '@shikijs/types';
import rawGrammar from './suvarnam.tmLanguage.json';

const { $schema: _schema, ...grammar } = rawGrammar;

export const suvarnamLanguage: LanguageRegistration = {
  ...grammar,
  name: 'suvarnam',
  displayName: 'Suvarnam',
  aliases: [],
};
