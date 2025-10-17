import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TextCleaner } from '@/components/TextCleaner';
import { AdSense } from '@/components/AdSense';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-12">
            <TextCleaner />
          </div>

          {/* Ad Space - Can be positioned as needed */}
          <div className="lg:col-span-12">
            <AdSense />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

