import styles from './RecruitSection.module.css';

const points = [
  {
    title: '未経験者歓迎の採用',
    desc: 'プログラマ候補として入社し、基礎から実践を積み上げられます。',
  },
  {
    title: '充実した研修制度',
    desc: '入社後の研修で、技術と業務知識をしっかり身につけられます。',
  },
  {
    title: '男女ともに働きやすい環境',
    desc: '育児休暇・時短勤務制度を整備し、ライフステージの変化にも対応できます。',
  },
];

export default function RecruitSection() {
  return (
    <section className={styles.section} id="recruit">
      <div className={styles.inner}>
        <h2 className={styles.sectionTitle}>エンジニアとして成長できる環境</h2>
        <p className={styles.lead}>
          日本デェイブレイクは、未経験からプログラマとしてキャリアをスタートできる環境を整えています。
          研修制度や育児休暇・時短勤務など、長く働き続けるための仕組みを大切にしています。
        </p>
        <ul className={styles.points}>
          {points.map((point) => (
            <li key={point.title} className={styles.point}>
              <span className={styles.check} aria-hidden="true">✓</span>
              <div>
                <strong className={styles.pointTitle}>{point.title}</strong>
                <p className={styles.pointDesc}>{point.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <a
          href="https://ndbnet.co.jp/recruit/"
          className={styles.recruitBtn}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="採用情報を見る（新しいタブで開きます）"
        >
          採用情報を見る
        </a>
      </div>
    </section>
  );
}
