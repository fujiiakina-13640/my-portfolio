import style from "./Footer.module.css";

const Footer = () => {
  return (
    <section className={style.Footer}>
      <small className={style.FooterText}>&copy; 2026 fuji1403</small>
      <address>
        <a className={style.FooterLink} href="https://x.com/fuji1403" target="_blank">
          <img src="/images/icon/X-logo.png" alt="X logo" width="30" height="30"/>
        </a>
        <a className={style.FooterLink} href="https://www.instagram.com/fuji.1403/" target="_blank">
          <img src="/images/icon/Instagram_logo.png" alt="Instagram logo" width="30" height="30"/>
        </a>
      </address>
      
    </section>
  );
};

export default Footer;