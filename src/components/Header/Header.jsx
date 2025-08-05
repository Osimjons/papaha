import styles from './Header.module.css';
import logo from '../../assets/icons_en/icon/vector/logo.svg';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#hero', label: 'Главная стихия', id: 'hero' },
  { href: '#about', label: 'О нашей воде', id: 'about' },
  { href: '#production', label: 'Об источнике', id: 'production' },
  { href: '#products', label: 'Ассортимент', id: 'products' },
  { href: '#reviews', label: 'Отзывы', id: 'reviews' },
  { href: '#contacts', label: 'Контакты', id: 'contacts' },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navLinks[0].href);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Проверяем, прокручена ли страница
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);

      // Определяем активную секцию
      let current = navLinks[0].href;
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = link.href;
          }
        }
      }
      setActive(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a className={styles.logoWrap} href="/">
          <img src={logo} alt="Логотип Папаха Вода" className={styles.logo} />
        </a>

        <nav className={`${styles.nav} ${open ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                active === link.href ? styles.active : ''
              }`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.contactInfo}>
          <a href="tel:+70000000" className={styles.phone}>
            +7 (000) 00-00-00
          </a>
          <button className={styles.contactButton}>Связаться с нами</button>
        </div>

        <button
          className={`${styles.burger} ${open ? styles.open : ''}`}
          aria-label="Открыть меню"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.burgerLine}></span>
          <span className={styles.burgerLine}></span>
          <span className={styles.burgerLine}></span>
        </button>
      </div>
    </header>
  );
};
