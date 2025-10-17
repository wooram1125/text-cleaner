'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Languages } from 'lucide-react';

export function LanguageToggle({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const newLocale = currentLocale === 'ko' ? 'en' : 'ko';
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
      title="Toggle Language"
      aria-label="Toggle Language"
    >
      <Languages className="h-5 w-5 text-gray-700 dark:text-gray-300" />
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {currentLocale === 'ko' ? 'EN' : 'KO'}
      </span>
    </button>
  );
}

