import React, { useEffect, useRef } from "react";
import { useInView, animate} from "framer-motion";
import styles from "./NumberCounter.module.css";

export default function NumberCounter({ from, to, prefix, suffix}) {
  const numberRef = useRef();
  const isInView = useInView(numberRef, { once: false }); 
  const [value, setValue] = React.useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: 1.5,
        ease: "easeOut",
        onUpdate(latest) {
          setValue(latest);
        },
      });

      return () => controls.stop();
    }
  }, [isInView, from, to, prefix, suffix]);

  return (
    <p ref={numberRef} className={styles.number_counter}>
      {prefix}
      {value.toFixed(0)}
      <span className="yellow">
        {suffix}
      </span>
    </p>
  );
}