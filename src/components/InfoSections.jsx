import React, { useState, useEffect } from 'react';
import allWatersImg from '../assets/allWaters.png';
import water06Img from '../assets/water_en/0_6/water_papaha.png';
import water5lImg from '../assets/water_en/5l/water_papaha.png';
import water19lImg from '../assets/water_en/19l/water_papaha.png';
import styles from './InfoSections.module.css';

const sections = [
  {
    title: 'Польза горной талой воды',
    text: `Горная талая вода — это источник чистоты и здоровья. Она содержит минимальное количество примесей, богата природными минералами и идеально подходит для ежедневного употребления. Такая вода способствует улучшению обмена веществ, поддерживает водный баланс и укрепляет иммунитет.`,
    image: allWatersImg,
    alt: 'Горная талая вода',
  },
  {
    title: 'Вода 0,6 литра',
    text: `Удобный формат для прогулок, занятий спортом и поездок. Легко брать с собой, чтобы всегда иметь под рукой источник свежести и энергии.`,
    image: water06Img,
    alt: 'Бутылка 0,6 литра',
  },
  {
    title: 'Вода 5 литров',
    text: `Идеальный объём для семьи или офиса. Подходит для приготовления пищи, чая и кофе, а также для ежедневного употребления всей семьёй.`,
    image: water5lImg,
    alt: 'Бутыль 5 литров',
  },
  {
    title: 'Вода 19 литров',
    text: `Экономичный вариант для дома и бизнеса. Большой объём — меньше забот о пополнении запаса чистой воды. Отлично подходит для кулеров.`,
    image: water19lImg,
    alt: 'Бутыль 19 литров',
  },
];

const InfoSections = () => {
  const [imagesLoaded, setImagesLoaded] = useState({});

  // Тест загрузки изображений
  useEffect(() => {
    console.log('InfoSections: Проверка импорта изображений');
    sections.forEach((section, index) => {
      console.log(`Секция ${index} изображение:`, section.image);
    });
  }, []);

  const handleImageLoad = (index) => {
    console.log(`InfoSections: Изображение ${index} загружено`);
    setImagesLoaded((prev) => ({ ...prev, [index]: true }));
  };

  const handleImageError = (index, src) => {
    console.error(`Ошибка загрузки изображения для секции ${index}:`, src);
    setImagesLoaded((prev) => ({ ...prev, [index]: false }));
  };

  return (
    <>
      {sections.map((section, index) => (
        <section key={index} className={styles.section}>
          <div className={styles.container}>
            <div className={styles.content}>
              <div className={styles.textBlock}>
                <h2 className={styles.title}>{section.title}</h2>
                <p className={styles.text}>{section.text}</p>
              </div>
              <div className={styles.imageBlock}>
                {!imagesLoaded[index] && (
                  <div className={styles.loadingPlaceholder}>
                    <div className={styles.loadingSpinner}></div>
                    <span>Загрузка изображения...</span>
                  </div>
                )}
                <img
                  src={section.image}
                  alt={section.alt}
                  className={`${styles.image} ${
                    !imagesLoaded[index] ? styles.loading : ''
                  }`}
                  onLoad={() => handleImageLoad(index)}
                  onError={(e) => handleImageError(index, e.target.src)}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default InfoSections;
