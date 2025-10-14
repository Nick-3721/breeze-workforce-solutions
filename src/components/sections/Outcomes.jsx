import React, { useEffect, useRef } from "react";
import styles from "./Outcomes.module.css";
import OutcomeCard from "../ui/OutcomeCard";
import { motion, useAnimation, useInView } from "framer-motion";

const outcomes = [
  {
    title: "Safer, more consistent patient care",
    text: "High fill rates and quality control help ensure the right staff are in place when needed. This supports continuity and safer outcomes for patients.",
  },
  {
    title: "Improved staff engagement and retention",
    text: "Clear processes and fair shift allocation lead to happier, more committed temporary staff. This reduces churn and boosts morale.",
  },
  {
    title: "Stronger financial oversight and cost savings",
    text: "Direct Engagement and centralised invoicing help lower costs and simplify budgeting. Trusts gain visibility and reduce waste.",
  },
  {
    title: "Confidence in compliance and governance",
    text: "Live tracking of credentials and automated auditing keep you inspection ready. Compliance risks are reduced across the board.",
  },
];

function AnimatedOutcome({ outcome, index }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut", delay: index * 0.15 },
      });
    } else {
      // instant reset, no transition
      controls.set({ opacity: 0, y: 20 });
    }
  }, [inView, controls, index]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      style={{ display: "block" }}
    >
      <OutcomeCard title={outcome.title} description={outcome.text} />
    </motion.span>
  );
}

export default function Outcomes() {
  return (
    <section className={`${styles.outcomes_container} wrapper`}>
      <div className={styles.outcomes_text_container}>
        <h2 className="h1">Our Outcomes</h2>
        <p>
          Breeze Workforce helps NHS Trusts achieve safer staffing, stronger
          compliance, and better value from their temporary workforce. Our model
          delivers real-world results by aligning clinical, operational, and
          financial priorities across your organisation.
        </p>
      </div>
      <div className={styles.outcome_card_grid}>
        {outcomes.map((outcome, index) => (
          <AnimatedOutcome key={index} outcome={outcome} index={index} />
        ))}
      </div>
    </section>
  );
}
