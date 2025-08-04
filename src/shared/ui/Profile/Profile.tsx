import type { FC } from "react";
import style from "./Profile.module.scss";

export const Profile: FC = () => {
  return (
    <>
      <div className={style.profile}>
        <span className={style.profile_name}>Name: </span>
        <span className={style.dreams}>My dreams:</span>
        <ul className={style.dreams_list}>
          <a href="/" className={style.dreams_item_link}>
            <li className={style.dreams_item}>dream 1</li>
            <button className={style.dreams_item_share}>share</button>
          </a>
          <a href="/">
            {" "}
            <li>dream 2</li>
            <button>share</button>
          </a>
          <a href="/">
            <li>dream 3</li>
            <button>share</button>
          </a>
        </ul>
      </div>
    </>
  );
};
