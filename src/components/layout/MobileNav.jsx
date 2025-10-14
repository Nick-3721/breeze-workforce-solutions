import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; // ...removed useAnimation, useInView
import styles from "./MobileNav.module.css";
import TextLink from "../ui/TextLink";
import { useHubSpotModal } from "../../contexts/ModalContext";


const links = [
  { text: "Home", href: "#home", modalLink: false },
  { text: "Take back control", href: "#take-back-control", modalLink: false },
  { text: "Staffing safely", href: "#staffing-safely", modalLink: false },
  { text: "How it works", href: "#how-it-works", modalLink: false },
  { text: "Contact", href: false, modalLink: true },
];

// Parent and item variants
const containerVariants = {
  closed: { x: "30%", opacity: 0, transition: { duration: 0.2 } },
  open: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeIn",
      when: "beforeChildren",     // run parent first
      delayChildren: 0.02,        // small pause before items start
      staggerChildren: 0.06       // cascade items
    }
  },
  exit: { x: "30%", opacity: 0, transition: { duration: 0.2 } }
};

const itemVariants = {
  closed: { opacity: 0, x: 20 },
  open: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

function AnimatedLink({ link, setOpenMobileNav, openModal }) {
  return (
    <motion.li variants={itemVariants} whileTap={{ scale: 0.95 }}>
      <TextLink
        href={link.href}
        text={link.text}
        newWindow={false}
        large={true}
        onClick={() => {
          setOpenMobileNav(false);
          if (link.modalLink) {
            openModal({ formType: "demo", title: "Request a Demo" });
          }
        }}
      />
    </motion.li>
  );
}

export default function MobileNav({ openMobileNav, setOpenMobileNav }) {
  const { openModal } = useHubSpotModal();

  return (
    <div className={styles.mobile_nav_container}>
      <AnimatePresence>
        {openMobileNav && (
          <motion.div
            className={styles.mobile_nav}
            variants={containerVariants}
            initial="closed"
            animate="open"
            exit="exit"
          >
            <ul className={styles.mobile_nav_list}>
              {links.map((link) => (
                <AnimatedLink
                  key={link.text}
                  link={link}
                  setOpenMobileNav={setOpenMobileNav}
                  openModal={openModal}
                />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
