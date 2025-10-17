'use client';

import { useTranslations } from 'next-intl';
import {
  Sparkles,
  Type,
  Layers,
  Filter,
  Code2,
  Search,
  Bookmark,
} from 'lucide-react';

export type ToolTab =
  | 'basic'
  | 'case'
  | 'advanced'
  | 'extract'
  | 'encode'
  | 'find'
  | 'presets';

interface ToolTabsProps {
  activeTab: ToolTab;
  onTabChange: (tab: ToolTab) => void;
}

export function ToolTabs({ activeTab, onTabChange }: ToolTabsProps) {
  const t = useTranslations('tabs');

  const tabs: { id: ToolTab; label: string; icon: any }[] = [
    { id: 'basic', label: t('basic'), icon: Sparkles },
    { id: 'case', label: t('case'), icon: Type },
    { id: 'advanced', label: t('advanced'), icon: Layers },
    { id: 'extract', label: t('extract'), icon: Filter },
    { id: 'encode', label: t('encode'), icon: Code2 },
    { id: 'find', label: t('find'), icon: Search },
    { id: 'presets', label: t('presets'), icon: Bookmark },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all
              ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }
            `}
          >
            <Icon className="h-4 w-4" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

