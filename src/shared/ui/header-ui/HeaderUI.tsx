// import clsx from "clsx";
import style from "./Header.module.scss";
import logo from "@assets/icon.svg";

export const HeaderUI = () => {
  return (
    <>
      <header className={style.header}>
        <h1 className={style.title}>Dreamers</h1>
        {/* test 3D */}
        {/* <h1 className={style.title}>
          <span className={clsx(style.title_letter, style.title_D)}>D</span>
          <span className={style.title_letter}>r</span>
          <span className={style.title_letter}>e</span>
          <span className={style.title_letter}>a</span>
          <span className={style.title_letter}>m</span>
          <span className={style.title_letter}>e</span>
          <span className={style.title_letter}>r</span>
          <span className={style.title_letter}>s</span>
        </h1> */}
        <a href="/"><img src={logo} className={style.logo}/> </a>
        <nav className={style.navigation}>
          <a href="/" className={style.navigation_element_link}>
            <p className={style.navigation_element}>Login</p>
          </a>
        </nav>
      </header>
    </>
  );
};
