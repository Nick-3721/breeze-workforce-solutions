import React from "react";
import { motion } from "framer-motion";
import styles from "./Button.module.css";
import { TRACKING_MAILTO } from "../../utils/constants";

const STAGGER = 0.027;

export default function Button({
  text,
  href,
  newTab,
  showArrow,
  variant,
  onClick,
  type,
  size = "md",
  className,
  useTrackingMail,
}) {
  const mailToLink = useTrackingMail ? TRACKING_MAILTO : href;

  const OFFSET = size === "sm" ? 20 : 22;

  const buttonClass =
    variant === "transparent"
      ? styles.transparent_button
      : variant === "navButton"
      ? styles.navButton
      : styles.yellow_button;
  const isLink = Boolean(mailToLink);
  const Component = isLink ? motion.a : motion.button;

  return (
    <Component
      initial="initial"
      whileHover="hovered"
      whileTap="pressed"
      className={`${styles.flip_link} ${buttonClass} ${
        size === "sm" ? styles.sm : ""
      } ${className || ""}`}
      {...(isLink
        ? {
            href: mailToLink,
            target: newTab ? "_blank" : undefined,
            rel: newTab ? "noopener noreferrer" : undefined,
          }
        : { type: type || "button" })}
      onClick={onClick}
      variants={{
        initial: { scale: 1 },
        pressed: { scale: 0.96 },
      }}
      transition={{
        type: "spring",
        stiffness: 155,
        damping: 26,
        mass: 1.05,
      }}
    >
      <div className={styles.button_content}>
        <div className={styles.first_text}>
          {text.split("").map((word, index, arr) => {
            return (
              <span className={styles.animated_words_wrapper} key={index}>
                <motion.span
                  className={styles.animated_words}
                  variants={{
                    initial: { y: 0 },
                    hovered: { y: -OFFSET },  // This is for word revolving, not letter
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 155,
                    damping: 28,
                    mass: 1.1,
                    delay: STAGGER * index,
                  }}
                >
                  {word}
                  {word === " " ? "\u00A0" : ""}
                  {/* {index < arr.length - 1 ? '\u00A0' : ''} */}{" "}
                  {/* This is for word revolving, not letter */}
                </motion.span>
              </span>
            );
          })}
        </div>

        <div className={styles.second_text}>
          {text.split("").map((word, index, arr) => {
            return (
              <span className={styles.animated_words_wrapper} key={index}>
                <motion.span
                  className={styles.animated_words}
                  variants={{
                    initial: { y: 22 },
                    hovered: { y: 0 },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 155,
                    damping: 28,
                    mass: 1.1,
                    delay: STAGGER * index,
                  }}
                >
                  {word}
                  {word === " " ? "\u00A0" : ""}
                  {/* {index < arr.length - 1 ? '\u00A0' : ''} */}{" "}
                  {/* This is for word revolving, not letter */}
                </motion.span>
              </span>
            );
          })}
        </div>
        {showArrow && (
          <motion.div
            className={styles.arrow_wrapper}
            variants={{
              initial: { x: 0 },
              hovered: { x: size === "sm" ? 4 : 6 },
            }}
            transition={{
              type: "spring",
              stiffness: 155,
              damping: 30,
              mass: 1.05,
              delay: STAGGER * text.split(" ").length,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={styles.arrow}
              viewBox="0 0 20.51 13.43"
            >
              <g>
                <path d="M11.9,0l-1.5.3c.6,2.8,3.1,4.6,5.5,5.7H0v1.5h15.9c-2.3,1.1-4.9,2.9-5.5,5.7l1.5.3c.9-4.3,8.3-6,8.6-6v-1.5c-.3,0-7.7-1.7-8.6-6Z" />
              </g>
            </svg>
          </motion.div>
        )}
      </div>
    </Component>
  );
}
