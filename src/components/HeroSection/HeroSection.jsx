import styles from './HeroSection.module.css';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// Импорт изображений бутылок для галереи
import heroImg from '../../assets/water_en/0_6/water_papaha.png';
import heroImg2 from '../../assets/water_en/0_6/water_papaha_2.png';
import heroImg3 from '../../assets/water_en/0_6/water_papaha_3.png';

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [heroImg, heroImg2, heroImg3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className={styles.hero} id="hero">
      {/* Анимированные капли воды */}
      <div className={styles.waterDrops}>
        <motion.div
          className={styles.drop}
          animate={{ y: [0, 100, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ left: '10%', animationDelay: '0s' }}
        />
        <motion.div
          className={styles.drop}
          animate={{ y: [0, 100, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ left: '20%', animationDelay: '1s' }}
        />
        <motion.div
          className={styles.drop}
          animate={{ y: [0, 100, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ left: '80%', animationDelay: '2s' }}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            className={styles.textBlock}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h6 className={styles.subtitle}>ПРИРОДА ВНУТРИ</h6>
            <h1 className={styles.title}>
              Вода - первая стихия, в которую попадает человек в момент
              зарождения жизни
            </h1>
            <p className={styles.description}>
              Находясь под сердцем мамы, малыш получает{' '}
              <strong>все самое необходимое</strong>. Примерно 97% жидкости —
              вода, в которой растворены самые разные питательные вещества:
              протеины, минеральные соли (Ca, Na, Mg).
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>97%</span>
                <span className={styles.statLabel}>
                  нашего организма состоит из воды
                </span>
              </div>
            </div>
            <div className={styles.quote}>
              <p>
                "Вода - это источник жизни, ведь в утробе матери мы девять
                месяцев окружены водой…"
              </p>
              <span className={styles.author}>— Пауло Коэльо</span>
            </div>
          </motion.div>

          <motion.div
            className={styles.imageBlock}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className={styles.imageWrapper}>
              <div className={styles.imageGallery}>
                {heroImages.map((image, index) => (
                  <motion.img
                    key={index}
                    src={image}
                    alt={`Вода Папаха - вариант ${index + 1}`}
                    className={`${styles.heroImg} ${
                      index === currentImageIndex ? styles.active : ''
                    }`}
                    style={{
                      opacity: index === currentImageIndex ? 1 : 0,
                      display: index === currentImageIndex ? 'block' : 'none',
                    }}
                  />
                ))}
              </div>
              <div className={styles.imageGlow} />
              <div className={styles.imageIndicators}>
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    className={`${styles.imageIndicator} ${
                      index === currentImageIndex ? styles.active : ''
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Показать изображение ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
