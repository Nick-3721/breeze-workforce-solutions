import React from "react";
import Logo from "../ui/Logo";
import styles from "./Footer.module.css";
import TextLink from "../ui/TextLink";

export default function Footer() {
  return (
    <footer>
      <div className="wrapper">
        <div className={styles.footer_grid}>
          <div className={styles.logo_container}>
            <a className={styles.logo_link} href="/">
              <Logo className={styles.breeze_logo} />
            </a>
          </div>
          <div className={styles.footer_copyright}>
            <p>© Your World Recruitment Group Limited.</p>
            <p>Breeze WorkForce Solutions is part of The Your World Group</p>
          </div>
          <div className={styles.footer_links}>
            <TextLink
              text="Privacy Notice"
              href="https://www.yourworldrecruitmentgroup.com/privacy-notice"
            />
            <TextLink
              text="Terms and Conditions"
              href="https://www.yourworld.com/uk/terms-and-conditions"
            />
            <TextLink
              text="Anti-Slavery Statement"
              href="https://www.yourworldrecruitmentgroup.com/assets/Anti-Slavery-and-Human-Trafficking-YWRG-2025-V1.pdf"
            />
            <TextLink
              text="Carbon Reduction Plan"
              href="https://www.yourworld.com/public/frontend/uploads/Carbon-reduction-plan-2025.pdf"
            />
            <TextLink
              text="Complaints Policy"
              href="https://www.yourworld.com/public/frontend/uploads/Clinical-Complaints-Policy---YWRG.pdf"
            />
            <TextLink
              text="Duty of Candour"
              href="https://www.yourworld.com/public/frontend/assets/images/Duty-of-Candour-Annual-Report-2024.pdf"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
