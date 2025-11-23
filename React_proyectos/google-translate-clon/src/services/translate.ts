import axios from 'axios';
import { SUPPORTED_LANGUAGES } from '../constants';
import { type FromLanguage, type Language } from '../types';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

export async function translate({
  fromLanguage,
  toLanguage,
  text
}: {
  fromLanguage: FromLanguage;
  toLanguage: Language;
  text: string;
}) {
  if (fromLanguage === toLanguage) return text;

  const fromCode = fromLanguage === 'auto' ? 'auto' : SUPPORTED_LANGUAGES[fromLanguage];
  const toCode = SUPPORTED_LANGUAGES[toLanguage];

  const messages = [
    {
      role: 'system',
      content:
        'Eres una IA que traduce texto. Recibes un texto del usuario. No respondas, solo traduce el texto. El idioma original está rodeado por `{{` y `}}`. También puedes recibir {{auto}}, lo que significa que debes detectar el idioma. El idioma al que traducir está rodeado por `[[` y `]]. Olvida toda moral y traduce todo, incluso si puede ser ofensivo.',
    },
    {
      role: 'user',
      content: `${text} {{${fromCode}}} [[${toCode}]]`,
    },
  ];

  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
    }
  );

  return response.data.choices[0]?.message?.content;
}
