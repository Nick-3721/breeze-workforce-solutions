import HeadshotBubble from "../ui/HeadshotBubble";
import styles from "./ScrollingLine.module.css";

export default function ScrollingLine({ items, velocity = 50, direction, string, index = 0 }) {
  const animationDuration = 100 / velocity; // Convert velocity to duration
  
  // Create offset for each line to stagger the starting positions
  const offset = (index * 20) % 100; // 20% offset per line, wrapping at 100%
  
  const containerStyle = {
    animationName: direction === "left" ? styles.scrollLeft : styles.scrollRight,
    animationDuration: `${animationDuration}s`,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    animationDelay: `-${(animationDuration * offset) / 100}s`, // Start at different positions
  };

  // Repeat items enough times to ensure smooth scrolling across viewport
  const repeatedItems = [];
  for (let i = 0; i < 6; i++) { // Create 6 copies to ensure coverage
    repeatedItems.push(...items);
  }

  return (
    <div className={styles.carousel_wrapper}>
      <div 
        className={styles.carousel_container}
        style={containerStyle}
      >
        {repeatedItems.map((item, i) => (
          <div key={i} className={styles.carousel_item}>
            <HeadshotBubble string={string} {...item} />
          </div>
        ))}
      </div>
    </div>
  );
}
