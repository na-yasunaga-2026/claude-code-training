import styles from './ServiceSection.module.css';

const services = [
  {
    title: '開発・導入サービス',
    description:
      'お客様の業務要件を深く理解し、システムの企画・設計から開発・導入まで一貫して支援します。業務ノウハウとプロジェクト管理経験を活かした高品質なシステム構築を実現します。',
    icon: '💻',
  },
  {
    title: 'オンサイトサービス',
    description:
      'お客様先に常駐し、情報システムの保守・運用体制の整備や業務量の変動対応をサポートします。現場に寄り添った柔軟な支援でシステムの安定稼働に貢献します。',
    icon: '🏢',
  },
  {
    title: 'コンサルテーションサービス',
    description:
      '情報システムの最上流から、企画・提案・設計段階でのコンサルテーションを提供します。EVM（アーンドバリュー管理）を活用したプロジェクト品質評価にも対応します。',
    icon: '📊',
  },
];

export default function ServiceSection() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.inner}>
        <h2 className={styles.sectionTitle}>サービス</h2>
        <p className={styles.sectionDesc}>
          情報システムのライフサイクル全般にわたり、お客様のビジネスを支援します。
        </p>
        <ul className={styles.cards}>
          {services.map((service) => (
            <li key={service.title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                {service.icon}
              </span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
