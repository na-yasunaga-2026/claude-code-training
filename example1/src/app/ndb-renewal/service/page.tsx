import type { Metadata } from 'next';
import SiteHeader from '../_components/SiteHeader';
import SiteFooter from '../_components/SiteFooter';
import PageHero from './_components/PageHero';
import ServiceList from './_components/ServiceList';
import ServiceCta from './_components/ServiceCta';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'サービスメニュー | 日本デェイブレイク株式会社',
  description:
    '情報システムのライフサイクルを支えるサービスメニュー。開発・導入、オンサイト、コンサルテーションの3サービスで、お客様のビジネスを一貫してサポートします。',
};

export default function ServicePage() {
  return (
    <div className={styles.page}>
      <SiteHeader />
      <main>
        <PageHero />
        <ServiceList />
        <ServiceCta />
      </main>
      <SiteFooter />
    </div>
  );
}
