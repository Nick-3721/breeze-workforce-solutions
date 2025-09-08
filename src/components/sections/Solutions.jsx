import React from "react";
import styles from "./Solutions.module.css";
import NumberedSolution from "../ui/NumberedSolution";

const solutions = [
  {
    number: "1",
    title: "Centralised Booking",
    text: "We streamline shift requests, availability tracking, and timesheet processing. That means less admin, improved fill rates, and fewer missed shifts.",
  },
  {
    number: "2",
    title: "Compliance",
    text: "We streamline shift requests, availability tracking, and timesheet processing. That means less admin, improved fill rates, and fewer missed shifts.",
  },
  {
    number: "3",
    title: "Integration",
    text: "We streamline shift requests, availability tracking, and timesheet processing. That means less admin, improved fill rates, and fewer missed shifts.",
  },
  {
    number: "4",
    title: "Direct Engagement",
    text: "We streamline shift requests, availability tracking, and timesheet processing. That means less admin, improved fill rates, and fewer missed shifts.",
  },
  {
    number: "5",
    title: "Strategic Workforce Support",
    text: "We streamline shift requests, availability tracking, and timesheet processing. That means less admin, improved fill rates, and fewer missed shifts.",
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