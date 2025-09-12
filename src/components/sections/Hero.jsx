import React from "react";
import styles from "./Hero.module.css";
import Button from "../ui/Button";
import Waves from "../ui/Waves";
import { useHubSpotModal } from "../../contexts/ModalContext";

export default function Hero() {
  const { openModal } = useHubSpotModal();

  return (
    <section className={styles.hero_section}>
      <Waves />
      <div className={styles.hero_content}>
        <div className="wrapper max-width-lg">
          <h1 className="centered-text">
            Bringing a Breath of{" "}
            <span className="italic yellow">Fresh Air</span> to Workforce
            Management
          </h1>
          <h3 className={styles.hero_subtitle}>
            Breeze helps NHS Trusts take control of temporary staffing, cutting
            costs, ensuring compliance, and improving workforce planning.
          </h3>
        </div>
        <div className="button_wrapper">
          <Button
            text="Request Demo"
            newTab={false}
            showArrow={true}
            onClick={() => openModal({ formType: "demo", title: "Request a Demo" })}  
          />
        </div>
      </div>
    </section>
  );
}
