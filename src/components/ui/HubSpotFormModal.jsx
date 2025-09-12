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
    formType (string) - "default" or "secondary" - determines which form to show
*/

const DEFAULT_PORTAL_ID = "7341328";
const DEFAULT_REGION = "na1";

// Form configurations
const FORM_CONFIGS = {
  default: {
    formId: "bc9a7ed7-09a1-4d46-b359-1e126aeb4f56",
    title: "Download Our Brochure",
    // body: "Discover the framework for streamlining vendor management, ensuring compliance, and achieving guaranteed 90% fill rates."
  },
  secondary: {
    formId: "ce90e4e9-fc3d-42eb-b82b-f9842b0ffada",
    title: "Get Started Today",
    // body: "Contact us to learn more about our workforce solutions and how we can help streamline your staffing needs."
  }
};

// Persist a single root across mounts to avoid re-init churn
let hubspotModalRoot = null;

export default function HubSpotFormModal({
  isOpen,
  onClose,
  portalId = DEFAULT_PORTAL_ID,
  formId,
  region = DEFAULT_REGION,
  formType = "default",
  title,
  body,
}) {
  // Get form configuration based on formType
  const formConfig = FORM_CONFIGS[formType] || FORM_CONFIGS.default;
  
  // Use provided props or fall back to form config
  const finalFormId = formId || formConfig.formId;
  const finalTitle = title || formConfig.title;
  // const finalBody = body || formConfig.body;
  
  // Create unique target ID for this modal instance
  const targetId = `hubspot-modal-form-target-${formType}-${finalFormId}`;
  const targetSelector = `#${targetId}`;
  
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const createdRef = useRef(false); // internal guard
  const [loading, setLoading] = useState(false);
  const [currentFormId, setCurrentFormId] = useState(null); // Track which form is currently loaded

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
    
    // If we're trying to load a different form than what's currently loaded, force recreation
    const needsRecreation = currentFormId && currentFormId !== finalFormId;
    
    // If we've already created this specific form and don't need recreation, ensure no spinner
    if (!needsRecreation && createdRef.current && currentFormId === finalFormId) {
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
        
        // Always clear the target container before creating a new form
        const target = formRef.current;
        if (target) {
          target.innerHTML = '';
        }
        
        // console.log('Creating HubSpot form with ID:', finalFormId); // Debug log
        
        window.hbspt.forms.create({
          portalId,
          formId: finalFormId,
          region,
          target: targetSelector,
          onFormReady: () => {
            if (cancelled) return;
            // console.log('HubSpot form ready:', finalFormId);
            
            // Check if form loaded as iframe (which is normal for HubSpot)
            const iframe = formRef.current?.querySelector('iframe');
            if (iframe) {
              // console.log('HubSpot iframe form loaded successfully');
              // Ensure iframe is visible
              iframe.style.display = 'block';
              iframe.style.visibility = 'visible';
            }
            
            createdRef.current = true;
            setCurrentFormId(finalFormId);
            setLoading(false);
          },
          onFormSubmit: () => {
            // console.log('Form submitted:', finalFormId); // Debug log
          }
        });
      } catch (err) {
        console.error('HubSpot modal form error', err);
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
        // Script exists but might not be loaded yet
        if (window.hbspt) {
          create();
        } else {
          // Safer polling with cleanup
          let pollCount = 0;
          const maxPolls = 33; // 5 seconds at 150ms intervals
          
          const poll = setInterval(() => {
            pollCount++;
            if (window.hbspt || cancelled || pollCount >= maxPolls) {
              clearInterval(poll);
              if (window.hbspt && !cancelled) {
                create();
              }
            }
          }, 150);
          
          // Store the interval ID for cleanup
          return () => {
            clearInterval(poll);
            cancelled = true;
          };
        }
      }
    }
    
    return () => { 
      cancelled = true; 
    };
  }, [isOpen, portalId, finalFormId, region, targetSelector]);

  // Reset form creation flag when form type changes
  useEffect(() => {
    if (currentFormId && currentFormId !== finalFormId) {
      // console.log('Form ID changed, resetting:', currentFormId, '->', finalFormId); // Debug log
      createdRef.current = false;
      setCurrentFormId(null);
    }
  }, [finalFormId, currentFormId]);

  // Ensure loading clears when modal closes to avoid stale state surprises
  useEffect(() => {
    if (!isOpen) setLoading(false);
  }, [isOpen]);

  // Focus & ESC only when open

  useEffect(() => {
    if (!isOpen) return;
    
    const onKey = (e) => { 
      if (e.key === 'Escape') {
        try {
          onClose?.();
        } catch (error) {
          console.warn('Error closing modal:', error);
        }
      }
    };
    
    window.addEventListener('keydown', onKey);
    
    // Improved focus management with better error handling
    requestAnimationFrame(() => {
      try {
        const first = containerRef.current?.querySelector('[data-focus]');
        if (first && typeof first.focus === 'function') {
          first.focus({ preventScroll: true });
        }
      } catch (error) {
        // Silently handle focus errors - they're not critical
        console.debug('Focus management error (non-critical):', error);
      }
    });
    
    return () => {
      try {
        window.removeEventListener('keydown', onKey);
      } catch (error) {
        console.warn('Error removing event listener:', error);
      }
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
          <h2 id="hubspot-modal-title" className={styles.title}>{finalTitle}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            data-focus
            className={styles.closeBtn}
            >×
          </button>
        </header>
        {/* <p>{finalBody}</p> */}
        <div className={styles.formContainer} aria-busy={loading} aria-live="polite">
          <div
            ref={formRef}
            id={targetId}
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