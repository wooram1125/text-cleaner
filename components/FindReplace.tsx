'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search, Replace } from 'lucide-react';

interface FindReplaceProps {
  text: string;
  onApply: (result: string) => void;
}

export function FindReplace({ text, onApply }: FindReplaceProps) {
  const t = useTranslations('findReplace');
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [useRegex, setUseRegex] = useState(false);
  const [matchCount, setMatchCount] = useState<number>(0);

  const handleFind = () => {
    if (!findText) return;

    try {
      let pattern: RegExp;
      if (useRegex) {
        pattern = new RegExp(findText, caseSensitive ? 'g' : 'gi');
      } else {
        const escaped = findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        pattern = new RegExp(escaped, caseSensitive ? 'g' : 'gi');
      }

      const matches = text.match(pattern);
      setMatchCount(matches ? matches.length : 0);
    } catch (error) {
      setMatchCount(0);
    }
  };

  const handleReplace = () => {
    if (!findText) return;

    try {
      let result: string;
      if (useRegex) {
        const pattern = new RegExp(findText, caseSensitive ? 'g' : 'gi');
        result = text.replace(pattern, replaceText);
      } else {
        const pattern = new RegExp(
          findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
          caseSensitive ? 'g' : 'gi'
        );
        result = text.replace(pattern, replaceText);
      }
      onApply(result);
    } catch (error) {
      console.error('Replace error:', error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Search className="h-4 w-4 inline mr-1" />
            {t('findLabel')}
          </label>
          <input
            type="text"
            value={findText}
            onChange={(e) => {
              setFindText(e.target.value);
              setMatchCount(0);
            }}
            onKeyUp={handleFind}
            placeholder={t('findPlaceholder')}
            className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Replace className="h-4 w-4 inline mr-1" />
            {t('replaceLabel')}
          </label>
          <input
            type="text"
            value={replaceText}
            onChange={(e) => setReplaceText(e.target.value)}
            placeholder={t('replacePlaceholder')}
            className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 items-center">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {t('caseSensitive')}
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={useRegex}
            onChange={(e) => setUseRegex(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {t('useRegex')}
          </span>
        </label>

        {matchCount > 0 && (
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {t('matches', { count: matchCount })}
          </span>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleFind}
          disabled={!findText}
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('findButton')}
        </button>
        <button
          onClick={handleReplace}
          disabled={!findText || !text}
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('replaceButton')}
        </button>
      </div>
    </div>
  );
}

