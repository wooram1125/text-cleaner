'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { calculateTextStats } from '@/lib/textStats';
import { BarChart3, FileText, Clock, Hash, List, BookOpen } from 'lucide-react';

interface TextStatsProps {
  text: string;
}

export function TextStats({ text }: TextStatsProps) {
  const t = useTranslations('stats');

  const stats = useMemo(() => calculateTextStats(text), [text]);

  const statItems = [
    {
      icon: FileText,
      label: t('characters'),
      value: stats.characters.toLocaleString(),
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      icon: Hash,
      label: t('charactersNoSpaces'),
      value: stats.charactersNoSpaces.toLocaleString(),
      color: 'text-purple-600 dark:text-purple-400',
    },
    {
      icon: BookOpen,
      label: t('words'),
      value: stats.words.toLocaleString(),
      color: 'text-green-600 dark:text-green-400',
    },
    {
      icon: BarChart3,
      label: t('sentences'),
      value: stats.sentences.toLocaleString(),
      color: 'text-orange-600 dark:text-orange-400',
    },
    {
      icon: List,
      label: t('lines'),
      value: stats.lines.toLocaleString(),
      color: 'text-pink-600 dark:text-pink-400',
    },
    {
      icon: Clock,
      label: t('readingTime'),
      value: `${stats.readingTime} ${t('minutes')}`,
      color: 'text-teal-600 dark:text-teal-400',
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
        <BarChart3 className="h-4 w-4" />
        {t('title')}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
            >
              <Icon className={`h-4 w-4 mb-1 ${item.color}`} />
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                {item.value}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

