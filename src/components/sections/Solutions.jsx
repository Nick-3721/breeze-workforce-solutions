import React from "react";
import styles from "./Solutions.module.css";
import NumberedSolution from "../ui/NumberedSolution";

const solutions = [
  {
    number: "1",
    title: "Centralised Booking",
    text: "We simplify shift requests, availability tracking, and timesheet management in one place. This reduces admin time, improves fill rates, and ensures better coordination across departments.",
  },
  {
    number: "2",
    title: "Compliance",
    text: "Our built-in compliance tools monitor training, DBS, right to work, and credential status in real time. You gain audit-ready records, reduced risk, and full peace of mind.",
  },
  {
    number: "3",
    title: "Integration",
    text: "Our solution is designed to work alongside your existing systems, processes, and tech stack. We adapt to your workflows to minimise disruption and support a smoother transition.",
  },
  {
    number: "4",
    title: "Direct Engagement",
    text: "We implement a compliant Direct Engagement model that removes VAT on candidate pay. This delivers immediate cost savings of up to 20% on eligible agency spend.",
  },
  {
    number: "5",
    title: "Strategic Workforce Support",
    text: "We work with you to build a safer, more sustainable staffing model that meets both short- and long-term needs. From demand forecasting to reducing agency dependency, we help you take control of your workforce strategy.",
  },
];


export default function Solutions() {
  return (
    <div className={styles.solutions_container}>
      {solutions.map((solution) => (
        <NumberedSolution
          key={solution.number}  
          number={solution.number}
          title={solution.title}
          text={solution.text}
        />
      ))}
  </div>
  );
}