import { Link } from "react-router-dom";
import style from "./Header.module.scss";
import clsx from "clsx";

export const HeaderUI = () => {

  return (
    <>
      <header className={style.header}>
        <h1 className={clsx(style.title, style.title_animated)}>Dreamers</h1>
        <nav className={style.navigation}>
          <Link
            to={"/login"}
            className={style.navigation_login}
          >
            Login
          </Link>
        </nav>
      </header>
    </>
  );
};
