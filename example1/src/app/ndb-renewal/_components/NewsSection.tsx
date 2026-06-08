import styles from './NewsSection.module.css';

export default function NewsSection() {
  return (
    <section className={styles.section} id="news">
      <div className={styles.inner}>
        <h2 className={styles.sectionTitle}>お知らせ</h2>
        <p className={styles.message}>
          最新のお知らせは公式サイトをご確認ください。
        </p>
        <a
          href="https://ndbnet.co.jp/news.html"
          className={styles.moreLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="お知らせ一覧を見る（新しいタブで開きます）"
        >
          お知らせ一覧を見る <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
