import React, { useEffect, useRef } from "react";
import styles from "./Outcomes.module.css";
import OutcomeCard from "../ui/OutcomeCard";
import { motion, useAnimation, useInView } from "framer-motion";

const outcomes = [
  {
    title: "Safer, more consistent patient care",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing.",
  },
  {
    title: "Improved staff engagement and retention",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing.",
  },
  {
    title: "Stronger financial oversight and cost savings",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing.",
  },
  {
    title: "Confidence in compliance and governance",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing.",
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
        <h1>Our Outcomes</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, debitis
          tenetur. Ut eius ex sequi voluptas reprehenderit rem, consequuntur
          deserunt maxime deleniti, quae adipisci, animi tenetur asperiores
          repudiandae ipsum in!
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