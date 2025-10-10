import { useState, useEffect, useRef } from "react";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import BurgerButton from "./BurgerButton";
import { useHubSpotModal } from "../../contexts/ModalContext";
import styles from "./Header.module.css";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    // set initial
    setMatches(media.matches);
    media.addEventListener?.("change", listener) ?? media.addListener(listener);
    return () =>
      media.removeEventListener?.("change", listener) ??
      media.removeListener(listener);
  }, [query]);

  return matches;
}

export default function Header() {
  const [openMobileNav, setOpenMobileNav] = useState(false);
  const [isBurgerHovered, setIsBurgerHovered] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 831px)");
  const { openModal } = useHubSpotModal();
  const controlsRef = useRef(null);

  // Close mobile nav when switching to desktop
  useEffect(() => {
    if (isDesktop) setOpenMobileNav(false);
  }, [isDesktop]);

  // Close on Escape only while open
  useEffect(() => {
    if (!openMobileNav) return;
    
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenMobileNav(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openMobileNav]);

  // Close on outside click while open
  useEffect(() => {
    if (!openMobileNav) return;

    const onPointerDown = (e) => {
      if (!controlsRef.current?.contains(e.target)) {
        setOpenMobileNav(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMobileNav]);

  return (
    <header className={styles.header}>
      <div className={`${styles.header_wrapper} wrapper`}>
        <div className={styles.header_grid}>
          <div className={styles.logo_container}>
            <a className={styles.logo_link} href="/">
              <Logo className={styles.breeze_logo} />
            </a>
          </div>

          {isDesktop && <Nav />}

          <div className={styles.btn_wrapper}>
            <Button
              text="Request Demo"
              newTab={false}
              showArrow={true}
              onClick={() =>
                openModal({ formType: "demo", title: "Request a Demo" })
              }
            />
          </div>
          {!isDesktop && (
            <div className={styles.mobile_controls} ref={controlsRef}>
              <BurgerButton
                openMobileNav={openMobileNav}
                setOpenMobileNav={setOpenMobileNav}
                isBurgerHovered={isBurgerHovered}
                setIsBurgerHovered={setIsBurgerHovered}
              />
              <MobileNav
                openMobileNav={openMobileNav}
                setOpenMobileNav={setOpenMobileNav}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
