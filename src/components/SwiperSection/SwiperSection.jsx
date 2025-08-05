import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from './SwiperSection.module.css';

import allWatersImg from '../../assets/allWaters.png';
import water06Img from '../../assets/water_en/0_6/water_papaha.png';
import water5lImg from '../../assets/water_en/5l/water_papaha.png';
import water19lImg from '../../assets/water_en/19l/water_papaha.png';

export const SwiperSection = () => {
  return (
    <div className={styles.swiperWrapper}>
      <h2 className={styles.sectionTitle}>Наша продукция</h2>
      <Swiper
        className={styles.mySwiper}
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        spaceBetween={32}
        slidesPerView={1}
        speed={2500}
        style={{ borderRadius: 24 }}
      >
        <SwiperSlide>
          <div className={styles.slideContent}>
            <img
              src={allWatersImg}
              alt="Горная талая вода"
              className={styles.slideImg}
            />
            <div className={styles.slideText}>
              Горная талая вода — чистота и здоровье
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.slideContent}>
            <img src={water06Img} alt="0,6 литра" className={styles.slideImg} />
            <div className={styles.slideText}>Удобно брать с собой — 0,6 л</div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.slideContent}>
            <img src={water5lImg} alt="5 литров" className={styles.slideImg} />
            <div className={styles.slideText}>Для семьи и офиса — 5 л</div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.slideContent}>
            <img
              src={water19lImg}
              alt="19 литров"
              className={styles.slideImg}
            />
            <div className={styles.slideText}>Экономия и удобство — 19 л</div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};
