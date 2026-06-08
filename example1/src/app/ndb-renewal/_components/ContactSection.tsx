import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <h2 className={styles.sectionTitle}>お問い合わせ</h2>
        <p className={styles.lead}>
          サービスに関するご質問・ご相談はお気軽にお問い合わせください。
        </p>
        <a
          href="https://ndbnet.co.jp/contact.html"
          className={styles.contactBtn}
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
