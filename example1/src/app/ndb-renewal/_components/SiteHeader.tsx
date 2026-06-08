'use client';

import { useState } from 'react';
import styles from './SiteHeader.module.css';

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/ndb-renewal" className={styles.logo}>日本デェイブレイク株式会社</a>
        <button
          className={styles.menuBtn}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isOpen}
          aria-controls="site-nav"
        >
          <span className={`${styles.bar} ${isOpen ? styles.barTop : ''}`} />
          <span className={`${styles.bar} ${isOpen ? styles.barMid : ''}`} />
          <span className={`${styles.bar} ${isOpen ? styles.barBot : ''}`} />
        </button>
        <nav
          id="site-nav"
          className={`${styles.nav} ${isOpen ? styles.navOpen : ''}`}
          aria-label="メインナビゲーション"
        >
          <a href="#services" className={styles.navLink} onClick={closeMenu}>
            サービス
          </a>
          <a href="#recruit" className={styles.navLink} onClick={closeMenu}>
            採用情報
          </a>
          <a href="#contact" className={styles.navLink} onClick={closeMenu}>
            お問い合わせ
          </a>
        </nav>
      </div>
    </header>
  );
}
