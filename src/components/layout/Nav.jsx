import React from "react";
import Button from "../ui/Button";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav_links}>
      <div className={styles.pill_nav}>
        <Button
          text="Staffing safely"
          href="#staffing-safely"
          variant="transparent"
        />
        <Button
          text="Take back control"
          href="#take-back-control"
          variant="transparent"
        />
        <Button
          text="How it works"
          href="#how-it-works"
          variant="transparent"
        />
      </div>
    </nav>
  );
}
