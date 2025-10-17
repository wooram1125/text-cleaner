import { useTranslations } from 'next-intl';
import { Heart } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <span>{t('madeWith')}</span>
            <Heart className="h-4 w-4 text-red-500 fill-red-500" />
            <span>{t('by')} Text Cleaner Team</span>
          </div>
          <div className="text-xs">
            © {currentYear} Text Cleaner. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

