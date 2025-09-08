import React, { useRef } from "react";
import styles from "./WordScroller.module.css";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Paragraph({ value }) {
  const element = useRef(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ["start 0.75", "start 0.25"],
  });

  const words = value.split(" ");
  return (
    <p className={styles.paragraph} ref={element}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={index} range={[start, end]} progress={scrollYProgress}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

const Word = ({ children, range, progress }) => {
  const letters = children.split("");
  const amount = range[1] - range[0];
  const step = amount / children.length;
  return (
    <span className={styles.word}>
      {letters.map((letter, index) => {
        const start = range[0] + step * index;
        const end = range[0] + step * (index + 1);
        return (
          <Letter key={index} range={[start, end]} progress={progress}>
            {letter}
          </Letter>
        );
      })}
    </span>
  );
};

const Letter = ({ children, range, progress }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span>
      <span className={styles.shadow}>{children}</span>
      <motion.span className={styles.letter} style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
};
