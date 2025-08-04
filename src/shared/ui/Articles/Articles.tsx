import type { FC } from "react";
import style from "./Articles.module.scss";
import clsx from "clsx";

interface IArticlesProps {
  onClick: () => void;
}

export const Articles: FC<IArticlesProps> = ({ onClick }) => {
  return (
    <>
      <div className={style.articles}>
        <div className={style.article}>
          <h3 className={clsx(style.acticle_title)} onClick={onClick}>
            Сколько человек спит за жизнь?
          </h3>
        </div>
        <div className={style.article}>
          <h3>Что такое сон?</h3>
        </div>
        <div className={style.article}>
          <h3>Рекомендации по улучшению качества сна</h3>
        </div>
        <div className={style.article}>
          <h3>Есть ли вещие сны?</h3>
        </div>
      </div>
    </>
  );
};
