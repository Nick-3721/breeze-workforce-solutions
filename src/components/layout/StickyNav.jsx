import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import styles from "./StickyNav.module.css";

export default function StickyNav() {
  return (
    <nav className={styles.sticky_nav}>
      <ul>
        <li>
          <Button
            text="Take back control"
            href="#take-back-control"
            variant="navButton"
            size="sm"
            />
          {/* <motion.a
            href="#take-back-control"
            whileHover="hovered"
            whileTap="pressed"
            variants={{
              initial: { scale: 1 },
              pressed: { scale: 0.98 },
            }}
          >
            Take back control
          </motion.a> */}
        </li>
        <li>
          <Button
            text="Staffing safely"
            href="#staffing-safely"
            variant="navButton"
            size="sm"
          />
          {/* <motion.a
            href="#staffing-safely"
            whileHover="hovered"
            whileTap="pressed"
            variants={{
              initial: { scale: 1 },
              pressed: { scale: 0.98 },
            }}
          >
            Staffing safely
          </motion.a> */}
        </li>
        <li>
          <Button
            text="How it works"
            href="#how-it-works"
            variant="navButton"
            size="sm"
          />
        </li>
      </ul>
    </nav>
  );
}
