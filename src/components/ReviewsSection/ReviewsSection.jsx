import styles from './ReviewsSection.module.css';
import { motion } from 'framer-motion';

const reviews = [
  {
    id: 1,
    name: 'Анна',
    text: 'Очень вкусная и мягкая вода! Покупаю только Папаха для всей семьи уже больше года. Качество стабильно высокое.',
  },
  {
    id: 2,
    name: 'Михаил',
    text: 'Отличное качество, всегда свежая. Доставка быстрая и удобная. Рекомендую всем знакомым!',
  },
  {
    id: 3,
    name: 'Лейла',
    text: 'Пьем всей семьей уже год, чувствуем себя лучше. Вода действительно чистая и полезная. Спасибо!',
  },
  {
    id: 4,
    name: 'Дмитрий',
    text: 'Заказываю воду в офис. Сотрудники довольны, доставка точно по расписанию. Отличный сервис!',
  },
];

const ReviewsSection = () => {
  return (
    <section className={styles.reviews} id="reviews">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.title}>Отзывы наших клиентов</h2>
          <p className={styles.subtitle}>
            Что говорят о нас наши довольные клиенты
          </p>
        </motion.div>

        <div className={styles.list}>
          {reviews.map((review, idx) => (
            <motion.div
              className={styles.review}
              key={review.id}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <div className={styles.quoteIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p className={styles.text}>{review.text}</p>
              <div className={styles.author}>
                <div className={styles.authorAvatar}>
                  {review.name.charAt(0).toUpperCase()}
                </div>
                <span className={styles.name}>{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
