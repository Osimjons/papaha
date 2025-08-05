import styles from './ProductionSection.module.css';
import { motion } from 'framer-motion';
import prodImg from '../../assets/water_en/19l/water_papaha_1.png';

const ProductionSection = () => {
  return (
    <section className={styles.productionSection} id="production">
      <motion.div
        className={styles.textBlock}
        initial={{ x: -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <h2 className={styles.title}>Современное производство</h2>
        <p className={styles.text}>
          Вся вода проходит многоступенчатую фильтрацию и контроль качества на
          современном оборудовании. Мы гарантируем чистоту и безопасность
          каждого литра.
        </p>
      </motion.div>
      <motion.div
        className={styles.imageBlock}
        initial={{ x: 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <img
          src={prodImg}
          alt="Производство воды Папаха"
          className={styles.productionImg}
        />
      </motion.div>
    </section>
  );
};

export default ProductionSection;
