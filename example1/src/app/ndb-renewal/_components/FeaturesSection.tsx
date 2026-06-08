import styles from './FeaturesSection.module.css';

const features = [
  {
    title: '情報システムのライフサイクルを全面支援',
    description:
      'システムの企画・提案から開発・導入、そして保守・運用まで、情報システムのライフサイクル全般をワンストップで支援します。',
  },
  {
    title: 'お客様先での現場密着支援',
    description:
      'オンサイトサービスにより、お客様の現場に常駐してシステム運用を支援します。変化するビジネス要件に柔軟に対応します。',
  },
  {
    title: '業務ノウハウとプロジェクト管理経験を活用',
    description:
      '官公庁・金融・製造など幅広い業種での経験をもとに、業務ノウハウとプロジェクト管理経験を活かした高品質なサービスを提供します。',
  },
];

export default function FeaturesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.sectionTitle}>私たちの特徴</h2>
        <ul className={styles.list}>
          {features.map((feature, index) => (
            <li key={feature.title} className={styles.item}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={styles.itemTitle}>{feature.title}</h3>
                <p className={styles.itemDesc}>{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
