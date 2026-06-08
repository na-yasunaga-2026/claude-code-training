import styles from './PageHero.module.css';

export default function PageHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <nav aria-label="パンくずリスト" className={styles.breadcrumb}>
          <ol className={styles.breadcrumbList}>
            <li>
              <a href="/ndb-renewal">ホーム</a>
            </li>
            <li aria-current="page">サービス</li>
          </ol>
        </nav>
        <p className={styles.label} aria-hidden="true">
          SERVICE MENU
        </p>
        <h1 className={styles.title}>サービスメニュー</h1>
        <p className={styles.subtitle}>情報システムのライフサイクルを支えるサービスメニュー</p>
        <p className={styles.desc}>
          お客様の発展と繁栄に貢献できますよう、情報システムのライフサイクル全般を一貫してサポートします。
        </p>
      </div>
    </section>
  );
}
