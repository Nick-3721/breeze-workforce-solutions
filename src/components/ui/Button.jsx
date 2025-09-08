import React from "react";
import styles from "./Button.module.css";
import { motion } from "framer-motion";

const DURATION = 1.5;
const STAGGER = 0.12;

export default function Button({ text, href, newTab, showArrow, variant }) {
  const buttonClass = variant === 'transparent' ? styles.transparent_button : styles.yellow_button;

  return (
    <motion.a
      initial="initial"
      whileHover="hovered"
      whileTap="pressed"
      className={`${styles.flip_link } ${buttonClass}`}
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      variants={{
        initial: { scale: 1 },
        pressed: { scale: 0.98 },
      }}
      transition={{
        type: "spring", stiffness: 500,
        damping: 30,
      }}
    >
      <div className={styles.button_content}>
        <div className={styles.first_text}>
          {text.split(" ").map((word, index, arr) => {
            return (
              <span className={styles.animated_words_wrapper} key={index}>
                <motion.span
                  className={styles.animated_words}
                  variants={{
                    initial: { y: 0 },
                    hovered: { y: "-120%" },
                  }}
                  transition={{
                    duration: DURATION,
                    ease: "easeOut",
                    delay: STAGGER * index,
                    type: "spring", stiffness: 500,
                    damping: 50,
                  }}
                >
                  {word}
                  {index < arr.length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            );
          })}
        </div>

        <div className={styles.second_text}>
          {text.split(" ").map((word, index, arr) => {
            return (
              <span className={styles.animated_words_wrapper} key={index}>
                <motion.span
                  className={styles.animated_words}
                  variants={{
                    initial: { y: "120%" },
                    hovered: { y: 0 },
                  }}
                  transition={{
                    duration: DURATION,
                    ease: "easeInOut",
                    delay: STAGGER * index,
                    type: "spring", stiffness: 500,
                    damping: 50,
                  }}
                >
                  {word}
                  {index < arr.length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            );
          })}
        </div>
        {showArrow && <motion.div 
          className={styles.arrow_wrapper}
          variants={{
            initial: { x: 0 },
            hovered: { x: -6 },
          }}
          transition={{
            duration: DURATION,
            delay: STAGGER * text.split(" ").length,
            type: "spring", stiffness: 200,
            damping: 40,
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={styles.arrow} viewBox="0 0 20.51 13.43">
            <g>
              <path d="M11.9,0l-1.5.3c.6,2.8,3.1,4.6,5.5,5.7H0v1.5h15.9c-2.3,1.1-4.9,2.9-5.5,5.7l1.5.3c.9-4.3,8.3-6,8.6-6v-1.5c-.3,0-7.7-1.7-8.6-6Z"/>
            </g>
          </svg>
        </motion.div>}
      </div>
    </motion.a>
  );
}






