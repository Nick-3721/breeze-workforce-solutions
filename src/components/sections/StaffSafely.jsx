import React from "react";
import styles from "./StaffSafely.module.css";
import QuestionsScroller from "./QuestionsScroller";

export default function StaffSafely() {
  return (
    <section id="staffing-safely" className={styles.staff_safely_section}>
      <div className={`wrapper max-width-md ${styles.contentWrapper}`}>
        <h1 className="centered-text">
          The Pressure to <span className="yellow italic">Staff Safely</span> Has Never Been Higher
        </h1>
        <h5 className="uppercase centered-text">
          Together we can uncover the solutions
        </h5>
      </div>
      <QuestionsScroller />

    </section>
  );
}
