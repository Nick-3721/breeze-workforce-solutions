import React from "react";
import styles from "./CallToAction.module.css";
import Button from "../ui/Button";
import Waves from "../ui/Waves";
import { useHubSpotModal } from "../../contexts/ModalContext";

export default function CallToAction() {
  const { openModal } = useHubSpotModal();

  return (
    <section className={styles.c2a_section}>
      <div className={styles.content}>
        <div className="wrapper">
          <h2 className="h1">Ready to Take Control</h2>
          <p>
            Let’s talk about how Breeze can help you transform your approach to
            temporary staffing.
          </p>
          <Button
            text="Request Demo"
            newTab={false}
            showArrow={true}
            onClick={() =>
              openModal({ formType: "demo", title: "Request a Demo" })
            }
          />
        </div>
      </div>
      <Waves offsetBottom={-100} offsetTop={-100} />
    </section>
  );
}
