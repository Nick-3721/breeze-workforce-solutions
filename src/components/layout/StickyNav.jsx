import React from "react";
import styles from "./StickyNav.module.css";
import { motion } from "framer-motion";

export default function StickyNav() {
  return (
    <nav className={styles.sticky_nav}>
      <ul>
        <li>
          <motion.a
            href="#take-back-control"
            whileHover="hovered"
            whileTap="pressed"
            variants={{
              initial: { scale: 1 },
              pressed: { scale: 0.98 },
            }}
          >
            Take back control
          </motion.a>
        </li>
        <li>
          <motion.a
            href="#staffing-safely"
            initial="initial"
            whileHover="hovered"
            whileTap="pressed"
            variants={{
              initial: { scale: 1 },
              pressed: { scale: 0.98 },
            }}
          >
            Staffing safely
          </motion.a>
        </li>
        <li>
          <motion.a
            href="#how-it-works"
            whileHover="hovered"
            whileTap="pressed"
            variants={{
              initial: { scale: 1 },
              pressed: { scale: 0.98 },
            }}
          >
            How it works
          </motion.a>
        </li>
      </ul>
    </nav>
  );
}
