import React from "react";
import SectionTitle from "../ui/SectionTitle";
import styles from "./OurSolution.module.css";
import Solutions from "./Solutions";

export default function OurSolution() {
  return (
    <section  id="staffing-safely" >
      <div className={styles.our_solution_blurb_container}>
        <SectionTitle title="Staffing Safely" icon="heart" />
        <div className="wrapper max-width-lg">
          <h1 className="centered-text">Our Solution</h1>
          <p className="centered-text">
            We streamline shift requests, availability tracking, and timesheet
            processing.
          </p>
          <p className="centered-text">
            That means less admin, improved fill rates, and fewer missed shifts.
          </p>
        </div>
      </div>
      <Solutions />
    </section>
  );
}
