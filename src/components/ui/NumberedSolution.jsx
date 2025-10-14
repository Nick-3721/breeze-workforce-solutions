import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import styles from "./NumberedSolution.module.css";

// Example images mapping (keep your existing imports)
import img1 from "../../assets/images/our-solutions-bg1.png";
import img2 from "../../assets/images/our-solutions-bg2.png";
import img3 from "../../assets/images/our-solutions-bg3.png";
import img4 from "../../assets/images/our-solutions-bg4.png";
import img5 from "../../assets/images/our-solutions-bg5.png";

const DESKTOP_BP = "(min-width: 551px)";
const MOBILE_BP = "(max-width: 550px)";

export default function NumberSolution({ number, title, text }) {
  const images = { 1: img1, 2: img2, 3: img3, 4: img4, 5: img5 };
  const imgSrc = images[number] || img1;
  const formattedNumber = number < 10 ? `0${number}` : number;

  const hoverImageRef = useRef(null);
  const hoverNumberRef = useRef(null);
  const hoverTextRef = useRef(null);

  // Store responsive animation config without causing re-renders
  const configRef = useRef({
    axis: "x",        // "x" or "y"
    numDelta: 10,     // how far the number moves
    textDelta: -10,   // how far the text moves
    enabled: true,
  });

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop: move horizontally
    mm.add(DESKTOP_BP, () => {
      configRef.current = { axis: "x", numDelta: 10, textDelta: -10, enabled: true };
    });

    // Mobile: move vertically
    mm.add(MOBILE_BP, () => {
      configRef.current = { axis: "y", numDelta: 10, textDelta: -10, enabled: true };
    });

    // Respect reduced motion: disable movement, keep fade/scale subtle if you want
    mm.add("(prefers-reduced-motion: reduce)", () => {
      configRef.current = { axis: null, numDelta: 0, textDelta: 0, enabled: false };
    });

    return () => mm.revert(); // cleans up on unmount and breakpoint changes
  }, []);

  const handleHover = () => {
    const { axis, numDelta, textDelta, enabled } = configRef.current;

    // Background image animation (keeps the same on all breakpoints)
    gsap.to(hoverImageRef.current, {
      duration: 0.85,
      opacity: enabled ? 0.6 : 0.3,
      scale: enabled ? 1.05 : 1,
      ease: "power3.inOut",
    });

    if (enabled && axis) {
      gsap.to(hoverNumberRef.current, {
        duration: 0.85,
        [axis]: numDelta,
        ease: "power3.inOut",
      });
      gsap.to(hoverTextRef.current, {
        duration: 0.85,
        [axis]: textDelta,
        ease: "power3.inOut",
      });
    }
  };

  const handleLeave = () => {
    gsap.to(hoverImageRef.current, {
      duration: 0.85,
      opacity: 0,
      scale: 1,
      ease: "power3.inOut",
    });
    // Reset both axes to be safe regardless of which axis was used
    gsap.to(hoverNumberRef.current, { duration: 0.85, x: 0, y: 0, ease: "power3.inOut" });
    gsap.to(hoverTextRef.current, { duration: 0.85, x: 0, y: 0, ease: "power3.inOut" });
  };

  return (
    <div
      className={styles.solution_container}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      <img
        ref={hoverImageRef}
        className={`${styles.hover_image} ${styles[`image${number}`]}`}
        src={imgSrc}
        alt={`${title} healthcare worker, working in clinical environment, supplied by Breeze Workforce Solutions`}
        style={{ opacity: 0 }}
      />

      <div className="wrapper">
        <div className={styles.solution_grid}>
          <div className={styles.number_column}>
            <p className={styles.number} ref={hoverNumberRef}>
              {formattedNumber}
            </p>
          </div>
          <div className={styles.text_column} ref={hoverTextRef}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
