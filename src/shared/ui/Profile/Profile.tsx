import type { FC } from "react";
import style from "./Profile.module.scss";
import { useNavigate, useParams } from "react-router-dom";
import { useDreams } from "../../../store/use-dreams-store";
import { useUser } from "../../../store/use-user-store";

export const Profile: FC = () => {
  const navigate = useNavigate();
  const dreams = useDreams();
  const user = useUser();
  const { id } = useParams();
  const handleClick = (id: string | undefined): void => {
    navigate(`/dreams/${id}`, { state: { background: "/" } });
  };
  return (
    <div className={style.profile}>
      <span>Имя: {user ? user.name : "аноним"}</span>
      <span>Email: {user ? user.email : "неизвестный email"}</span>
      <span className={style.dreams}>Мои записи</span>
      <ul className={style.dreams_list}>
        {dreams.map((dream) => {
          return (
            <li className={style.dreams_item} key={dream.id}>
              <button
                className={style.dreams_item_link}
                onClick={() => handleClick(id)}
              ></button>
            </li>
          );
        })}
      </ul>
      <button className={style.logout}>выйти из профиля</button>
    </div>
  );
};
