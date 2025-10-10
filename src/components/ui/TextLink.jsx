import React from "react";
import styles from "./TextLink.module.css";
import { motion } from "framer-motion";

export default function TextLink({
  text,
  href,
  newWindow = true,
  onClick,
  large = false,
}) {
  const content = (
    <motion.div
      initial="initial"
      whileHover="hovered"
      whileTap="pressed"
      variants={{
        initial: { x: "-1.25rem" },
        hovered: { x: 0 },
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 26,
        ease: "easeInOut",
      }}
      className={styles.link_wrapper}
    >
      <div className={styles.arrow_container}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={styles.arrow}
          viewBox="0 0 20.51 13.43"
        >
          <g>
            <path d="M11.9,0l-1.5.3c.6,2.8,3.1,4.6,5.5,5.7H0v1.5h15.9c-2.3,1.1-4.9,2.9-5.5,5.7l1.5.3c.9-4.3,8.3-6,8.6-6v-1.5c-.3,0-7.7-1.7-8.6-6Z" />
          </g>
        </svg>
      </div>
      <p className={`${styles.link_text} ${large ? styles.large : ""}`}>
        {text}
      </p>
    </motion.div>
  );

  return( href ? (
    <a
      href={href}
      target={newWindow ? "_blank" : undefined}
      rel={newWindow ? "noopener noreferrer" : undefined}
      className={styles.link}
      onClick={onClick}
    >
      {content}
    </a>
  ) : (
    <button type="button" className={styles.link} onClick={onClick}>
      {content}
    </button>
  ));
}
