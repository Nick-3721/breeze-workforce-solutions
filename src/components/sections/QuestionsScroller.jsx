import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import QuestionBlock from "../ui/QuestionBlock"; // your component
import styles from "./QuestionsScroller.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function QuestionsScroller() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const boxes = gsap.utils.toArray(`.${styles.box}`, sectionRef.current);
      const triggerEl = sectionRef.current?.parentElement; // pin the parent section (StaffSafely)

      // create a timeline linked to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl || sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * boxes.length * 0.15}`, // one screen per box
          scrub: true,
          pin: triggerEl || true, // pin the entire StaffSafely section
          pinType: "fixed", // keep background from subtly moving
          pinSpacing: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          // markers: true, // debugging
        },
      });

      // animate each box upward & fade out in sequence (overlaying content)
      tl.to(boxes, {
        yPercent: -140,
        opacity: 0,
        // stagger: 0.9,
        stagger: {
          each: 0.9,
          overlap: 0.8,
        },
        ease: "easeOut",
        filter: "blur(10px)",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.scrollSection}>
      <div className={styles.boxes}>
        <div className={`${styles.box} ${styles.pos1}`}>
          <QuestionBlock text="How can I improve my regulatory compliance?" />
        </div>
        <div className={`${styles.box} ${styles.pos2}`}>
          <QuestionBlock text="How can I save on my procurement cost?" />
        </div>
        <div className={`${styles.box} ${styles.pos3}`}>
          <QuestionBlock text="Which risks am I overlooking?" />
        </div>
        <div className={`${styles.box} ${styles.pos4}`}>
          <QuestionBlock text="How can I improve my regulatory compliance?" />
        </div>
        <div className={`${styles.box} ${styles.pos5}`}>
          <QuestionBlock text="How can I save on my procurement cost?" />
        </div>
        <div className={`${styles.box} ${styles.pos6}`}>
          <QuestionBlock text="How can I improve my regulatory compliance?" />
        </div>
        <div className={`${styles.box} ${styles.pos7}`}>
          <QuestionBlock text="How can I improve my regulatory compliance?" />
        </div>
      </div>
    </section>
  );
}
