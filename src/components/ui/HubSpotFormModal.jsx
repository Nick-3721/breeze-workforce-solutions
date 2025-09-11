import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./HubSpotFormModal.module.css";

/*
  HubSpotFormModal
  Props:
    isOpen (boolean)
    onClose () => void
    portalId (string) - default: 7341328
    formId (string) - required (defaults to extracted footer form)
    region (string) - default: na1
*/

const DEFAULT_PORTAL_ID = "7341328";
const DEFAULT_FORM_ID = "bc9a7ed7-09a1-4d46-b359-1e126aeb4f56";
const DEFAULT_REGION = "na1";

// Persist a single root across mounts to avoid re-init churn
let hubspotModalRoot = null;

export default function HubSpotFormModal({
  isOpen,
  onClose,
  portalId = DEFAULT_PORTAL_ID,
  formId = DEFAULT_FORM_ID,
  region = DEFAULT_REGION,
  title = "Making Complex NHS Staffing Simple",
  body = "Discover the framework for streamlining vendor management, ensuring compliance, and achieving guaranteed 90% fill rates. Download our complete guide to learn how.",
}) {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const createdRef = useRef(false); // internal guard
  const [loading, setLoading] = useState(false);

  // Synchronous root creation so first render can portal
  if (typeof document !== 'undefined') {
    if (!hubspotModalRoot) {
      hubspotModalRoot = document.createElement('div');
      hubspotModalRoot.id = 'hubspot-modal-root';
      document.body.appendChild(hubspotModalRoot);
    }
    if (!containerRef.current) {
      containerRef.current = hubspotModalRoot;
    }
  }

  // Load & create form exactly once (first open)
  useEffect(() => {
    if (!isOpen) return; // defer until actually needed
    // If we've already created the form in this session or a prior one, ensure no spinner
    if (createdRef.current || window.__hubspotModalFormCreated) {
      setLoading(false);
      return;
    }

    setLoading(true);

    let cancelled = false;
    const scriptId = 'hubspot-forms-script';

    const create = () => {
      if (cancelled) return;
      try {
        if (!window.hbspt) return;
        if (!formRef.current) return;
        if (formRef.current.querySelector('form')) {
          createdRef.current = true;
          window.__hubspotModalFormCreated = true;
          setLoading(false);
          return;
        }
        window.hbspt.forms.create({
          portalId,
          formId,
          region,
          target: '#hubspot-modal-form-target',
          onFormReady: () => {
            if (cancelled) return;
            createdRef.current = true;
            window.__hubspotModalFormCreated = true;
            setLoading(false);
          }
        });
      } catch (err) {
        if (!window.__hubspotModalErrorOnce) {
          console.warn('HubSpot modal form error', err);
          window.__hubspotModalErrorOnce = true;
        }
        setLoading(false);
      }
    };

    if (window.hbspt) {
      create();
    } else {
      let script = document.getElementById(scriptId);
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://js.hsforms.net/forms/embed/v2.js';
        script.async = true;
        script.onload = create;
        script.onerror = (e) => console.error('Failed to load HubSpot script', e);
        document.body.appendChild(script);
      } else {
        const poll = setInterval(() => {
          if (window.hbspt) {
            clearInterval(poll);
            create();
          }
        }, 150);
        setTimeout(() => clearInterval(poll), 5000);
      }
    }
  return () => { cancelled = true; };
  }, [isOpen, portalId, formId, region]);

  // Ensure loading clears when modal closes to avoid stale state surprises
  useEffect(() => {
    if (!isOpen) setLoading(false);
  }, [isOpen]);

  // Focus & ESC only when open

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    // Basic focus management
    const prev = document.activeElement;
    // Focus first focusable inside modal
    requestAnimationFrame(() => {
      const first = containerRef.current?.querySelector('[data-focus]');
      if (first && typeof first.focus === 'function') {
        try { first.focus({ preventScroll: true }); } catch {}
      }
    });
    return () => {
      window.removeEventListener('keydown', onKey);
      // Focus restore temporarily disabled to test SES error source
    };
  }, [isOpen, onClose]);

  if (!containerRef.current) return null; // SSR safety

  return createPortal(
    <div
      role={isOpen ? 'dialog' : undefined}
      aria-modal={isOpen ? 'true' : undefined}
      aria-labelledby={isOpen ? 'hubspot-modal-title' : undefined}
      aria-hidden={!isOpen}
      className={isOpen ? styles.backdrop : styles.backdropHidden}
      onMouseDown={(e) => { if (isOpen && e.target === e.currentTarget) onClose?.(); }}
    >
      <div className={styles.modal}>
        <header className={styles.header}>
          <h2 id="hubspot-modal-title" className={styles.title}>{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            data-focus
            className={styles.closeBtn}
            >×
          </button>
        </header>
        <p>{body}</p>
        <div className={styles.formContainer} aria-busy={loading} aria-live="polite">
          <div
            ref={formRef}
            id="hubspot-modal-form-target"
            className={styles.formTarget}
          />
          {loading && (
            <div className={styles.loaderOverlay}>
              <div className={styles.loader}>
                <div className={styles.spinner} aria-hidden="true" />
                <span className={styles.srOnly}>Loading form…</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    containerRef.current
  );
}
