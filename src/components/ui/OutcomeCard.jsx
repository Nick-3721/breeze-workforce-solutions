import React from "react";
import styles from "./OutComeCard.module.css";

export default function OutcomeCard({ title, description }) {
  return (
    <div className={styles.outcome_card}>
      <div className={styles.icon_container}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41.04 41.04">
          <g id="BG_colour">
            <g className={styles.cls_1}>
              <circle
                className={styles.cls_2}
                cx="20.52"
                cy="20.52"
                r="20.02"
              />
            </g>
            <path
              className={styles.cls_2}
              d="M20.52,41.04C9.2,41.04,0,31.83,0,20.52S9.2,0,20.52,0s20.52,9.21,20.52,20.52-9.21,20.52-20.52,20.52ZM20.52,1C9.76,1,1,9.76,1,20.52s8.76,19.52,19.52,19.52,19.52-8.76,19.52-19.52S31.28,1,20.52,1Z"
            />
            <path
              className={styles.cls_2}
              d="M15.92,29.51c-.38,0-.77-.15-1.06-.44l-5.8-5.8c-.59-.59-.59-1.54,0-2.12.59-.59,1.54-.59,2.12,0l4.73,4.73,13.93-13.93c.59-.59,1.54-.59,2.12,0s.59,1.54,0,2.12l-14.99,14.99c-.29.29-.68.44-1.06.44Z"
            />
          </g>
        </svg>
      </div>
      <h5 className={styles.outcome_title}>{title}</h5>
      <p className={styles.outcome_description}>{description}</p>
    </div>
  );
}
