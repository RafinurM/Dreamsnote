import { useEffect, useState, type FC } from "react";
import style from "./Dreamline.module.scss";
import { dreams } from "../../api/mock";
import type { IDream } from "../../api/mock";

interface IDreamlineProps {
  isVisible: boolean;
}

export const Dreamline: FC<IDreamlineProps> = ({ isVisible }) => {
  const [dream, setDream] = useState<IDream>({
    name: "",
    text: "",
    date: new Date(),
  });
  const randomElement = dreams[Math.floor(Math.random() * dreams.length)];
  useEffect(() => {
    setDream(randomElement);
  }, []);

  const changeDream = (): void => {
    setDream(randomElement);
  };
  
  return (
    <div className={style.dreamline}>
      {isVisible && (
        <div className={style.dreamline_story} onClick={changeDream}>
          <div className={style.dreamline_header}>
            <h4 className={style.dreamline_story_name}>{dream.name}</h4>
            <span className={style.drealine_story_date}>
              {dream.date.getFullYear()}
            </span>
          </div>
          <span className={style.dreamline_story_text}>{dream.text}</span>
        </div>
      )}
    </div>
  );
};
