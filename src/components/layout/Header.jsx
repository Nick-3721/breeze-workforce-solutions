import React from "react";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import StickyNav from "./StickyNav";
import { useHubSpotModal } from "../../contexts/ModalContext";
import styles from "./Header.module.css";

export default function Header() {
  const { openModal } = useHubSpotModal();

  return (
    <header className={styles.header}>
      <div className={`${styles.header_wrapper} wrapper`}>
        <div className={styles.header_grid}>
          <div className={styles.logo_container}>
            <a className={styles.logo_link} href="/">
              <Logo className={styles.breeze_logo} />
            </a>
          </div>

          <StickyNav />

          {/* <Button text="Request Demo" useTrackingMail={true} newTab={true} showArrow={true}  /> */}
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
    </header>
  );
}
