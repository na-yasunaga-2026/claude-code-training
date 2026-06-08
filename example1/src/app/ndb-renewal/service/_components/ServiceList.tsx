import styles from './ServiceList.module.css';

const services = [
  {
    id: 'development',
    number: '01',
    title: '情報システムの開発・導入サービス',
    description:
      'お客様の業務要件を深く理解し、システムの企画・設計から開発・導入まで一貫して支援します。製造業や金融業での実績を活かした、高品質なシステム構築を実現します。',
    points: ['要件定義支援', '設計・製造・テスト', '移行・導入支援', '高可用性ソリューション'],
    icon: '💻',
  },
  {
    id: 'onsite',
    number: '02',
    title: '開発・保守・運用 / オンサイトサービス',
    description:
      'お客様先に常駐し、企画から導入・移行まで現地対応します。アプリケーション保守・運用とITインフラ管理を通じて、システムの安定稼働を支えます。',
    points: [
      '企画から導入・移行まで現地対応',
      'アプリケーション保守・運用',
      'ITインフラ管理',
      '保守・運用体制の整備サポート',
    ],
    icon: '🏢',
  },
  {
    id: 'consultation',
    number: '03',
    title: 'コンサルテーションサービス',
    description:
      '情報システムの最上流から、企画・提案・設計段階でのコンサルテーションを提供します。EVM（アーンドバリュー管理）を活用したプロジェクト品質評価にも対応します。',
    points: ['システム開発支援', 'プロジェクト管理支援（EVM活用）', '提案書作成支援', '検査対応支援'],
    icon: '📊',
  },
];

export default function ServiceList() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.sectionTitle}>3つのサービス</h2>
        <ul className={styles.list}>
          {services.map((service) => (
            <li key={service.id} className={styles.item} id={service.id}>
              <div className={styles.itemHeader}>
                <span className={styles.number} aria-hidden="true">
                  {service.number}
                </span>
                <span className={styles.icon} aria-hidden="true">
                  {service.icon}
                </span>
                <h3 className={styles.itemTitle}>{service.title}</h3>
              </div>
              <div className={styles.itemBody}>
                <p className={styles.description}>{service.description}</p>
                <ul className={styles.points}>
                  {service.points.map((point) => (
                    <li key={point} className={styles.point}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
