import type { FC } from "react";
import style from "./Dream.module.scss";
import { useParams } from "react-router-dom";
import { useDreams } from "../../../store/use-dreams-store";

export const Dream: FC = () => {
  const { id } = useParams();
  const dreams = useDreams(); 
  const item = dreams.find(dream => id === dream.id);
  return (
    <div className={style.dreamstory}>
      <h3 className={style.dreamstory_title}>{item?.name}</h3>
      <span className={style.dreamstory_text}>{item?.text}</span>
      <div className={style.dreamstory_footer}>
        <span className={style.dreamstory_footer_author}>
          {item?.author ? item.author : "Неизвестный автор"}
        </span>
        <span className={style.dreamstory_footer_date}>
          {item?.created_at.getFullYear()}/{item?.created_at.getDate()}/{item?.created_at.getMonth()} 
          {/* TODO: FIX THIS */}
        </span>
      </div>
      <div className={style.dreamstory_actions}>
        <button type="button" className={style.share_button}>
          Поделитесь
        </button>
      </div>
    </div>
  );
};
