import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WhatsAtStake.module.css";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import ProblemBox from "../ui/ProblemBox";

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    title: "Escalating agency and VAT costs",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: true,
  },
  {
    title: "Increased risk of non-compliance",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    icon: true,
  },
  {
    title: "Reputational damage from poor practices",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    icon: true,
  },
  {
    title: "Inability to attract and retain talent",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    icon: true,
  },
];

export default function WhatsAtStake() {
  const component = useRef(null);
  const [activePanel, setActivePanel] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(`.${styles.problem_box_wrapper}`);
      panels.forEach((panel, index) => {
        ScrollTrigger.create({
            trigger: panel,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActivePanel(index),
            onEnterBack: () => setActivePanel(index),
            onLeave: () => setActivePanel(null),
            onLeaveBack: () => setActivePanel(null),
            // toggleClass: { targets: panel, className: styles.active },
        });
      });
    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <section className="wrapper" id="how-it-works">
      <div className={styles.stake_grid_container} ref={component}>
        <div className={styles.text_container}>
          <SectionTitle title="How it works?" icon="gear" alignment="left" />
          <h1 className={styles.heading}>
            What’s at Stake If You Don’t Act?
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <Button
            text="Request Demo"
            href="mailto:solutions@breezee.work"
            newTab={true}
            showArrow={true}
          />
        </div>
        <div className={styles.problem_boxes_container}>
          {problems.map((problem, index) => (
            <div className={styles.problem_box_wrapper} key={index}>
              <ProblemBox
                title={problem.title}
                description={problem.description}
                icon={problem.icon}
                isActive={activePanel === index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
