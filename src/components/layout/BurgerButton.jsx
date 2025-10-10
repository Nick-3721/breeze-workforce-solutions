import React from "react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./BurgerButton.module.css";

export default function BurgerButton({
  openMobileNav,
  setOpenMobileNav,
  isBurgerHovered,
  setIsBurgerHovered,
}) {
  const toggleMenu = () => setOpenMobileNav(!openMobileNav);

  // Line animation variants
  const line1Variants = {
    closed: { rotate: 0, x: 0, y: 0 },
    open: { rotate: -45, x: 0, y: 5 },
    hovered: { y: 1 },
  };

  const line2Variants = {
    closed: { opacity: 1 },
    open: { opacity: 0 },
    hovered: { opacity: 1 },
  };

  const line3Variants = {
    closed: { rotate: 0, x: 0, y: 0 },
    open: { rotate: 45, x: 0, y: -5 },
    hovered: { y: -1 },
  };

  return (
    <motion.button
      className={styles.burger_button}
      onClick={toggleMenu}
      onHoverStart={() => setIsBurgerHovered(true)}
      onHoverEnd={() => setIsBurgerHovered(false)}
    >
      <div className={styles.burger_wrapper}>
        <motion.div
          variants={line1Variants}
          animate={
            isBurgerHovered && !openMobileNav
              ? "hovered"
              : openMobileNav
              ? "open"
              : "closed"
          }
          transition={{
            duration: isBurgerHovered ? 0.2 : 0.3,
            ease: "easeInOut",
          }}
          className={styles.line}
        />
        <motion.div
          variants={line2Variants}
          animate={
            isBurgerHovered && !openMobileNav
              ? "hovered"
              : openMobileNav
              ? "open"
              : "closed"
          }
          transition={{ duration: open ? 0.1 : 0.3, ease: "easeInOut" }}
          className={styles.line}
        />
        <motion.div
          variants={line3Variants}
          animate={
            isBurgerHovered && !openMobileNav
              ? "hovered"
              : openMobileNav
              ? "open"
              : "closed"
          }
          transition={{
            duration: isBurgerHovered ? 0.2 : 0.3,
            ease: "easeInOut",
          }}
          className={styles.line}
        />
      </div>
    </motion.button>
  );
}
