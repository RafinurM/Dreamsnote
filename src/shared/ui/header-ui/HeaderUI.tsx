import style from "./Header.module.scss";
import logo from "@assets/icon.svg";

export const HeaderUI = () => {
  return (
    <>
      <header className={style.header}>
        <h1 className={style.title}>Dreamers</h1>
        <a href="/"><img src={logo} className={style.logo}/> </a>
        <nav className={style.navigation}>
          <a href="/" className={style.navigation_element_link}>
            <p className={style.navigation_element}>О проекте</p>
          </a>
          <a href="/" className={style.navigation_element_link}>
            <p className={style.navigation_element}>Контакты</p>
          </a>
        </nav>
      </header>
    </>
  );
};
