import type { LanguageRegistration } from '@shikijs/types';
import rawGrammar from './taca.tmLanguage.json';

const { $schema: _schema, ...grammar } = rawGrammar;

export const tacaLanguage: LanguageRegistration = {
  ...grammar,
  name: 'taca',
  displayName: 'TACA',
  aliases: ['tarkiq', 'tarkiq-lang'],
};
