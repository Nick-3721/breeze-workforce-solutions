import React, { useRef } from "react";
import styles from "./NumberedSolution.module.css";
import { gsap } from "gsap";

import img1 from "../../assets/images/our-solutions-bg1.png";
import img2 from "../../assets/images/our-solutions-bg2.png";
import img3 from "../../assets/images/our-solutions-bg3.png";
import img4 from "../../assets/images/our-solutions-bg4.png";
import img5 from "../../assets/images/our-solutions-bg5.png";



export default function NumberSolution({ number, title, text }) {  
  const images = { 1: img1, 2: img2, 3: img3, 4: img4, 5: img5 };
  const imgSrc = images[number] || img1;
  
  const formattedNumber = number < 10 ? `0${number}` : number;

  const hoverImageRef = useRef(null);
  const hoverNumberRef = useRef(null);
  const hoverTextRef = useRef(null);

  const handleHover = () => {
    gsap.to(hoverImageRef.current, {
      duration: 0.85,
      opacity: 0.6,
      scale: 1.05,
      ease: "power3.inOut",
    });
    gsap.to(hoverNumberRef.current, {
      duration: 0.85,
      x: 10,
      ease: "power3.inOut",
    });
    gsap.to(hoverTextRef.current, {
      duration: 0.85,
      x: -10,
      ease: "power3.inOut",
    });
  };

  const handleLeave = () => {
    gsap.to(hoverImageRef.current, {
      duration: 0.85,
      opacity: 0,
      scale: 1,
      ease: "power3.inOut",
    });
    gsap.to(hoverNumberRef.current, {
      duration: 0.85,
      x: 0,
      ease: "power3.inOut",
    });
    gsap.to(hoverTextRef.current, {
      duration: 0.85,
      x: 0,
      ease: "power3.inOut",
    });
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
        // style={{ transform: "translateY(100%)", opacity: 0 }}
      />

      <div className="wrapper">
        <div className={styles.solution_grid}>
          <div className={styles.number_column}>
            <p className={styles.number} ref={hoverNumberRef}>{formattedNumber}</p>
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








// import React, { useRef } from "react";
// import styles from "./NumberedSolution.module.css";
// import { gsap } from "gsap";

// import img1 from "../../assets/images/staffing-safely-bg.png";

// export default function NumberSolution({ number, title, text }) {
//   const formattedNumber = number < 10 ? `0${number}` : number;
//   const hoverImageRef = useRef(null);

//   const handleHover = () => {
//     gsap.to(hoverImageRef.current, {
//       y: 0,
//       duration: 0.85,
//       opacity: 0.5,
//       ease: "power3.inOut",
//     });
//   };

//   const handleLeave = () => {
//     gsap.to(hoverImageRef.current, {
//       y: "100%",
//       duration: 0.85,
//       opacity: 0,
//       ease: "power3.inOut",
//     });
//   };

//   return (
//     <div
//       className={styles.solution_container}
//       onMouseEnter={handleHover}
//       onMouseLeave={handleLeave}
//     >
//       <img
//         ref={hoverImageRef}
//         id="solution_image"
//         className={styles.hover_image}
//         src={img1}
//         alt={`${title} hover`}
//         style={{ transform: "translateY(100%)", opacity: 0 }}
//       />

//       <div className="wrapper">
//         <div className={styles.solution_grid}>
//           <div className={styles.number_column}>
//             <p className={styles.number}>{formattedNumber}</p>
//           </div>
//           <div className={styles.text_column}>
//             <h2 className={styles.title}>{title}</h2>
//             <p className={styles.text}>{text}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
