import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { useState } from 'react';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import styles from './ProductCarousel.module.css';

// Импорт изображений бутылок
import water06_1 from '../../assets/water_en/0_6/water_papaha.png';
import water06_2 from '../../assets/water_en/0_6/water_papaha_2.png';
import water06_3 from '../../assets/water_en/0_6/water_papaha_3.png';

import water5l_1 from '../../assets/water_en/5l/water_papaha.png';
import water5l_2 from '../../assets/water_en/5l/water_papaha_2.png';
import water5l_3 from '../../assets/water_en/5l/water_papaha_3.png';

import water19l_1 from '../../assets/water_en/19l/water_papaha.png';
import water19l_2 from '../../assets/water_en/19l/water_papaha_1.png';

const products = [
  {
    id: 1,
    name: 'Вода "Папаха" 0.6л',
    description:
      'Идеальный размер для ежедневного потребления. Удобная бутылка для активного образа жизни.',
    images: [water06_1, water06_2, water06_3],
    features: ['Портативность', 'Экологичность', 'Удобство'],
  },
  {
    id: 2,
    name: 'Вода "Папаха" 5л',
    description:
      'Отличный выбор для семьи. Большой объем для домашнего использования.',
    images: [water5l_1, water5l_2, water5l_3],
    features: ['Семейный размер', 'Экономичность', 'Долговечность'],
  },
  {
    id: 3,
    name: 'Вода "Папаха" 19л',
    description: 'Профессиональное решение для офисов и больших семей.',
    images: [water19l_1, water19l_2],
    features: [
      'Профессиональное использование',
      'Максимальная экономия',
      'Экологичность',
    ],
  },
];

const ProductCard = ({ product, index }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleImageChange = (newIndex) => {
    setActiveImageIndex(newIndex);
  };

  return (
    <motion.div
      className={styles.productCard}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
    >
      <div className={styles.imageContainer}>
        <div className={styles.imageGallery}>
          {product.images.map((image, imageIdx) => (
            <motion.img
              key={imageIdx}
              src={image}
              alt={`${product.name} - вид ${imageIdx + 1}`}
              className={`${styles.productImg} ${
                imageIdx === activeImageIndex ? styles.active : ''
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: imageIdx === activeImageIndex ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>
        <div className={styles.imageGlow} />
        <div className={styles.imageIndicators}>
          {product.images.map((_, imageIdx) => (
            <button
              key={imageIdx}
              className={`${styles.indicator} ${
                imageIdx === activeImageIndex ? styles.active : ''
              }`}
              onClick={() => handleImageChange(imageIdx)}
            />
          ))}
        </div>
      </div>

      <div className={styles.productInfo}>
        <div className={styles.productHeader}>
          <h3 className={styles.productTitle}>{product.name}</h3>
        </div>

        <p className={styles.productDesc}>{product.description}</p>

        <ul className={styles.featuresList}>
          {product.features.map((feature, featureIndex) => (
            <li key={featureIndex} className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <div className={styles.productFooter}>
          <button className={styles.buyButton}>Заказать сейчас</button>
        </div>
      </div>
    </motion.div>
  );
};

const ProductCarousel = () => {
  return (
    <section className={styles.carouselSection} id="products">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6 className={styles.subtitle}>
            Попробуйте воду такой, какой ее создала сама природа!
          </h6>
          <h2 className={styles.title}>Ассортимент воды «Папаха»</h2>
          <p className={styles.description}>
            Выберите подходящий объем для ваших потребностей. Каждая бутылка
            содержит
            <strong> кристально чистую горную воду</strong> с идеальным балансом
            минералов.
          </p>
        </motion.div>

        <div className={styles.carouselWrapper}>
          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className={styles.swiper}
            modules={[Autoplay, Pagination, Navigation]}
            pagination={{
              clickable: true,
              el: '.swiper-pagination',
              bulletClass: 'swiper-pagination-bullet',
              bulletActiveClass: 'swiper-pagination-bullet-active',
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            autoplay={{ delay: 5000, disableOnInteraction: true }}
            loop
          >
            {products.map((product, idx) => (
              <SwiperSlide key={idx} className={styles.slide}>
                <ProductCard product={product} index={idx} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="swiper-pagination" />
          <div className="swiper-button-prev" />
          <div className="swiper-button-next" />
        </div>

        <motion.div
          className={styles.ctaSection}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3>Где купить продукцию «Папаха»</h3>
          <div className={styles.retailers}>
            <div className={styles.retailer}>Wildberries</div>
            <div className={styles.retailer}>OZON</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCarousel;
