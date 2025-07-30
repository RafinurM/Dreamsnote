import style from "./Header.module.scss";

export const HeaderUI = () => {
  return (
    <>
      <header className={style.header}>
        <h1 className={style.title}>Dreamers</h1>
        <a href="/">logo</a>
        <nav className={style.navigation}>
          <a href="/" className={style.navigation_element_link}>
            <p className={style.navigation_element}>Главная</p>
          </a>
          <a href="/" className={style.navigation_element_link}>
            <p className={style.navigation_element}>Контакты</p>
          </a>
          <a href="/" className={style.navigation_element_link}>
            <p className={style.navigation_element}>О нас</p>
          </a>
        </nav>
      </header>
    </>
  );
};
