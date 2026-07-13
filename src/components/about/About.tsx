import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about}>
      <img src="/images/icon/line.png" alt="" className={styles.line} />
      <h2 className={styles.title}>自己紹介</h2>

      <p className={styles.text}>
        fuji1403と申します。
        <br />
        プログラミングスクールでWeb制作を学び、
        <br />
        Webコーダーとして活動しています。
      </p>
      <p className={styles.text}>
        学習言語：HTML, CSS, JavaScript, TypeScript, React, PHP
      </p>
      <br />
        <a
          href="https://crowdworks.jp/public/employees/6455902"
          target="_blank"
          rel="noopener noreferrer"
        >
          クラウドワークスのプロフィールを見る
        </a>
    </section>
  );
};
