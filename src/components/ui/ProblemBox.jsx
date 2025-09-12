import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import styles from "./ProblemBox.module.css";

export default function ProblemBox({ title, description, icon, isActive }) {
  const showIcon = icon ? true : false;
  const ref = useRef(null);
  // const isInView = useInView(ref, { amount: 0.3, once: false });

  return (
    <motion.div
      ref={ref}
      className={`${styles.problem_box} ${isActive ? styles.active : ""}`}
      initial={{ opacity: 0}}
      animate={isActive ? { opacity: 1} : { opacity: 0.5}}
      transition={{ duration: 0.2, delay: 0.6, ease: "easeInOut" }}
    >
      {showIcon && (
        <div className={styles.icon_container}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44.89 39.94">
            <g id="BG_colour">
              <path
                className={styles.icon_outline}
                d="M19.42,2.25L.97,34.2c-1.34,2.33.34,5.24,3.02,5.24h36.9c2.69,0,4.37-2.91,3.02-5.24L25.47,2.25c-1.34-2.33-4.7-2.33-6.05,0Z"
              />
              <path
                className={styles.icon_fill}
                d="M19.42,2.25L.97,34.2c-1.34,2.33.34,5.24,3.02,5.24h36.9c2.69,0,4.37-2.91,3.02-5.24L25.47,2.25c-1.34-2.33-4.7-2.33-6.05,0Z"
              />
              <path
                className={styles.icon_exclamation}
                d="M22.31,34.71c-.68,0-1.27-.24-1.75-.72-.48-.48-.72-1.06-.72-1.75s.24-1.27.72-1.76c.48-.49,1.06-.74,1.75-.74s1.27.25,1.76.74c.49.49.74,1.08.74,1.76s-.25,1.27-.74,1.75c-.49.48-1.08.72-1.76.72ZM22.38,28.14c-.27,0-.49-.13-.65-.39-.16-.26-.3-.7-.41-1.32-.18-1.28-.36-2.46-.53-3.54-.17-1.08-.31-2.1-.43-3.05-.11-.95-.21-1.82-.27-2.62-.07-.8-.11-1.54-.14-2.22,0-.75.25-1.44.74-2.05.49-.62,1.1-.92,1.83-.92s1.35.29,1.8.87.67,1.26.67,2.04c0,.68-.05,1.44-.15,2.26-.1.82-.23,1.71-.38,2.65-.15.95-.32,1.97-.51,3.06s-.38,2.27-.56,3.53c-.07.48-.18.88-.34,1.21-.16.33-.38.5-.65.5Z"
              />
            </g>
          </svg>
        </div>
      )}
      <h5 className={styles.problem_title}>{title}</h5>
      <p className={styles.problem_description}>{description}</p>
    </motion.div>
  );
}
// import React from "react";
// import styles from "./ProblemBox.module.css";

// export default function ProblemBox({ title, description, icon, isActive }) {
//   const showIcon = icon ? true : false;

//   return (
//     <div className={`${styles.problem_box} ${isActive ? styles.active : ""}`}>
//       {showIcon && (
//         <div className={styles.icon_container}>
//           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44.89 39.94">
//             <g id="BG_colour">
//               <path
//                 className={styles.icon_outline}
//                 d="M19.42,2.25L.97,34.2c-1.34,2.33.34,5.24,3.02,5.24h36.9c2.69,0,4.37-2.91,3.02-5.24L25.47,2.25c-1.34-2.33-4.7-2.33-6.05,0Z"
//               />
//               <path
//                 className={styles.icon_fill}
//                 d="M19.42,2.25L.97,34.2c-1.34,2.33.34,5.24,3.02,5.24h36.9c2.69,0,4.37-2.91,3.02-5.24L25.47,2.25c-1.34-2.33-4.7-2.33-6.05,0Z"
//               />
//               <path
//                 className={styles.icon_exclamation}
//                 d="M22.31,34.71c-.68,0-1.27-.24-1.75-.72-.48-.48-.72-1.06-.72-1.75s.24-1.27.72-1.76c.48-.49,1.06-.74,1.75-.74s1.27.25,1.76.74c.49.49.74,1.08.74,1.76s-.25,1.27-.74,1.75c-.49.48-1.08.72-1.76.72ZM22.38,28.14c-.27,0-.49-.13-.65-.39-.16-.26-.3-.7-.41-1.32-.18-1.28-.36-2.46-.53-3.54-.17-1.08-.31-2.1-.43-3.05-.11-.95-.21-1.82-.27-2.62-.07-.8-.11-1.54-.14-2.22,0-.75.25-1.44.74-2.05.49-.62,1.1-.92,1.83-.92s1.35.29,1.8.87.67,1.26.67,2.04c0,.68-.05,1.44-.15,2.26-.1.82-.23,1.71-.38,2.65-.15.95-.32,1.97-.51,3.06s-.38,2.27-.56,3.53c-.07.48-.18.88-.34,1.21-.16.33-.38.5-.65.5Z"
//               />
//             </g>
//           </svg>
//         </div>
//       )}
//       <h5 className={styles.problem_title}>{title}</h5>
//       <p className={styles.problem_description}>{description}</p>
//     </div>
//   );
// }
