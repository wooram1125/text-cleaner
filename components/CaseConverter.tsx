'use client';

import { useTranslations } from 'next-intl';
import {
  toUpperCase,
  toLowerCase,
  toTitleCase,
  toSentenceCase,
  toggleCase,
  toCamelCase,
  toSnakeCase,
  toKebabCase,
} from '@/lib/textTransform';

interface CaseConverterProps {
  text: string;
  onApply: (result: string) => void;
}

export function CaseConverter({ text, onApply }: CaseConverterProps) {
  const t = useTranslations('case');

  const cases = [
    { id: 'upper', label: t('upper'), fn: toUpperCase, example: 'HELLO WORLD' },
    { id: 'lower', label: t('lower'), fn: toLowerCase, example: 'hello world' },
    { id: 'title', label: t('title'), fn: toTitleCase, example: 'Hello World' },
    { id: 'sentence', label: t('sentence'), fn: toSentenceCase, example: 'Hello world' },
    { id: 'toggle', label: t('toggle'), fn: toggleCase, example: 'hELLO wORLD' },
    { id: 'camel', label: t('camel'), fn: toCamelCase, example: 'helloWorld' },
    { id: 'snake', label: t('snake'), fn: toSnakeCase, example: 'hello_world' },
    { id: 'kebab', label: t('kebab'), fn: toKebabCase, example: 'hello-world' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cases.map((caseType) => (
        <button
          key={caseType.id}
          onClick={() => onApply(caseType.fn(text))}
          disabled={!text}
          className="flex flex-col items-start p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="font-medium text-gray-900 dark:text-white mb-1">
            {caseType.label}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">
            {caseType.example}
          </div>
        </button>
      ))}
    </div>
  );
}

