import styles from './AboutSection.module.css';
import { motion } from 'framer-motion';

const AboutSection = () => {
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
  const waterComposition = [
    {
      element: 'HCO₃⁻',
      name: 'Гидрокарбонаты',
      value: '150-350',
      unit: 'мг/л',
      benefit: 'Улучшают пищеварение',
    },
    {
      element: 'Ca²⁺',
      name: 'Кальций',
      value: '10-110',
      unit: 'мг/л',
      benefit: 'Укрепляют кости и зубы',
    },
    {
      element: 'Mg²⁺',
      name: 'Магний',
      value: '5-50',
      unit: 'мг/л',
      benefit: 'Снижают уровень стресса',
    },
    {
      element: 'SO₄²⁻',
      name: 'Сульфаты',
      value: '0,5-50',
      unit: 'мг/л',
      benefit: 'Поддерживают обмен веществ',
    },
    {
      element: 'Cl⁻',
      name: 'Хлориды',
      value: '0,1-100',
      unit: 'мг/л',
      benefit: 'Регулируют водный баланс',
    },
    {
      element: 'Na⁺',
      name: 'Натрий',
      value: '0,1-50',
      unit: 'мг/л',
      benefit: 'Поддерживают кислотно-щелочной баланс',
    },
    {
      element: 'K⁺',
      name: 'Калий',
      value: '0,1-50',
      unit: 'мг/л',
      benefit: 'Нормализуют сердечную деятельность',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6 className={styles.subtitle}>
            Узнайте, в чем природная польза воды «Папаха»!
          </h6>
          <h2 className={styles.title}>Природная сила воды «Папаха»</h2>
          <p className={styles.description}>
            <strong>
              Сбалансированное содержание минералов и микроэлементов
            </strong>{' '}
            делает нашу воду уникальным природным источником здоровья и
            жизненной энергии.
          </p>
        </motion.div>

        <motion.div
          className={styles.compositionGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {waterComposition.map((item, index) => (
            <motion.div
              key={index}
              className={styles.compositionItem}
              variants={itemVariants}
            >
              <div className={styles.elementSymbol}>{item.element}</div>
              <div className={styles.elementInfo}>
                <h4 className={styles.elementName}>{item.name}</h4>
                <div className={styles.elementValue}>
                  {item.value} {item.unit}
                </div>
                <p className={styles.elementBenefit}>{item.benefit}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className={styles.features}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className={styles.feature}>
            <div className={styles.featureIcon}>💧</div>
            <h3>Умеренная минерализация</h3>
            <p>
              0,15-0,6 г/л позволяет пить воду в любом количестве без вреда для
              здоровья
            </p>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>🌿</div>
            <h3>«Живая» вода</h3>
            <p>
              Уникальный продукт из самоизливающегося источника без химической
              обработки
            </p>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>🏔️</div>
            <h3>Горное происхождение</h3>
            <p>
              Добывается в экологически чистом районе Кавказа с богатой
              минеральной базой
            </p>
          </div>
        </motion.div>

        <motion.div
          className={styles.ctaSection}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3>
            Наслаждайтесь уникальным вкусом и ценными свойствами нашей воды
          </h3>
          <p>
            <strong>Вода - главнейший компонент всех клеток,</strong> а водный
            баланс в организме - ключ к физическому и эмоциональному здоровью
            человека.
          </p>
          <a
            href="#products"
            className={styles.ctaButton}
            onClick={(e) => scrollToSection(e, '#products')}
          >
            Попробовать воду
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
