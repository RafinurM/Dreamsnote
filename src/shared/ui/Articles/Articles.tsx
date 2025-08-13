import { type FC } from "react";
import style from "./Articles.module.scss";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { articles } from "../../api/mock";
import { v4 as uuidv4 } from "uuid";

// interface IArticlesProps {
//   // onClick: () => void;
// }

export const Articles: FC = () => {
  return (
    <>
      <div className={style.articles}>
        {articles.map((article) => {
          return (
            <Link
              key={uuidv4()}
              to={`/article/${article.id}`}
              className={clsx(style.acticle_title, style.article)}
            >
              <h3>{article.name}</h3>
            </Link>
          );
        })}
      </div>
    </>
  );
};
