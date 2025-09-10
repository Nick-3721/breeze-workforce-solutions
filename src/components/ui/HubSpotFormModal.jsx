import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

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
  title = "Get in Touch"
}) {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const createdRef = useRef(false); // internal guard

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
    if (createdRef.current || window.__hubspotModalFormCreated) return;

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
          return;
        }
        window.hbspt.forms.create({
          portalId,
          formId,
          region,
          target: '#hubspot-modal-form-target'
        });
        createdRef.current = true;
        window.__hubspotModalFormCreated = true;
      } catch (err) {
        if (!window.__hubspotModalErrorOnce) {
          console.warn('HubSpot modal form error', err);
          window.__hubspotModalErrorOnce = true;
        }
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
      style={isOpen ? styles.backdrop : styles.backdropHidden}
      onMouseDown={(e) => { if (isOpen && e.target === e.currentTarget) onClose?.(); }}
    >
      <div style={styles.modal}>
        <header style={styles.header}>
          <h2 id="hubspot-modal-title" style={styles.title}>{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            data-focus
            style={styles.closeBtn}
          >×
          </button>
        </header>
        <div ref={formRef} id="hubspot-modal-form-target" style={styles.formContainer} />
      </div>
    </div>,
    containerRef.current
  );
}

const styles = {
  backdrop: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '2rem', zIndex: 1000
  },
  backdropHidden: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '2rem', zIndex: -1,
    opacity: 0,
    visibility: 'hidden',
    pointerEvents: 'none'
  },
  modal: {
    background: 'var(--color-dark-blue)',
    border: '1px solid var(--color-blue-light)',
    borderRadius: '8px',
    width: 'min(640px, 100%)',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 10px 40px -5px rgba(0,0,0,0.5)',
    padding: '1.25rem 1.5rem 1.75rem'
  },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: '0.75rem'
  },
  title: {
    fontSize: '1.25rem', margin: 0
  },
  closeBtn: {
    background: 'none', border: 'none', color: 'var(--color-beige)',
    fontSize: '1.75rem', lineHeight: 1, cursor: 'pointer', padding: '0 0.25rem'
  },
  formContainer: {
    minHeight: '200px'
  }
};
