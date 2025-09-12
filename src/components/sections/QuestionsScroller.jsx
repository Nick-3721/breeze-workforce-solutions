import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import QuestionBlock from "../ui/QuestionBlock"; // your component
import styles from "./QuestionsScroller.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function QuestionsScroller() {
  const sectionRef = useRef(null);

  const Questions = [
    "How can I reduce agency usage while maintaining safe staffing levels?",
    "What alternatives to traditional agency models can help us meet demand more sustainably?",
    "How do I balance cost savings with the need for continuity of care?",
    "What tools can give me real-time visibility of staffing gaps and supplier performance?",
    "How do I streamline compliance checks without delaying onboarding?",
    "Can I implement Direct Engagement without disrupting current workflows?",
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const boxes = gsap.utils.toArray(`.${styles.box}`, sectionRef.current);
      const triggerEl = sectionRef.current?.parentElement; // pin the parent section (StaffSafely)
      // Tune these to taste
      const TWEEN_DURATION = 1.2; // seconds
      const STAGGER_EACH = 0.12; // seconds between starts
      const totalTimeline =
        TWEEN_DURATION + STAGGER_EACH * Math.max(0, boxes.length - 1);

      // create a timeline linked to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl || sectionRef.current,
          start: "top top",
          // Scroll distance scaled to the actual animation duration
          end: () =>
            `+=${Math.round(window.innerHeight * totalTimeline * 0.6)}`,
          scrub: true,
          pin: triggerEl || true, // pin the entire StaffSafely section
          // pinType: "fixed", // keep background from subtly moving
          pinSpacing: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          // markers: true, // debugging
        },
      });

      // animate each box upward & fade out in sequence (overlaying content)
      tl.to(boxes, {
        yPercent: -200,
        opacity: 0,
        filter: "blur(10px)",
        duration: TWEEN_DURATION, // explicit duration so overlap is visible
        ease: "power2.out", // valid GSAP ease
        stagger: { each: STAGGER_EACH }, // smaller each => more overlap
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.scrollSection}>
      <div className={styles.boxes}>
        {Questions.map((q, index) => (
          <div
            key={index}
            className={`${styles.box} ${styles[`pos${index + 1}`]}`}
          >
            <QuestionBlock text={q} />
          </div>
        ))}

        {/* <div className={`${styles.box} ${styles.pos1}`}>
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
        </div> */}
      </div>
    </section>
  );
}
