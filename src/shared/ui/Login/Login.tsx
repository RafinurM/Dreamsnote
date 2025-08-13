import type { FC } from "react";
import style from "./Login.module.scss";
import { Link } from "react-router-dom";

export const Login: FC = () => {
  return (
    <form className={style.login}>
      <label htmlFor="loginName" className={style.login_label}>
        Ваше имя
      </label>
      <input
        type="text"
        id="loginName"
        name="loginName"
        className={style.login_input}
        required
        minLength={4}
        maxLength={16}
        placeholder="Введите имя"
      />

      <label htmlFor="loginPassword" className={style.login_label}>
        Ваш пароль
      </label>
      <input
        type="password"
        id="loginPassword"
        name="loginPassword"
        className={style.login_input}
        required
        minLength={6}
        maxLength={28}
        placeholder="Введите пароль"
      />

      {/* TODO: make designer && mind about Button component ??? */}
      <button type="submit" className={style.login_button}>
        Войти
      </button>
      <span className={style.tip}>Нет аккаунта? <Link to="/register" className={style.link}>Зарегистрироватся</Link></span>
      <span className={style.tip}>Забыли пароль? <Link to ={'/forgot'} className={style.link}>Восстановить пароль</Link></span>
    </form>
  );
};
