import type { Metadata } from 'next';
import SiteHeader from './_components/SiteHeader';
import SiteFooter from './_components/SiteFooter';
import HeroSection from './_components/HeroSection';
import ServiceSection from './_components/ServiceSection';
import FeaturesSection from './_components/FeaturesSection';
import RecruitSection from './_components/RecruitSection';
import NewsSection from './_components/NewsSection';
import ContactSection from './_components/ContactSection';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: '日本デェイブレイク株式会社',
  description:
    'お客様と共に、情報技術で未来を創る。情報システムの企画・開発から保守・運用まで一貫して支援します。',
};

export default function NdbRenewalPage() {
  return (
    <div className={styles.page}>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServiceSection />
        <FeaturesSection />
        <RecruitSection />
        <NewsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
