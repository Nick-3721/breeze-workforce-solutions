import { useRef, useEffect, useState } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import HeadshotBubble from "../ui/HeadshotBubble";
import styles from "./ScrollingLine.module.css";

export default function ScrollingLine({ items, velocity, direction, string }) {
  const directionFactor = direction === "right" ? -1 : 1;
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const x = useRef(0);

  useEffect(() => {
    if (containerRef.current) {
      // width of ONE set, not the duplicated set
      setWidth(containerRef.current.scrollWidth / 2);
    }
  }, [items]);

useAnimationFrame(() => {
  x.current += direction === "left" ? -velocity : velocity;

  // wrap for seamless looping
  if (direction === "left" && x.current <= -width) {
    x.current += width;
  }
  if (direction === "right" && x.current >= 0) {
    x.current -= width;
  }

  if (containerRef.current) {
    containerRef.current.style.transform = `translateX(${x.current}px)`;
  }
});

  return (
    <motion.div ref={containerRef} className={styles.carousel_container}>
      {[...items, ...items].map((item, i) => (
        <div key={i} className={styles.carousel_item}>
          <HeadshotBubble string={string} {...item} />
        </div>
      ))}
    </motion.div>
  );
}
