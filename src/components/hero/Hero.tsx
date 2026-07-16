import styles from './Hero.module.css';

export default function Hero() {
  return ( 
    <section className={styles.hero}>

      <div className={styles.profileImageContainer}>
        <img src="/images/icon/profile.png" alt="Profile Image" />
      </div>

      <h1 className={styles.name}>AKINA FUJII / fuji1403</h1>
  
    </section>
  );
};
