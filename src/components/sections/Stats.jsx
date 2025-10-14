import React from "react";
import styles from "./Stats.module.css";
import WordScroller from "../ui/WordScroller";
import NumberCounter from "../ui/NumberCounter";

let paragraph = "At Breeze, we don’t just promise better outcomes, we deliver them. Our strategic approach to agency workforce management is built on measurable impact. In just the last two years, we’ve supported the delivery of over 11.4 million hours of care across NHS Trusts nationwide. From improving fill rates to reducing costs and tightening compliance, the results speak for themselves.";

export default function Stats() {
  return (
    <section className={styles.stats_section}>
      <div className="wrapper">
        <div className={styles.scroller_container}>
          <WordScroller value={paragraph} />
        </div>

        <div className={styles.number_container}>
          <div className={`${styles.stat_block} ${styles.stat1}`}>
            <NumberCounter from={0} to={12} suffix={"%"} prefix={""} />
            <p className={styles.stat_title}>Savings on Procurement</p>
          </div>
          <div className={`${styles.stat_block} ${styles.stat2}`}>
            <NumberCounter from={0} to={30} suffix={"%"} prefix={""} />
            <p className={styles.stat_title}>Improvement on Regulatory Compliance</p>
          </div>
          <div className={`${styles.stat_block} ${styles.stat3}`}>
            <NumberCounter from={0} to={90} suffix={"%"} prefix={""} />
            <p className={styles.stat_title}>Guaranteed Fill Rates</p>
          </div>
        </div>
      </div>
    </section>
  );
}
