import React from "react";
import styles from "./CallToAction.module.css";
import Button from "../ui/Button";
import Waves from "../ui/Waves";

export default function CallToAction() {
  return (
    <section className={styles.c2a_section}>
      <div className={styles.content}>
        <div className="wrapper">
          <h1>Ready to take control</h1>
          <p>
            Let’s talk about how Breeze can help you transform your approach to
            temporary staffing.
          </p>
          <Button
            text="Learn More"
            href="mailto:info@yourworld.com"
            newTab={true}
            showArrow={true}
          />
        </div>
      </div>
      <Waves offsetBottom={-100} offsetTop={-100} />
    </section>
  );
}
