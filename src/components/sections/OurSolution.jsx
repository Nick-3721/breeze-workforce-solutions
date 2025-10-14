import React from "react";
import SectionTitle from "../ui/SectionTitle";
import styles from "./OurSolution.module.css";
import Solutions from "./Solutions";

export default function OurSolution() {
  return (
    <section id="staffing-safely">
      <div className={styles.our_solution_blurb_container}>
        <SectionTitle title="Staffing Safely" icon="heart" />
        <div className="wrapper max-width-lg">
          <h2 className="h1 centered-text">Our Solution</h2>
          <p className="centered-text">
            We streamline shift requests, availability tracking, and timesheet
            processing. 
            <span className={styles.break_text}>
              That means less admin, improved fill rates, and fewer missed
              shifts.
            </span>
          </p>
        </div>
      </div>
      <Solutions />
    </section>
  );
}
