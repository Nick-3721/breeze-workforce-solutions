import React from "react";
import styles from "./TakeBackControl.module.css";
import SectionTitle from "../ui/SectionTitle";
import SideScroller from "./SideScroller";

export default function TakeBackControl() {

  return (
    <section
      id="take-back-control"
      className={styles.take_back_control_section}
    >
      <div className="wrapper max-width-lg">
        <SectionTitle title="Take back control" icon="padlock" />
        <h2 className="h1 centered-text">
          We’re Here to Help You <span className="italic yellow break">Take Back Control</span>
        </h2>
        <p className="centered-text">
          We’re not here to sell you software or add another layer of admin.
          We’re here to help you transform the way you manage agency
          staffing, from reactive and fragmented to strategic and seamless.
        </p>
        <p className="centered-text">
          Our NHS-focused Agency Management Solution gives you complete
          oversight of your temporary staffing, connecting governance, finance,
          and operations into one integrated model.
        </p>
      </div>
      <div className={styles.scroller_container}>
        <SideScroller />
      </div>

    </section>
  );
}
