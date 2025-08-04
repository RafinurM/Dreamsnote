import { useEffect, type FC, type ReactNode } from "react";
import style from "./Modal.module.scss";
import { OverlayUI } from "../Overlay";

interface IModalProps {
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
}

export const Modal: FC<IModalProps> = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  // TODO: make function onClose
  return (
    <>
      <OverlayUI onClick={onClose} />
      <div className={style.modal}>
        <button className={style.close_button} onClick={onClose}>X</button>
        {children}</div>
    </>
  );
};
