import { useState, type FC } from "react";
import style from "./DreamSender.module.scss";
import clsx from "clsx";
import Logo from '@assets/icon.svg?react'

export const DreamSender: FC = () => {
  const [show, setShow] = useState(false);
  const handleClose = (): void => {
    setShow((prev) => !prev);
    console.log(show);
  };

  const handleSubmit = (): void => {};

  return (
    <>
      <div className={clsx(style.dream)}>
        <h3 className={style.dream_header}>
          Отправить сон{" "}
          <button
            className={clsx(style.dream_header_close)}
            onClick={handleClose}
          >
            <Logo width={'40px'} height={'40px'}/>
          </button>
        </h3>
        <form action={handleSubmit}>
          <label htmlFor="dreamStory">Ваш сон</label>
          <textarea
            id="dreamStory"
            maxLength={400}
            minLength={20}
            name="dreamText"
            placeholder="Поделитесь своим сном со всем миром! Если вы что то конечно видите"
            className={clsx(style.dream_input, show && style._unactive)}
            spellCheck
          />
          <button
            type="submit"
            className={clsx(style.dream_submit, show && style._unactive)}
          >
            отправить
          </button>
        </form>
      </div>
    </>
  );
};
