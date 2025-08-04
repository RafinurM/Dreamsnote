import type { FC } from "react";
import style from "./Dreamline.module.scss";
import { dreams } from "../../api/mock";

interface IDreamlineProps {
  isVisible: boolean;
}

export const Dreamline: FC<IDreamlineProps> = ({ isVisible }) => {
  return (
    <div className={style.dreamline}>
      {isVisible && (
        <div className={style.dreamline_story}>
          <h4 className={style.dreamline_story_name}>{dreams[0].name}</h4>
          <span className={style.dreamline_story_text}>{dreams[0].text}</span>
        </div>
      )}
    </div>
  );
};
