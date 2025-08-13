import { useEffect, type FC, type ReactNode } from "react";
import style from "./Modal.module.scss";
import { OverlayUI } from "../Overlay";
import { useNavigate } from "react-router-dom";

interface IModalProps {
  // isOpen: boolean;
  children: ReactNode;
  // onClose: () => void;
}

export const Modal: FC<IModalProps> = ({ children }) => {
  const navigate = useNavigate();
  // };
  const onClose = (): void => {
    navigate("/");
  };
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // TODO: make function onClose
  return (
    <>
      <OverlayUI onClick={onClose} />
      <div className={style.modal}>
        <button className={style.close_button} onClick={onClose}>
          X
        </button>
        {children}
      </div>
    </>
  );
};
