import type { FC } from 'react';
import style from './Articles.module.scss';
import clsx from 'clsx';

export const Articles: FC = () => {
    return (
        <>
        <div className={style.articles}>
            <div className={style.article}>
                <h3 className={clsx(style.acticle_title)}>Сколько человек спит за жизнь?</h3>
            </div>
            <div className={style.article}>
                <h3>Что такое сон?</h3>
            </div>
            <div className={style.article}>
                <h3>Рекомендации по улучшению качества сна</h3>
            </div>
            <div className={style.article}>
                <h3>Есть ли вещие сны?</h3>
            </div>
        </div>
        </>
    )
}