import React, { useState } from "react";
import Logo from "../ui/Logo";
import styles from "./Footer.module.css";
import TextLink from "../ui/TextLink";
import HubSpotFormModal from "../ui/HubSpotFormModal";
import Button from "../ui/Button";

const getCurrentYear = () => new Date().getFullYear();
const currentYear = getCurrentYear();

export default function Footer() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <>
      <footer>
        <div className="wrapper">
          <div className={styles.footer_grid}>
            <div className={styles.column}>
              <a className={styles.logo_link} href="/">
                <Logo className={styles.breeze_logo} />
              </a>
              <div className={styles.footer_copyright}>
                <p className="bold">
                  © {currentYear} Your World Recruitment Group Limited.
                </p>
                <p>
                  Breeze WorkForce Solutions is part of The Your World Group
                </p>
              </div>
            </div>

            <div className={styles.column}>
              <p className={styles.Column_title}>Legal</p>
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

            <div className={styles.column}>
              <p className={styles.Column_title}>Contact</p>
              <TextLink text="020 7220 0811" href="tel:+442072220811" />
              <TextLink
                text="solutions@breeze.work"
                href="mailto:solutions@breeze.work"
              />
              <TextLink
                text="LinkedIn"
                href="https://www.linkedin.com/company/breeze-workforce-solutions/"
              />
              <div className={styles.button_container}>
                <Button
                  text="Download Brochure"
                  variant={"transparent"}
                  showArrow={true}
                  newTab={false}
                  onClick={() => setFormOpen(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
      {formOpen && (
        <HubSpotFormModal
          isOpen={formOpen}
          onClose={() => setFormOpen(false)}
        />
      )}
    </>
  );
}

//  Modal button
// <button
//   type="button"
//   className={styles.form_button}
//   onClick={() => setFormOpen(true)}
// >
//   Contact Us
// </button>
