import { works } from "../../data/works.ts";
import WorkCard from "./WorkCard.tsx";
import styles from "./Works.module.css";

export default function Works() {
  return (
    <section id="works" className={styles.works}>
      <img src="/images/icon/line.png" alt="" className={styles.line} />
      <h2 className={styles.heading}>作品集</h2>

      <div className={styles.grid}>
        {works.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </div>
    </section>
  );
}