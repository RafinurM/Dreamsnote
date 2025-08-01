import type { FC } from "react";
import style from "./Grid.module.scss";
import clsx from "clsx";

export const Grid: FC = () => {
  return (
    <>
      <div className={style.grid}>
        <div className={clsx(style.column, style.accent_text, style.text) }>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, autem ullam? Tempore nihil quisquam nostrum voluptate optio deleniti quidem illum rem tempora? Amet dolor molestiae sit vitae? Culpa, ipsum repellendus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, corporis nulla. Et ex quod nam doloribus fugit illo similique eius officia eum labore, ducimus quasi sint vel aut aspernatur facilis! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Autem magnam aliquid omnis laboriosam reprehenderit sapiente quia deleniti at beatae explicabo quis dolorem nulla ad excepturi quam, odit sed itaque impedit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus vitae mollitia unde facere corporis ipsum repudiandae deleniti ab, consequatur commodi sequi, voluptates magnam nostrum quos veniam magni et hic iste.</div>
        <div className={style.column}></div>
        <div className={clsx(style.column, style.column_accent)}></div>
        <div className={clsx(style.column, style.accent)}></div>
        <div className={clsx(style.column, style.text)}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, autem ullam? Tempore nihil quisquam nostrum voluptate optio deleniti quidem illum rem tempora? Amet dolor molestiae sit vitae? Culpa, ipsum repellendus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, corporis nulla. Et ex quod nam doloribus fugit illo similique eius officia eum labore, ducimus quasi sint vel aut aspernatur facilis! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Autem magnam aliquid omnis laboriosam reprehenderit sapiente quia deleniti at beatae explicabo quis dolorem nulla ad excepturi quam, odit sed itaque impedit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus vitae mollitia unde facere corporis ipsum repudiandae deleniti ab, consequatur commodi sequi, voluptates magnam nostrum quos veniam magni et hic iste.</div>
        <div className={style.column}></div>
        <div className={style.column}></div>
        <div className={clsx(style.column, style.accent)}></div>
        <div className={clsx(style.column, style.text) }>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, autem ullam? Tempore nihil quisquam nostrum voluptate optio deleniti quidem illum rem tempora? Amet dolor molestiae sit vitae? Culpa, ipsum repellendus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, corporis nulla. Et ex quod nam doloribus fugit illo similique eius officia eum labore, ducimus quasi sint vel aut aspernatur facilis! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Autem magnam aliquid omnis laboriosam reprehenderit sapiente quia deleniti at beatae explicabo quis dolorem nulla ad excepturi quam, odit sed itaque impedit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus vitae mollitia unde facere corporis ipsum repudiandae deleniti ab, consequatur commodi sequi, voluptates magnam nostrum quos veniam magni et hic iste.</div>
        <div className={style.column}></div>
        <div className={clsx(style.column, style.text)}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, autem ullam? Tempore nihil quisquam nostrum voluptate optio deleniti quidem illum rem tempora? Amet dolor molestiae sit vitae? Culpa, ipsum repellendus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, corporis nulla. Et ex quod nam doloribus fugit illo similique eius officia eum labore, ducimus quasi sint vel aut aspernatur facilis! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Autem magnam aliquid omnis laboriosam reprehenderit sapiente quia deleniti at beatae explicabo quis dolorem nulla ad excepturi quam, odit sed itaque impedit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus vitae mollitia unde facere corporis ipsum repudiandae deleniti ab, consequatur commodi sequi, voluptates magnam nostrum quos veniam magni et hic iste.</div>
        <div className={style.column}></div>
      </div>
    </>
  );
};
