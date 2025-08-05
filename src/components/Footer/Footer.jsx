import styles from './Footer.module.css';
import logo from '/logo.svg';

const Footer = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const headerHeight = 80;
      const targetPosition = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };
  return (
    <footer className={styles.footer} id="contacts">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <div className={styles.logoSection}>
              <a href="/">
                <img
                  src={logo}
                  alt="Логотип Папаха Вода"
                  className={styles.logo}
                />
              </a>
              <h3 className={styles.brand}>Папаха Вода</h3>
              <p className={styles.tagline}>
                Природная сила горной воды для вашего здоровья
              </p>
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Контакты</h4>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📧</span>
                <a href="mailto:info@papaha.ru" className={styles.contactLink}>
                  info@papaha.ru
                </a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <a href="tel:+70000000" className={styles.contactLink}>
                  +7 (000) 00-00-00
                </a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>🏢</span>
                <span className={styles.contactText}>
                  Офис: Москва, ул. 2-я Звенигородская, д. 13 стр. 42
                </span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>🏭</span>
                <span className={styles.contactText}>
                  Производство: Владимирская область, Меленковский район, с.
                  Архангел, 2Б
                </span>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Где купить</h4>
            <div className={styles.retailers}>
              <a href="#" className={styles.retailer}>
                Wildberries
              </a>
              <a href="#" className={styles.retailer}>
                OZON
              </a>
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Навигация</h4>
            <nav className={styles.footerNav}>
              <a
                href="#hero"
                className={styles.footerLink}
                onClick={(e) => scrollToSection(e, '#hero')}
              >
                Главная стихия
              </a>
              <a
                href="#about"
                className={styles.footerLink}
                onClick={(e) => scrollToSection(e, '#about')}
              >
                О нашей воде
              </a>
              <a
                href="#production"
                className={styles.footerLink}
                onClick={(e) => scrollToSection(e, '#production')}
              >
                Об источнике
              </a>
              <a
                href="#products"
                className={styles.footerLink}
                onClick={(e) => scrollToSection(e, '#products')}
              >
                Ассортимент
              </a>
              <a
                href="#reviews"
                className={styles.footerLink}
                onClick={(e) => scrollToSection(e, '#reviews')}
              >
                Отзывы
              </a>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} Папаха Вода. Все права защищены.
          </div>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink} aria-label="Telegram">
              📱
            </a>
            <a href="#" className={styles.socialLink} aria-label="WhatsApp">
              💬
            </a>
            <a href="#" className={styles.socialLink} aria-label="VK">
              📘
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
