import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import styles from "./Nav.module.css";

export default function Nav() {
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
        </li>
        <li>
          <Button
            text="Staffing safely"
            href="#staffing-safely"
            variant="navButton"
            size="sm"
          />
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
