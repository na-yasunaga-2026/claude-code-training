import styles from './ServiceCta.module.css';

export default function ServiceCta() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>お気軽にご相談ください</h2>
        <p className={styles.desc}>
          サービスに関するご質問・ご相談は、お問い合わせフォームからお気軽にどうぞ。
        </p>
        <a
          href="https://ndbnet.co.jp/contact.html"
          className={styles.cta}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="お問い合わせフォームへ（新しいタブで開きます）"
        >
          お問い合わせフォームへ
        </a>
      </div>
    </section>
  );
}
