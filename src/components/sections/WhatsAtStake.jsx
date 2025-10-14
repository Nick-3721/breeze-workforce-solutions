import React, { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import ProblemBox from "../ui/ProblemBox";
import styles from "./WhatsAtStake.module.css";

const problems = [
  {
    title: "Escalating agency and VAT costs",
    description:
      "Fragmented supply chains and manual booking processes lead to inflated staffing costs and missed savings opportunities. Without a streamlined model like Direct Engagement, Trusts continue to pay unnecessary VAT and duplicate supplier margins.",
    icon: true,
  },
  {
    title: "Increased risk of non-compliance",
    description:
      "Disjointed processes make it harder to monitor credentials, right-to-work checks, and regulatory standards. This opens your organisation up to legal exposure, audit failures, and serious patient safety concerns.",
    icon: true,
  },
  {
    title: "Reputational damage from poor practices",
    description:
      "Gaps in staffing, inconsistent agency processes, and low fill rates can erode public trust and damage CQC ratings. Reputational harm is difficult to repair and often has long-term consequences for funding and partnerships.",
    icon: true,
  },
  {
    title: "Inability to attract and retain talent",
    description:
      "Healthcare professionals are more likely to avoid organisations with poor onboarding, unclear shift allocations, or inconsistent communication. Without a strong workforce strategy, staff churn increases while engagement and morale decline.",
    icon: true,
  },
];

function ProblemItem({ problem }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center 0.70", "center 0.30"],
  });
  const [active, setActive] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(v > 0 && v < 1);
  });
  return (
    <div className={`${styles.problem_box_wrapper}`} ref={ref}>
      <ProblemBox
        title={problem.title}
        description={problem.description}
        icon={problem.icon}
        isActive={active}
      />
    </div>
  );
}

export default function WhatsAtStake() {
  return (
    <section className="wrapper" id="how-it-works">
      <div className={styles.stake_grid_container}>
        <div className={styles.text_container}>
          <span className={styles.pill_alignment}>
            <SectionTitle title="How it works?" icon="gear" alignment="left" />
          </span>
          <h2 className={`${styles.heading} h1`}>What’s at Stake if You Don’t Act?</h2>
          <p>
            Without action, inefficiencies quickly turn into liabilities.
          </p>
          <Button
            text="Let's Talk Solutions"
            useTrackingMail={true}
            newTab={true}
            showArrow={true}
          />
        </div>
        <div className={styles.problem_boxes_container}>
          {problems.map((problem, index) => (
            <ProblemItem key={index} problem={problem} />
          ))}
        </div>
      </div>
    </section>
  );
}
