'use client';

import { useEffect } from 'react';

interface AdSenseProps {
  adSlot?: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
}

export function AdSense({
  adSlot = '1234567890',
  adFormat = 'auto',
  fullWidthResponsive = true,
}: AdSenseProps) {
  const adSenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  useEffect(() => {
    if (adSenseId && adSenseId !== 'ca-pub-XXXXXXXXXXXXXXXX') {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense error:', err);
      }
    }
  }, [adSenseId]);

  // Don't render ads if AdSense ID is not configured
  if (!adSenseId || adSenseId === 'ca-pub-XXXXXXXXXXXXXXXX') {
    return (
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-8 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Ad Space - Configure your AdSense ID in .env.local
        </p>
      </div>
    );
  }

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-client={adSenseId}
      data-ad-slot={adSlot}
      data-ad-format={adFormat}
      data-full-width-responsive={fullWidthResponsive.toString()}
    />
  );
}

