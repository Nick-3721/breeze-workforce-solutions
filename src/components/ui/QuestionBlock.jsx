import React from "react";
import styles from "./QuestionBlock.module.css";

export default function QuestionBlock({ text, className }) {
  return (
    <>
      {text && (
        <div className={`${styles.question_block} ${className}`}>
          <p className={styles.question}>{text}</p>
        </div>
      )}
    </>
  );
}
