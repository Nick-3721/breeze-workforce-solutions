import { createContext, useContext, useState, useCallback } from "react";
import HubSpotFormModal from "../components/ui/HubSpotFormModal";

const HubSpotModalContext = createContext();

export const HubSpotModalProvider = ({ children }) => {
  const [modalProps, setModalProps] = useState({
    isOpen: false,
    formType: "default",
    formId: null,
    title: null,
    body: null,
  });

  const openModal = useCallback((props = {}) => {
    setModalProps({ isOpen: true, ...props });
  }, []);

  const closeModal = useCallback(() => {
    setModalProps((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <HubSpotModalContext.Provider value={{ ...modalProps, openModal, closeModal }}>
      {children}
      {/* Always render the modal, let it handle its own visibility */}
      <HubSpotFormModal
        isOpen={modalProps.isOpen}
        onClose={closeModal}
        formId={modalProps.formId}
        formType={modalProps.formType}
        title={modalProps.title}
        body={modalProps.body}
      />
    </HubSpotModalContext.Provider>
  );
};

export const useHubSpotModal = () => {
  const context = useContext(HubSpotModalContext);
  if (!context) {
    throw new Error("useHubSpotModal must be used within a HubSpotModalProvider");
  }
  return context;
};