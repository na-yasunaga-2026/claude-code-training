import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <h1 className={styles.heading}>
          お客様と共に、<br />情報技術で未来を創る。
        </h1>
        <p className={styles.subCopy}>
          日本デェイブレイクは、情報システムの企画・開発から保守・運用まで、
          お客様のビジネスを一貫して支援します。
        </p>
        <div className={styles.ctas}>
          <a href="#contact" className={styles.primaryBtn}>
            お問い合わせ
          </a>
          <a
            href="https://ndbnet.co.jp/recruit/"
            className={styles.secondaryBtn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="採用情報（新しいタブで開きます）"
          >
            採用情報
          </a>
        </div>
      </div>
    </section>
  );
}
